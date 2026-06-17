import os
import sys
import json
import sqlite3
import subprocess
import tempfile
from flask import Flask, request, jsonify, render_code, render_template, send_from_directory

app = Flask(__name__)
PORT = 3000
DATABASE = "database.db"

def init_db():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    
    # 1. Tabela desafios
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS desafios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        descricao TEXT NOT NULL,
        funcao TEXT NOT NULL,
        dados_json TEXT NOT NULL
    )
    """)
    
    # 2. Tabela usuarios
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        senha TEXT NOT NULL
    )
    """)
    
    # 3. Tabela progresso
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS progresso (
        user_id INTEGER,
        desafio_id INTEGER,
        concluido INTEGER DEFAULT 0,
        FOREIGN KEY(user_id) REFERENCES usuarios(id),
        FOREIGN KEY(desafio_id) REFERENCES desafios(id),
        PRIMARY KEY (user_id, desafio_id)
    )
    """)
    
    # Seed de Desafios em Python para Iniciantes
    cursor.execute("SELECT COUNT(*) FROM desafios")
    if cursor.fetchone()[0] == 0:
        challenges_seed = [
            {
                "id": 1,
                "titulo": "Soma Repetida",
                "descricao": "Crie uma função 'soma_repetida(numero, vezes)' que multiplica um número por uma quantidade usando apenas soma em um loop.",
                "funcao": "soma_repetida",
                "exemplos": [
                    {"input": "soma_repetida(5, 3)", "output": "15"},
                    {"input": "soma_repetida(2, 4)", "output": "8"}
                ],
                "testes": [
                    {"input": [5, 3], "output": 15},
                    {"input": [2, 4], "output": 8},
                    {"input": [10, 0], "output": 0},
                    {"input": [4, 1], "output": 4}
                ]
            },
            {
                "id": 2,
                "titulo": "Número Par",
                "descricao": "Escreva uma função 'eh_par(n)' que determine se um número inteiro fornecido 'n' é par ou não. Retorne True se for par, e False caso contrário.",
                "funcao": "eh_par",
                "exemplos": [
                    {"input": "eh_par(4)", "output": "True"},
                    {"input": "eh_par(7)", "output": "False"}
                ],
                "testes": [
                    {"input": [4], "output": True},
                    {"input": [7], "output": False},
                    {"input": [0], "output": True},
                    {"input": [-2], "output": True}
                ]
            },
            {
                "id": 3,
                "titulo": "Inverter String",
                "descricao": "Crie uma função 'inverter_texto(texto)' que receba uma string qualquer e retorne essa mesma string invertida, de trás para frente.",
                "funcao": "inverter_texto",
                "exemplos": [
                    {"input": "inverter_texto('python')", "output": "'nohtyp'"},
                    {"input": "inverter_texto('codex')", "output": "'xedoc'"}
                ],
                "testes": [
                    {"input": ["python"], "output": "nohtyp"},
                    {"input": ["codex"], "output": "xedoc"},
                    {"input": ["abc"], "output": "cba"},
                    {"input": [""], "output": ""}
                ]
            },
            {
                "id": 4,
                "titulo": "Fatorial Simples",
                "descricao": "Crie uma função 'fatorial(n)' que calcule e retorne o fatorial de um número inteiro não negativo (n!). Relembre que fatorial(0) é 1.",
                "funcao": "fatorial",
                "exemplos": [
                    {"input": "fatorial(5)", "output": "120"},
                    {"input": "fatorial(3)", "output": "6"}
                ],
                "testes": [
                    {"input": [5], "output": 120},
                    {"input": [3], "output": 6},
                    {"input": [0], "output": 1},
                    {"input": [1], "output": 1}
                ]
            },
            {
                "id": 5,
                "titulo": "Maior de Três",
                "descricao": "Escreva uma função 'maior_numero(a, b, c)' que receba três números e determine qual deles é o maior, retornando-o.",
                "funcao": "maior_numero",
                "exemplos": [
                    {"input": "maior_numero(10, 15, 8)", "output": "15"},
                    {"input": "maior_numero(-3, -1, -5)", "output": "-1"}
                ],
                "testes": [
                    {"input": [10, 15, 8], "output": 15},
                    {"input": [-3, -1, -5], "output": -1},
                    {"input": [100, 100, 50], "output": 100},
                    {"input": [1, 2, 3], "output": 3}
                ]
            }
        ]
        
        for ch in challenges_seed:
            dados_json = json.dumps({
                "exemplos": ch["exemplos"],
                "testes": ch["testes"]
            }, ensure_ascii=False)
            cursor.execute("""
            INSERT INTO desafios (id, titulo, descricao, funcao, dados_json)
            VALUES (?, ?, ?, ?, ?)
            """, (ch["id"], ch["titulo"], ch["descricao"], ch["funcao"], dados_json))
            
        # Seed de usuário Administrador
        cursor.execute("INSERT OR IGNORE INTO usuarios (id, nome, email, senha) VALUES (1, 'DuJao', 'dujao', '30031936')")
        
        conn.commit()
    conn.close()

# Rota 1: Listar Desafios
@app.route("/desafios", methods=["GET"])
def get_desafios():
    try:
        conn = sqlite3.connect(DATABASE)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT id, titulo, descricao, funcao, dados_json FROM desafios")
        rows = cursor.fetchall()
        
        challenges = []
        for r in rows:
            details = json.loads(r["dados_json"])
            challenges.append({
                "id": r["id"],
                "titulo": r["titulo"],
                "descricao": r["descricao"],
                "funcao": r["funcao"],
                "exemplos": details.get("exemplos", []),
                "testes": details.get("testes", [])
            })
        conn.close()
        return jsonify(challenges)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Rota 2: Detalhar Desafio específico
@app.route("/desafio/<int:challenge_id>", methods=["GET"])
def get_desafio(challenge_id):
    try:
        conn = sqlite3.connect(DATABASE)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT id, titulo, descricao, funcao, dados_json FROM desafios WHERE id = ?", (challenge_id,))
        row = cursor.fetchone()
        conn.close()
        
        if not row:
            return jsonify({"error": "Desafio não encontrado."}), 404
            
        details = json.loads(row["dados_json"])
        return jsonify({
            "id": row["id"],
            "titulo": row["titulo"],
            "descricao": row["descricao"],
            "funcao": row["funcao"],
            "exemplos": details.get("exemplos", []),
            "testes": details.get("testes", [])
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Rota 3: Validar código Python submetido com segurança
@app.route("/validar", methods=["POST"])
def validar_codigo():
    try:
        data = request.json or {}
        code = data.get("code")
        challenge_id = data.get("challenge_id")
        
        if not code or not challenge_id:
            return jsonify({"success": False, "message": "Código e ID do desafio são obrigatórios."}), 400
            
        # 1. Filtros de Segurança
        forbidden_keywords = ["import ", "open(", "exec(", "eval(", "subprocess", "os.", "sys."]
        for word in forbidden_keywords:
            if word in code:
                return jsonify({
                    "success": False,
                    "message": f"Erro de Segurança: O uso da palavra-chave '{word}' é restrito nesta plataforma.",
                    "results": []
                })
                
        # Obter desafio do BD
        conn = sqlite3.connect(DATABASE)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT funcao, dados_json FROM desafios WHERE id = ?", (challenge_id,))
        row = cursor.fetchone()
        conn.close()
        
        if not row:
            return jsonify({"success": False, "message": "Desafio inválido."}), 404
            
        funcao_nome = row["funcao"]
        details = json.loads(row["dados_json"])
        testes = details.get("testes", [])
        
        # 2. Criar script temporário para avaliação isolada
        runner_code = f"""
