# 💰 Finanças — Orçamento a Dois

<p align="left">
  <img src="https://img.shields.io/badge/Status-Online-brightgreen?style=for-the-badge" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" />
  <img src="https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white" />
  <img src="https://img.shields.io/badge/Deno-000000?style=for-the-badge&logo=deno&logoColor=white" />
  <img src="https://img.shields.io/badge/Open%20Finance-Pluggy-00B140?style=for-the-badge" />
</p>

---

## 📌 Visão Geral

Aplicativo web de **orçamento pessoal e a dois**, em português, com tema escuro e layout pensado para o **iPhone**
(funciona como app na Tela de Início). Duas pessoas veem o mesmo orçamento no computador e no celular, com atualização ao vivo.

🔗 **Acesse online:** [casal-financas-cwc.pages.dev](https://casal-financas-cwc.pages.dev)

---

## 🎯 O que o app faz

| Área | O que tem |
|---|---|
| 🏠 **Visão geral** | Quanto está livre no mês, anel de quanto da entrada já saiu e contas que fecham ao centavo (entrou − gastos − transporte de trabalho − investimento/reserva ± ajustes = livre). Painel **Crédito a pagar** com cada cartão ordenado pelo vencimento mais próximo e botão para marcar a fatura como paga. |
| 🧾 **Lançamentos** e 👤 **Pessoal** | Gastos por categoria (com ícones, inclusive categorias criadas por você), responsável (cada pessoa ou Casal), limites individuais e ordenação por mais recentes, valor e outros. |
| 🐷 **Reservas** | Três cofrinhos, sempre nesta ordem: **Investimento, Reserva e Meta**. Depósito (sai do saldo livre), **editar valor atual**, **atualizar rendimento** e painel de quanto já rendeu. |
| 💳 **Cartões** | Limite, dia que fecha e dia de vencimento, fatura de cada mês, parcelados (parcelas iguais ou com valores diferentes que somam o total) e edição de uma parcela individual. |
| 🤖 **Fin** | Chat que comenta entradas, gastos, investimento e cartões. As respostas são calculadas no próprio aparelho (não usa IA externa). |
| 🏦 **Contas bancárias** | Conexão opcional por Open Finance (veja abaixo). |
| ⚙️ **Configurações** | Log de atividades, Pessoas, categorias, backup (exportar e importar), trocar senha e sair. |

O botão de seta circular ao lado da engrenagem baixa a versão nova sem precisar fechar o app. A versão aparece no selo `v0.x.x`.

---

## 🔐 Tipos de acesso

- **Casal:** as duas contas listadas em `allowed_people` compartilham o orçamento em `records`.
- **Convidado:** botão na tela de entrada. Mostra o app com dados de exemplo; nada é salvo.
- **Cadastro:** qualquer pessoa pode criar uma conta com um **orçamento próprio e privado** (`supabase/contas_proprias.sql`).
  Em **Pessoas**, ela pode **Adicionar pessoa** para compartilhar o orçamento com mais uma (no máximo duas por orçamento).

---

## 🛠 Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura do app (`index.html`) |
| **CSS3** | Tema escuro e layout responsivo (`styles.css`) |
| **JavaScript puro** | Toda a lógica, sem framework e sem etapa de build (`app.js`) |
| **Supabase** | Banco Postgres, login por e-mail e senha e atualização ao vivo (Realtime) |
| **PostgreSQL + RLS** | Cada pessoa só enxerga as linhas do próprio orçamento |
| **Cloudflare Pages** | Publicação automática a cada push em `main` |
| **PWA** | Instala na Tela de Início do iPhone (`manifest.json`) |
| **Deno (Edge Function)** | Função `pluggy` que fala com o Open Finance |
| **Pluggy / Meu Pluggy** | Open Finance (opcional) |

---

## 📂 Estrutura do Projeto

```
finances-/
|
|-- index.html                  # Página principal
|-- app.js                      # Lógica do app
|-- styles.css                  # Estilos
|-- config.js                   # URL e chave publishable do Supabase
|-- manifest.json               # Configuração do app (PWA)
|-- logo-*.png                  # Ícones do app
|-- vendor/                     # Bibliotecas locais
|-- supabase/
|   |-- schema.sql              # Tabelas e regras do casal
|   |-- contas_proprias.sql     # Orçamentos próprios (cadastro)
|   |-- functions/pluggy/       # Edge Function do Open Finance
```

---

## 🚀 Montar o seu

1. Crie um projeto no [Supabase](https://supabase.com) (plano gratuito).
2. No *SQL Editor*, rode `supabase/schema.sql` depois de trocar os dois e-mails de exemplo pelos reais
   (eles ficam só no banco; não os coloque em arquivos do repositório).
3. Em *Authentication → Users*, crie os dois usuários com e-mail e senha (marque *Auto Confirm User*).
4. Para aceitar cadastros de outras pessoas, rode também `supabase/contas_proprias.sql` e deixe
   *Allow new users to sign up* ligado em *Authentication → Sign In / Providers*.
   Para um uso só do casal, desligue essa opção e não rode esse arquivo.
5. Coloque a URL e a chave *publishable* do projeto em `config.js`.
6. Publique a pasta como site estático (por exemplo, Cloudflare Pages ligado a este repositório,
   sem comando de build e com a raiz como diretório de saída).

---

## 🏦 Contas bancárias (Open Finance, opcional)

Em **Pessoas → Contas bancárias** o casal conecta bancos pelo [Meu Pluggy](https://meu.pluggy.ai).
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

> Confira os termos e preços da Pluggy depois do período de teste.

---

## 💾 Backup e importação

**Exportar backup** baixa um JSON. A importação só **adiciona** o que falta, preserva os IDs
e nunca apaga nem altera um registro que já exista.

---

## 🔒 Privacidade

Não coloque neste repositório e-mails de pessoas, backups com dados reais nem chaves secretas
(`service_role`, `secret`, `client_secret` da Pluggy ou chaves de API).

---

## 👨‍💻 Autor

**Felipe Simon**
- 🎓 Ciência de Dados — FATEC
- 📍 São Bernardo do Campo, SP
- 💼 [LinkedIn](https://www.linkedin.com/in/felipe-simon-83ba10352)
- 🐙 [GitHub](https://github.com/simoonxp)

---

<p align="left">
  <img src="https://img.shields.io/badge/Finan%C3%A7as-Or%C3%A7amento%20a%20dois-3ECF8E?style=flat-square" />
  <img src="https://img.shields.io/badge/iPhone-PWA-000000?style=flat-square&logo=apple&logoColor=white" />
  <img src="https://img.shields.io/badge/Feito%20com-JavaScript%20puro-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
</p>
