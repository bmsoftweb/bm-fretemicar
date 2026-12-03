# Histórico de versões

Mais recente primeiro. PATCH a cada envio ao GitHub; MAJOR/MINOR só quando pedido.

## 0.1.26 — 2026-12-03

- Observação da conta a pagar (`DpPPrincipal.Obs1`) no padrão do cliente: `<destinatário, 25 caracteres> NF: <notas>`.

## 0.1.25 — 2026-12-03

- A observação da conta a pagar (`DpPPrincipal.Obs1`) abre com as notas e os 25 primeiros caracteres do
  destinatário do CT-e; coluna "Destinatário" na lista de recebidos (lida do XML guardado, sem coluna nova).

## 0.1.24 — 2026-12-03

- Campo `cte_recebidos.notas` (`sql/009_notas.sql`): números das NF-e do CT-e, separados por vírgula, tirados das
  chaves (nNF, posições 26 a 34) e gravados na captura (SEFAZ e e-mail); coluna "Notas" na lista de recebidos.
  Os CT-e já guardados foram preenchidos a partir do XML.
- A observação da conta a pagar (`DpPPrincipal.Obs1`) já abre preenchida com as notas; o usuário pode completar ou trocar.

## 0.1.23 — 2026-12-02

- CT-e recebidos: a lista abre ordenada por Número; Lançar e Financeiro abrem desmarcados (a tela não usa mais a
  última escolha de cada transportadora).
- Ação "Lançar financeiro" nos CT-e lançados sem a conta a pagar: pede a observação e gera só a `DpPPrincipal`
  (rota `POST /api/recebidos/:id/financeiro`); não grava de novo se a conta já existir.
- Coluna Ações: a ação que não vale para a linha fica no lugar, em cinza claro e sem clique (`Vazio`).

## 0.1.22 — 2026-11-26

- Conta a pagar do CT-e: o número do CT-e vai também em `DpPPrincipal.Seu_Numero` (além do `Doc_Num`).

## 0.1.21 — 2026-11-26

- Busca de CT-e (SEFAZ e e-mail): não guarda o CT-e em que aparece a EBAZARCOMBR LTDA (em qualquer parte do XML).

## 0.1.20 — 2026-11-26

- Lançar CT-e com Financeiro: abre um diálogo para cada CT-e pedir a observação, gravada na 1ª linha de observação
  da conta a pagar (`DpPPrincipal.Obs1`, 40 caracteres). No "Lançar marcados", um por vez; Cancelar para os que faltam.
- Conta a pagar: nº do documento (`Doc_Num`) igual ao número do CT-e, sem os zeros à esquerda.

## 0.1.19 — 2026-11-19

- CT-e recebidos: "Marcar todos" no cabeçalho da coluna Lançar (como em Vencimentos), para os pendentes que a busca
  mostra; fica só na tela, sem gravar como escolha de cada transportadora.

## 0.1.18 — 2026-11-19

- Busca de CT-e (SEFAZ e e-mail): só guarda o CT-e cujo tomador é o CNPJ do certificado configurado
  (`cte_config.sefaz_cert_cnpj`); os de outro tomador nem entram em `cte_recebidos`. Sem certificado, guarda todos.
- CT-e recebidos: a lista abre já filtrada em "Não lançado" e tem a coluna "Número" (nº do CT-e, tirado da chave).

## 0.1.17 — 2026-11-17

- CT-e recebidos: ícones da coluna Ações em posições fixas (Lançar | Ignorar ou Des-Ignorar | Ver DACTE | Baixar XML),
  um embaixo do outro em todas as linhas; a ação que não vale para a linha fica em branco.

## 0.1.16 — 2026-11-17

- CT-e recebidos: ação "Ver DACTE" abre o PDF do CT-e numa aba nova, gerado na hora do XML guardado (`lib/dacte.ts`,
  pdfkit + bwip-js, mesmo desenho do DANFE do bm-nfe; rota `GET /api/recebidos/:id/dacte`). Quadros do DACTE retrato:
  comprovante de entrega, emitente, código de barras, chave, protocolo e QR-Code, participantes e tomador, carga,
  componentes da prestação, ICMS e IBS/CBS, documentos originários, observações e RNTRC; homologação com tarja.
- Coluna Ações: até 4 ícones soltos (coluna com 120 px); o menu "..." só a partir de 5.

## 0.1.15 — 2026-11-17

- Tooltips no visual BMsoft (componente `Dica`, o mesmo do bm-otica) no lugar do tooltip nativo do navegador, no app
  inteiro; nos ícones de ação, nome e descrição em duas linhas.
- Listas: cabeçalho de coluna cortado com "..." mostra o nome inteiro no tooltip.

## 0.1.14 — 2026-11-17

- CT-e recebidos: "Ignorar" sem a pergunta de confirmação (um engano se desfaz com o "Des-Ignorar").

## 0.1.13 — 2026-11-17

- CT-e recebidos: ação "Ignorar" nos pendentes (Não lançado, Erro, Transportadora), com confirmação: o CT-e fica
  Ignorado ("Ignorado pelo usuário") e sai dos pendentes. "Des-Ignorar" nos ignorados volta para Não lançado.
  Rota `POST /api/recebidos/:id/ignorar` (`{ desfazer: true }` para des-ignorar).

## 0.1.12 — 2026-11-17

