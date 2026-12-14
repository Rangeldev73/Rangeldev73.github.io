# rangeldev73.github.io

[🇺🇸 English](README.md)

Código-fonte do meu portfólio pessoal: **https://rangeldev73.github.io**

Feito com [Astro](https://astro.build) e TypeScript, publicado no GitHub Pages pelo GitHub Actions a cada push na `main`. O site é bilíngue: inglês em `/` e português em `/pt/`.

## Rodando localmente

Precisa do Node.js 22.12 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # checagem de tipos + build estático em dist/
```

## Adicionando um projeto novo

Cada projeto é um arquivo YAML em `src/content/projects/`. Crie um arquivo novo (o nome do arquivo vira o id do projeto) seguindo este formato:

```yaml
title: Meu Projeto Novo
featured: true        # true = card em destaque, false = lista "Mais projetos"
order: 60             # números menores aparecem primeiro (de 10 em 10 sobra espaço)
summary:
  en: One or two sentences about what it does.
  pt: Uma ou duas frases sobre o que ele faz.
highlights:
  en:
    - Most interesting technical point
  pt:
    - Ponto técnico mais interessante
stack: [Java 21, Spring Boot, PostgreSQL]
repos:
  - label: GitHub
    url: https://github.com/Rangeldev73/meu-projeto-novo
demo: https://demo-opcional.exemplo.com   # opcional
```

O schema fica em `src/content.config.ts`. Se faltar um campo ou o tipo estiver errado, o `npm run build` falha e diz qual é.

## Estrutura

```
src/
├── assets/             imagens otimizadas no build (foto de perfil)
├── content/projects/   um arquivo YAML por projeto
├── content.config.ts   schema da collection de projetos
├── data/profile.ts     dados pessoais, texto "sobre", tecnologias, formação
├── i18n/ui.ts          textos da interface em inglês e português
├── components/         um componente por seção da página
├── layouts/            layout HTML base
├── pages/              rotas: index.astro (/) e pt/index.astro (/pt/)
└── styles/global.css   cores, fontes e classes compartilhadas
```
