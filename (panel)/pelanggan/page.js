import { q } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import HapusForm from '@/components/HapusForm';
import { simpanPelanggan, hapusPelanggan } from '@/app/admin/actions';
export default async function Pelanggan({ searchParams }) {
  const a = await requireAdmin(), su = a.role === 'superadmin', sp = await searchParams;
  const list = await q('SELECT * FROM pelanggan ORDER BY id DESC'), ed = list.find((x) => x.id == sp.edit);
  return <><h1>Data Pelanggan</h1>
    <form action={simpanPelanggan} className="box" key={ed?.id ?? 0}><input type="hidden" name="id" value={ed?.id ?? 0} />
      <div className="row2"><div><label>Nama</label><input name="nama" defaultValue={ed?.nama ?? ''} required /></div>
        <div><label>Telepon</label><input name="telepon" defaultValue={ed?.telepon ?? ''} /></div></div>
      <label>Alamat</label><textarea name="alamat" rows="2" defaultValue={ed?.alamat ?? ''}></textarea><button className="btn">Simpan</button></form>
    <div className="box"><table><thead><tr><th>#</th><th>Nama</th><th>Telepon</th><th>Alamat</th><th>Aksi</th></tr></thead><tbody>
      {list.map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.nama}</td><td>{r.telepon}</td><td>{r.alamat}</td>
        <td><a className="btn sm" href={'?edit=' + r.id}>Edit</a> {su && <HapusForm action={hapusPelanggan} id={r.id} msg="Hapus pelanggan beserta pesanannya?" />}</td></tr>)}</tbody></table></div></>;
}