- Dropdowns com seta fina cinza (vira para cima com a lista aberta) no lugar do triângulo preto (Chrome/Edge).
- Listas: 100 registros por página por padrão (antes 25); o rodapé com as setas de página fica sempre visível,
  mesmo com uma página só.

## 0.1.11 — 2026-11-17

- Vencimentos: sem paginação; todas as contas do filtro aparecem de uma vez (para não esquecer nenhuma).

## 0.1.10 — 2026-11-17

- CT-e recebidos: a última escolha de "Lançar" e "Financeiro" fica guardada por transportadora (raiz do CNPJ, vale
  para as filiais) e os CT-e dela já vêm marcados assim. Tabela nova `cte_transportadora_marca`
  (`sql/008_transportadora_marca.sql`).

## 0.1.9 — 2026-11-17

- "Buscar CT-e" (e o cron, quando religado) só baixa e guarda os CT-e novos, sem lançar: entram como "Não lançado".
- CT-e recebidos: checkboxes por linha pendente, "Lançar" (padrão marcado → `EntradasM`) e "Financeiro" (padrão
  desmarcado → `DpPPrincipal`), e o botão "Lançar marcados" (só as linhas que a busca mostra, com confirmação).
  Sem Financeiro, o lançamento não gera conta a pagar (antes gerava sempre).

## 0.1.8 — 2026-11-17

- Conta a pagar (`DpPPrincipal`) do CT-e lançado vence na data do lançamento + 10 dias (antes + 30). Só os
  próximos lançamentos; os já lançados continuam como estão.

## 0.1.7 — 2026-11-17

- Busca e lançamento automáticos (Vercel Cron) desligados por enquanto: `crons` saiu do `vercel.json`. A rota
  `/api/cron/leitura` continua; a leitura fica só pelo botão "Buscar CT-e". Como religar: `CLAUDE.md`.
- Vencimentos: sai o botão "Marcar todas" da barra; marcar todas é pelo checkbox do cabeçalho.

## 0.1.6 — 2026-11-17

- Tela nova "Vencimentos": contas a pagar em aberto (`DpPPrincipal`, Status `A`) das transportadoras no BMsoft,
  por vencimento. Escolha de várias transportadoras, com as filiais da mesma raiz de CNPJ agrupadas (marca o grupo
  de uma vez); marca as contas (checkbox no cabeçalho marca todas as que a busca mostra) e "Alterar Vencimento
  para..." troca o vencimento de todas as marcadas.
- Busca da lista acha as datas também em dd/mm/aaaa. `ListaCrm` aceita conteúdo próprio no cabeçalho da coluna
  (`cabecalho`) e avisa a tela das linhas filtradas (`onFiltrar`).

## 0.1.5 — 2026-11-17

- Modalidade do frete (`EntradasM.Transp_Frete`) escolhida em Configuração (0 remetente, 1 destinatário,
  2 terceiros, 9 sem frete; padrão 2). Antes ia sempre 9; no BMsoft o usuário escolhe na importação do CT-e
  (migração nova: `sql/007_transp_frete.sql`, rodar antes de publicar).

## 0.1.4 — 2026-11-17

- Indicador da BMapi dava "fora do ar" com ela no ar: a consulta de teste (`SELECT 1 AS X`) não é aceita pelo DBISAM.
  Agora usa `SELECT ID FROM Empresas WHERE ID = 0`. A mesma verificação decide se a leitura da SEFAZ lança os CT-e,
  que vinham ficando com erro "BMapi fora do ar"; esses podem ser relançados.

## 0.1.3 — 2026-11-16

- Busca automática passa de hora em hora para 90 em 90 min (duas agendas no `vercel.json`), para respeitar o
  intervalo mínimo de 1 h da SEFAZ depois de uma consulta sem novidade (senão bloqueia com 656).
- Lista de recebidos mostra a data/hora da última busca automática, ao lado da contagem
  (migração nova: `sql/006_captura_auto.sql`).

## 0.1.2 — 2026-11-16

- Leitura direta da SEFAZ (CTeDistribuicaoDFe) com certificado A1 guardado no banco (senha cifrada); é a fonte
  padrão. E-mail passa a ser opcional (liga/desliga em Configuração).
- UF da empresa guardada no banco (e editável), para ler a SEFAZ mesmo com a BMapi fora do ar; NSU editável para
  buscar CT-e mais antigos.
- Busca automática de hora em hora (Vercel Cron, `/api/cron/leitura`, protegida por `CRON_SECRET`).
- Leitura da SEFAZ com a BMapi fora do ar não tenta lançar (guarda com erro, para relançar) e confere o tempo a
  cada CT-e, sem estourar o limite da função; CT-e já guardado (mesma chave) não é gravado de novo.
- Indicador de BMapi on-line/fora do ar; coluna "Emitido em" na lista de recebidos.
- Correções no modo escuro (sobreposição nas colunas fixas da grade, barra de rolagem, itens dos selects).
- Migrações novas: `sql/002` a `sql/005`.

## 0.1.1 — 2026-11-11

- Primeiro envio do projeto ao repositório GitHub bm-fretemicar.
- Leitura manual das contas de e-mail (IMAP), reconhecimento do XML de CT-e e lançamento no BMsoft pela BMapi
  (EntradasM, EntradasCFOP, EntradasReferenciadas, DpPPrincipal, XML_Lista).
- Cadastro de transportadora nova com confirmação dos dados; telas de contas de e-mail e configuração.
- Login pela tabela usuarios do banco cteauto.