import json

{code}

# Test runner script
testes = {testes}
resultados = []

for idx, t in enumerate(testes):
    try:
        if "{funcao_nome}" not in globals():
            raise NameError("A funcao '{funcao_nome}' nao foi definida no seu codigo.")
            
        func = globals()["{funcao_nome}"]
        inputs = t["input"]
        expected = t["output"]
        
        if isinstance(inputs, list):
            actual = func(*inputs)
        else:
            actual = func(inputs)
            
        passed = (actual == expected)
        resultados.append({{
            "idx": idx,
            "input": str(inputs),
            "expected": str(expected),
            "actual": str(actual),
            "passed": passed
        }})
    except Exception as err:
        resultados.append({{
            "idx": idx,
            "input": str(t["input"]),
            "expected": str(t["output"]),
            "error": str(err),
            "passed": False
        }})

print("__VALIDATION_JSON__" + json.dumps(resultados) + "__VALIDATION_JSON__")
"""
        
        # Escrever script em arquivo temporário e rodar com limite de tempo
        temp_dir = tempfile.gettempdir()
        temp_file_path = os.path.join(temp_dir, f"sandbox_run_{challenge_id}.py")
        
        with open(temp_file_path, "w", encoding="utf-8") as f:
            f.write(runner_code)
            
        try:
            res = subprocess.run(
                [sys.executable or "python3", temp_file_path],
                capture_output=True,
                text=True,
                timeout=3.0
            )
            stdout, stderr = res.stdout, res.stderr
        except subprocess.TimeoutExpired:
            return jsonify({
                "success": False,
                "message": "Tempo Limite Excedido (3 segundos). Seu código provocou um loop infinito ou é muito pesado."
            })
        finally:
            if os.path.exists(temp_file_path):
                os.remove(temp_file_path)
                
        # Parse result
        if stderr and "__VALIDATION_JSON__" not in stdout:
            return jsonify({
                "success": False,
                "message": f"Erro de compilação/sintaxe em Python:\n{stderr}",
                "results": []
            })
            
        results = []
        if "__VALIDATION_JSON__" in stdout:
            try:
                parts = stdout.split("__VALIDATION_JSON__")
                results_str = parts[1]
                results = json.loads(results_str)
            except Exception:
                pass
                
        all_passed = len(results) > 0 and all(r.get("passed", False) for r in results)
        
        mensagens_sucesso = ["Boa! Você acertou!", "Excelente solução!", "Sensacional, algoritmo aprovado!"]
        mensagens_falha = ["Revise sua lógica", "Quase lá, dê uma olhada nos casos de teste falhos.", "Ainda existem falhas nos resultados esperados."]
        
        import random
        mensagem_feedback = random.choice(mensagens_sucesso) if all_passed else random.choice(mensagens_falha)
        
        return jsonify({
            "success": all_passed,
            "message": mensagem_feedback,
            "results": results,
            "stdout": stdout.replace("__VALIDATION_JSON__" + json.dumps(results) + "__VALIDATION_JSON__", "").strip(),
            "stderr": stderr
        })
        
    except Exception as e:
        return jsonify({"success": False, "message": f"Erro interno do servidor: {str(e)}"}), 500

if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", port=PORT, debug=True)
