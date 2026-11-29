import { q } from '@/lib/db';
import { rp } from '@/lib/util';
import { requireAdmin } from '@/lib/auth';
import HapusForm from '@/components/HapusForm';
import { simpanProduk, hapusProduk } from '@/app/admin/actions';
export default async function Produk({ searchParams }) {
  await requireAdmin(); const sp = await searchParams;
  const kats = await q('SELECT * FROM kategori ORDER BY nama');
  const list = await q('SELECT p.*,k.nama kat FROM produk p LEFT JOIN kategori k ON k.id=p.kategori_id ORDER BY p.id DESC');
  const ed = list.find((x) => x.id == sp.edit);
  return <><h1>Data Produk</h1>
    <form action={simpanProduk} className="box" key={ed?.id ?? 0}><h3>{ed ? 'Edit' : 'Tambah'} Produk</h3><input type="hidden" name="id" value={ed?.id ?? 0} />
      <div className="row2">
        <div><label>Nama Produk</label><input name="nama" defaultValue={ed?.nama ?? ''} required /></div>
        <div><label>Merk</label><input name="merk" defaultValue={ed?.merk ?? ''} /></div>
        <div><label>Kategori</label><select name="kategori_id" defaultValue={ed?.kategori_id ?? ''}>{kats.map((k) => <option key={k.id} value={k.id}>{k.nama}</option>)}</select></div>
        <div><label>Link Gambar (https://...)</label><input name="gambar" type="url" defaultValue={ed?.gambar ?? ''} placeholder="opsional" /></div>
        <div><label>Harga (Rp)</label><input type="number" name="harga" defaultValue={ed?.harga ?? ''} required min="0" /></div>
        <div><label>Stok</label><input type="number" name="stok" defaultValue={ed?.stok ?? ''} required min="0" /></div></div>
      <label>Deskripsi</label><textarea name="deskripsi" rows="2" defaultValue={ed?.deskripsi ?? ''}></textarea>
      <button className="btn">Simpan</button> {ed && <a className="btn gray" href="/admin/produk">Batal</a>}</form>
    <div className="box"><table><thead><tr><th>#</th><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Aksi</th></tr></thead><tbody>
      {list.map((r) => <tr key={r.id}><td>{r.id}</td><td><b>{r.nama}</b><br /><small>{r.merk}</small></td><td>{r.kat}</td><td>{rp(r.harga)}</td><td>{r.stok}</td>
        <td><a className="btn sm" href={'?edit=' + r.id}>Edit</a> <HapusForm action={hapusProduk} id={r.id} msg="Hapus produk?" /></td></tr>)}</tbody></table></div></>;
}
