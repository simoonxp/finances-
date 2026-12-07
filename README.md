# Casal Finanças

**Site: https://casal-financas-cwc.pages.dev**

Orçamento a dois, em português, com tema escuro e layout pensado para iPhone (funciona como app na Tela de Início).
Duas pessoas veem o mesmo orçamento no computador e no celular, com atualização ao vivo.

## O que o app faz

- **Visão geral**: quanto está livre no mês, anel de quanto da entrada já saiu, contas que fecham ao centavo
  (entrou − gastos − transporte de trabalho − reserva/investimento ± ajustes = livre) e o painel **Crédito a pagar**
  com cada cartão ordenado pelo vencimento mais próximo (dia que fecha, último dia de pagar, dias restantes).
- **Lançamentos** e **Pessoal**: gastos por categoria (inclui Animal de Estimação e Besteirinhas), responsável
  (cada pessoa ou Casal), limites individuais e tabela de quanto cada um gastou.
- **Reservas**: reserva e investimento lançados à mão, com total de cada um.
- **Cartões**: limite, dia que fecha e dia de vencimento, fatura de cada mês, mês da fatura de cada gasto,
  parcelados (valor igual por mês ou parcelas com valores diferentes que somam o total) e edição de uma parcela individual.
  O limite do cartão é respeitado.
- **Fin**: comentários automáticos sobre entradas, gastos, investimento e cartões, calculados no próprio aparelho
  (não usa IA externa).
- **Configurações** (engrenagem): Log de atividades, Pessoas, backup (exportar e importar), trocar senha e sair.
- **Pessoas**: quem está online, última entrada, registro de cada um e **Contas bancárias** (Open Finance, veja abaixo).
- **Atualizar**: o botão de seta circular ao lado da engrenagem baixa a versão nova sem precisar fechar o app.
  A versão aparece no selo `v0.x.x`.

## Tipos de acesso

- **Casal**: as duas contas listadas em `allowed_people`; compartilham o orçamento em `records`.
- **Convidado**: botão na tela de entrada. Mostra o app com dados de exemplo; nada é salvo.
- **Cadastro**: qualquer pessoa pode criar uma conta com um **orçamento próprio e privado**
  (`supabase/contas_proprias.sql`). Em **Pessoas**, ela pode **Adicionar pessoa** (cadastrar ou entrar)
  para compartilhar esse orçamento com mais uma pessoa (no máximo duas por orçamento).
  A conta de quem já tem lançamentos próprios não é mesclada à de outro orçamento.

## Como funciona

- **Site estático** em JavaScript puro (sem framework e sem etapa de build): `index.html`, `app.js`, `styles.css`.
- **Supabase** guarda os dados (Postgres), cuida do login (e-mail e senha) e envia as mudanças ao vivo (Realtime).
- **Acesso por regras do banco (RLS)**: o casal é definido por `supabase/schema.sql`; os orçamentos próprios por
  `supabase/contas_proprias.sql`. Cada pessoa só enxerga as linhas do próprio orçamento.
- `config.js` tem a URL do projeto e a chave *publishable*, que foi feita para ficar no navegador.
  Nenhuma chave secreta fica neste repositório.
- **Tudo é registrado**: cada ação é atribuída a quem estava logado e aparece no Log.

## Montar o seu

1. Crie um projeto no [Supabase](https://supabase.com) (plano gratuito).
2. No *SQL Editor*, rode `supabase/schema.sql` depois de trocar os dois e-mails de exemplo pelos reais
   (eles ficam só no banco; não os coloque em arquivos do repositório).
3. Em *Authentication → Users*, crie os dois usuários com e-mail e senha (marque *Auto Confirm User*).
4. Para aceitar cadastros de outras pessoas, rode também `supabase/contas_proprias.sql` e deixe
   *Allow new users to sign up* ligado em *Authentication → Sign In / Providers*.
   Para um uso só do casal, desligue essa opção e não rode esse arquivo.
5. Coloque a URL e a chave *publishable* do projeto em `config.js`.
6. Publique a pasta como site estático (por exemplo, Cloudflare Pages ligado a este repositório,
   sem comando de build e com a raiz como diretório de saída). Cada push em `main` publica sozinho.

## Contas bancárias (Open Finance, opcional)

Em **Pessoas → Contas bancárias** o casal conecta bancos pelo [Meu Pluggy](https://meu.pluggy.ai) (Open Finance).
O app busca os lançamentos da **conta corrente** dos últimos 45 dias e mostra uma **tela de revisão**:
nada entra no orçamento sem ser marcado, pagamentos de fatura de cartão são ignorados e o que parece já lançado vem desmarcado.
Cartões de crédito ainda não são importados.

Para ativar:

1. Crie a conta em [dashboard.pluggy.ai](https://dashboard.pluggy.ai) (há um período de teste), adicione o conector
   **MeuPluggy** e crie uma aplicação para obter `client_id` e `client_secret`.
2. No Supabase, em *Edge Functions*, crie a função `pluggy` com o código de `supabase/functions/pluggy/index.ts`.
3. Em *Edge Functions → Secrets*, defina `PLUGGY_CLIENT_ID` e `PLUGGY_CLIENT_SECRET`.
   Esses valores ficam **só no Supabase**, nunca no repositório nem no navegador.
4. Só quem é do casal consegue chamar a função.

Confira os termos e preços da Pluggy depois do período de teste.

## Backup e importação

**Exportar backup** baixa um JSON. A importação só **adiciona** o que falta, preserva os IDs
e nunca apaga nem altera um registro que já exista.

## Privacidade

Não coloque neste repositório e-mails de pessoas, backups com dados reais nem chaves secretas
(`service_role`, `secret`, `client_secret` da Pluggy ou chaves de API).
