# Documentação do Portfólio

Este documento explica a estrutura de pastas e arquivos do seu portfólio criado com React e Vite. Entender essa estrutura vai te ajudar a fazer manutenções futuras, como adicionar novos projetos, trocar imagens ou alterar textos.

## Estrutura Principal

```text
/home/luana/Documentos/portifolio/
├── public/
│   └── images/
├── src/
│   ├── components/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

---

## O que cada pasta e arquivo faz?

### 📁 `public/`
Esta pasta serve para armazenar **arquivos estáticos** que não precisam ser processados pelo React. 
- Tudo que você coloca aqui pode ser acessado diretamente através da URL principal do site (ex: `/images/minha-foto.png`).
- **`public/images/`**: É aqui que você deve colocar todas as imagens dos seus projetos (ex: `taskforge.png`, `starwars.png`, etc). Quando for usar no código, basta apontar para `/images/nome-do-arquivo.png`.

### 📁 `src/` (Source)
É o coração do seu site. Aqui fica todo o código fonte (JavaScript/React e CSS) que faz a página funcionar.

#### 📁 `src/components/`
Aqui estão as "peças de montar" (componentes) do seu site. Cada parte visual do site foi dividida em um arquivo `.jsx` e um arquivo `.css` próprio para facilitar a organização:
- **`Navbar.jsx / Navbar.css`**: A barra de navegação no topo da página.
- **`Hero.jsx / Hero.css`**: A primeira seção do site com o seu nome, título principal e as "bolhas" roxas e rosas animadas ao fundo.
- **`About.jsx / About.css`**: A seção "Sobre mim", com os textos sobre sua jornada como desenvolvedora iniciante.
- **`Stack.jsx / Stack.css`**: A seção "Linguagens dominantes" com as categorias de Front-end, Back-end, etc.
- **`Projects.jsx / Projects.css`**: A seção "Projetos Pessoais". É neste arquivo que você tem uma lista (Array) onde pode facilmente adicionar novos projetos copiando a estrutura existente.
- **`Services.jsx / Services.css`**: Os serviços que você oferece (Full Stack e APIs).
- **`Contact.jsx / Contact.css`**: A seção de contato com o formulário que envia e-mails, suas redes sociais e o rodapé do site.

#### 📄 `src/App.jsx`
É o componente "Pai". O papel dele é importar todos os componentes menores da pasta `components/` e empilhá-los na ordem correta para formar a página inteira.

#### 📄 `src/main.jsx`
É o arquivo que inicializa o React. Ele pega o `App.jsx` e o "injeta" dentro do arquivo `index.html` para que o navegador possa renderizar a tela.

#### 📄 `src/index.css`
Este arquivo contém as regras de estilo globais de todo o site. É aqui que definimos:
- As **variáveis de cor** (`--color-primary`, `--bg-primary`, etc) - se um dia você quiser mudar a cor de roxo para azul, é só mudar as variáveis aqui.
- Fontes globais (`Inter` e `Outfit`).
- Classes utilitárias compartilhadas, como o efeito `.glass` (glassmorphism) usado nos cartões.

### 📄 Arquivos de Configuração
- **`index.html`**: O esqueleto da página web. É a primeira coisa que o navegador carrega.
- **`package.json`**: Lista todas as bibliotecas e ferramentas que o seu projeto usa (ex: React, Lucide Icons, React-Icons, Vite).
- **`vite.config.js`**: Configurações do Vite (o empacotador que faz o servidor local rodar tão rápido).
