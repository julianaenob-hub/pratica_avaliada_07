# 🚀 Tech Nexus — Landing Page

Landing Page institucional desenvolvida como parte da **Prática Avaliada 07**, com o objetivo de aplicar conceitos de desenvolvimento web moderno, componentização, responsividade e navegação em uma **Single Page Application (SPA)**.

O projeto apresenta uma interface institucional para uma startup fictícia de tecnologia, com páginas de **Início, Sobre e Contato**, além de um formulário funcional para envio de mensagens.

## 🖥️ Demonstração


🔗 **Repositório:** [GitHub](https://github.com/julianaenob-hub/Pratica_avaliada_07.git)

---

## ✨ Funcionalidades

* 🏠 Página inicial com apresentação da startup
* 👩‍💻 Página institucional "Sobre"
* 📩 Página de contato com formulário funcional
* 🧭 Navbar fixa para facilitar a navegação
* 🔗 Navegação entre páginas utilizando React Router
* 📱 Layout totalmente responsivo
* 🖥️ Compatibilidade com diferentes tamanhos de tela
* 🦶 Footer reutilizável em todas as páginas
* ⚡ Navegação SPA sem recarregamento completo da página
* 📬 Integração do formulário com o **FormSubmit**

---

## 🛠️ Tecnologias utilizadas

| Tecnologia           | Utilização                                            |
| -------------------- | ----------------------------------------------------- |
| **React**            | Construção da interface                               |
| **TypeScript**       | Tipagem estática e maior segurança no desenvolvimento |
| **Tailwind CSS v4**  | Estilização e responsividade                          |
| **React Router DOM** | Gerenciamento das rotas                               |
| **Phosphor Icons**   | Ícones da interface                                   |
| **Vite**             | Ambiente de desenvolvimento e build                   |
| **FormSubmit**       | Envio do formulário de contato                        |

---

## 📂 Estrutura do projeto

```text
pratica_avaliada_07/
│
├── public/
│
├── src/
│   ├── assets/
│   │   └── imagens e arquivos estáticos
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   └── Footer/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Sobre/
│   │   └── Contato/
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── package.json
├── vite.config.ts
└── README.md
```

A estrutura foi organizada buscando manter **separação de responsabilidades**, facilitar a manutenção e permitir a reutilização dos componentes.

---

## 🚀 Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/julianaenob-hub/Pratica_avaliada_07.git
```

### 2. Acesse a pasta do projeto

```bash
cd pratica_avaliada_07
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute o projeto

```bash
npm run dev
```

### 5. Acesse no navegador

Após iniciar o servidor, o Vite exibirá o endereço local no terminal. Normalmente:

```text
http://localhost:5173
```

---

## 📱 Responsividade

A aplicação foi desenvolvida pensando em diferentes dispositivos, adaptando sua estrutura e seus elementos para:

* 📱 Smartphones
* 📲 Tablets
* 💻 Notebooks
* 🖥️ Desktops

O objetivo é proporcionar uma experiência consistente independentemente do tamanho da tela.

---

## 🧩 Componentização

Um dos principais conceitos aplicados no projeto foi a **componentização**.

Elementos que aparecem em diferentes páginas, como a **Navbar** e o **Footer**, foram desenvolvidos como componentes reutilizáveis.

Essa abordagem ajuda a:

* Evitar repetição de código;
* Facilitar futuras alterações;
* Melhorar a organização do projeto;
* Tornar a aplicação mais escalável.

---

## 🧭 Rotas da aplicação

A aplicação utiliza **React Router DOM** para controlar a navegação entre as páginas.

| Rota       | Página  |
| ---------- | ------- |
| `/`        | Home    |
| `/sobre`   | Sobre   |
| `/contato` | Contato |

A navegação acontece de forma dinâmica, mantendo o comportamento de uma **Single Page Application (SPA)**.

---

## 📩 Formulário de contato

O formulário da página de contato utiliza o **FormSubmit** para realizar o envio das mensagens sem a necessidade de desenvolver um backend próprio para essa funcionalidade.

---

## 🎯 Objetivos da atividade

A Prática Avaliada 07 teve como principais objetivos:

* Desenvolver uma aplicação utilizando React;
* Aplicar TypeScript em um projeto frontend;
* Utilizar Tailwind CSS para estilização;
* Trabalhar com componentes reutilizáveis;
* Implementar navegação com React Router;
* Criar uma interface responsiva;
* Organizar corretamente a estrutura de um projeto React;
* Integrar um serviço externo para o formulário de contato.

---

## 👩‍💻 Desenvolvido por

**Juliana Vitoria**

Estudante de Engenharia de Software e desenvolvedora em formação, com foco em desenvolvimento de aplicações e tecnologias backend.

🔗 **GitHub:** (https://github.com/julianaenob-hub/)

---

## 📚 Projeto acadêmico

Projeto desenvolvido para fins **educacionais**, como parte da **Prática Avaliada 07**.

⭐ Se este projeto foi útil ou interessante para você, fique à vontade para explorar o repositório!
