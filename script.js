const nama = "Dzakwan Abyan Zuhair";
let tugas = 90;
let uts = 70;
let uas = 100;

let nilaiAkhir = (tugas * 30 / 100) +
                 (uts * 30 / 100) +
                 (uas * 40 / 100);

let status;

if (nilaiAkhir >= 60) {
    status = "LULUS";
} else {
    status = "TIDAK LULUS";
}

console.log("Nama Mahasiswa: " + nama);
console.log("Nilai Akhir: " + nilaiAkhir);
console.log("Status Kelulusan: " + status);
