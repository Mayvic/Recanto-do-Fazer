# Recanto do Fazer — site institucional

Site estático em Vue 3 + TypeScript + Vite, com rotas pré-renderizadas via vite-ssg. Não precisa de backend.

## Desenvolvimento

- Instale dependências: `npm install`
- Inicie o servidor local: `npm run dev`
- Gere a versão de produção: `npm run build`
- Visualize a versão gerada: `npm run preview`

## SEO e publicação

Copie `.env.example` para `.env` e defina `SITE_URL` e `VITE_SITE_URL` como a origem pública real do site, sem barra no final. O build usa esses valores para incluir canonicals, `sitemap.xml` e a referência ao sitemap em `robots.txt`. Sem o domínio final, a geração do sitemap é omitida de propósito para não publicar URLs inventadas.

O build pré-renderiza as rotas `/`, `/pedagogia-waldorf`, `/turmas`, `/contraturno`, `/vivencia`, `/escola-associativa` e `/contato` em HTML para indexação. Os títulos e descrições são definidos por página.

## Fontes

### Backup: fontes anteriores à alteração

- Destaque e títulos: `Baloo 2` (pesos 500, 600, 700 e 800), carregada do Google Fonts.
- Texto corrido e controles: `Nunito` (pesos 400, 500, 600, 700 e 800), carregada do Google Fonts.

### Configuração atual

- Destaques, títulos e trechos enfatizados: `Antropos` (`antropos-freefont.ttf` em `src/assets/fonts/`), carregada localmente por `@font-face`.
- Texto corrido e controles: `Baar Metanoia`, com estilos Regular, Italic, Bold e Bold Italic em `src/assets/fonts/`.
- São usadas apenas duas famílias tipográficas: Antropos em todos os textos de destaque e Baar Metanoia nos textos corridos e controles.
- O arquivo fornecido identifica a fonte como Antropos Freefont, de Lutz Baar, e informa que não é para uso comercial. A escola confirmou que este site é estritamente não comercial; respeitar essa restrição ao reutilizar a fonte.
- A escola confirmou que possui autorização para incorporar a Baar Metanoia ao site.

## Informações a confirmar antes da publicação

- Substituir o link de busca do Google Maps em `src/data/contatos.ts` pela URL exata do lugar, caso a escola queira usar um link compartilhado específico.
- Trocar os espaços demonstrativos de depoimentos por relatos reais autorizados ou remover a seção.
- Confirmar a informação institucional “primeira e única Iniciativa Waldorf da Baixada Fluminense” antes de publicar.
