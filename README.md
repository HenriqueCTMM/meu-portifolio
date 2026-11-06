# Henrique Mamprim — Portfolio

Portfólio e currículo bilíngues: **Full-Stack Software Engineer | Cloud & DevOps**.

Angular 21 LTS, Angular Material e Tailwind CSS 4. O build gera HTML estático para inglês e português, incluindo o currículo. A hospedagem não exige um servidor Node.js.

## Desenvolvimento

Requisitos: Node.js 24 LTS (ou 22.12+) e npm.

```sh
npm ci
npm start
```

Abra `http://localhost:4200`. A entrada padrão é `/en`; português está em `/pt-br`. Os currículos ficam em `/en/resume` e `/pt-br/resume`.

Angular 21 LTS foi escolhido por ser compatível com o Node.js 24.11 presente no ambiente original. Angular e Material permanecem na mesma versão principal.

## Personalizar o conteúdo

| Arquivo                       | Conteúdo                                                                            |
| ----------------------------- | ----------------------------------------------------------------------------------- |
| `src/app/content/profile.ts`  | Nome, GitHub, e-mail e LinkedIn. Preencha os campos `null` para ativar os contatos. |
| `src/app/content/copy.ts`     | Textos completos em inglês e português.                                             |
| `src/app/content/projects.ts` | Destaques, catálogo, descrições, tecnologias e links públicos.                      |
| `site.config.json`            | Endereço público padrão, usado no SEO e na geração dos arquivos estáticos.          |
| `src/styles.scss`             | Tema Material, cores, estilos compartilhados e impressão.                           |

E-mail e LinkedIn começam como placeholders não clicáveis. Não há formulário que simule envio de mensagens.

Os três destaques são InduXdata CRM, Email Campaign Manager e Reservaê. As prévias são **interfaces ilustrativas**, criadas para o portfólio; não são capturas dos sistemas internos. O código profissional e os dados reais não fazem parte deste repositório. O laboratório SearXNG descreve uma configuração do projeto de terceiros, com atribuição explícita. O pipeline CNPJ não integra a seleção autoral.

Projetos com frontend/backend e diferentes versões foram agrupados por produto. Artefatos de scans, diretórios vazios, arquivos ZIP não examinados e documentos de planejamento não são apresentados como aplicações entregues.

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

`npm test` gera o build Pages e testa o resultado estático real, com o subdiretório de publicação. A suíte cobre desktop e mobile em Chromium, navegação, idiomas, persistência de tema, filtros, teclado, impressão/PDF, armazenamento indisponível, HTML sem JavaScript, metadados e verificações automatizadas de acessibilidade com axe. Testes automatizados não substituem uma avaliação manual completa de acessibilidade.

Para executar um arquivo de testes após gerar o build:

```sh
npx playwright test e2e/portfolio.spec.ts
```

Os relatórios, screenshots e PDFs de verificação ficam em `playwright-report/` e `test-results/`, ignorados pelo Git.

## Publicação no GitHub Pages

O workflow `.github/workflows/pages.yml` verifica o código, constrói o site, executa os testes e publica na branch padrão. Pull requests executam as verificações.

1. Conecte este projeto ao repositório público desejado no GitHub.
2. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**.
3. Envie os arquivos para a branch padrão (`master` ou `main`).
4. Acompanhe o workflow na aba **Actions** e abra a URL exibida na etapa de publicação.

O workflow calcula automaticamente `https://<proprietário>.github.io/<repositório>/`. Para domínio próprio ou um repositório `<usuário>.github.io`, configure a variável de repositório **`SITE_URL`** com a URL pública completa; configure também o domínio na seção Pages, quando aplicável. Atualize `site.config.json` para manter os builds locais alinhados.

Nenhum token pessoal é necessário no workflow: a publicação usa as permissões do `GITHUB_TOKEN`.

## Currículo

Abra o currículo no idioma desejado e use **Print / Save as PDF** ou **Imprimir / Salvar em PDF**. O layout de impressão usa fundo branco, inclusive quando o site está no tema escuro. Experiência, competências e projetos reutilizam a mesma fonte de conteúdo do portfólio.
