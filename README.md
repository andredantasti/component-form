# Component Form

> Um componente simples e reutilizável para validação de formulários usando HTML, CSS e JavaScript puro.

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

![Projeto](images/gifform.gif)

---

## 📌 Sobre o Projeto

O **Component Form** é um pequeno módulo focado em validação de formulários sem dependências externas.  
Ele oferece:

- Validação de **email**
- Validação de **senha** com regras de segurança
- Validação de **confirmação de senha**
- Exibição visual de sucesso e erro
- Limpeza automática do formulário somente quando **tudo estiver válido**

Esse componente é ideal para estudos, projetos pequenos, páginas estáticas ou qualquer caso em que você precise de um formulário simples e funcional.

---

## 🚀 Funcionalidades

- 🔹 Verificação de email com regex  
- 🔹 Verificação de senha:
  - mínimo de 8 caracteres
  - letra maiúscula
  - letra minúscula
  - número
  - caractere especial
- 🔹 Confirmação de senha igual
- 🔹 Estilização automática com classes:  
  - `.error`  
  - `.success`
- 🔹 Mensagens de erro personalizáveis
- 🔹 Formulário só é limpo quando **todos os campos estão válidos**

---

## 📂 Estrutura do Projeto

component-form/
├── css/
│ └── style.css
├── js/
│ └── form.js
├── images/
├── index.html
└── README.md

yaml
Copiar código

---

## 📝 Como Usar

### 1. Clone o repositório:

```bash
git clone https://github.com/andredantasti/component-form.git
2. Inclua os arquivos no seu HTML:
html
Copiar código
<link rel="stylesheet" href="css/style.css">
<script src="js/form.js" defer></script>
3. Use a estrutura básica:
html
Copiar código
<form id="form">
  <div>
    <label>Email</label>
    <input type="email" id="email">
    <p id="emailMsg" class="error-msg"></p>
  </div>

  <div>
    <label>Senha</label>
    <input type="password" id="password">
    <p id="passwordMsg" class="error-msg"></p>
  </div>

  <div>
    <label>Confirmar Senha</label>
    <input type="password" id="confirm">
    <p id="confirmMsg" class="error-msg"></p>
  </div>

  <button type="submit">Enviar</button>
</form>
🧠 Lógica de Validação (resumo)
O JavaScript do projeto faz:

validações individuais

exibe mensagens

adiciona classes de erro/sucesso

bloqueia o envio se algo estiver errado

limpa somente quando tudo está certo

📬 Envio de Dados
Se quiser enviar para uma API, você pode modificar no submit:

js
Copiar código
await fetch("/api/form", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(dados)
});
🤝 Como Contribuir
Faça um Fork

Crie uma branch:

bash
Copiar código
git checkout -b feature/minha-feature
Commit:

bash
Copiar código
git commit -m "Minha nova feature"
Envie:

bash
Copiar código
git push origin feature/minha-feature
Abra um Pull Request

Contribuições, sugestões e melhorias são totalmente bem-vindas!

📜 Licença
Distribuído sob a licença MIT.
Você pode usar, modificar e distribuir como quiser.

⭐ Agradecimento
Se esse componente te ajudou, considere deixar uma ⭐ no repositório!
Isso me incentiva a continuar atualizando e criando novos componentes.

yaml
Copiar código
