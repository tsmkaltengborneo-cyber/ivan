import { q } from '@/lib/db';
import { requireSuper } from '@/lib/auth';
import HapusForm from '@/components/HapusForm';
import { simpanAkun, hapusAkun } from '@/app/admin/actions';
export default async function Akun({ searchParams }) {
  const me = await requireSuper(), sp = await searchParams;
  const list = await q('SELECT id,nama,username,role FROM admin ORDER BY role DESC,nama'), ed = list.find((x) => x.id == sp.edit);
  return <><h1>Kelola Akun Admin</h1>
    {sp.ok && <div className="msg">Data akun berhasil disimpan.</div>}{sp.err && <div className="msg err">{sp.err}</div>}
    <form action={simpanAkun} className="box" key={ed?.id ?? 0}><h3>{ed ? 'Edit' : 'Tambah'} Akun</h3><input type="hidden" name="id" value={ed?.id ?? 0} />
      <div className="row2"><div><label>Nama</label><input name="nama" defaultValue={ed?.nama ?? ''} required /></div>
        <div><label>Username</label><input name="username" defaultValue={ed?.username ?? ''} required /></div>
        <div><label>Password {ed ? '(kosongkan jika tidak diganti)' : ''}</label><input type="password" name="password" required={!ed} /></div>
        <div><label>Role / Tingkat Akses</label><select name="role" defaultValue={ed?.role ?? 'admin'}><option value="admin">Admin</option><option value="superadmin">Superadmin</option></select></div></div>
      <button className="btn">Simpan</button> {ed && <a className="btn gray" href="/admin/akun">Batal</a>}</form>
    <div className="box"><table><thead><tr><th>#</th><th>Nama</th><th>Username</th><th>Role</th><th>Aksi</th></tr></thead><tbody>
      {list.map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.nama}{r.id === me.id && <small> (Anda)</small>}</td><td>{r.username}</td>
        <td><span className={'badge ' + (r.role === 'superadmin' ? 'super' : '')}>{r.role === 'superadmin' ? 'Superadmin' : 'Admin'}</span></td>
        <td><a className="btn sm" href={'?edit=' + r.id}>Edit</a> {r.id !== me.id && <HapusForm action={hapusAkun} id={r.id} msg="Hapus akun ini?" />}</td></tr>)}</tbody></table></div></>;
}
