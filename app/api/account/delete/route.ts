import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  let body: { confirmation?: unknown } = {};
  try {
    body = (await request.json()) as { confirmation?: unknown };
  } catch {
    return NextResponse.json(
      { error: 'Confirmação inválida.' },
      { status: 400 }
    );
  }

  if (body.confirmation !== 'EXCLUIR') {
    return NextResponse.json(
      { error: 'Digite EXCLUIR em letras maiúsculas para confirmar.' },
      { status: 400 }
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, '');
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  // Modo demo local (Etapa 4.5 antes da Etapa 5 conectar o Supabase)
  if (!url || !anonKey || !serviceRoleKey) {
    return NextResponse.json({
      ok: true,
      mode: 'demo',
    });
  }

  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  const userRes = await fetch(`${url}/auth/v1/user`, {
    headers: {
      apikey: anonKey,
      Authorization: authHeader,
    },
    cache: 'no-store',
  });

  if (!userRes.ok) {
    return NextResponse.json({ error: 'Sessão inválida' }, { status: 401 });
  }

  const user = (await userRes.json()) as { id?: string };
  if (!user.id) {
    return NextResponse.json({ error: 'Sessão inválida' }, { status: 401 });
  }

  // Executa anonimização e exclusão no banco (supabase-03-seguranca-lgpd.sql)
  const rpcRes = await fetch(`${url}/rest/v1/rpc/lgpd_delete_customer_data`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
    },
    body: JSON.stringify({ p_user_id: user.id }),
    cache: 'no-store',
  });

  if (!rpcRes.ok) {
    return NextResponse.json(
      { error: 'Não foi possível excluir os dados da conta.' },
      { status: 400 }
    );
  }

  const rpcData = (await rpcRes.json()) as { orders_anonymized?: number };

  // Remove o usuário do Supabase Auth (service_role exclusivamente no servidor)
  await fetch(`${url}/auth/v1/admin/users/${encodeURIComponent(user.id)}`, {
    method: 'DELETE',
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
    },
    cache: 'no-store',
  });

  return NextResponse.json({
    ok: true,
    mode: 'supabase',
    ordersAnonymized: Number(rpcData.orders_anonymized ?? 0),
  });
}
