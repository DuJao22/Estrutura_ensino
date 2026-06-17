import express from "express";
import path from "path";
import fs from "fs";
import { exec } from "child_process";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Safe, Pure-JS File-Backed Database that replaces native SQLite (avoids GLIBC binary incompatibilities)
class FileBackedDB {
  private dbPath: string;
  public data: {
    user_stats: Record<string, any>;
    github_sync: Record<string, any>;
    users: Record<string, any>;
  };

  constructor() {
    this.dbPath = path.join(process.cwd(), "codex_arena_db.json");
    this.data = {
      user_stats: {},
      github_sync: {},
      users: {}
    };
  }

  async load() {
    try {
      if (fs.existsSync(this.dbPath)) {
        const fileContent = fs.readFileSync(this.dbPath, "utf-8");
        this.data = JSON.parse(fileContent);
        if (!this.data.users) {
          this.data.users = {};
        }
        if (!this.data.user_stats) {
          this.data.user_stats = {};
        }
        if (!this.data.github_sync) {
          this.data.github_sync = {};
        }
      } else {
        await this.save();
      }
    } catch (e) {
      console.error("Error loading database file, initializing fresh:", e);
    }
  }

  async save() {
    try {
      fs.writeFileSync(this.dbPath, JSON.stringify(this.data, null, 2), "utf-8");
    } catch (e) {
      console.error("Error saving database file:", e);
    }
  }

  async exec(sql: string) {
    await this.load();
  }

  async registerUser(user: any) {
    await this.load();
    const emailKey = user.email.toLowerCase();
    this.data.users[emailKey] = user;
    
    // Also initialize stats for this registered user
    this.data.user_stats[emailKey] = {
      id: emailKey,
      xp: 0,
      level: 1,
      completed_challenges: "[]",
      language_xp: '{"javascript":0,"python":0,"typescript":0,"html-css":0,"portugol":0}',
      streak: 3,
      badges: "[]",
      history: "[]",
      github_username: user.github || null
    };
    
    await this.save();
  }

  async getUser(email: string) {
    await this.load();
    return this.data.users[email.toLowerCase()] || null;
  }

  async get(sql: string, params: any[] = []): Promise<any> {
    await this.load();
    const cleanSql = sql.trim().replace(/\s+/g, " ").toLowerCase();
    
    if (cleanSql.includes("from user_stats") && cleanSql.includes("id = 'default'")) {
      return this.data.user_stats["default"] || null;
    }
    
    if (cleanSql.includes("from github_sync") && cleanSql.includes("username = ?")) {
      const username = params[0];
      if (!username) return null;
      // Fetch case-insensitively to be user friendly
      const foundKey = Object.keys(this.data.github_sync).find(
        key => key.toLowerCase() === username.toLowerCase()
      );
      return foundKey ? this.data.github_sync[foundKey] : null;
    }

    return null;
  }

  async run(sql: string, params: any[] = []) {
    await this.load();
    const cleanSql = sql.trim().replace(/\s+/g, " ").toLowerCase();

    if (cleanSql.startsWith("insert into user_stats")) {
      const defaultStats = {
        id: "default",
        xp: params[1] ?? 0,
        level: params[2] ?? 1,
        completed_challenges: params[3] ?? "[]",
        language_xp: params[4] ?? "{}",
        streak: params[5] ?? 3,
        badges: params[6] ?? "[]",
        history: params[7] ?? "[]",
        github_username: params[8] ?? null
      };
      this.data.user_stats["default"] = defaultStats;
      await this.save();
      return { lastID: 1, changes: 1 };
    }

    if (cleanSql.includes("update user_stats")) {
      if (!this.data.user_stats["default"]) {
        this.data.user_stats["default"] = { id: "default" };
      }
      
      if (params.length === 1) {
        // UPDATE user_stats SET github_username = ? WHERE id = 'default'
        this.data.user_stats["default"].github_username = params[0];
      } else {
        // Full stats update
        const record = this.data.user_stats["default"];
        record.xp = params[0];
        record.level = params[1];
        record.completed_challenges = params[2];
        record.language_xp = params[3];
        record.streak = params[4];
        record.badges = params[5];
        record.history = params[6];
        record.github_username = params[7];
      }
      
      await this.save();
      return { lastID: null, changes: 1 };
    }

    if (cleanSql.includes("insert into github_sync")) {
      const username = params[0];
      const repo_count = params[1] ?? 0;
      const name = params[2] ?? username;
      const avatar_url = params[3] ?? "";
      const synced_at = params[4] ?? "";

      this.data.github_sync[username] = {
        username,
        repo_count,
        name,
        avatar_url,
        synced_at
      };
      await this.save();
      return { lastID: null, changes: 1 };
    }

    return { lastID: null, changes: 0 };
  }
}

// Initialize SQLite database connection
let db: FileBackedDB | null = null;

async function initDb() {
  try {
    db = new FileBackedDB();
    await db.exec("");

    // Insert default row if not exists
    const row = await db.get("SELECT * FROM user_stats WHERE id = 'default'");
    if (!row) {
      await db.run(`
        INSERT INTO user_stats (id, xp, level, completed_challenges, language_xp, streak, badges, history, github_username)
        VALUES ('default', 0, 1, '[]', '{"javascript":0,"python":0,"typescript":0,"html-css":0,"portugol":0}', 3, '[]', '[]', NULL)
      `, ["default", 0, 1, "[]", '{"javascript":0,"python":0,"typescript":0,"html-css":0,"portugol":0}', 3, "[]", "[]", null]);
    }
    console.log("Banco de dados JSON inicializado com sucesso em codex_arena_db.json!");
  } catch (err) {
    console.error("Erro ao inicializar o banco de dados JSON:", err);
  }
}

