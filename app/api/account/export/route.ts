import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, '');
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  // Modo demo (sem Supabase conectado ainda — Etapa 5)
  if (!url || !anonKey || !serviceRoleKey) {
    return NextResponse.json({
      ok: true,
      mode: 'demo',
      message: 'Exportação pronta no cliente para o modo demonstrativo.',
    });
  }

  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }

  // Valida JWT do usuário no Supabase Auth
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

  const user = (await userRes.json()) as { id?: string; email?: string };
  if (!user.id) {
    return NextResponse.json({ error: 'Sessão inválida' }, { status: 401 });
  }

  const headers = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
  };

  const [profileRes, addressesRes, favoritesRes, ordersRes, reviewsRes] =
    await Promise.all([
      fetch(`${url}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=*`, {
        headers,
        cache: 'no-store',
      }),
      fetch(
        `${url}/rest/v1/addresses?user_id=eq.${encodeURIComponent(user.id)}&select=*`,
        { headers, cache: 'no-store' }
      ),
      fetch(
        `${url}/rest/v1/favorites?user_id=eq.${encodeURIComponent(user.id)}&select=*`,
        { headers, cache: 'no-store' }
      ),
      fetch(
        `${url}/rest/v1/orders?user_id=eq.${encodeURIComponent(user.id)}&select=*`,
        { headers, cache: 'no-store' }
      ),
      fetch(
        `${url}/rest/v1/reviews?user_id=eq.${encodeURIComponent(user.id)}&select=*`,
        { headers, cache: 'no-store' }
      ),
    ]);

  const [profile, addresses, favorites, orders, reviews] = await Promise.all([
    profileRes.ok ? profileRes.json() : [],
    addressesRes.ok ? addressesRes.json() : [],
    favoritesRes.ok ? favoritesRes.json() : [],
    ordersRes.ok ? ordersRes.json() : [],
    reviewsRes.ok ? reviewsRes.json() : [],
  ]);

  return NextResponse.json({
    ok: true,
    mode: 'supabase',
    exportedAt: new Date().toISOString(),
    data: {
      profile: Array.isArray(profile) ? profile[0] ?? null : null,
      addresses,
      favorites,
      orders,
      reviews,
    },
  });
}
