# Ernesto Costa — Portfólio

Portfólio pessoal construído como uma SPA (Single Page Application) estática.

**Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion.

Não há backend nem banco de dados — todo o conteúdo é estático e definido em
código. Veja [`src/data/profile.ts`](src/data/profile.ts) para editar as
informações pessoais (veja a seção "Onde editar" abaixo).

## Onde editar as informações pessoais

Tudo o que aparece no site está centralizado em **`src/data/profile.ts`**:

- Nome, cargo, frases do efeito de digitação do Hero
- Bio e estatísticas da seção "Sobre"
- Stack tecnológica
- Projetos (título, descrição, tecnologias, links de GitHub/demo)
- Experiência profissional
- Certificações
- Estatísticas/linguagens do GitHub
- Links de contato (email, GitHub, LinkedIn, WhatsApp)
- Textos de SEO (title/description)

Edite os valores nesse arquivo e o site inteiro é atualizado — não é
necessário tocar nos componentes em `src/components/portfolio`.

> Observação: o `index.html` também tem `<title>` e `<meta>` de SEO fixos
> (porque é um SPA estático, sem servidor). Se mudar o título/descrição em
> `profile.ts`, replique a mudança em `index.html` também.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build    # gera a pasta dist/ (também roda checagem de TypeScript)
npm run preview  # serve o build de produção localmente, em http://localhost:4173
```

## Lint e formatação

```bash
npm run lint
npm run format
```

## Docker

```bash
docker compose up -d --build
```

O site fica disponível em `http://SEU_SERVIDOR:8095`.

Para mudar a porta exposta, edite o `docker-compose.yml` (lado esquerdo do
mapeamento `"8095:80"`).

Build/serve manual sem compose:

```bash
docker build -t ernesto-costa-portfolio .
docker run -d -p 8095:80 --name ernesto-costa-portfolio ernesto-costa-portfolio
```
