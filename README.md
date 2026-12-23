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

## Dependência crítica — redeploy da v3 (a v2 continua implantada)
A frente chama a API JSON do Apps Script. O Apps Script implantado ainda é a v2: `getData` funciona (15/0/11 conferido em 2026-12-23), mas `hasSenha` devolve "API desconhecida". **A frente v3.1 NÃO bloqueia mais por causa disso:** se a v3 ainda não foi implantada, o aplicativo abre normalmente, sem senha, e mostra em Ajustes o aviso de que a proteção por senha depende da v3. A senha só passa a ser pedida depois que a v3 for implantada E o Ivan definir a senha no primeiro acesso. O redeploy é feito no navegador (Implantar > Gerenciar implantações > Nova versão, no editor do projeto 1k9Mn8zpfP6EA0u_EsZbxYZWlREniTzlqjg4lK7-9AzWVJLGO1Gt16Fnk). A URL do web app não muda com a nova versão. Código v3 em `workspace/notas-fiscais-appscript/src/` (Code.gs; Index.html continua o da v2). Sintaxe validada com `node --check` em 2026-12-23.

**O que fica limitado enquanto a v3 não for implantada** (a frente avisa em cada caso, sem fingir que funcionou): cadastro manual de nota (botão +), edição de nota, verificação do Drive, modelo de e-mail editável, "Ver PDF", envio de todas de uma vez pelo servidor (a frente faz o fallback enviando uma por uma, que funciona na v2) e Histórico geral. Enviar/Reenviar uma nota, upload de PDF, CRUD de clientes, busca, filtros e ordenação funcionam na v2.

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
1. **Redeploy da v3 do Apps Script** (item acima) — precisa do navegador; a autorização do Google já foi concedida, mas se pedir nova autorização, só o Ivan autoriza. Sem ele, as funções novas listadas acima ficam indisponíveis, mas o aplicativo continua abrindo e funcionando com o que a v2 oferece. Depois do redeploy, na primeira abertura aparece a tela "Definir senha de acesso" — o Ivan cria a senha (mínimo 6 caracteres). Só o hash SHA-256 dela é guardado, numa nova aba "Config" da planilha; a senha em si não fica escrita em nenhum lugar. Depois disso, a senha é pedida a cada abertura (vale só na sessão do navegador; fechar a aba pede de novo). Para trocar a senha: Ajustes > Senha de acesso (pede a senha atual).
2. **Ligação Vercel–GitHub: RESOLVIDA em 2026-12-23.** O projeto `notas-fiscais-retifica` já está ligado ao repositório `ivan-3287/ivan-3287-notas-fiscais-retifica` (confirmado via conector Vercel) e o push da v3 disparou deploy automático sozinho: `dpl_EkosD9mtiCThuZpJTC3q5YhDCiwZ`, produção, estado READY, do commit 39edc056. Não falta mais nada no painel da Vercel.
3. **Subir os ícones PNG ao repositório** (ver nota acima): `icons/icon-192.png` e `icons/icon-512.png` — pela web do GitHub, pois o conector não envia arquivos binários.
4. **Teste de envio**: nenhum e-mail foi enviado. Só testar com e-mail do próprio Ivan e com confirmação dele.

## Verificado em 2026-12-22
- Deploy Vercel READY; proteção SSO desligada (antes pedia login da Vercel; agora a home devolve 200, manifest.json serve, título correto).
- Planilha lida de volta: 11 clientes, e-mails em branco, conforme o esperado.
- Sintaxe validada: Code.gs, Index.html (Apps Script) e index.html/api do PWA (node --check).
- Painel Muse (slug notas-fiscais) não foi alterado. Nada foi compartilhado com ninguém.
