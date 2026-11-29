import { q } from '@/lib/db';
import { rp, tgl } from '@/lib/util';
import { requireAdmin } from '@/lib/auth';
import Kop from '@/components/Kop';
import HapusForm from '@/components/HapusForm';
import { PrintBtn } from '@/components/Client';
import { ubahStatus, hapusPesanan } from '@/app/admin/actions';
export default async function Pesanan({ searchParams }) {
  const a = await requireAdmin(), su = a.role === 'superadmin', sp = await searchParams;
  if (sp.id) {
    const o = (await q('SELECT p.*,c.nama,c.telepon,c.alamat FROM pesanan p JOIN pelanggan c ON c.id=p.pelanggan_id WHERE p.id=$1', [parseInt(sp.id) || 0]))[0];
    if (!o) return <><p>Pesanan tidak ditemukan.</p><a className="btn gray" href="/admin/pesanan">Kembali</a></>;
    const items = await q('SELECT d.*,pr.nama FROM detail_pesanan d JOIN produk pr ON pr.id=d.produk_id WHERE d.pesanan_id=$1', [o.id]);
    return <><h1>Pesanan #{o.id}</h1>
      <div className="box"><Kop judul={'NOTA PESANAN #' + o.id} />
        <p><b>Pelanggan:</b> {o.nama} ({o.telepon})<br /><b>Alamat:</b> {o.alamat}<br /><b>Tanggal:</b> {tgl(o.tanggal)} · <b>Status:</b> {o.status}</p>
        <table><thead><tr><th>Produk</th><th>Harga</th><th>Qty</th><th>Subtotal</th></tr></thead><tbody>
          {items.map((i) => <tr key={i.id}><td>{i.nama}</td><td>{rp(i.harga)}</td><td>{i.qty}</td><td>{rp(i.harga * i.qty)}</td></tr>)}
          <tr><th colSpan="3">TOTAL</th><th>{rp(o.total)}</th></tr></tbody></table></div>
      <form action={ubahStatus} className="box noprint"><input type="hidden" name="id" value={o.id} /><label>Ubah Status</label>
        <select name="status" defaultValue={o.status}>{['Baru', 'Diproses', 'Dikirim', 'Selesai', 'Batal'].map((s) => <option key={s}>{s}</option>)}</select>
        <button className="btn">Simpan</button> <PrintBtn /> <a className="btn gray" href="/admin/pesanan">Kembali</a></form></>;
  }
  const rows = await q('SELECT p.*,c.nama FROM pesanan p JOIN pelanggan c ON c.id=p.pelanggan_id ORDER BY p.id DESC');
  return <><h1>Data Pesanan</h1><div className="box"><table><thead><tr><th>No</th><th>Tanggal</th><th>Pelanggan</th><th>Total</th><th>Status</th><th>Aksi</th></tr></thead><tbody>
    {rows.map((r) => <tr key={r.id}><td>#{r.id}</td><td>{tgl(r.tanggal)}</td><td>{r.nama}</td><td>{rp(r.total)}</td><td><span className="badge">{r.status}</span></td>
      <td><a className="btn sm" href={'?id=' + r.id}>Detail</a> {su && <HapusForm action={hapusPesanan} id={r.id} msg="Hapus pesanan?" />}</td></tr>)}</tbody></table></div></>;
}
