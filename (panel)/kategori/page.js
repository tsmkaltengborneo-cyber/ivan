import { q } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import HapusForm from '@/components/HapusForm';
import { simpanKategori, hapusKategori } from '@/app/admin/actions';
export default async function Kategori({ searchParams }) {
  await requireAdmin(); const sp = await searchParams;
  const list = await q('SELECT * FROM kategori ORDER BY nama'), ed = list.find((x) => x.id == sp.edit);
  return <><h1>Kategori Produk</h1>
    <form action={simpanKategori} className="box" key={ed?.id ?? 0}><input type="hidden" name="id" value={ed?.id ?? 0} /><label>Nama Kategori</label>
      <input name="nama" defaultValue={ed?.nama ?? ''} required /><button className="btn">{ed ? 'Update' : 'Tambah'}</button></form>
    <div className="box"><table><thead><tr><th>#</th><th>Nama</th><th>Aksi</th></tr></thead><tbody>
      {list.map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.nama}</td><td><a className="btn sm" href={'?edit=' + r.id}>Edit</a> <HapusForm action={hapusKategori} id={r.id} msg="Hapus kategori?" /></td></tr>)}</tbody></table></div></>;
}
