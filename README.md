# Henrique Mamprim — Portfolio

Portfólio bilíngue: **Full-Stack Software Engineer | Cloud & DevOps**.

Angular 21 LTS, Angular Material e Tailwind CSS 4. O build gera uma página estática do portfólio por idioma (`/en/` e `/pt-br/`). Os projetos são apresentados nessas páginas, nos destaques, no catálogo filtrável e na seção **Backend e APIs**. A hospedagem não exige um servidor Node.js.

## Desenvolvimento

Requisitos: Node.js 24.x (ou 22.x a partir da versão 22.12) e npm.

```sh
npm ci
npm start
```

Abra `http://localhost:4200`. A entrada padrão é `/en`; português está em `/pt-br`. As chamadas de contato levam à seção `#contact` no idioma atual.

Angular 21 LTS foi escolhido por ser compatível com o Node.js 24.11 presente no ambiente original. Angular e Material permanecem na mesma versão principal.

## Personalizar o conteúdo

- `src/app/content/profile.ts`: nome, título profissional, GitHub, LinkedIn e e-mail opcional.
- `src/app/content/copy.ts`: textos da interface em inglês e português.
- `src/app/content/experience.ts`: cargos, períodos e responsabilidades da seção Experiência.
- `src/app/content/projects.ts`: destaques, catálogo, descrições, tecnologias e links públicos.
- `site.config.json`: endereço público padrão, usado no SEO e na geração dos arquivos estáticos.
- `src/styles.scss`: tema Material, cores e estilos compartilhados.

O LinkedIn é o canal principal de contato, com GitHub como link complementar. O e-mail só aparece se `profile.email` receber um endereço real; não há placeholders de contato nem formulário de envio.

A seção **Experiência** apresenta os três cargos na CityCorp exibidos no LinkedIn: Senior Full Stack Software Engineer, Full Stack Software Engineer e Junior Developer. Os títulos seguem o perfil, e os períodos e as responsabilidades são exibidos no idioma do portfólio.

Os três destaques são InduXdata, Email Campaign Manager e Reservaê. As prévias são **interfaces ilustrativas**, criadas para o portfólio; não são capturas dos sistemas internos. O código profissional e os dados reais não fazem parte deste repositório. O laboratório SearXNG descreve uma configuração do projeto de terceiros, com atribuição explícita. O pipeline CNPJ não integra a seleção autoral.

Projetos com frontend/backend e diferentes versões foram agrupados por produto. Artefatos de scans, diretórios vazios, arquivos ZIP não examinados e documentos de planejamento não são apresentados como aplicações entregues.

O catálogo **Todos os projetos** reúne os dez projetos, incluindo os três destaques, e permite filtrar a lista completa por tipo de solução: **aplicações web**, **sites e CMS**, **aplicações desktop**, **dados e automação** e **infraestrutura**. Nos cards, o título aparece primeiro, a categoria é representada por um ícone com nome acessível traduzido e as tecnologias aparecem como chips diretamente no card. CityCorp e BVMI ficam em sites e CMS, com seus temas WordPress próprios; o BVMI também inclui o desenvolvimento de um plugin de sitemap de notícias.

Os destaques apresentam seus backends na área **Backend e APIs**, acessível a partir de cada card. Em `projects.ts`, o campo opcional `backend` guarda a descrição e as tecnologias dessa área. Os backends do InduXdata e do Email Campaign Manager têm código profissional privado. O card do Reservaê apresenta a versão original com Firebase; a área de backend mostra a versão atual, em que o Express serve as páginas EJS e a API própria, com sessões compartilhadas e dados no MySQL.

O campo `sources` contém os links públicos dos cards: os frontends do Email Campaign Manager e do Roteirum, a versão atual do Reservaê e os repositórios do Futures Grid Analyzer e do ZenCodeERP.

O InduXdata é voltado ao mercado industrial brasileiro. O campo opcional `backend.integrations` contém o resumo bilíngue sobre suas integrações para consulta e enriquecimento de dados empresariais.

## Build e prévia

```sh
# Build para hospedagem na raiz
npm run build
npm run preview

# Build com o subdiretório configurado para GitHub Pages
npm run build:pages
npm run preview -- --base /meu-portifolio/
```

A prévia usa a porta `4173`. No segundo caso, abra `http://127.0.0.1:4173/meu-portifolio/`.

O resultado fica em `dist/henrique-portfolio/browser/`. O pós-build gera `sitemap.xml`, `robots.txt`, `404.html`, `.nojekyll` e uma imagem PNG para compartilhamento. O sitemap lista apenas `/en/` e `/pt-br/`. A variável `SITE_URL` pode substituir o endereço público usado nos metadados e no sitemap. No build Pages, o caminho dessa URL também define o `base href`.

## Verificações

```sh
npm run typecheck
npx playwright install chromium
npm test
```

`npm test` gera o build Pages e testa o resultado estático real, com o subdiretório de publicação. A suíte roda em Chromium no desktop e no mobile e cobre navegação, idiomas, tema, filtros, links dos projetos, seção Experiência, teclado, contato e armazenamento indisponível. Também verifica HTML sem JavaScript, metadados, respostas 404 nas antigas URLs de currículo e de detalhes dos projetos, e acessibilidade com axe. Testes automatizados não substituem uma avaliação manual completa de acessibilidade.

Para executar um arquivo de testes após gerar o build:

```sh
npx playwright test e2e/portfolio.spec.ts
```

Os relatórios e screenshots de verificação ficam em `playwright-report/` e `test-results/`, ignorados pelo Git.

## Publicação no GitHub Pages

O workflow `.github/workflows/pages.yml` dispara em pushes para `main` e `master`, em pull requests para essas branches e por execução manual. A publicação só ocorre em execuções na branch padrão do repositório, após o build e os testes.

1. Conecte este projeto ao repositório público desejado no GitHub.
2. Em **Settings → Pages → Build and deployment → Source**, selecione **GitHub Actions**.
3. Para publicar automaticamente a cada push, defina `main` ou `master` como branch padrão e envie o código para ela. Para publicar manualmente, abra **Actions → Check and publish portfolio → Run workflow** e selecione a branch padrão, seja qual for o nome.
4. Abra a URL exibida no job **deploy** após a publicação. Para `HenriqueCTMM/meu-portifolio`, o endereço configurado é `https://henriquectmm.github.io/meu-portifolio/`.

O workflow calcula automaticamente `https://<proprietário>.github.io/<repositório>/`. Para domínio próprio ou um repositório `<usuário>.github.io`, configure a variável de repositório **`SITE_URL`** com a URL pública completa; configure também o domínio na seção Pages, quando aplicável. Atualize `site.config.json` para manter os builds locais alinhados.

Nenhum token pessoal é necessário no workflow: a publicação usa as permissões do `GITHUB_TOKEN`.
