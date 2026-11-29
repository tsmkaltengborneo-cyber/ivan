import { readCart } from '@/lib/cart';
export default async function TokoLayout({ children }) {
  const n = Object.values(await readCart()).reduce((a, b) => a + (+b || 0), 0);
  return <>
    <div className="top"><a className="logo" href="/">IVAN <span>MODIFIKASI</span></a>
      <nav><a href="/">Produk</a><a href="/keranjang">🛒 Keranjang ({n})</a><a className="btn sm navadmin" href="/admin">⚙️ Admin / Back End</a></nav></div>
    {children}
    <footer>© {new Date().getFullYear()} Ivan Modifikasi — Toko Sparepart &amp; Modifikasi Motor Lengkap · <a href="/admin" style={{ color: '#ff5a1f' }}>Login Admin</a></footer>
  </>;
}
