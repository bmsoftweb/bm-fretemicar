# freteMicar web

@../../_claude/web.md

Versão web do freteMicar, no padrão do bm-estoque (Vite + React + Express, login pela tabela `usuarios`, banco `cteauto`,
ListaCrm/FormCrm). Roda na Vercel (`api/index.ts` + `vercel.json`); local com `npm run dev`.

- A busca só baixa e guarda (situação `N`, "Não lançado"); quem lança é o usuário, em CT-e recebidos: checkboxes
  por linha "Lançar" (padrão marcado → EntradasM) e "Financeiro" (padrão desmarcado → DpPPrincipal) e o botão
  "Lançar marcados" (só as linhas que a busca da lista mostra). Desde 0.1.23 os dois abrem desmarcados (pedido do
  cliente): a tela não usa nem grava mais a escolha por transportadora (`cte_transportadora_marca`, rota
  `/api/recebidos/:id/marca` e `marca_lancar`/`marca_financeiro` do GET continuam no servidor, sem uso).
  Lançado sem Financeiro (mensagem "Sem financeiro..."): ação "Lançar financeiro" gera só a conta a pagar
  (`POST /api/recebidos/:id/financeiro`, `lancarFinanceiro` em `lib/lancar.ts`).
- Leitura pelo botão "Buscar CT-e" (a função para em ~40 s e devolve `pendente`; a tela chama de novo até acabar)
  e também automática de 90 em 90 min, via Vercel Cron (`vercel.json` → `/api/cron/leitura`: duas agendas de 3 em 3 h,
  uma na hora cheia e outra 1h30 depois; cron não tem "a cada 90 min". Não menos que isso: depois de um "nada novo"
  (cStat 137) a SEFAZ exige 1 h até a próxima consulta, senão bloqueia com 656; 45 s de orçamento dos 60 da função;
  `CRON_SECRET` autentica a chamada — a própria Vercel manda o cabeçalho sozinha). Cron de hora em hora exige
  plano pago na Vercel (Hobby só deixa 1x/dia); sem isso, um serviço externo (cron-job.org etc.) chamando a
  mesma URL com `Authorization: Bearer <CRON_SECRET>` funciona em qualquer plano.
  **Desligada por enquanto (desde 17/11/2026):** `crons` tirado do `vercel.json`; a rota continua.
  Para religar, voltar no `vercel.json`:
  `"crons": [{ "path": "/api/cron/leitura", "schedule": "0 0-23/3 * * *" }, { "path": "/api/cron/leitura", "schedule": "30 1-23/3 * * *" }]`
- Duas fontes de CT-e (`lib/processo.ts`, `buscarCTe`): direto da SEFAZ (`lib/sefaz.ts`, webservice
  CTeDistribuicaoDFe — pega todo CT-e contra o CNPJ, mesmo o que a transportadora não mandou por e-mail; é a
  fonte padrão) e e-mail (IMAP, `lib/imap.ts`), **desligado por padrão** — liga em Configuração
  (`cte_config.ler_email`). Com o e-mail ligado, as duas rodam uma do lado da outra, dividindo o tempo. Na
  primeira vez que a SEFAZ é configurada, só marca a posição atual (NSU), sem lançar o que já existia antes
  (decisão do cliente: não processar o acumulado). Nas duas fontes, só guarda o CT-e cujo tomador é o CNPJ do
  certificado configurado (`cte_config.sefaz_cert_cnpj`); os outros nem entram em `cte_recebidos`. Também não
  guarda o CT-e em que aparece a EBAZARCOMBR LTDA (`doEbazar`, pedido do cliente).
- Certificado digital A1 (.pfx) enviado pela tela Configuração, não por variável de ambiente: fica no banco
  (`cte_config`), com a senha cifrada (mesmo padrão das senhas das contas de e-mail). `lib/certificado.ts` abre
  o .pfx com node-forge (puro JS: o OpenSSL do Node recusa o RC2-40 que boa parte das ACs ainda usa) — mesma
  lógica do `bm-nfe` (`server/nfe/certificado.ts`), só muda onde a senha fica guardada.
- Lançamento no BMsoft pela BMapi (`lib/lancar.ts`), mesma regra do `uLancar.pas` do app Delphi; a chave do CT-e
  evita duplicar quando o mesmo documento chega pelos dois caminhos.
- A leitura pela SEFAZ também precisa da UF da empresa (`cUFAutor` do pedido): `cte_config.uf_empresa`, gravada
  sozinha sempre que a BMapi responde (`lib/processo.ts` → `ufDaEmpresa`/`cacheUf`) e também editável à mão em
  Configuração (`select` com a lista de `lib/sefaz.ts` → `UF_CODIGO`) — para já funcionar mesmo com a BMapi
  fora do ar, inclusive na primeira vez. Assim, uma BMapi fora do ar não impede baixar e guardar os CT-e novos
  (ficam com erro, prontos para relançar depois). `lerSefaz` testa a BMapi uma vez (5 s) e, fora do ar, nem tenta
  lançar: cada chamada só desistiria no timeout de 60 s, o tempo todo da função. O tempo é conferido a cada CT-e; o
  NSU só avança no fim do lote, e a chave já guardada em `cte_recebidos` é pulada quando o lote é pedido de novo.
- Tela Vencimentos (`app/vencimentos`, `app/api/vencimentos`): contas a pagar em aberto (`DpPPrincipal`, Status `A`)
  das transportadoras (`Pessoas.Perfil_Tra`) no BMsoft; troca o vencimento das marcadas pela BMapi (só as em aberto).
- Rotas da API: lista fixa em `server/app.ts` (a Vercel não acha arquivos por varredura). Rota nova = entrada nova lá.
- Imports do lado do servidor: relativos com `.js` (sem `@/`).
- `cte_recebidos.data_emissao`: data de emissão do CT-e (do XML, `dhEmi`), não a data em que chegou
  (`recebido_em`); gravada no INSERT, nos dois caminhos (e-mail e SEFAZ).
- Tabelas: `sql/000_banco_e_usuarios.sql` (banco + usuarios), `sql/001_tabelas_mysql.sql` (cte_*),
  `sql/002_sefaz.sql` (colunas da leitura e do certificado pela SEFAZ), `sql/003_ler_email.sql`
  (liga/desliga o e-mail), `sql/004_uf_cache.sql` (cache da UF), `sql/005_data_emissao.sql`
  (data de emissão) e `sql/006_captura_auto.sql` (`cte_config.captura_auto_em`, gravada pelo cron e mostrada
  ao lado da contagem na lista de recebidos) e `sql/007_transp_frete.sql` (`cte_config.transp_frete`, gravado em
  `EntradasM.Transp_Frete`: no BMsoft o usuário escolhe na importação, aqui é um padrão da Configuração) e
  `sql/008_transportadora_marca.sql` (última escolha de Lançar/Financeiro por transportadora) e `sql/009_notas.sql`
  (`cte_recebidos.notas`: números das NF-e do CT-e, separados por vírgula, gravados na captura pelos dois caminhos
  com `notasDoCTe` de `lib/cte.ts`; coluna "Notas" na lista); eu crio/altero no banco. O destinatário não tem coluna:
  o GET da lista lê do XML (`ExtractValue`); a observação do financeiro (Obs1, 40) abre no padrão do cliente: `<25 letras dele> NF: <notas>`.
- Testes: `npm test` (parser do CT-e com os XMLs de `../tests`; resposta da SEFAZ com fixture sintética, sem
  dado real de cliente — o repositório é público).
