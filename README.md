# 📘 API de Autenticação (Node.js + Express + Bcrypt)

Este projeto implementa um sistema simples de autenticação usando **Node.js**, **Express**, **bcrypt** e **MVC**.
O banco de dados utilizado é **em memória**, ou seja, os usuários ficam armazenados em um array dentro da aplicação.

---

# 🏗 Tecnologias usadas

* Node.js
* Express
* Bcrypt
* ES Modules
* MVC
* Banco em memória

---


# 📌 Rotas Disponíveis

---

## 📍 **POST '/auth/register'**

Rota responsável por cadastrar um novo usuário.

### ✅ **Body esperado (JSON)**

```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "123456"
}
```

### 🎯 **Resposta de sucesso (201)**

```json
{
  "message": "Usuário cadastrado com sucesso!"
}
```

### ❌ **Possíveis erros (400)**

#### • Email já cadastrado

```json
{
  "error": "Email já cadastrado."
}
```

---

## 📍 **POST '/auth/login'**

Rota responsável por autenticar um usuário.

### ✅ **Body esperado (JSON)**

```json
{
  "email": "joao@example.com",
  "password": "123456"
}
```

---

## 🎯 **Resposta de sucesso (200) — Login correto**

Se email e senha estiverem corretos:

```json
{
  "message": "Login realizado com sucesso!",
  "user": {
    "id": "c31df596-cc16-4e45-a7df-5d4585962b92",
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "$2b$11$..."
  }
}
```

⚠️ Observação: Nesta minha aplicação, que usa banco em memoria, a senha criptografada também é retornada mas em um sistema real, isso deve ser removido.

---

## ❌ **Resposta com erro — Email não encontrado (400)**

```json
{
  "error": "Usuário não encontrado."
}
```

---

## ❌ **Resposta com erro — Senha incorreta (400)**

```json
{
  "error": "Senha incorreta."
}
```

---

# ▶️ Como rodar o projeto

### Baixe as dependencias do projeto rodando no seu terminal:

```bash
npm install
```
### Rode o projeto no seu terminal, com o comando:

```bash
npm run dev
```
