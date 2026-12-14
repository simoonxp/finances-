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

## Como usar

1. Abra o [site](https://casal-financas-cwc.pages.dev). No iPhone, use o Safari e escolha *Compartilhar → Adicionar à Tela de Início* para instalar como app.
2. Toque em **Criar conta**, informe e-mail e senha (mínimo de 8 caracteres), confirme a senha e toque em **Cadastrar**. Se já tiver conta, use **Entrar**. Para só conhecer, toque em **Entrar como convidado** (nada é salvo).
3. Na **Visão geral**, use **Adicionar salário** e **Novo lançamento** para registrar o que entra e o que sai.
4. Em **Cartões**, cadastre o cartão com o dia que fecha e o dia de vencimento; ele passa a aparecer no **Crédito a pagar**.
5. Em **Reservas**, lance o que guardou em Investimento, Reserva e Meta.
6. Para dividir o orçamento com outra pessoa, vá em **Pessoas → Adicionar pessoa** (cadastrar ou entrar).
7. Para pegar uma versão nova, toque na seta circular ao lado da engrenagem.

## Tecnologias

<p>
  <img src="https://skillicons.dev/icons?i=html,css,js,deno,cloudflare,supabase,postgres,git,github" alt="Tecnologias do projeto">
</p>

---

Feito por **Felipe Simon** · [@simoonxp](https://github.com/simoonxp)
