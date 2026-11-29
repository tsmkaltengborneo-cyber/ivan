import { requireSuper } from '@/lib/auth';
import Kop from '@/components/Kop';
import { PrintBtn } from '@/components/Client';
// [fitur, Superadmin, Admin, User/Pelanggan]  1=ya 0=tidak 2=tidak perlu login
const H = [['Beranda / Katalog Produk', 1, 1, 1], ['Mencari dan Memfilter Produk', 1, 1, 1], ['Melihat Stok Produk', 1, 1, 1], ['Menambah ke Keranjang', 0, 0, 1], ['Checkout / Membuat Pesanan', 0, 0, 1],
  ['Login Dashboard', 1, 1, 0], ['Dashboard (statistik, stok menipis)', 1, 1, 0], ['Melihat Data Produk', 1, 1, 0], ['Menambah Data Produk', 1, 1, 0], ['Mengedit Data Produk', 1, 1, 0], ['Menghapus Data Produk', 1, 1, 0],
  ['Mengelola Kategori Produk', 1, 1, 0], ['Melihat dan Mengedit Data Pelanggan', 1, 1, 0], ['Menghapus Data Pelanggan', 1, 0, 0], ['Melihat Data Pesanan', 1, 1, 0], ['Mengubah Status Pesanan', 1, 1, 0],
  ['Membatalkan Pesanan (stok kembali)', 1, 1, 0], ['Menghapus Data Pesanan', 1, 0, 0], ['Mencetak Nota Pesanan', 1, 1, 0], ['Laporan Penjualan', 1, 1, 0], ['Laporan Stok Produk', 1, 1, 0],
  ['Laporan Produk Terlaris', 1, 1, 0], ['Mengelola Akun Admin', 1, 0, 0], ['Mengelola Hak Akses', 1, 0, 0], ['Logout', 1, 1, 2]];
const S = (v) => v === 1 ? <span className="ya">✓</span> : <span className="tdk">{v === 2 ? '✗*' : '✗'}</span>;
export default async function HakAkses() {
  await requireSuper();
  return <><div className="box noprint"><PrintBtn /> <a className="btn" href="/admin/akun">Atur Role Akun Admin →</a></div>
    <div className="box"><Kop judul="TABEL HAK AKSES IVAN MODIFIKASI" sub="✓ = Memiliki akses, ✗ = Tidak memiliki akses" />
      <table className="matrix"><thead><tr><th>No</th><th>Fitur / Menu</th><th>Superadmin</th><th>Admin</th><th>User/Pelanggan</th></tr></thead><tbody>
        {H.map((r, i) => <tr key={r[0]}><td>{i + 1}</td><td>{r[0]}</td><td>{S(r[1])}</td><td>{S(r[2])}</td><td>{S(r[3])}</td></tr>)}</tbody></table>
      <p><small>* Pelanggan tidak perlu login, jadi tidak ada logout. Hak akses dijaga di server (lib/auth.js), bukan hanya dengan menyembunyikan tombol.</small></p></div></>;
}
