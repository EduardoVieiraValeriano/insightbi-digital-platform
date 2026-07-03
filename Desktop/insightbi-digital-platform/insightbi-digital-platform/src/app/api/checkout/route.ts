import { NextRequest, NextResponse } from 'next/server';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { products } from '@/data/products';

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const productId = String(form.get('productId') || '');
  const product = products.find((p) => p.id === productId);
  if (!product) return NextResponse.json({ error: 'Produto não encontrado' }, { status: 404 });

  const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  if (!token) {
    return NextResponse.json({
      error: 'MERCADO_PAGO_ACCESS_TOKEN não configurado. Configure o .env para ativar o checkout.'
    }, { status: 500 });
  }

  const client = new MercadoPagoConfig({ accessToken: token });
  const preference = new Preference(client);
  const result = await preference.create({
    body: {
      items: [{
        id: product.id,
        title: product.title,
        description: product.subtitle,
        quantity: 1,
        unit_price: product.price,
        currency_id: 'BRL'
      }],
      back_urls: {
        success: `${siteUrl}/minha-conta?status=sucesso`,
        failure: `${siteUrl}/livros/${product.slug}?status=falha`,
        pending: `${siteUrl}/minha-conta?status=pendente`
      },
      auto_return: 'approved',
      notification_url: `${siteUrl}/api/webhooks/mercadopago`,
      metadata: { product_id: product.id, product_slug: product.slug }
    }
  });

  const initPoint = result.init_point || result.sandbox_init_point;
  return NextResponse.redirect(initPoint || siteUrl, 303);
}
