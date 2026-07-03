import { NextRequest, NextResponse } from 'next/server';
import { MercadoPagoConfig, Payment } from 'mercadopago';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const paymentId = body?.data?.id || body?.id;
  if (!paymentId) return NextResponse.json({ ok: true, message: 'Sem payment id' });

  const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  if (!token) return NextResponse.json({ error: 'Mercado Pago token ausente' }, { status: 500 });

  const client = new MercadoPagoConfig({ accessToken: token });
  const paymentClient = new Payment(client);
  const payment = await paymentClient.get({ id: String(paymentId) });

  const productId = payment.metadata?.product_id;
  const buyerEmail = payment.payer?.email;
  const status = payment.status;

  const supabase = getSupabaseAdmin();
  await supabase.from('orders').upsert({
    mercado_pago_payment_id: String(paymentId),
    product_id: productId,
    buyer_email: buyerEmail,
    status,
    amount: payment.transaction_amount,
    raw: payment
  }, { onConflict: 'mercado_pago_payment_id' });

  if (status === 'approved' && buyerEmail && productId) {
    await supabase.from('entitlements').upsert({
      buyer_email: buyerEmail,
      product_id: productId,
      active: true
    }, { onConflict: 'buyer_email,product_id' });
  }

  return NextResponse.json({ ok: true });
}
