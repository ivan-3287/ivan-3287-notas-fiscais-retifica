# Notas Fiscais - Retifica — Frente PWA (Vercel)

## Links
- PWA (produção, pública): https://notas-fiscais-retifica-ivan-6a46.vercel.app
- Também: https://notas-fiscais-retifica.vercel.app
- Projeto Vercel: `notas-fiscais-retifica` (id prj_FwGTAwGfs9ezvORcxEgwJbaSrbky), team "ivan" (ivan-6a46), deployment dpl_8jRk3gs56BBr33zpkUiDzb9pmFBa, estado READY.
- Backend: Apps Script https://script.google.com/macros/s/AKfycby_ZbM6IGgYQ9xDqBoS7U6rFBZk3I5IJ2mPMpYNveizK8HqpEyNS35ydjQFWaRwV5kO/exec (projeto 1k9Mn8zpfP6EA0u_EsZbxYZWlREniTzlqjg4lK7-9AzWVJLGO1Gt16Fnk)
- Repositório GitHub: https://github.com/ivan-3287/ivan-3287-notas-fiscais-retifica (criado pelo Ivan em 2026-12-22; o nome ficou `ivan-3287-notas-fiscais-retifica`, e não `notas-fiscais-retifica` como previsto).
- Ícones: `icons/icon-192.png` e `icons/icon-512.png` existem no deploy inline da Vercel, mas **não estão no repositório** — as ferramentas do conector GitHub só enviam arquivos de texto, e PNG é binário. Para não quebrar o deploy via Git, foi criado `icons/icon.svg` (mesmo desenho: quadrado preto, borda branca, "NF") e o `manifest.json` inclui o SVG (`sizes: any`, aceito pelo Chrome para instalação); o service worker passa a guardar o SVG no cache. Assim que os dois PNGs forem subidos ao repositório (pela web do GitHub, arrastando os arquivos de `workspace/notas-fiscais-pwa/icons/`), o manifesto volta a ter os PNGs como ícones principais e o `sw.js` pode voltar a incluí-los no SHELL.

## O que é
Frente instalável (PWA) do sistema Notas Fiscais - Retifica. Preto e branco.
- Celular (até 768px): menu inferior fixo com ícone + nome (Início, A Enviar, Enviadas, Clientes), botões com altura mínima 48px, detalhes em tela cheia, listas como cartões (não tabela de ERP).
- Computador (a partir de 1024px): portal web moderno — menu lateral fino e recolhível (item ativo preto com texto branco), cabeçalho limpo com busca no topo, tabelas leves com linhas finas, botões pretos fortes com cantos de 10px, cor só para status.

## Redesign 2026-12-22 (Estilo 1 Portal Limpo + toque do Estilo 3)
Escolha do Ivan: Estilo 1 com um pouco do 3. Só o visual mudou — funções, dados e backend são os mesmos. Cache do service worker subiu para `nf-retifica-v2` para a nova versão chegar a quem já instalou.
- Funcionalidades: ver pendentes/enviadas/clientes, detalhes com histórico, Enviar/Reenviar na linha e nos detalhes (com confirmação), upload manual de PDF, cadastrar/editar/excluir cliente (exclusão bloqueada se houver notas vinculadas — erro vem do backend).
- Arquivos: `index.html`, `manifest.json`, `sw.js`, `icons/icon-192.png`, `icons/icon-512.png`, `api/data.js` e `api/action.js` (proxies same-origin para o Apps Script, para não haver problema de CORS no navegador).

## Dependência crítica — redeploy da v3 (a v2 NUNCA foi implantada)
A frente chama a API JSON do Apps Script. O Apps Script implantado ainda é a v1, que não tem esses endpoints: hoje `/api/data?api=getData` devolve HTML em vez de JSON. **A frente só funciona depois que a v3 for implantada** (Implantar > Gerenciar implantações > Nova versão, no editor do projeto 1k9Mn8zpfP6EA0u_EsZbxYZWlREniTzlqjg4lK7-9AzWVJLGO1Gt16Fnk). A URL do web app não muda com a nova versão. Código v3 em `workspace/notas-fiscais-appscript/src/` (Code.gs; Index.html continua o da v2).

