# PasteFix

Extension VS Code untuk merapikan kode multi-baris setelah kamu paste. PasteFix memakai formatter bahasa yang sudah tersedia di VS Code, jadi ia tidak mengirim kode ke server dan tidak mengarang perubahan sendiri.

> Status: versi awal. PasteFix merapikan format; ia belum memperbaiki bug atau kesalahan logika.

## Fitur

- Memformat kode multi-baris otomatis setelah paste.
- Perintah manual **PasteFix: Format Selection or Document**.
- Mengikuti formatter dan pengaturan bahasa aktif di VS Code.
- Jika tidak ada formatter yang cocok, teks dibiarkan apa adanya.

## Prasyarat

- VS Code 1.85 atau lebih baru.
- Node.js 20 atau lebih baru dan npm, untuk membangun proyek.
- Formatter untuk bahasa yang dipakai. Contoh: Prettier untuk JavaScript/TypeScript/JSON, atau formatter Python seperti Black.

## Coba langsung dari source

1. Clone repo ini atau download ZIP lalu ekstrak.
2. Buka folder `pastefix` di VS Code.
3. Buka terminal di folder proyek dan jalankan:

   ```sh
   npm install
   npm run compile
   ```

4. Tekan `F5`. VS Code akan membuka jendela **Extension Development Host**.
5. Di jendela baru, buka file kode yang bahasanya punya formatter aktif, lalu paste beberapa baris kode.
6. Untuk menjalankan manual, buka Command Palette dengan `Ctrl+Shift+P`, lalu pilih **PasteFix: Format Selection or Document**.

## Pasang formatter

PasteFix tidak menyertakan formatter. Pasang formatter yang kamu percaya dari Extensions di VS Code, lalu pilih sebagai formatter default bila diminta. Contohnya, pasang Prettier untuk JavaScript/TypeScript/JSON atau formatter Python untuk Python. Ikuti petunjuk resmi masing-masing extension.

Jika paste tidak berubah, cek bahwa file dikenali dengan bahasa yang benar dan formatter terpasang. Coba juga perintah manual dari Command Palette.

## Pengaturan

Di Settings cari `PasteFix`:

- `pastefix.formatOnPaste`: aktif/nonaktif format otomatis (default `true`).
- `pastefix.minCharacters`: panjang minimum teks paste yang dicoba (default `8`).

## Bangun paket VSIX

```sh
npm install
npm run compile
npx vsce package
```

VSIX akan dibuat di folder proyek. Untuk memasangnya, buka Extensions, klik menu `...`, pilih **Install from VSIX...**, lalu pilih file tersebut.

## Terbitkan ke Marketplace

1. Buat akun publisher Visual Studio Marketplace dan personal access token sesuai panduan Microsoft.
2. Ganti nilai `publisher` di `package.json` dengan ID publisher milikmu.
3. Jalankan `npm install`, `npm run compile`, lalu `npx vsce package`.
4. Uji VSIX lokal. Setelah siap, login dengan `npx vsce login <publisher-id>` dan terbitkan dengan `npx vsce publish`.

Jangan commit token atau rahasia ke repo. Periksa hasil paket sebelum dipublikasikan.

## Pengembangan

```sh
npm install
npm run watch
```

Tekan `F5` untuk membuka Extension Development Host. Kontribusi dan laporan bug dipersilakan lewat Issues dan Pull Requests.

## Privasi

PasteFix bekerja melalui API formatter VS Code pada dokumen lokal. Extension ini sendiri tidak mengirim konten ke layanan jaringan. Formatter pihak ketiga bisa punya kebijakan sendiri; periksa dokumentasinya.

## Lisensi

MIT. Lihat [LICENSE](LICENSE).
