import { q } from '@/lib/db';
import { rp, tgl } from '@/lib/util';
import { requireAdmin } from '@/lib/auth';
export default async function Dashboard({ searchParams }) {
  const a = await requireAdmin(), sp = await searchParams;
  const cnt = async (t) => +(await q(`SELECT COUNT(*)::int c FROM ${t}`))[0].c;
  const [np, nk, nc, no] = await Promise.all([cnt('produk'), cnt('kategori'), cnt('pelanggan'), cnt('pesanan')]);
  const omzet = (await q("SELECT COALESCE(SUM(total),0) s FROM pesanan WHERE status<>'Batal'"))[0].s;
  const baru = await q('SELECT p.*,c.nama pel FROM pesanan p JOIN pelanggan c ON c.id=p.pelanggan_id ORDER BY p.id DESC LIMIT 5');
  const tipis = await q('SELECT nama,stok FROM produk WHERE stok<=8 ORDER BY stok LIMIT 6');
  return <><h1>Dashboard</h1>
    <div className="msg">Selamat datang, <b>{a.nama}</b> — login sebagai <b>{a.role === 'superadmin' ? 'Superadmin' : 'Admin'}</b>.</div>
    {sp.ditolak && <div className="msg err">Halaman tersebut hanya untuk Superadmin.</div>}
    <div className="stats">{[[np, 'Produk'], [nk, 'Kategori'], [nc, 'Pelanggan'], [no, 'Pesanan'], [rp(omzet), 'Total Omzet']].map(([b, s]) => <div className="stat" key={s}><b>{b}</b><small>{s}</small></div>)}</div>
    <div className="box"><h3>Pesanan Terbaru</h3><table><thead><tr><th>No</th><th>Tanggal</th><th>Pelanggan</th><th>Total</th><th>Status</th></tr></thead><tbody>
      {baru.map((r) => <tr key={r.id}><td>#{r.id}</td><td>{tgl(r.tanggal)}</td><td>{r.pel}</td><td>{rp(r.total)}</td><td><span className="badge">{r.status}</span></td></tr>)}</tbody></table></div>
    <div className="box"><h3>⚠️ Stok Menipis (≤ 8)</h3><table><thead><tr><th>Produk</th><th>Stok</th></tr></thead><tbody>
      {tipis.map((r) => <tr key={r.nama}><td>{r.nama}</td><td>{r.stok}</td></tr>)}</tbody></table></div></>;
}
