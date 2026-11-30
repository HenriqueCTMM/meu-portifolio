# Henrique Mamprim — Portfolio

Portfólio bilíngue: **Full-Stack Software Engineer | Cloud & DevOps**.

Angular 21 LTS, Angular Material e Tailwind CSS 4. O build gera HTML estático para inglês e português. A hospedagem não exige um servidor Node.js.

## Desenvolvimento

Requisitos: Node.js 24 LTS (ou 22.12+) e npm.

```sh
npm ci
npm start
```

Abra `http://localhost:4200`. A entrada padrão é `/en`; português está em `/pt-br`. As chamadas de contato levam à seção `#contact` no idioma atual.

Angular 21 LTS foi escolhido por ser compatível com o Node.js 24.11 presente no ambiente original. Angular e Material permanecem na mesma versão principal.

## Personalizar o conteúdo

- `src/app/content/profile.ts`: nome, título profissional, GitHub, LinkedIn e e-mail opcional.
- `src/app/content/copy.ts`: textos completos em inglês e português.
- `src/app/content/projects.ts`: destaques, catálogo, descrições, tecnologias e links públicos.
- `site.config.json`: endereço público padrão, usado no SEO e na geração dos arquivos estáticos.
- `src/styles.scss`: tema Material, cores e estilos compartilhados.

O LinkedIn é o canal principal de contato, com GitHub como link complementar. O e-mail só aparece se `profile.email` receber um endereço real; não há placeholders de contato nem formulário de envio.

Os três destaques são InduXdata, Email Campaign Manager e Reservaê. As prévias são **interfaces ilustrativas**, criadas para o portfólio; não são capturas dos sistemas internos. O código profissional e os dados reais não fazem parte deste repositório. O laboratório SearXNG descreve uma configuração do projeto de terceiros, com atribuição explícita. O pipeline CNPJ não integra a seleção autoral.

Projetos com frontend/backend e diferentes versões foram agrupados por produto. Artefatos de scans, diretórios vazios, arquivos ZIP não examinados e documentos de planejamento não são apresentados como aplicações entregues.

O catálogo **Todos os projetos** reúne os dez projetos, incluindo os três destaques, e permite filtrar a lista completa por tipo de solução: **aplicações web**, **sites e CMS**, **aplicações desktop**, **dados e automação** e **infraestrutura**. Nos cards, o título aparece primeiro, a categoria é representada por um ícone com nome acessível traduzido e as tecnologias aparecem como chips diretamente no card. CityCorp e BVMI ficam em sites e CMS, com seus temas WordPress próprios; o BVMI também inclui o desenvolvimento de um plugin de sitemap de notícias.

Os destaques apresentam seus backends na área **Backend e APIs**, acessível a partir de cada card. Em `projects.ts`, o campo opcional `backend` guarda a descrição e as tecnologias dessa área. Os backends do InduXdata e do Email Campaign Manager têm código profissional privado. O card do Reservaê apresenta a versão original com Firebase; a área de backend mostra a versão atual com API própria em Express e MySQL.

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

O resultado fica em `dist/henrique-portfolio/browser/`. O pós-build gera `sitemap.xml`, `robots.txt`, `404.html`, `.nojekyll` e uma imagem PNG para compartilhamento. A variável `SITE_URL` pode substituir o endereço padrão; o build Pages usa o caminho dessa URL no `base href`, nos metadados e no sitemap.

## Verificações

```sh
npm run typecheck
npx playwright install chromium
npm test
```

`npm test` gera o build Pages e testa o resultado estático real, com o subdiretório de publicação. A suíte cobre desktop e mobile em Chromium, navegação, idiomas, persistência de tema, filtros, teclado, contato, armazenamento indisponível, HTML sem JavaScript, metadados, ausência das antigas páginas de currículo e verificações automatizadas de acessibilidade com axe. Testes automatizados não substituem uma avaliação manual completa de acessibilidade.

Para executar um arquivo de testes após gerar o build:

```sh
npx playwright test e2e/portfolio.spec.ts
```

Os relatórios e screenshots de verificação ficam em `playwright-report/` e `test-results/`, ignorados pelo Git.

## Publicação no GitHub Pages

O workflow `.github/workflows/pages.yml` verifica o código, constrói o site, executa os testes e publica na branch padrão. Pull requests executam as verificações.

1. Conecte este projeto ao repositório público desejado no GitHub.
2. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**.
3. Envie os arquivos para a branch padrão (`master` ou `main`).
4. Acompanhe o workflow na aba **Actions** e abra a URL exibida na etapa de publicação.

O workflow calcula automaticamente `https://<proprietário>.github.io/<repositório>/`. Para domínio próprio ou um repositório `<usuário>.github.io`, configure a variável de repositório **`SITE_URL`** com a URL pública completa; configure também o domínio na seção Pages, quando aplicável. Atualize `site.config.json` para manter os builds locais alinhados.

Nenhum token pessoal é necessário no workflow: a publicação usa as permissões do `GITHUB_TOKEN`.
