# Estado do projeto — Logica Code (site institucional)

> Arquivo de passagem entre IAs e sessões. Leia antes de mexer no projeto e atualize ao terminar.
> Última atualização: 23/12/2026 — Claude

## O que é
Site institucional da Logica Code (logicacode.com.br): sites, sistemas e automação residencial. Página estática com formulário de contato.

## Onde está cada peça
| Peça | Onde | Observação |
|---|---|---|
| Código (fonte oficial) | GitHub `jean-c-ribeiro/meu-site`, branch `main` | Espelho exato do que está no ar + mudanças aprovadas. Toda mudança entra por PR. |
| Site no ar | https://logicacode.com.br | Hospedado na Cloudflare. Publicação manual pelo painel da Cloudflare (subir a pasta inteira, não só um arquivo). |
| Pacote para publicar | `logicacode-site.zip` | Mesmos arquivos da raiz deste repositório que são servidos (ver "Arquivos do site"). |
| Formulário | Formspree, formulário `xqpbqaby` | Entrega em dev.logicacode@gmail.com. Testado em 22/12/2026: funcionando. |
| Visitas | Cloudflare Web Analytics | Ativo para logicacode.com.br. |

## Arquivos do site
- `index.html` — página principal (imagens embutidas em base64).
- `404.html` — página de "não encontrada".
- `fliperama-de-ideias.html`, `software-saas.html`, `automacao-social.html` — demos de portfólio.
- `assets/` — logo, imagem de compartilhamento, prévias, `contato-v2.js` (envio do formulário) e `contato-demonstracoes.css`.
- `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `robots.txt`, `sitemap.xml`.
- `_redirects` — regras da Cloudflare: `/logo.png` → `/assets/logica-code-logo.png`; `/portfolio` e `/portfolio.html` → `/`.

Arquivos que NÃO fazem parte do site publicado: `README.md`, `LICENSE`, `ESTADO.md`, `AGENTS.md`, `CNAME`, `.nojekyll`.

## Situação atual
- Site no ar funcionando, certificado HTTPS válido (redes corporativas podem bloquear com erro de certificado; não é problema do site).
- Até 22/12/2026 este repositório estava desatualizado (versão antiga de 12/12, com outro visual e outro formulário). Em 23/12/2026 ele foi reconstruído a partir dos arquivos servidos em produção. A versão antiga continua no histórico do git.

## Pendências
1. Publicar na Cloudflare a versão deste repositório (título e descrição novos) — Jean faz pelo painel.
2. Links do rodapé (ícones de redes sociais) ainda apontam para `#` — fica para quando criar as redes.
3. WhatsApp e redes sociais — planejado para 2027.
4. Textos do corpo ainda citam automação industrial (card "Automação e controle", bloco "Automação industrial e integração tecnológica", "Indústria e automação", "Indústrias"). Jean decidiu em 22/12 focar em automação residencial, mas recusou em 23/12 a proposta visual de troca; definir com ele antes de mexer.
5. O botão "Demo de automação" abre `automacao-social` (modelo de automação para redes sociais), não automação residencial.

## Histórico de mudanças
- 23/12/2026 — Título da página e do compartilhamento: "Logica Code | Criação de sites e sistemas". Descrição (meta description, Open Graph e dados estruturados): "A Logica Code desenvolve sites, lojas virtuais, sistemas de gestão sob medida e automação residencial." Corpo da página sem alteração.
- 23/12/2026 — Repositório passou a espelhar o site em produção; arquivos antigos (assets/index-*, fonts/, fundo.mp4, portfolio.html, reference/) removidos da `main`.

## Decisões recentes
- 23/12/2026: aplicar só título e descrição; propostas de 22/12 (trocar foto do hero, ilustrações de casa inteligente, card "Casa inteligente", animações mais rápidas, ajuste do hero no celular) foram recusadas.
- 22/12/2026: automação industrial sai do escopo de serviços; foco em automação residencial.
- 22/12/2026: manter Formspree no formulário (site estático não precisa de Supabase).
- 22/12/2026: WhatsApp e redes sociais ficam para 2027; links do rodapé arrumados depois.

## Regras para quem for trabalhar aqui
- Seguir AGENTS.md.
- Nunca versionar senhas reais, chaves secretas ou strings de conexão.
- Não fazer deploy sem pedido do Jean. Validar decisões de conteúdo e visual com ele antes de aplicar.
