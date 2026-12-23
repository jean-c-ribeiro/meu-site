# AGENTS.md — Logica Code (site institucional)

Antes de começar, leia `ESTADO.md`. Ao terminar, atualize-o no mesmo PR.

- Este repositório é a fonte oficial do site logicacode.com.br. Os arquivos publicados ficam em `site/` (ver lista em `ESTADO.md`); o resto não é publicado.
- Toda mudança entra por branch + PR para `main`, com o `ESTADO.md` atualizado (histórico de mudanças e pendências).
- Publicação: automática. Todo merge na `main` publica em logicacode.com.br (Cloudflare Pages `logica-code-site`). Portanto, merge na `main` só com aprovação do Jean; use o link de prévia que o Cloudflare gera no PR para ele validar. Não publicar arquivos à mão no painel.
- Validar com o Jean decisões de texto, visual e fluxo antes de implementar.
- Nunca versionar senhas, chaves secretas ou `.env`.
- Responder e documentar em português.
