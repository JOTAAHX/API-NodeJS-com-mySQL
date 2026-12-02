# API REST de Usuários — Node.js + MySQL

**Aluno:** João Pedro Gonçalves dos Santos
**Turma:** 3°NDM 
**Disciplina:** Programação Web III (PW3)

Projeto de API REST com Node.js, Express e MySQL, utilizando SQL direto com `mysql2` e consultas parametrizadas (`?`) para evitar SQL Injection.

## Requisitos

- Node.js (versão LTS recomendada)
- MySQL Server
- npm

## Estrutura

```text
api-node-com-sql/
├── src/
│   ├── db.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── schema.sql
└── README.md
```

## 1. Criar o banco de dados

Abra o MySQL Workbench ou terminal do MySQL e execute o conteúdo do arquivo `schema.sql`. Ele cria o banco `api_usuarios`, a tabela `usuarios` e dois registros de exemplo.

## 2. Configurar variáveis de ambiente

Na pasta do projeto, crie uma cópia de `.env.example` com o nome `.env`:

```bash
# Windows PowerShell
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

Edite o arquivo `.env` e informe seu usuário e senha do MySQL. **Não envie o `.env` ao GitHub.**

## 3. Instalar dependências

```bash
npm install
```

## 4. Executar a API

```bash
npm start
```

O servidor ficará disponível em `http://localhost:3000`.

Para desenvolvimento com reinicialização automática:

```bash
npm run dev
```

## Rotas disponíveis

| Método | Rota | Descrição |
|---|---|---|
| GET | `/usuarios` | Lista todos os usuários |
| POST | `/usuarios` | Cria um usuário |
| PUT | `/usuarios/:id` | Atualiza um usuário pelo ID |
| DELETE | `/usuarios/:id` | Exclui um usuário pelo ID |

### Exemplo de POST /usuarios

Envie um JSON no corpo da requisição:

```json
{
  "nome": "Carlos Silva",
  "email": "carlos@example.com",
  "idade": 20
}
```

### Exemplo de PUT /usuarios/1

```json
{
  "nome": "Carlos Silva",
  "email": "carlos.novo@example.com",
  "idade": 21
}
```

## Testar

Use Postman, Insomnia ou extensão REST Client. Para listar, abra `http://localhost:3000/usuarios` no navegador.

## Segurança e tratamento de erros

- Todas as consultas com dados recebidos usam placeholders `?` e parâmetros separados.
- A API utiliza `try/catch` nas rotas.
- Retorna códigos HTTP como `200`, `201`, `400`, `404` e `500`.
- `.gitignore` exclui `node_modules/` e `.env`.

## Publicar no GitHub

Crie um repositório **público** com o padrão exigido pela atividade:

`nome-do-aluno-API-node-com-sql`

Depois, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Entrega: API REST Node.js e MySQL"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/nome-do-aluno-API-node-com-sql.git
git push -u origin main
```

Substitua `SEU-USUARIO` e o nome do repositório pelos dados reais. Envie o link do repositório no Microsoft Teams.
