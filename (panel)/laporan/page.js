import { q } from '@/lib/db';
import { rp, tgl } from '@/lib/util';
import { requireAdmin } from '@/lib/auth';
import Kop from '@/components/Kop';
import { PrintBtn } from '@/components/Client';
const fd = (s) => s.split('-').reverse().join('-');
export default async function Laporan({ searchParams }) {
  await requireAdmin(); const sp = await searchParams, j = sp.jenis || '';
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' });
  const a = sp.dari || today.slice(0, 8) + '01', b = sp.sampai || today;
  const tabs = <div className="tabs noprint"><a className="btn" href="?jenis=penjualan">📈 Penjualan</a><a className="btn" href="?jenis=stok">📦 Stok Produk</a><a className="btn" href="?jenis=terlaris">🏆 Produk Terlaris</a></div>;
  if (j === 'penjualan') {
    const rows = await q("SELECT p.*,c.nama FROM pesanan p JOIN pelanggan c ON c.id=p.pelanggan_id WHERE (p.tanggal AT TIME ZONE 'Asia/Jakarta')::date BETWEEN $1 AND $2 AND p.status<>'Batal' ORDER BY p.tanggal", [a, b]);
    const t = rows.reduce((s, r) => s + r.total, 0);
    return <><h1>Laporan Penjualan</h1>{tabs}
      <form className="box noprint" style={{ display: 'flex', gap: 10, alignItems: 'end' }}><input type="hidden" name="jenis" value="penjualan" />
        <div><label>Dari</label><input type="date" name="dari" defaultValue={a} style={{ margin: 0 }} /></div>
        <div><label>Sampai</label><input type="date" name="sampai" defaultValue={b} style={{ margin: 0 }} /></div><button className="btn">Tampilkan</button><PrintBtn /></form>
      <div className="box"><Kop judul="LAPORAN PENJUALAN" sub={`Periode ${fd(a)} s/d ${fd(b)}`} />
        <table><thead><tr><th>No</th><th>Tanggal</th><th>Pelanggan</th><th>Status</th><th>Total</th></tr></thead><tbody>
          {rows.map((r, i) => <tr key={r.id}><td>{i + 1}</td><td>{tgl(r.tanggal)}</td><td>{r.nama}</td><td>{r.status}</td><td>{rp(r.total)}</td></tr>)}
          <tr><th colSpan="4">TOTAL PENJUALAN ({rows.length} transaksi)</th><th>{rp(t)}</th></tr></tbody></table></div></>;
  }
  if (j === 'stok') {
    const rows = await q('SELECT p.*,k.nama kat FROM produk p LEFT JOIN kategori k ON k.id=p.kategori_id ORDER BY k.nama,p.nama');
    const t = rows.reduce((s, r) => s + r.harga * r.stok, 0);
    return <><h1>Laporan Stok Produk</h1>{tabs}<div className="box noprint"><PrintBtn /></div>
      <div className="box"><Kop judul="LAPORAN STOK PRODUK" />
        <table><thead><tr><th>No</th><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Nilai Stok</th></tr></thead><tbody>
          {rows.map((r, i) => <tr key={r.id}><td>{i + 1}</td><td>{r.nama} <small>({r.merk})</small></td><td>{r.kat}</td><td>{rp(r.harga)}</td><td>{r.stok}</td><td>{rp(r.harga * r.stok)}</td></tr>)}
          <tr><th colSpan="5">TOTAL NILAI PERSEDIAAN</th><th>{rp(t)}</th></tr></tbody></table></div></>;
  }
  if (j === 'terlaris') {
    const rows = await q("SELECT pr.nama,pr.merk,SUM(d.qty)::int jml,SUM(d.qty*d.harga) omzet FROM detail_pesanan d JOIN produk pr ON pr.id=d.produk_id JOIN pesanan p ON p.id=d.pesanan_id WHERE p.status<>'Batal' GROUP BY pr.id ORDER BY jml DESC LIMIT 10");
    return <><h1>Produk Terlaris</h1>{tabs}<div className="box noprint"><PrintBtn /></div>
      <div className="box"><Kop judul="LAPORAN PRODUK TERLARIS" sub="10 teratas" />
        <table><thead><tr><th>Peringkat</th><th>Produk</th><th>Merk</th><th>Terjual</th><th>Omzet</th></tr></thead><tbody>
          {rows.map((r, i) => <tr key={r.nama}><td>{i + 1}</td><td>{r.nama}</td><td>{r.merk}</td><td>{r.jml}</td><td>{rp(r.omzet)}</td></tr>)}</tbody></table></div></>;
  }
  return <><h1>Laporan (Cetak / Simpan PDF)</h1>
    <div className="stats"><a className="stat" href="?jenis=penjualan"><b>📈 Laporan Penjualan</b><small>Per periode tanggal</small></a>
      <a className="stat" href="?jenis=stok"><b>📦 Laporan Stok Produk</b><small>Stok &amp; nilai persediaan</small></a>
      <a className="stat" href="?jenis=terlaris"><b>🏆 Produk Terlaris</b><small>Berdasarkan jumlah terjual</small></a></div>
    <p>Buka laporan, klik <b>Cetak / Simpan PDF</b>, lalu pilih printer atau &quot;Save as PDF&quot;.</p></>;
}
