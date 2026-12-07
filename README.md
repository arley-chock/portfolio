# Portfólio · Arley do Nascimento

Portfólio pessoal publicado em **[itsarley.vercel.app](https://itsarley.vercel.app)**. Site estático em HTML, CSS e JavaScript puro, sem build.

## Seções

- **Início:** apresentação, destaque para o lançamento mais recente e links rápidos
- **Sobre:** quem sou, formação e stack (front-end, back-end, bancos de dados, cloud e ferramentas)
- **O que faço:** áreas de atuação
- **Experiência e formação:** linha do tempo com estágios e graduação
- **Projetos:** The Darkness Hour em destaque e grade com os demais projetos
- **Atividade no GitHub:** gráfico de contribuições com Pac-Man (gerado pelo workflow do [perfil](https://github.com/arley-chock/arley-chock)) e números ao vivo da API do GitHub
- **Contato:** e-mail e redes sociais
- **404:** página de erro própria, no clima de The Darkness Hour

## Recursos

- Tema claro e escuro, que segue o sistema e lembra a escolha do visitante
- Layout responsivo com menu mobile acessível
- Animações de entrada que respeitam `prefers-reduced-motion`
- Meta tags de SEO e Open Graph, com card de compartilhamento próprio (`assets/og-image.png`)
- Números do GitHub em cache por 6 horas, para respeitar o limite da API

## Deploy

O projeto `portfolio-6kby` na Vercel está ligado a este repositório: cada push na `main` publica em produção em [itsarley.vercel.app](https://itsarley.vercel.app), e outras branches geram previews.

## Estrutura

```
portfolio/
├── assets/
│   ├── projects/   # capturas e banners dos projetos
│   ├── stack/      # ícones da stack (skillicons.dev)
│   └── ...         # avatar, logo e demais imagens
├── css/
│   └── style.css   # tokens de cor no :root, tema escuro em [data-theme="dark"]
├── scripts/
│   └── index.js    # tema, menu mobile, link ativo, animações e texto digitado
├── 404.html
├── index.html
└── README.md
```

## Como rodar

Abra o `index.html` no navegador ou sirva a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
```

## Personalização

- **Cores:** variáveis no topo de `css/style.css` (`--primary`, `--accent` etc.)
- **Projetos:** cada card é um `<li class="project-card">` em `index.html`
- **Frases do hero:** array `phrases` em `scripts/index.js`

## Tecnologias

HTML5, CSS3 (custom properties, grid), JavaScript (ES6+), Font Awesome e Google Fonts (DM Sans e Fira Code).

## Licença

MIT
