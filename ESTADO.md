# Estado do projeto — Logica Code (site institucional)

> Arquivo de passagem entre IAs e sessões. Leia antes de mexer no projeto e atualize ao terminar.
> Última atualização: 24/12/2026 — Claude

## O que é
Site institucional da Logica Code (logicacode.com.br): sites, sistemas e automação residencial. Página estática com formulário de contato.

## Onde está cada peça
| Peça | Onde | Observação |
|---|---|---|
| Código (fonte oficial) | GitHub `jean-c-ribeiro/meu-site`, branch `main` | Os arquivos publicados ficam em `site/`. Toda mudança entra por PR. |
| Site no ar | https://logicacode.com.br e https://www.logicacode.com.br | Cloudflare Pages, projeto `logica-code-site` (https://logica-code-site.pages.dev), conectado ao GitHub `meu-site`, branch `main`, sem comando de build, pasta de saída `site`. **Todo merge na `main` publica sozinho.** Cada PR ganha um link de prévia. O projeto antigo `logica-code-previa` (envio manual) ficou sem domínio, só como reserva. |
| Publicação manual | não usar | A publicação é automática pelo GitHub. Não enviar arquivos à mão no painel. |
| Formulário | Formspree, formulário `xqpbqaby` | Entrega em dev.logicacode@gmail.com. Testado em 22/12/2026: funcionando. |
| Visitas | Cloudflare Web Analytics | Ativo para logicacode.com.br. |

## Arquivos do site (pasta `site/`)
- `index.html` — página principal (imagens embutidas em base64).
- `404.html` — página de "não encontrada".
- `fliperama-de-ideias.html`, `software-saas.html`, `automacao-social.html` — demos de portfólio.
- `assets/` — logo, imagem de compartilhamento, prévias, `contato-v2.js` (envio do formulário) e `contato-demonstracoes.css`; `menu-celular.css` e `menu-celular.js` (menu do topo em telas menores que 768px, só na `index.html`).
- `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `robots.txt`, `sitemap.xml`.
- `_redirects` — regras da Cloudflare: `/logo.png` → `/assets/logica-code-logo.png`; `/portfolio` e `/portfolio.html` → `/`.

Tudo fora de `site/` (README, LICENSE, ESTADO.md, AGENTS.md, CNAME, .nojekyll) não é publicado.

## Situação atual
- Site no ar funcionando, certificado HTTPS válido (redes corporativas podem bloquear com erro de certificado; não é problema do site).
- Até 22/12/2026 este repositório estava desatualizado (versão antiga de 12/12, com outro visual e outro formulário). Em 23/12/2026 ele foi reconstruído a partir dos arquivos servidos em produção. A versão antiga continua no histórico do git.

## Pendências
1. Confirmar que `www.logicacode.com.br` passou de "Verifying" para "Active" no painel (em 23/12 às 11h55 já respondia com a versão nova).
2. Links do rodapé (ícones de redes sociais) ainda apontam para `#` — fica para quando criar as redes.
3. WhatsApp e redes sociais — planejado para 2027.
4. Textos do corpo ainda citam automação industrial (card "Automação e controle", bloco "Automação industrial e integração tecnológica", "Indústria e automação", "Indústrias"). Jean decidiu em 22/12 focar em automação residencial, mas recusou em 23/12 a proposta visual de troca; definir com ele antes de mexer.
5. O botão "Demo de automação" abre `automacao-social` (modelo de automação para redes sociais), não automação residencial.

## Histórico de mudanças
- 24/12/2026 — Menu no celular na página principal: botão ao lado de "Contato" abre Soluções, Produtos, Serviços, Segmentos, Contato e "Comece seu projeto". Computador sem alteração.
- 23/12/2026 — Publicação automática ativa: projeto `logica-code-site` criado e conectado ao GitHub (app Cloudflare com acesso só ao `meu-site`); domínios movidos do `logica-code-previa` às ~11h45 (≈1 min de erro 522 na troca). Título e descrição novos no ar.
- 23/12/2026 — Incidente 2: novo envio do mesmo zip (deployment `31abb5c4`) às ~11h24 repetiu o problema (404 na raiz). Rollback para `659b4795` feito às 11h29. O zip `logicacode-site.zip` NÃO deve ser usado para publicar.
- 23/12/2026 — Arquivos do site movidos para a pasta `site/` (preparação para publicação automática pelo Cloudflare Pages).
- 23/12/2026 — Incidente: o envio manual de um zip com a pasta `logicacode-site/` dentro publicou o site numa subpasta; logicacode.com.br ficou com 404 das 10h42 às 10h49. Resolvido com rollback para o deployment `659b4795` (versão anterior, título antigo).
- 23/12/2026 — Título da página e do compartilhamento: "Logica Code | Criação de sites e sistemas". Descrição (meta description, Open Graph e dados estruturados): "A Logica Code desenvolve sites, lojas virtuais, sistemas de gestão sob medida e automação residencial." Corpo da página sem alteração.
- 23/12/2026 — Repositório passou a espelhar o site em produção; arquivos antigos (assets/index-*, fonts/, fundo.mp4, portfolio.html, reference/) removidos da `main`.

## Decisões recentes
- 24/12/2026: as demos ficam como estão, sem aviso de conteúdo fictício (Jean: são demos de demonstração).
- 23/12/2026: aplicar só título e descrição; propostas de 22/12 (trocar foto do hero, ilustrações de casa inteligente, card "Casa inteligente", animações mais rápidas, ajuste do hero no celular) foram recusadas.
- 22/12/2026: automação industrial sai do escopo de serviços; foco em automação residencial.
- 22/12/2026: manter Formspree no formulário (site estático não precisa de Supabase).
- 22/12/2026: WhatsApp e redes sociais ficam para 2027; links do rodapé arrumados depois.

## Regras para quem for trabalhar aqui
- Seguir AGENTS.md.
- Nunca versionar senhas reais, chaves secretas ou strings de conexão.
- Não fazer deploy sem pedido do Jean. Validar decisões de conteúdo e visual com ele antes de aplicar.
