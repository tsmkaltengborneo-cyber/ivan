import { requireAdmin } from '@/lib/auth';
import { SideLink } from '@/components/Client';
import { keluar } from '../actions';
export default async function Panel({ children }) {
  const a = await requireAdmin(), su = a.role === 'superadmin';
  const m = [['/admin', '📊 Dashboard'], ['/admin/kategori', '🗂️ Kategori'], ['/admin/produk', '🔩 Produk'], ['/admin/pelanggan', '👥 Pelanggan'],
    ['/admin/pesanan', '🧾 Pesanan'], ['/admin/laporan', '🖨️ Laporan'], ...(su ? [['/admin/akun', '👤 Akun Admin'], ['/admin/hak-akses', '🔐 Hak Akses']] : [])];
  return <div className="adm"><div className="side"><h2>IVAN <span>ADMIN</span></h2>
    <div className="rolebox">{a.nama}<br /><span className={'badge ' + (su ? 'super' : '')}>{su ? 'Superadmin' : 'Admin'}</span></div>
    {m.map(([h, t]) => <SideLink key={h} href={h}>{t}</SideLink>)}
    <a href="/" target="_blank">🌐 Lihat Toko</a><form action={keluar}><button>🚪 Keluar</button></form></div>
    <div className="main">{children}</div></div>;
}