// Lazy Initialize Gemini
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("A chave GEMINI_API_KEY não foi encontrada nas variáveis de ambiente. Configure-a no menu Settings > Secrets no AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// AI Mentor Endpoint
app.post("/api/ai/mentor", async (req: express.Request, res: express.Response) => {
  try {
    const { code, language, challengeTitle, challengeDescription, action } = req.body;

    if (!code) {
      return res.status(400).json({ error: "O código é obrigatório." });
    }

    const isSubmit = action === "submit";

    const prompt = `
Analise o seguinte código enviado pelo estudante na plataforma de aprendizado "Codex Arena".

--- CONTEXTO DO DESAFIO ---
Título do Desafio: ${challengeTitle}
Descrição do Desafio: ${challengeDescription}
Linguagem Utilizada: ${language}
Ação do Aluno: ${isSubmit ? "Submissão de Código para Avaliação" : "Pedido de Dica (Feedback)"}

--- CÓDIGO DO ALUNO ---
\`\`\`${language}
${code}
\`\`\`

--- INSTRUÇÕES CRÍTICAS ---
1. Se a ação for "Submissão de Código" ("submit"), valide se a lógica atende perfeitamente à descrição do desafio. Retorne correct = true APENAS se estiver totalmente correto e funcional.
2. Seja construtivo e amigável.
3. Não forneça o código de resposta integral nos campos summary, tips ou hints. Indique caminhos e ideias lógicas para o aluno exercitar a mente.
4. Responda inteiramente em Português do Brasil.
`;

    const response = await getGeminiClient().models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["correct", "score", "summary", "tips", "hints", "mentorComment"],
          properties: {
            correct: {
              type: Type.BOOLEAN,
              description: "Indica se o desafio foi resolvido de forma totalmente correta (apenas considerado em submissões)."
            },
            score: {
              type: Type.INTEGER,
              description: "Pontuação geral da qualidade e elegância do código enviado (de 0 a 100)."
            },
            summary: {
              type: Type.STRING,
              description: "Resumo explicativo sobre o estado atual do código enviado."
            },
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de 1 a 3 dicas curtas sobre qualidade de código, performance ou convenções da linguagem."
            },
            hints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de 1 a 3 pistas lógicas didáticas para o aluno evoluir no código."
            },
            mentorComment: {
              type: Type.STRING,
              description: "Mensagem calorosa e personalizada do tutor virtual de IA incentivando a evolução."
            }
          }
        }
      }
    });

    const textResult = response.text || "{}";
    const feedback = JSON.parse(textResult.trim());
    return res.json(feedback);

  } catch (error: any) {
    console.error("Erro na tutoria de IA:", error);
    return res.status(500).json({
      error: "Ocorreu um erro ao obter feedback do mentor inteligente de IA. Por favor, tente novamente.",
      details: error.message
    });
  }
});

// AI Bot/SaaS Generator Endpoint
app.post("/api/ai/generate-bot", async (req: express.Request, res: express.Response) => {
  try {
    const { promptString } = req.body;

    if (!promptString) {
      return res.status(400).json({ error: "A descrição/idéia do robô é obrigatória." });
    }

    const systemPrompt = `
Você é o motor principal do gerador de micro-SaaS e automações do "Layon AI Systems".
O usuário escreveu a seguinte ideia ou nicho para criar um robô ou SaaS automatizado:
"${promptString}"

Gere uma solução funcional dividida em:
1. Nome atraente do Robô (uma palavra ou duas no máximo, em som premium/tecnológico).
2. O nicho ou categoria de atuação exata.
3. Código de backend simplificado completo em Python ou Node.js que simule o core operacional (ex: disparador de mensagem, triagem de banco de dados, conexão com e-mail, etc.).
4. Uma estrutura de visualização de interface simulada (HTML usando classes Tailwind CSS limpas e escuras) que mostre o dashboard ou painel de configurações do bot.
5. Uma descrição clara de como o usuário pode monetizar esse robô exato (ex: cobrando R$ 47 mensais recorrentes para salões de beleza locais, ou vendendo como setup único de R$ 350).

Responda inteiramente em Português do Brasil no formato JSON estruturado abaixo.
`;

    const response = await getGeminiClient().models.generateContent({
      model: "gemini-2.5-flash",
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["botName", "niche", "code", "interfaceHtml", "monetizationStrategy"],
          properties: {
            botName: {
              type: Type.STRING,
              description: "Nome do robô criado."
            },
            niche: {
              type: Type.STRING,
              description: "Nicho ou categoria do robô."
            },
            code: {
              type: Type.STRING,
              description: "Código de backend funcional simulando as automações em Python ou Nodejs."
            },
            interfaceHtml: {
              type: Type.STRING,
              description: "UI simulada em HTML usando Tailwind CSS."
            },
            monetizationStrategy: {
              type: Type.STRING,
              description: "Plano estratégico rápido de como cobrar e faturar dinheiro com esse robô."
            }
          }
        }
      }
    });

    const textResult = response.text || "{}";
    const generatedData = JSON.parse(textResult.trim());
    return res.json(generatedData);

  } catch (error: any) {
    console.error("Erro ao gerar robô com IA:", error);
    return res.status(500).json({
      error: "Ocorreu um erro ao operar o gerador do Layon AI Systems. Por favor, tente novamente.",
      details: error.message
    });
  }
});

function parsePortugolToJS(code: string): string {
  // Normalize accents and capitalization for simple variable names to support case-insensitivity
  let normalizedCode = code;

  // Replace multiplication operators ' . ' or ' x ' with standard math '*'
  normalizedCode = normalizedCode.replace(/([a-zA-ZáéíóúãõâêîôûàéíóúâêîôûçÇñÑ\w\d_]+)\s*\.\s*([a-zA-ZáéíóúãõâêîôûàéíóúâêîôûçÇñÑ\w\d_]+)/g, " $1 * $2 ");
  normalizedCode = normalizedCode.replace(/([a-zA-ZáéíóúãõâêîôûàéíóúâêîôûçÇñÑ\w\d_]+)\s*x\s*([a-zA-ZáéíóúãõâêîôûàéíóúâêîôûçÇñÑ\w\d_]+)/gi, " $1 * $2 ");

  // Translate output expressions 'Pronto(...)' or 'pronto(...)' to console.log(...)
  normalizedCode = normalizedCode.replace(/[Pp]ronto\s*\((.*?)\)/g, "console.log($1)");

  // Find Portuguese identifier words and normalize them (lower-case and remove accents) to protect against casing mistakes
  const keywords = new Set(["if", "else", "for", "while", "function", "var", "let", "const", "console", "log", "return", "true", "false"]);
  
  normalizedCode = normalizedCode.replace(/\b[a-zA-ZáéíóúãõâêîôûàéíóúâêîôûçÇñÑ_][a-zA-ZáéíóúãõâêîôûàéíóúâêîôûçÇñÑ\d_]*\b/g, (match) => {
    const lowerMatch = match.toLowerCase();
    if (keywords.has(lowerMatch)) {
      return match;
    }
    // Remove diacritics/accents and convert to lowercase
    return lowerMatch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  });

  // Split lines to detect assignments and prepend missing declarations (e.g., let/var)
  let lines = normalizedCode.split("\n");
  let jsLines: string[] = [];
  const declaredVars = new Set<string>();

  for (let line of lines) {
    let cleanLine = line.trim();
    if (!cleanLine) {
      jsLines.push("");
      continue;
    }

    if (cleanLine.startsWith("//") || cleanLine.startsWith("#")) {
      jsLines.push(line);
      continue;
    }

    // Capture "variable = expression" patterns and insert var prefix of declarations safely
    let assignmentMatch = cleanLine.match(/^([a-z_][a-z0-9_]*)\s*=\s*(.*)$/i);
    if (assignmentMatch) {
      let varName = assignmentMatch[1];
      let varValue = assignmentMatch[2];
      if (!declaredVars.has(varName)) {
        declaredVars.add(varName);
        jsLines.push(`var ${varName} = ${varValue};`);
      } else {
        jsLines.push(`${varName} = ${varValue};`);
      }
      continue;
    }

    jsLines.push(cleanLine);
  }

  return jsLines.join("\n");
}

