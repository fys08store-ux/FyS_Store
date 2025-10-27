'use client';
import { useEffect, useState } from 'react';
import { supabaseClient } from '@/lib/supabaseClient';

export default function OrdersPage(){
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabaseClient.auth.getUser();
      setUser(user);
      if (!user) return;
      const { data } = await supabaseClient
        .from('orders')
        .select('id, created_at, email, amount_total, currency, payment_intent, status, items')
        .order('created_at', { ascending: false })
        .limit(100);
      setOrders(data||[]);
    })();
  }, []);

  if (!user) {
    return (
      <div className="container py-12">
        <h1 className="text-2xl font-bold mb-2">Órdenes</h1>
        <p>Necesitas iniciar sesión. <a className="underline" href="/login">Ir a login</a></p>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-bold mb-4">Órdenes</h1>
      <div className="overflow-auto">
        <table className="table">
          <thead><tr>
            <th className="th">Fecha</th><th className="th">Email</th><th className="th">Monto</th><th className="th">Estado</th><th className="th">Payment Intent</th><th className="th">Items</th>
          </tr></thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-t">
                <td className="td">{new Date(o.created_at).toLocaleString()}</td>
                <td className="td">{o.email || '-'}</td>
                <td className="td">{(o.amount_total/100).toLocaleString('es-CO')} {o.currency?.toUpperCase()}</td>
                <td className="td">{o.status}</td>
                <td className="td">{o.payment_intent?.slice(0,12)}…</td>
                <td className="td"><pre className="text-xs whitespace-pre-wrap">{JSON.stringify(o.items, null, 2)}</pre></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
