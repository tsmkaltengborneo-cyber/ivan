import { q } from '@/lib/db';
import { rp } from '@/lib/util';
import { tambah } from './actions';
export default async function Home({ searchParams }) {
  const sp = await searchParams, s = (sp.q || '').trim(), k = parseInt(sp.k) || 0;
  const items = await q(`SELECT p.*,k.nama kat FROM produk p LEFT JOIN kategori k ON k.id=p.kategori_id
    WHERE (p.nama ILIKE $1 OR p.merk ILIKE $1) AND ($2::int=0 OR p.kategori_id=$2::int) ORDER BY p.nama`, [`%${s}%`, k]);
  const kats = await q('SELECT * FROM kategori ORDER BY nama');
  return <>
    <div className="hero"><h1>Sparepart Motor Lengkap</h1><p>Mesin, kelistrikan, rem, ban, knalpot, dan aksesoris modifikasi. Kualitas terbaik, harga bersahabat.</p></div>
    <div className="wrap">
      {sp.ok && <div className="msg">Produk ditambahkan ke keranjang. <a href="/keranjang"><b>Lihat keranjang →</b></a></div>}
      <form className="filter"><input name="q" placeholder="Cari produk atau merk..." defaultValue={s} />
        <select name="k" defaultValue={k}><option value="0">Semua Kategori</option>{kats.map((c) => <option key={c.id} value={c.id}>{c.nama}</option>)}</select>
        <button className="btn">Cari</button></form>
      <div className="grid">{items.map((p) => <div className="card" key={p.id}>
        <div className="img">{p.gambar ? <img src={p.gambar} alt={p.nama} /> : '🏍️'}</div>
        <div className="b"><span className="merk">{p.merk} · {p.kat}</span><b>{p.nama}</b><small>{p.deskripsi}</small>
          <span className="harga">{rp(p.harga)}</span><span className="stok">Stok: {p.stok}</span>
          {p.stok > 0 ? <form action={tambah}><input type="hidden" name="id" value={p.id} /><button className="btn" style={{ width: '100%' }}>+ Keranjang</button></form> : <span className="btn gray">Habis</span>}
        </div></div>)}
        {!items.length && <p>Produk tidak ditemukan.</p>}</div>
    </div></>;
}