// Code Run Executor Endpoint
app.post("/api/code/run", async (req: express.Request, res: express.Response) => {
  try {
    const { code, language, challengeId } = req.body;
    if (!code) {
      return res.status(400).json({ error: "O código é obrigatório." });
    }

    let finalCode = code;
    let finalLanguage = language;
    if (language === "portugol") {
      finalCode = parsePortugolToJS(code);
      finalLanguage = "javascript";
    }

    const uniqueId = Date.now() + "_" + Math.floor(Math.random() * 1000);
    let tempFile = "";
    let runCommand = "";

    // Generate injected test script based on the challengeId
    let testRunnerScript = "";

    if (challengeId === "portugol-multiplicacao-5x5") {
      testRunnerScript = `
\n
// Injected verification runner
const results = [];
try {
  let userOutput;
  const originalLog = console.log;
  console.log = (...args) => {
    userOutput = args[0];
    originalLog(...args);
  };
  
  // Wrap and run code translated to evaluate variables locally
  (() => {
    ${finalCode}
  })();
  
  console.log = originalLog;
  
  const passed = Number(userOutput) === 25;
  results.push({ id: 0, input: "Variáveis definidas como 5", expected: "25", output: String(userOutput !== undefined ? userOutput : "nada retornado"), passed });
} catch (err) {
  results.push({ id: 0, input: "Variáveis definidas como 5", expected: "25", error: err.message, passed: false });
}
console.log("__RUNNER_JSON__" + JSON.stringify(results) + "__RUNNER_JSON__");
`;
    } else if (challengeId === "portugol-media-notas") {
      testRunnerScript = `
\n
// Injected verification runner
const results = [];
try {
  let userOutput;
  const originalLog = console.log;
  console.log = (...args) => {
    userOutput = args[0];
    originalLog(...args);
  };
  
  (() => {
    ${finalCode}
  })();
  
  console.log = originalLog;
  
  const passed = Number(userOutput) === 9;
  results.push({ id: 0, input: "Calcular média de 8 e 10", expected: "9", output: String(userOutput !== undefined ? userOutput : "nada retornado"), passed });
} catch (err) {
  results.push({ id: 0, input: "Calcular média de 8 e 10", expected: "9", error: err.message, passed: false });
}
console.log("__RUNNER_JSON__" + JSON.stringify(results) + "__RUNNER_JSON__");
`;
    } else if (challengeId === "bot-whatsapp-capture") {
      testRunnerScript = `
\n
// Injected verification runner
const tcs = [
  { input: "Quero saber o valor", expected: "O plano básico de automação custa apenas R$ 47 mensais!" },
  { input: "Preciso de suporte técnico urgente", expected: "Entrando em contato com nossa equipe de suporte manual..." },
  { input: "Outra mensagem aleatória", expected: "Olá! Bem-vindo ao Layon AI Systems. Escreva 'preco' ou 'suporte' para iniciarmos." }
];
const results = [];
tcs.forEach((tc, idx) => {
  try {
    const out = responderLead(tc.input);
    const passed = out === tc.expected;
    results.push({ id: idx, input: tc.input, expected: tc.expected, output: out, passed });
  } catch (err) {
    results.push({ id: idx, input: tc.input, expected: tc.expected, error: err.message, passed: false });
  }
});
console.log("__RUNNER_JSON__" + JSON.stringify(results) + "__RUNNER_JSON__");
`;
    } else if (challengeId === "bot-restaurant-pizzaria") {
      testRunnerScript = `
import json
# Injected verification runner
tcs = [
  { "input": (["Calabresa", "Mussarela"], "PREMIUM20"), "expected": 80.0 },
  { "input": (["Margherita"], "NENHUM"), "expected": 57.0 }
]
results = []
for idx, tc in enumerate(tcs):
  try:
    out = process_pizza_order(tc["input"][0], tc["input"][1])
    # allow matches with float or int or string representation
    passed = out == tc["expected"] or str(out) == str(tc["expected"]) or float(out) == float(tc["expected"])
    results.append({ "id": idx, "input": str(tc["input"]), "expected": str(tc["expected"]), "output": str(out), "passed": passed })
  except Exception as err:
    results.append({ "id": idx, "input": str(tc["input"]), "expected": str(tc["expected"]), "error": str(err), "passed": False })

print("__RUNNER_JSON__" + json.dumps(results) + "__RUNNER_JSON__")
`;
    } else if (challengeId === "saas-client-scheduler") {
      testRunnerScript = `
\n
// Injected verification runner
const tcs = [
  { input: { list: ["14:00", "15:00"], target: "14:15" }, expected: false },
  { input: { list: ["14:00", "15:00"], target: "15:40" }, expected: true }
];
const results = [];
tcs.forEach((tc, idx) => {
  try {
    const out = verificarDisponibilidade(tc.input.list, tc.input.target);
    const passed = out === tc.expected;
    results.push({ id: idx, input: "[" + tc.input.list.join(', ') + "], '" + tc.input.target + "'", expected: String(tc.expected), output: String(out), passed });
  } catch (err) {
    results.push({ id: idx, input: "[" + tc.input.list.join(', ') + "], '" + tc.input.target + "'", expected: String(tc.expected), error: err.message, passed: false });
  }
});
console.log("__RUNNER_JSON__" + JSON.stringify(results) + "__RUNNER_JSON__");
`;
    } else if (challengeId === "ia-prompt-sales") {
      testRunnerScript = `
\n
// Injected verification runner
const tcs = [
  { name: "Carlos", niche: "Pizzaria", revenue: 15000, expected: ["Carlos", "Pizzaria"] }
];
const results = [];
tcs.forEach((tc, idx) => {
  try {
    const out = buildSalesPrompt(tc.name, tc.niche, tc.revenue);
    const hasCarlos = typeof out === 'string' && out.toLowerCase().includes(tc.name.toLowerCase());
    const hasNiche = typeof out === 'string' && out.toLowerCase().includes(tc.niche.toLowerCase());
    const passed = hasCarlos && hasNiche;
    results.push({ id: idx, input: "'" + tc.name + "', '" + tc.niche + "', " + tc.revenue, expected: "Prompt contendo '" + tc.name + "' e '" + tc.niche + "'", output: out, passed });
  } catch (err) {
    results.push({ id: idx, input: "'" + tc.name + "', '" + tc.niche + "', " + tc.revenue, expected: "Prompt contendo '" + tc.name + "' e '" + tc.niche + "'", error: err.message, passed: false });
  }
});
console.log("__RUNNER_JSON__" + JSON.stringify(results) + "__RUNNER_JSON__");
`;
    } else if (challengeId === "mini-crm-automation") {
      testRunnerScript = `
import json
# Injected verification runner
tcs = [
  { "input": {"Felipe": 7, "Ana": 3, "Lucas": 1}, "expected": {"Quente": ["Felipe"], "Morno": ["Ana"], "Frio": ["Lucas"]} }
]
results = []
for idx, tc in enumerate(tcs):
  try:
    out = classify_leads_by_level(tc["input"])
    passed = False
    if isinstance(out, dict):
      passed = sorted(out.get("Quente", [])) == sorted(tc["expected"]["Quente"]) and \
               sorted(out.get("Morno", [])) == sorted(tc["expected"]["Morno"]) and \
               sorted(out.get("Frio", [])) == sorted(tc["expected"]["Frio"])
    results.append({ "id": idx, "input": str(tc["input"]), "expected": str(tc["expected"]), "output": str(out), "passed": passed })
  except Exception as err:
    results.append({ "id": idx, "input": str(tc["input"]), "expected": str(tc["expected"]), "error": str(err), "passed": False })

print("__RUNNER_JSON__" + json.dumps(results) + "__RUNNER_JSON__")
`;
    } else if (challengeId === "premium-saas-metrics") {
      testRunnerScript = `
\n
// Injected verification runner
const tcs = [
  { input: { subs: [{id: "1", val: 97, active: true}, {id: "2", val: 47, active: true}], canceled: 1 }, expected: { mrr: 144, churnRate: 50.0 } }
];
const results = [];
tcs.forEach((tc, idx) => {
  try {
    const out = calculateSaaSMetrics(tc.input.subs, tc.input.canceled);
    let passed = false;
    if (out && typeof out === 'object') {
      passed = out.mrr === tc.expected.mrr && Math.abs(out.churnRate - tc.expected.churnRate) < 0.1;
    }
    results.push({ id: idx, input: "subsList, canceledCount: 1", expected: JSON.stringify(tc.expected), output: JSON.stringify(out), passed });
  } catch (err) {
    results.push({ id: idx, input: "subsList, canceledCount: 1", expected: JSON.stringify(tc.expected), error: err.message, passed: false });
  }
});
console.log("__RUNNER_JSON__" + JSON.stringify(results) + "__RUNNER_JSON__");
`;
    } else {
      // Custom execution
      testRunnerScript = `\nconsole.log("Execução efetuada com sucesso!");`;
    }

    if (finalLanguage === "javascript" || finalLanguage === "typescript") {
      tempFile = path.join(process.cwd(), `temp_run_${uniqueId}.ts`);
      fs.writeFileSync(tempFile, finalCode + "\n" + testRunnerScript);
      runCommand = `npx tsx ${tempFile}`;
    } else if (finalLanguage === "python") {
      tempFile = path.join(process.cwd(), `temp_run_${uniqueId}.py`);
      fs.writeFileSync(tempFile, finalCode + "\n" + testRunnerScript);
      runCommand = `python3 ${tempFile}`;
    } else {
      return res.json({ success: true, logs: ["Interface HTML renderizada no preview."] });
    }

    exec(runCommand, { timeout: 4500 }, (error, stdout, stderr) => {
      // Always cleanup temp files
      try {
        if (fs.existsSync(tempFile)) {
          fs.unlinkSync(tempFile);
        }
      } catch (unlockErr) {}

      if (error && error.killed) {
        return res.json({
          success: false,
          error: "Erro ou tempo limite de execução excedido (3.5s). Certifique-se de não haver loops infinitos."
        });
      }

      const combinedOutput = stdout + "\n" + stderr;
      let parsedResults = null;

      // Check if code printed a JSON result tag
      const jsonRegex = /__RUNNER_JSON__(.*?)__RUNNER_JSON__/;
      const match = combinedOutput.match(jsonRegex);
      if (match && match[1]) {
        try {
          parsedResults = JSON.parse(match[1]);
        } catch (ex) {}
      }

      const cleanLogs = combinedOutput
        .replace(/__RUNNER_JSON__.*?__RUNNER_JSON__/, "")
        .split("\n")
        .filter(line => line.trim() !== "");

      return res.json({
        success: error ? false : true,
        logs: cleanLogs,
        stderr: stderr.trim(),
        results: parsedResults
      });
    });

  } catch (err: any) {
    console.error("Runner Error:", err);
    return res.status(500).json({ error: "Erro interno no executor.", details: err.message });
  }
});

