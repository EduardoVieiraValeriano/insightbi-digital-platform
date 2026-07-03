import Link from 'next/link';
export function Header(){return <div className="container"><nav className="nav"><Link className="logo" href="/">Insight<span>BI</span> Livros</Link><div className="menu"><Link href="/livros">Livros</Link><Link href="/minha-conta">Meus Livros</Link><Link href="/admin">Admin</Link><Link href="/login">Login</Link></div></nav></div>}