**Depois do redeploy, a frente bloqueia tudo até a senha ser definida:** na primeira abertura aparece a tela "Definir senha de acesso" — o Ivan cria a senha (mínimo 6 caracteres). Só o hash SHA-256 dela é guardado, numa nova aba "Config" da planilha; a senha em si não fica escrita em nenhum lugar. Depois disso, a senha é pedida a cada abertura (vale só na sessão do navegador; fechar a aba pede de novo). Sem a v3 implantada, a frente mostra a tela "Proteção por senha — aguardando ativação" e não exibe nenhum dado. Para trocar a senha: Ajustes > Senha de acesso (pede a senha atual).

## Novidades da v3 (2026-12-23)
- **Senha de acesso** (ver acima) — frente e API exigem o hash em cada chamada.
- **Menu único "Notas Fiscais"** com abas "A Enviar" e "Enviadas" dentro. Menu final: Início, Notas Fiscais, Clientes, Ajustes (celular e computador).
- **Botão "+" (FAB)** para cadastrar nota manualmente: número, tipo, valor, cliente com busca, PDF opcional. Novas colunas "Valor" e "Data de cadastro" na aba Notas (criadas sem mexer nos dados existentes).
- **Ver e editar na mesma tela** (nota e cliente): abre para ver, "Editar" libera os campos (número da nota não muda), "Salvar"/"Cancelar".
- **Prévia do e-mail** antes de enviar (destinatário, assunto, texto e anexo) com Confirmar/Cancelar; botão "Ver PDF" na tela da nota.
- **Enviar todas as pendentes** (com confirmação, pulando as já enviadas e as sem e-mail, com relatório final); **upload de vários PDFs** com progresso por arquivo.
- **Ajustes**: verificação do Drive (PDFs na pasta A Enviar ainda não registrados, com última verificação e Não Identificadas), modelo de e-mail editável (assunto e corpo, variáveis {numero} {cliente} {tipo} {valor}), Histórico geral e troca de senha.
- **Ordenar** (mais recentes, número, cliente) e **filtrar por tipo** (NFS-e/NF-e); busca de cliente nos formulários; máscaras de CNPJ/CPF, telefone e e-mail com validação inline; "atualizado às HH:MM" no topo; **Exportar CSV** em Notas Fiscais; estados de carregando/erro/sem internet e estados vazios com orientação.
- Layout: menu inferior não cobre conteúdo, tabela só no computador (cartão compacto no celular, nome do cliente em até 2 linhas), busca e filtro empilhados no celular, upload virou botão preto "Escolher PDF", Excluir discreto (texto, não botão). Escala tipográfica única em CSS (`--fs-xs` a `--fs-2xl`).

## Pendente
1. **Redeploy da v3 do Apps Script** (item acima) — precisa do navegador; a autorização do Google já foi concedida, mas se pedir nova autorização, só o Ivan autoriza. Sem ele, a frente fica na tela de bloqueio da senha.
2. **Ligar o projeto Vercel ao repositório GitHub**: o Ivan já criou o repositório `ivan-3287/ivan-3287-notas-fiscais-retifica` e os arquivos já foram subidos (commit 7dc7913d). Mas o `create_git_project` da Vercel só cria projetos novos — devolveu 409 "Project already exists" ao tentar ligar o projeto existente `notas-fiscais-retifica`. A ligação precisa ser feita no painel da Vercel (navegador): projeto `notas-fiscais-retifica` → Settings → Git → Connect Git Repository → escolher `ivan-3287/ivan-3287-notas-fiscais-retifica`. Depois disso, cada push no `main` dispara deploy sozinho. **Atenção: até a ligação ser feita, push no GitHub NÃO dispara deploy — o deploy atual continua sendo o inline da Vercel.**
3. **Subir os ícones PNG ao repositório** (ver nota acima): `icons/icon-192.png` e `icons/icon-512.png` — pela web do GitHub, pois o conector não envia arquivos binários.
4. **Teste de envio**: nenhum e-mail foi enviado. Só testar com e-mail do próprio Ivan e com confirmação dele.

## Verificado em 2026-12-22
- Deploy Vercel READY; proteção SSO desligada (antes pedia login da Vercel; agora a home devolve 200, manifest.json serve, título correto).
- Planilha lida de volta: 11 clientes, e-mails em branco, conforme o esperado.
- Sintaxe validada: Code.gs, Index.html (Apps Script) e index.html/api do PWA (node --check).
- Painel Muse (slug notas-fiscais) não foi alterado. Nada foi compartilhado com ninguém.