// Authentication endpoints for user registration and logins
app.post("/api/auth/register", async (req: express.Request, res: express.Response) => {
  try {
    if (!db) {
      return res.status(500).json({ error: "Banco de dados não inicializado." });
    }
    const { username, email, whatsapp, github, password } = req.body;
    if (!username || !email || !whatsapp || !password) {
      return res.status(400).json({ error: "Nome de usuário, e-mail, whatsapp e senha são obrigatórios." });
    }

    const emailKey = email.toLowerCase().trim();
    const existingUser = await db.getUser(emailKey);
    if (existingUser) {
      return res.status(400).json({ error: "Este endereço de e-mail já está cadastrado." });
    }

    const newUser = {
      username: username.trim(),
      email: emailKey,
      whatsapp: whatsapp.trim(),
      github: github ? github.trim() : null,
      password: password
    };

    await db.registerUser(newUser);
    res.json({
      success: true,
      message: "Conta de estudante criada com sucesso!",
      user: {
        username: newUser.username,
        email: newUser.email,
        whatsapp: newUser.whatsapp,
        github: newUser.github
      }
    });
  } catch (err: any) {
    console.error("Erro no cadastro:", err);
    res.status(500).json({ error: "Falha ao registrar conta de usuário.", details: err.message });
  }
});

app.post("/api/auth/login", async (req: express.Request, res: express.Response) => {
  try {
    if (!db) {
      return res.status(500).json({ error: "Banco de dados não pronto." });
    }
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "E-mail e senha são requeridos." });
    }

    const emailKey = email.toLowerCase().trim();

    // Check for Admin Credentials (Username: DuJao, Password: 30031936)
    if ((emailKey === "dujao" || emailKey === "admin@layon.ai") && password === "30031936") {
      return res.json({
        success: true,
        message: "Autenticação de administrador realizada com sucesso!",
        user: {
          username: "DuJao",
          email: "admin@layon.ai",
          whatsapp: "(11) 99999-9999",
          github: "DuJaoAdmin",
          isAdmin: true
        }
      });
    }

    const user = await db.getUser(emailKey);
    // Also allow finding by username if they type username instead of email for user accounts
    let matchedUser = user;
    if (!matchedUser) {
      await db.load();
      matchedUser = Object.values(db.data.users).find(
        (u: any) => u.username.toLowerCase().trim() === emailKey
      ) || null;
    }

    if (!matchedUser || matchedUser.password !== password) {
      return res.status(400).json({ error: "Credenciais incorretas. Verifique seu e-mail ou usuário e de senha correspondente." });
    }

    res.json({
      success: true,
      message: "Autenticação realizada com sucesso!",
      user: {
        username: matchedUser.username,
        email: matchedUser.email,
        whatsapp: matchedUser.whatsapp,
        github: matchedUser.github,
        isAdmin: matchedUser.username.toLowerCase().trim() === "dujao"
      }
    });
  } catch (err: any) {
    console.error("Erro de login:", err);
    res.status(550).json({ error: "Falha ao processar login securitário.", details: err.message });
  }
});

