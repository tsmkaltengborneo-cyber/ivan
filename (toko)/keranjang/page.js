import { q } from '@/lib/db';
import { rp } from '@/lib/util';
import { readCart } from '@/lib/cart';
import { hapus, perbarui, pesan } from '../actions';
export default async function Keranjang({ searchParams }) {
  const sp = await searchParams, cart = await readCart(), ids = Object.keys(cart).map(Number).filter(Boolean);
  const rows = ids.length ? (await q('SELECT * FROM produk WHERE id=ANY($1::int[]) ORDER BY nama', [ids])).map((p) => {
    const qty = Math.min(cart[p.id], p.stok); return { ...p, qty, sub: qty * p.harga }; }) : [];
  const total = rows.reduce((a, r) => a + r.sub, 0);
  return <div className="wrap"><h1>Keranjang Belanja</h1>
    {sp.sukses && <div className="msg">Pesanan <b>#{parseInt(sp.sukses)}</b> berhasil dibuat! Admin akan segera menghubungi Anda. <a href="/">Belanja lagi</a></div>}
    {sp.err && <div className="msg err">Pesanan gagal. Lengkapi data pemesan dan pastikan stok tersedia.</div>}
    {!rows.length && !sp.sukses && <div className="box">Keranjang kosong. <a href="/"><b>Lihat produk</b></a></div>}
    {rows.length > 0 && <>
      <form action={perbarui} className="box"><table><thead><tr><th>Produk</th><th>Harga</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead><tbody>
        {rows.map((r) => <tr key={r.id}><td>{r.nama}</td><td>{rp(r.harga)}</td>
          <td><input type="number" name={'qty_' + r.id} defaultValue={r.qty} min="0" max={r.stok} style={{ width: 80, margin: 0 }} /></td>
          <td>{rp(r.sub)}</td>
          <td><button className="btn red sm" formAction={hapus} name="id" value={r.id}>Hapus</button></td></tr>)}
        <tr><th colSpan="3">TOTAL</th><th colSpan="2">{rp(total)}</th></tr></tbody></table><br /><button className="btn gray">Perbarui Jumlah</button></form>
      <form action={pesan} className="box"><h3>Data Pemesan</h3>
        <label>Nama</label><input name="nama" required /><label>No. Telepon / WA</label><input name="telepon" required />
        <label>Alamat Lengkap</label><textarea name="alamat" rows="3" required></textarea><button className="btn">Pesan Sekarang</button></form></>}
  </div>;
}
