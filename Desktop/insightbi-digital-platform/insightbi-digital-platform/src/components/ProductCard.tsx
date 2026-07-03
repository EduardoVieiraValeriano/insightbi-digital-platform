import Link from 'next/link';
import { Product } from '@/data/products';
import { formatBRL } from '@/lib/format';
export function ProductCard({product}:{product:Product}){return <div className="card"><img className="cover" src={product.cover} alt={product.title}/><div className="card-body"><span className="badge">{product.category}</span><h3>{product.title}</h3><p className="muted">{product.subtitle}</p><div className="price">{formatBRL(product.price)}</div><Link className="btn" href={`/livros/${product.slug}`}>Ver livro</Link></div></div>}