// GET user-stats from DB
app.get("/api/user-stats", async (req: express.Request, res: express.Response) => {
  try {
    if (!db) {
      return res.status(500).json({ error: "Banco de dados não inicializado." });
    }
    
    // Support per-user email or default guest
    const email = req.query.email ? String(req.query.email).toLowerCase().trim() : "default";

    await db.load();
    const statsRow = db.data.user_stats[email] || db.data.user_stats["default"];
    if (!statsRow) {
      return res.status(404).json({ error: "Estatísticas acadêmicas não encontradas." });
    }

    let githubSyncRow = null;
    if (statsRow.github_username) {
      githubSyncRow = db.data.github_sync[statsRow.github_username] || null;
    }

    res.json({
      xp: statsRow.xp,
      level: statsRow.level,
      completedChallenges: typeof statsRow.completed_challenges === "string" ? JSON.parse(statsRow.completed_challenges || "[]") : (statsRow.completed_challenges || []),
      languageXP: typeof statsRow.language_xp === "string" ? JSON.parse(statsRow.language_xp || "{}") : (statsRow.language_xp || {}),
      streak: statsRow.streak,
      badges: typeof statsRow.badges === "string" ? JSON.parse(statsRow.badges || "[]") : (statsRow.badges || []),
      history: typeof statsRow.history === "string" ? JSON.parse(statsRow.history || "[]") : (statsRow.history || []),
      githubUsername: statsRow.github_username,
      githubProfile: githubSyncRow ? {
        username: githubSyncRow.username,
        repoCount: githubSyncRow.repo_count,
        name: githubSyncRow.name,
        avatarUrl: githubSyncRow.avatar_url,
        syncedAt: githubSyncRow.synced_at
      } : null
    });
  } catch (err: any) {
    console.error("Erro ao buscar estatísticas do DB:", err);
    res.status(500).json({ error: "Erro interno ao buscar estatísticas.", details: err.message });
  }
});

// POST to update user-stats in DB
app.post("/api/user-stats", async (req: express.Request, res: express.Response) => {
  try {
    if (!db) {
      return res.status(500).json({ error: "Banco de dados não inicializado." });
    }
    const { email, xp, level, completedChallenges, languageXP, streak, badges, history, githubUsername } = req.body;
    const targetKey = email ? String(email).toLowerCase().trim() : "default";

    await db.load();
    db.data.user_stats[targetKey] = {
      id: targetKey,
      xp: xp ?? 0,
      level: level ?? 1,
      completed_challenges: typeof completedChallenges === "string" ? completedChallenges : JSON.stringify(completedChallenges ?? []),
      language_xp: typeof languageXP === "string" ? languageXP : JSON.stringify(languageXP ?? {}),
      streak: streak ?? 3,
      badges: typeof badges === "string" ? badges : JSON.stringify(badges ?? []),
      history: typeof history === "string" ? history : JSON.stringify(history ?? []),
      github_username: githubUsername ?? null
    };
    await db.save();

    res.json({ success: true, message: "Estatísticas sincronizadas com sucesso!" });
  } catch (err: any) {
    console.error("Erro ao salvar estatísticas no DB:", err);
    res.status(500).json({ error: "Erro interno ao registrar estatísticas.", details: err.message });
  }
});

// GET all registered users for DuJao admin panel
app.get("/api/admin/users", async (req: express.Request, res: express.Response) => {
  try {
    if (!db) {
      return res.status(500).json({ error: "Banco de dados não inicializado." });
    }
    await db.load();
    const usersList = Object.values(db.data.users).map((user: any) => {
      const emailKey = user.email.toLowerCase().trim();
      const statsRow = db?.data.user_stats[emailKey] || null;

      let completedCount = 0;
      if (statsRow) {
        try {
          if (typeof statsRow.completed_challenges === "string") {
            completedCount = JSON.parse(statsRow.completed_challenges || "[]").length;
          } else if (Array.isArray(statsRow.completed_challenges)) {
            completedCount = statsRow.completed_challenges.length;
          }
        } catch (e) {
          completedCount = 0;
        }
      }

      return {
        username: user.username,
        email: user.email,
        whatsapp: user.whatsapp,
        github: user.github,
        password: user.password, // useful details for admin support
        xp: statsRow ? (statsRow.xp ?? 0) : 0,
        level: statsRow ? (statsRow.level ?? 1) : 1,
        completedCount,
        streak: statsRow ? (statsRow.streak ?? 0) : 0
      };
    });

    res.json({
      success: true,
      users: usersList
    });
  } catch (err: any) {
    console.error("Erro ao coletar usuários para o Admin:", err);
    res.status(500).json({ error: "Erro ao carregar dados dos usuários.", details: err.message });
  }
});

// POST to sync GitHub profile & public packages count
app.post("/api/github/sync", async (req: express.Request, res: express.Response) => {
  try {
    if (!db) {
      return res.status(500).json({ error: "Banco de dados SQLite não inicializado." });
    }
    const { username } = req.body;
    if (!username) {
      return res.status(400).json({ error: "Nome do usuário do GitHub é obrigatório." });
    }

    const githubUrl = `https://api.github.com/users/${username}`;
    console.log(`Buscando dados do GitHub para ${username} em ${githubUrl}...`);
    
    const githubRes = await fetch(githubUrl, {
      headers: {
        "User-Agent": "codex-arena-agent"
      }
    });

    if (!githubRes.ok) {
      if (githubRes.status === 404) {
        return res.status(404).json({ error: "Usuário do GitHub não encontrado. Verifique a grafia." });
      }
      return res.status(500).json({ error: "Limite de requisições excedido ou erro na API do GitHub. Tente novamente mais tarde." });
    }

    const data: any = await githubRes.json();
    const repoCount = data.public_repos ?? 0;
    const name = data.name || username;
    const avatarUrl = data.avatar_url || "";
    const syncedAt = new Date().toISOString();

    // Save to github_sync table
    await db.run(`
      INSERT INTO github_sync (username, repo_count, name, avatar_url, synced_at)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(username) DO UPDATE SET
        repo_count = excluded.repo_count,
        name = excluded.name,
        avatar_url = excluded.avatar_url,
        synced_at = excluded.synced_at
    `, [username, repoCount, name, avatarUrl, syncedAt]);

    // Update active user_stats with this GitHub username too
    await db.run(`
      UPDATE user_stats
      SET github_username = ?
      WHERE id = 'default'
    `, [username]);

    res.json({
      success: true,
      githubProfile: {
        username,
        repoCount,
        name,
        avatarUrl,
        syncedAt
      },
      message: `GitHub sincronizado! Encontrados ${repoCount} projetos públicos.`
    });
  } catch (err: any) {
    console.error("Erro na sincronização do GitHub:", err);
    res.status(500).json({ error: "Erro na sincronização.", details: err.message });
  }
});

