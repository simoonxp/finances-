<div align="center">

<img src="logo-192.png" alt="Finanças" width="96" height="96">

# Finanças &nbsp;<img src="https://img.shields.io/badge/v0.26.3-2bd27a?style=flat-square" alt="versão v0.26.3" align="top">

**Um orçamento a dois, no bolso.**
Todo gasto, entrada, cartão e cofrinho no mesmo lugar, com as contas fechando ao centavo.

Projeto pessoal de **Felipe Simon**

[**Abrir o Finanças →**](https://casal-financas-cwc.pages.dev)

</div>

---

## O que é

O Finanças é um aplicativo web de orçamento, em português, com tema escuro e layout pensado para o iPhone (instala como app na Tela de Início). Foi feito para eu e a minha namorada acompanharmos o mesmo orçamento no computador e no celular, com atualização ao vivo. Qualquer pessoa também pode criar uma conta e ter o próprio orçamento.

## Ideia central: as contas sempre batem

- **Tudo fecha ao centavo:** entrou − gastos − transporte de trabalho − investimento e reserva ± ajustes = livre no mês.
- **Cada ação é atribuída a quem estava logado** e aparece no Log de atividades.
- **Privacidade por regra do banco (RLS):** cada pessoa só enxerga as linhas do próprio orçamento.
- **Nenhuma chave secreta no repositório.** O `config.js` só tem a URL do projeto e a chave *publishable*, feita para ficar no navegador.

## Tipos de acesso

- **Casal:** as duas contas listadas em `allowed_people` compartilham o orçamento.
- **Cadastro:** qualquer pessoa cria uma conta com orçamento próprio e privado e, em **Pessoas**, pode adicionar mais uma pessoa para compartilhar.
- **Convidado:** mostra o app com dados de exemplo; nada é salvo.

## Recursos

- **Visão geral** com quanto está livre no mês, anel de quanto da entrada já saiu e painel **Crédito a pagar**, com cada cartão ordenado pelo vencimento mais próximo e botão para marcar a fatura como paga
- **Lançamentos e Pessoal:** gastos por categoria com ícone (dá para criar categorias novas), responsável, limites individuais e ordenação por data, valor e outros
- **Reservas:** três cofrinhos, sempre na ordem Investimento, Reserva e Meta, com depósito, edição do valor atual e painel de quanto já rendeu
- **Cartões:** limite, dia que fecha e dia de vencimento, fatura de cada mês e parcelados (parcelas iguais ou com valores diferentes que somam o total, com edição de uma parcela)
- **Fin:** chat que comenta entradas, gastos, investimento e cartões, calculado no próprio aparelho (não usa IA externa)
- **Contas bancárias (opcional):** conexão por Open Finance pelo Meu Pluggy, com tela de revisão antes de qualquer lançamento entrar
- **Backup:** exportar e importar em JSON; a importação só adiciona e nunca altera o que já existe
- **Atualizar:** botão de seta circular ao lado da engrenagem baixa a versão nova sem fechar o app

## Tecnologias

<p>
  <img src="https://skillicons.dev/icons?i=html,css,js,deno,cloudflare,supabase,postgres,git,github" alt="Tecnologias do projeto">
</p>

JavaScript puro, sem framework e sem etapa de build. Supabase para banco, login e atualização ao vivo, Cloudflare Pages para publicar a cada push em `main` e uma Edge Function em Deno para o Open Finance.

## Montar o seu

1. Crie um projeto no [Supabase](https://supabase.com) (plano gratuito).
2. No *SQL Editor*, rode `supabase/schema.sql` depois de trocar os dois e-mails de exemplo pelos reais. Eles ficam só no banco; não os coloque em arquivos do repositório.
3. Em *Authentication → Users*, crie os dois usuários com e-mail e senha (marque *Auto Confirm User*).
4. Para aceitar cadastros de outras pessoas, rode também `supabase/contas_proprias.sql` e deixe *Allow new users to sign up* ligado. Para uso só do casal, desligue essa opção e não rode esse arquivo.
5. Coloque a URL e a chave *publishable* do projeto em `config.js`.
6. Publique a pasta como site estático (por exemplo, Cloudflare Pages ligado ao repositório, sem comando de build e com a raiz como saída).

### Open Finance (opcional)

1. Crie a conta em [dashboard.pluggy.ai](https://dashboard.pluggy.ai) (há um período de teste), adicione o conector **MeuPluggy** e crie uma aplicação para obter `client_id` e `client_secret`.
2. No Supabase, em *Edge Functions*, crie a função `pluggy` com o código de `supabase/functions/pluggy/index.ts`.
3. Em *Edge Functions → Secrets*, defina `PLUGGY_CLIENT_ID` e `PLUGGY_CLIENT_SECRET`. Esses valores ficam só no Supabase.

> Só a conta corrente é importada (últimos 45 dias); cartões de crédito ainda não. Confira os termos e preços da Pluggy depois do período de teste.

## Estrutura

```
index.html   a página
app.js       toda a lógica do app
styles.css   estilos e tema escuro
config.js    URL e chave publishable do Supabase
manifest.json, logo-*.png   instalação como app (PWA)
vendor/      biblioteca do Supabase
supabase/    esquemas do banco (casal e contas próprias) e função do Open Finance
```

---

Feito por **Felipe Simon** · [@simoonxp](https://github.com/simoonxp)
