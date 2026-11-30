import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Donat Empuk 1 kg Tepung High-Protein

Bahan: 1000 g tepung protein tinggi, 12 g ragi instan, 110 g gula, 18 g garam, 2 telur, 500 ml susu hangat 37°C, 80 g mentega.

Cara:
1. Campur tepung, ragi, gula; tuang susu dan telur, aduk, diamkan 20 mnt (autolyse) agar gluten terbentuk perlahan.
2. Uleni 10-12 mnt, masukkan mentega dan garam, uleni sampai kalis (windowpane).
3. Proofing 60-90 mnt sampai 2x lipat.
4. Kempiskan, bagi 20 donat (±85 g), bentuk, lubangi tengah.
5. Proofing kedua 30-40 mnt sampai mengembang ringan.
6. Goreng 170-175°C, 2-3 mnt per sisi sampai keemasan, tiriskan.

Topping:
A. Glaze gula: 150 g gula halus + 3 sdm susu, celup donat hangat.
B. Meses cokelat: oles mentega leleh, tabur meses/gula kayu manis.

Tips:
1. Anti-berminyak: jaga minyak 170-175°C, jangan goreng sekaligus banyak.
2. Mengembang penuh: jangan over-proof; tekan pelan, adonan kembali perlahan.
3. Tetap lembut: jangan goreng terlalu lama; simpan dingin dalam wadah tertutup.`;

const outPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