// PYTHON BEGINNER LEETCODE PLATFORM ENDPOINTS
const pythonChallengesList = [
  {
    id: 1,
    titulo: "Soma Repetida",
    descricao: "Crie uma função 'soma_repetida(numero, vezes)' que multiplica um número por uma quantidade usando apenas soma em um loop.",
    funcao: "soma_repetida",
    exemplos: [
      { input: "soma_repetida(5, 3)", output: "15" },
      { input: "soma_repetida(2, 4)", output: "8" }
    ],
    testes: [
      { input: [5, 3], output: 15 },
      { input: [2, 4], output: 8 },
      { input: [10, 0], output: 0 },
      { input: [4, 1], output: 4 }
    ],
    dica: "Você pode criar uma variável acumuladora iniciada com 0, e em seguida utilizar um loop 'for' para somar o 'numero' repetidas vezes (que corresponde a 'vezes').",
    initialCode: "def soma_repetida(numero, vezes):\n    # Escreva sua lógica de soma acumulada em um loop aqui\n    pass",
    xpReward: 100
  },
  {
    id: 2,
    titulo: "Número Par",
    descricao: "Escreva uma função 'eh_par(n)' que determine se um número inteiro fornecido 'n' é par ou não. Retorne True se for par, e False caso contrário.",
    funcao: "eh_par",
    exemplos: [
      { input: "eh_par(4)", output: "True" },
      { input: "eh_par(7)", output: "False" }
    ],
    testes: [
      { input: [4], output: true },
      { input: [7], output: false },
      { input: [0], output: true },
      { input: [-2], output: true }
    ],
    dica: "Lembre que um número é par quando o resto da sua divisão por 2 é igual a zero. Em Python, use o operador de módulo '%' (Ex: n % 2 == 0).",
    initialCode: "def eh_par(n):\n    # Retorne True se n for par, ou False se for ímpar\n    pass",
    xpReward: 100
  },
  {
    id: 3,
    titulo: "Inverter String",
    descricao: "Crie uma função 'inverter_texto(texto)' que receba uma string qualquer e retorne essa mesma string invertida, de trás para frente.",
    funcao: "inverter_texto",
    exemplos: [
      { input: "inverter_texto('python')", output: "'nohtyp'" },
      { input: "inverter_texto('codex')", output: "'xedoc'" }
    ],
    testes: [
      { input: ["python"], output: "nohtyp" },
      { input: ["codex"], output: "xedoc" },
      { input: ["abc"], output: "cba" },
      { input: [""], output: "" }
    ],
    dica: "Em Python, você pode inverter strings usando fatiamento simples (slice) de forma rápida: texto[::-1]. Ou usar uma estrutura de repetição invertida.",
    initialCode: "def inverter_texto(texto):\n    # Retorne o texto invertido\n    pass",
    xpReward: 120
  },
  {
    id: 4,
    titulo: "Fatorial Simples",
    descricao: "Crie uma função 'fatorial(n)' que calcule e retorne o fatorial de um número inteiro não negativo (n!). Relembre que fatorial(0) é 1.",
    funcao: "fatorial",
    exemplos: [
      { input: "fatorial(5)", output: "120" },
      { input: "fatorial(3)", output: "6" }
    ],
    testes: [
      { input: [5], output: 120 },
      { input: [3], output: 6 },
      { input: [0], output: 1 },
      { input: [1], output: 1 }
    ],
    dica: "Você pode utilizar uma variável 'resultado = 1' e multiplicá-la por todos os números inteiros de 1 até n usando um loop.",
    initialCode: "def fatorial(n):\n    # Calcule o fatorial n!\n    pass",
    xpReward: 150
  },
  {
    id: 5,
    titulo: "Maior de Três",
    descricao: "Escreva uma função 'maior_numero(a, b, c)' que receba três números e determine qual deles é o maior, retornando-o.",
    funcao: "maior_numero",
    exemplos: [
      { input: "maior_numero(10, 15, 8)", output: "15" },
      { input: "maior_numero(-3, -1, -5)", output: "-1" }
    ],
    testes: [
      { input: [10, 15, 8], output: 15 },
      { input: [-3, -1, -5], output: -1 },
      { input: [100, 100, 50], output: 100 },
      { input: [1, 2, 3], output: 3 }
    ],
    dica: "Você pode usar condicionais 'if' e 'elif' para comparar os três valores, ou a função nativa do Python 'max(a, b, c)' que resolve diretamente.",
    initialCode: "def maior_numero(a, b, c):\n    # Retorne o maior entre a, b e c\n    pass",
    xpReward: 130
  },
  {
    id: 10,
    titulo: "Saudação Personalizada",
    descricao: "Crie uma função 'saudacao_personalizada(nome, idade)' que receba um nome (string) e uma idade (inteiro), e retorne uma string exatamente no formato 'Olá, seu nome é [nome] e você tem [idade] anos.'",
    funcao: "saudacao_personalizada",
    exemplos: [
      { input: "saudacao_personalizada('Layon', 26)", output: "'Olá, seu nome é Layon e você tem 26 anos.'" }
    ],
    testes: [
      { input: ["Layon", 26], output: "Olá, seu nome é Layon e você tem 26 anos." },
      { input: ["Douglas", 30], output: "Olá, seu nome é Douglas e você tem 30 anos." }
    ],
    dica: "Utilize f-string do Python: f'Olá, seu nome é {nome} e você tem {idade} anos.'",
    initialCode: "def saudacao_personalizada(nome, idade):\n    # Escreva sua lógica retornando a saudação aqui\n    pass",
    xpReward: 100
  },
  {
    id: 11,
    titulo: "Classificar Idade",
    descricao: "Crie uma função 'classificar_idade(idade)' que classifique uma idade em: 'Criança' (menor que 12 anos), 'Adolescente' (de 12 a 17 anos) e 'Adulto' (18 anos ou mais).",
    funcao: "classificar_idade",
    exemplos: [
      { input: "classificar_idade(15)", output: "'Adolescente'" },
      { input: "classificar_idade(22)", output: "'Adulto'" }
    ],
    testes: [
      { input: [15], output: "Adolescente" },
      { input: [22], output: "Adulto" },
      { input: [8], output: "Criança" },
      { input: [12], output: "Adolescente" },
      { input: [17], output: "Adolescente" },
      { input: [18], output: "Adulto" }
    ],
    dica: "Use condicionais if, elif e else com as faixas de valores solicitadas.",
    initialCode: "def classificar_idade(idade):\n    # Retorne 'Criança', 'Adolescente' ou 'Adulto' de acordo com a idade\n    pass",
    xpReward: 100
  },
  {
    id: 12,
    titulo: "Soma de Pares",
    descricao: "Construa uma função 'soma_pares(limite)' que calcule e retorne a soma de todos os números pares inteiros positivos de 1 até 'limite' (inclusive) utilizando um loop.",
    funcao: "soma_pares",
    exemplos: [
      { input: "soma_pares(6)", output: "12" },
      { input: "soma_pares(3)", output: "2" }
    ],
    testes: [
      { input: [6], output: 12 },
      { input: [3], output: 2 },
      { input: [10], output: 30 },
      { input: [1], output: 0 }
    ],
    dica: "Inicie um acumulador em 0, faça um loop de 1 até limite+1 e verifique se o número % 2 == 0.",
    initialCode: "def soma_pares(limite):\n    # Calcule a soma de todos os pares positivos de 1 até limite usando loop\n    pass",
    xpReward: 120
  },
  {
    id: 13,
    titulo: "Estatísticas de Notas",
    descricao: "Construa uma função 'estatisticas_notas(notas)' que receba uma lista de números e retorne um dicionário contendo três chaves: 'media' (média das notas), 'maior' (maior nota) e 'menor' (menor nota).",
    funcao: "estatisticas_notas",
    exemplos: [
      { input: "estatisticas_notas([10, 8, 6])", output: "{'media': 8.0, 'maior': 10, 'menor': 6}" }
    ],
    testes: [
      { input: [[10, 8, 6]], output: { "media": 8.0, "maior": 10, "menor": 6 } },
      { input: [[5, 5, 5]], output: { "media": 5.0, "maior": 5, "menor": 5 } },
      { input: [[7, 9]], output: { "media": 8.0, "maior": 9, "menor": 7 } }
    ],
    dica: "Use sum(notas)/len(notas) para a média, max(notas) para o maior, e min(notas) para o menor valor.",
    initialCode: "def estatisticas_notas(notas):\n    # Retorne um dicionário com chaves 'media', 'maior' e 'menor'\n    pass",
    xpReward: 130
  },
  {
    id: 14,
    titulo: "Filtrar Palavras",
    descricao: "Escreva uma função 'filtrar_palavras(lista_palavras, caractere)' que filtre uma lista de strings, retornando apenas as palavras que iniciam com o caractere especificado (independente de maiúscula ou minúscula).",
    funcao: "filtrar_palavras",
    exemplos: [
      { input: "filtrar_palavras(['Layon', 'Python', 'Lógica'], 'L')", output: "['Layon', 'Lógica']" }
    ],
    testes: [
      { input: [["Layon", "Python", "Lógica", "Arena"], "L"], output: ["Layon", "Lógica"] },
      { input: [["python", "pizzaria", "SaaS", "prompt"], "p"], output: ["python", "pizzaria", "prompt"] },
      { input: [["ab", "cd", "EF"], "z"], output: [] }
    ],
    dica: "Use o método '.lower()' ou '.startswith()' para garantir buscas sem distinção de caixa alta/baixa.",
    initialCode: "def filtrar_palavras(lista_palavras, caractere):\n    # Retorne uma nova lista apenas com as palavras iniciadas por caractere\n    pass",
    xpReward: 140
  },
  {
    id: 15,
    titulo: "Simulador de Conta Bancária",
    descricao: "Implemente um simulador de movimentação bancária criando uma função 'testar_conta(titular, saldo, valor_saque)'. A sua lógica deve instanciar uma classe 'ContaBancaria' com atributos 'titular' e 'saldo', realizar um depósito de R$ 50 através de um método 'depositar(valor)', realizar um saque do valor_saque através do método 'sacar(valor)', e retornar o saldo final restante.",
    funcao: "testar_conta",
    exemplos: [
      { input: "testar_conta('Layon', 100, 30)", output: "120" }
    ],
    testes: [
      { input: ["Layon", 100, 30], output: 120 },
      { input: ["Jose", 200, 250], output: 0 },
      { input: ["Ana", 50, 0], output: 100 }
    ],
    dica: "Crie a classe 'ContaBancaria' com o método '__init__', depois defina 'depositar' e 'sacar'. Na função 'testar_conta', crie o objeto, chame os métodos e retorne o saldo.",
    initialCode: "class ContaBancaria:\n    def __init__(self, titular, saldo):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        self.saldo += valor\n\n    def sacar(self, valor):\n        if self.saldo >= valor:\n            self.saldo -= valor\n        else:\n            self.saldo = 0\n        return self.saldo\n\ndef testar_conta(titular, saldo, valor_saque):\n    # Instancie ContaBancaria, deposite 50, saque valor_saque e retorne o saldo\n    pass",
    xpReward: 150
  },
  {
    id: 16,
    titulo: "Classificar Lead CRM",
    descricao: "Escreva uma função 'classificar_lead(dados_lead)' que receba um dicionário representando as interações de um cliente em potencial no seu mini-SaaS: {'nome': string, 'interacoes': inteiro, 'mrr_potencial': real}. Se o lead tiver MAIS de 5 interações E mrr_potencial maior ou igual a 297, retorne 'HIGH_PRIORITY'. Caso contrário, retorne 'STANDARD'.",
    funcao: "classificar_lead",
    exemplos: [
      { input: "classificar_lead({'nome': 'Pizzaria', 'interacoes': 6, 'mrr_potencial': 297})", output: "'HIGH_PRIORITY'" }
    ],
    testes: [
      { input: [{ "nome": "Pizzaria X", "interacoes": 6, "mrr_potencial": 297 }], output: "HIGH_PRIORITY" },
      { input: [{ "nome": "Clínica Y", "interacoes": 3, "mrr_potencial": 500 }], output: "STANDARD" },
      { input: [{ "nome": "Barbearia Z", "interacoes": 10, "mrr_potencial": 150 }], output: "STANDARD" }
    ],
    dica: "Acesse os valores das chaves 'interacoes' e 'mrr_potencial' no dicionário e use 'and' no seu if.",
    initialCode: "def classificar_lead(dados_lead):\n    # Retorne 'HIGH_PRIORITY' ou 'STANDARD' com base nas interações e mrr_potencial\n    pass",
    xpReward: 150
  }
];

