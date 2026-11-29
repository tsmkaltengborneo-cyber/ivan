'use server';
import { redirect } from 'next/navigation';
import { q, tx } from '@/lib/db';
import { readCart, writeCart } from '@/lib/cart';

export async function tambah(f) { const c = await readCart(), id = String(parseInt(f.get('id')) || 0); c[id] = (c[id] || 0) + 1; await writeCart(c); redirect('/?ok=1'); }
export async function hapus(f) { const c = await readCart(); delete c[String(parseInt(f.get('id')))]; await writeCart(c); redirect('/keranjang'); }
export async function perbarui(f) {
  const c = {}; for (const [k, v] of f.entries()) if (k.startsWith('qty_') && +v > 0) c[k.slice(4)] = +v;
  await writeCart(c); redirect('/keranjang');
}
export async function pesan(f) {
  const c = await readCart(), ids = Object.keys(c).map(Number).filter(Boolean);
  const s = (k) => String(f.get(k) ?? '').trim(), nama = s('nama'), tel = s('telepon'), al = s('alamat');
  if (!nama || !tel || !al || !ids.length) redirect('/keranjang?err=1');
  let oid;
  try {
    oid = await tx(async (db) => {
      // harga & stok selalu diambil dari database, bukan dari browser
      const ps = (await db.query('SELECT id,harga,stok FROM produk WHERE id=ANY($1::int[]) FOR UPDATE', [ids])).rows;
      let total = 0;
      const rows = ps.map((p) => ({ ...p, qty: Math.min(c[p.id], p.stok) })).filter((r) => r.qty > 0);
      rows.forEach((r) => (total += r.qty * r.harga));
      if (!rows.length) throw new Error('Stok habis');
      const pid = (await db.query('INSERT INTO pelanggan(nama,telepon,alamat) VALUES($1,$2,$3) RETURNING id', [nama, tel, al])).rows[0].id;
      const o = (await db.query('INSERT INTO pesanan(pelanggan_id,total) VALUES($1,$2) RETURNING id', [pid, total])).rows[0].id;
      for (const r of rows) {
        await db.query('INSERT INTO detail_pesanan(pesanan_id,produk_id,qty,harga) VALUES($1,$2,$3,$4)', [o, r.id, r.qty, r.harga]);
        await db.query('UPDATE produk SET stok=stok-$1 WHERE id=$2', [r.qty, r.id]);
      }
      return o;
    });
  } catch (e) { redirect('/keranjang?err=1'); }
  await writeCart({}); redirect('/keranjang?sukses=' + oid);
}
