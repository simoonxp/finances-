// Edge Function "pluggy": liga o app às contas do Meu Pluggy (Open Finance).
// Segredos (Supabase > Edge Functions > Secrets): PLUGGY_CLIENT_ID e PLUGGY_CLIENT_SECRET.
// Só o casal (quem tem my_person()) pode usar; ninguém mais gasta a sua cota da Pluggy.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const API = 'https://api.pluggy.ai';
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

async function pluggy(path: string, apiKey: string, init: RequestInit = {}) {
  const res = await fetch(`${API}${path}`, { ...init, headers: { 'Content-Type': 'application/json', 'X-API-KEY': apiKey, ...(init.headers || {}) } });
  const text = await res.text();
  let data: any = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = { raw: text }; }
  if (!res.ok) throw new Error(`pluggy ${res.status}: ${data?.message || text.slice(0, 200)}`);
  return data;
}

async function getApiKey() {
  const clientId = Deno.env.get('PLUGGY_CLIENT_ID'); const clientSecret = Deno.env.get('PLUGGY_CLIENT_SECRET');
  if (!clientId || !clientSecret) throw new Error('segredos da Pluggy não configurados');
  const res = await fetch(`${API}/auth`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clientId, clientSecret }) });
  const data = await res.json();
  if (!res.ok || !data.apiKey) throw new Error('falha ao autenticar na Pluggy');
  return data.apiKey as string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const user = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } } });
    const { data: person } = await user.rpc('my_person');
    if (!person) return json({ error: 'sem permissão' }, 403);

    const body = await req.json().catch(() => ({}));
    const apiKey = await getApiKey();

    if (body.action === 'token') {
      const data = await pluggy('/connect_token', apiKey, { method: 'POST', body: JSON.stringify({ options: { clientUserId: String(person) } }) });
      return json({ accessToken: data.accessToken });
    }

    if (body.action === 'sync') {
      const itemId = String(body.itemId || '');
      if (!/^[0-9a-f-]{36}$/i.test(itemId)) return json({ error: 'item inválido' }, 400);
      const days = Math.min(Math.max(Number(body.days) || 45, 1), 120);
      const from = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
      const item = await pluggy(`/items/${itemId}`, apiKey);
      const accountsRes = await pluggy(`/accounts?itemId=${itemId}`, apiKey);
      const accounts = (accountsRes.results || []).map((a: any) => ({ id: a.id, name: a.name, type: a.type, subtype: a.subtype, balance: a.balance, number: a.number }));
      const transactions: any[] = [];
      for (const acc of accounts.filter((a: any) => a.type === 'BANK')) {
        for (let page = 1; page <= 5; page += 1) {
          const res = await pluggy(`/transactions?accountId=${acc.id}&from=${from}&pageSize=500&page=${page}`, apiKey);
          for (const t of res.results || []) transactions.push({ id: t.id, accountId: acc.id, description: t.description, amount: t.amount, type: t.type, date: t.date, category: t.category, status: t.status });
          if (page >= (res.totalPages || 1)) break;
        }
      }
      return json({ item: { id: item.id, name: item.connector?.name || 'Banco', status: item.status }, accounts, transactions });
    }

    return json({ error: 'ação desconhecida' }, 400);
  } catch (error) {
    return json({ error: String((error as Error).message || error).slice(0, 300) }, 500);
  }
});