// Helper to handle requests under both Flask paths and express paths
const handleGetDesafios = async (req: express.Request, res: express.Response) => {
  try {
    const formatted = pythonChallengesList.map(ch => ({
      id: ch.id,
      titulo: ch.titulo,
      descricao: ch.descricao,
      funcao: ch.funcao,
      exemplos: ch.exemplos,
      testes: ch.testes
    }));
    return res.json(formatted);
  } catch (e: any) {
    return res.status(500).json({ error: e.message });
  }
};

const handleGetDesafioById = async (req: express.Request, res: express.Response) => {
  try {
    const id = parseInt(req.params.id);
    const found = pythonChallengesList.find(ch => ch.id === id);
    if (!found) {
      return res.status(404).json({ error: "Desafio não encontrado." });
    }
    return res.json({
      id: found.id,
      titulo: found.titulo,
      descricao: found.descricao,
      funcao: found.funcao,
      exemplos: found.exemplos,
      testes: found.testes
    });
  } catch (e: any) {
    return res.status(500).json({ error: e.message });
  }
};

const handleValidarCodigo = async (req: express.Request, res: express.Response) => {
  try {
    const { code, challenge_id, email } = req.body;
    const challengeId = parseInt(challenge_id);
    
    if (!code || isNaN(challengeId)) {
      return res.status(400).json({ success: false, message: "Código e ID do desafio são obrigatórios." });
    }

    // 1. Security Check
    const forbidden = ["import ", "open(", "exec(", "eval(", "subprocess", "os.", "sys."];
    for (const keyword of forbidden) {
      if (code.includes(keyword)) {
        return res.json({
          success: false,
          message: `Erro de Segurança: O uso da palavra-chave '${keyword}' é restrito nesta plataforma por motivos de segurança.`
        });
      }
    }

    const challenge = pythonChallengesList.find(ch => ch.id === challengeId);
    if (!challenge) {
      return res.status(404).json({ success: false, message: "Desafio inválido." });
    }

    const uniqueId = Date.now() + "_" + Math.floor(Math.random() * 1000);
    const tempFile = path.join(process.cwd(), `temp_run_validator_${uniqueId}.py`);

    // Injected test runner script
    const testRunner = `
import json

${code}

testes_dados = ${JSON.stringify(challenge.testes)}
resultados = []

for idx, t in enumerate(testes_dados):
    try:
        func_name = "${challenge.funcao}"
        if func_name not in globals():
            raise Exception(f"A função '{func_name}' não foi encontrada no seu código.")
            
        func = globals()[func_name]
        inputs = t["input"]
        expected = t["output"]
        
        if isinstance(inputs, list):
            actual = func(*inputs)
        else:
            actual = func(inputs)
            
        passed = (actual == expected)
        resultados.append({
            "idx": idx,
            "input": str(inputs),
            "expected": str(expected),
            "actual": str(actual),
            "passed": passed
        })
    except Exception as err:
        resultados.append({
            "idx": idx,
            "input": str(t["input"]),
            "expected": str(t["output"]),
            "error": str(err),
            "passed": False
        })
        
print("__VALIDATION_JSON__" + json.dumps(resultados) + "__VALIDATION_JSON__")
`;

    fs.writeFileSync(tempFile, testRunner, "utf-8");

    exec(`python3 ${tempFile}`, { timeout: 3500 }, async (error, stdout, stderr) => {
      // clean up
      try {
        if (fs.existsSync(tempFile)) {
          fs.unlinkSync(tempFile);
        }
      } catch (ex) {}

      if (error && error.killed) {
        return res.json({
          success: false,
          message: "Tempo Limite de Execução Excedido (3s). Certifique-se de não haver loops infinitos."
        });
      }

      if (stderr && !stdout.includes("__VALIDATION_JSON__")) {
        return res.json({
          success: false,
          message: `Erro de Compilação/Sintaxe em Python:\n${stderr}`
        });
      }

      let results: any[] = [];
      const jsonRegex = /__VALIDATION_JSON__(.*?)__VALIDATION_JSON__/;
      const match = stdout.match(jsonRegex);
      if (match && match[1]) {
        try {
          results = JSON.parse(match[1]);
        } catch (ex) {}
      }

      const allPassed = results.length > 0 && results.every(r => r.passed);

      const successMsgs = ["Boa! Você acertou!", "Excelente trabalho, algoritmo perfeito!", "Fantástico! Solução homologada!"];
      const failureMsgs = ["Revise sua lógica", "Quase lá! Leia as dicas e revise o comportamento com os inputs.", "Alguns casos de teste falharam. Dê mais uma olhada."];
      const randomMsg = allPassed 
        ? successMsgs[Math.floor(Math.random() * successMsgs.length)]
        : failureMsgs[Math.floor(Math.random() * failureMsgs.length)];

      // database progression updates if email is provided
      if (allPassed && email && db) {
        const emailKey = email.toLowerCase().trim();
        await db.load();
        
        let statsRow = db.data.user_stats[emailKey];
        if (statsRow) {
          let completed: string[] = [];
          try {
            completed = typeof statsRow.completed_challenges === "string" 
              ? JSON.parse(statsRow.completed_challenges || "[]") 
              : (statsRow.completed_challenges || []);
          } catch(e) {
            completed = [];
          }

          const chalKey = `python-leetcode-${challengeId}`;
          if (!completed.includes(chalKey)) {
            completed.push(chalKey);
            statsRow.completed_challenges = JSON.stringify(completed);
            statsRow.xp = (statsRow.xp ?? 0) + challenge.xpReward;
            
            // update language_xp
            try {
              const langXp = typeof statsRow.language_xp === "string"
                ? JSON.parse(statsRow.language_xp)
                : (statsRow.language_xp || {});
              langXp.python = (langXp.python || 0) + challenge.xpReward;
              statsRow.language_xp = JSON.stringify(langXp);
            } catch (ex) {}

            await db.save();
          }
        }
      }

      return res.json({
        success: allPassed,
        message: randomMsg,
        results: results,
        stderr: stderr
      });
    });

  } catch (e: any) {
    console.error("Validation error:", e);
    return res.status(500).json({ success: false, message: e.message });
  }
};

// Bind direct Flask required routes
app.get("/desafios", handleGetDesafios);
app.get("/desafio/:id", handleGetDesafioById);
app.post("/validar", handleValidarCodigo);

// Bind duplicate express prefixes for safety
app.get("/api/desafios", handleGetDesafios);
app.get("/api/desafio/:id", handleGetDesafioById);
app.post("/api/validar", handleValidarCodigo);

// ====== SEO & SITEMAP / ROBOTS ENDPOINTS ======
app.get("/sitemap.xml", (req: express.Request, res: express.Response) => {
  res.header("Content-Type", "application/xml");
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://estrutura-ensino.vercel.app/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://estrutura-ensino.vercel.app/desafios</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://estrutura-ensino.vercel.app/ranking</loc>
    <changefreq>daily</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>`);
});

app.get("/robots.txt", (req: express.Request, res: express.Response) => {
  res.header("Content-Type", "text/plain");
  res.send(`User-agent: *
Allow: /

Sitemap: https://estrutura-ensino.vercel.app/sitemap.xml`);
});

// Vite middleware for development, static assets for production
async function startServer() {
  await initDb();
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
