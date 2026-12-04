// Configuração pública do Supabase. A chave "publishable" foi feita para ficar no navegador:
// quem protege os dados são o login e as regras (RLS) definidas em supabase/schema.sql.
window.CASAL_CONFIG = {
  url: 'https://gvvkjsariarmvfkusbfx.supabase.co',
  // Perfis do login: a pessoa escolhe o nome e digita só a senha; o e-mail fica guardado aqui.
  profiles: { ele: 'simonhot.com@gmail.com', ela: 'souzakauanny2007@gmail.com' },
  key: 'sb_publishable_6vNorX-A7_bS5f8ysKI7Gw_mRMzowxE'
};
