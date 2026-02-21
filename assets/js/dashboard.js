document.addEventListener("DOMContentLoaded", function () {
  checkLogin();

  init();
});

async function init() {
  await loadTahun();

  await loadDashboard();
}

async function loadDashboard() {
  const user = getUser();

  const data = await API("get", {
    user_id: user.user_id,
  });

  let pemasukan = 0;

  let pengeluaran = 0;

  const tahun = document.getElementById("filterTahun").value;

  const bulan = document.getElementById("filterBulan").value;

  data.forEach((d) => {
    const tgl = new Date(d[2]);

    if (
      (tahun == "" || tgl.getFullYear() == tahun) &&
      (bulan == "" || tgl.getMonth() == bulan)
    ) {
      if (d[3] == "pemasukan") pemasukan += Number(d[5]);
      else pengeluaran += Number(d[5]);
    }
  });

  document.getElementById("saldo").innerHTML = rupiah(pemasukan - pengeluaran);

  document.getElementById("pemasukan").innerHTML = rupiah(pemasukan);

  document.getElementById("pengeluaran").innerHTML = rupiah(pengeluaran);

  document.getElementById("selisih").innerHTML = rupiah(
    pemasukan - pengeluaran,
  );
}

async function loadTahun() {
  const user = getUser();

  const data = await API("get", {
    user_id: user.user_id,
  });

  const tahunSet = new Set();

  data.forEach((d) => {
    tahunSet.add(new Date(d[2]).getFullYear());
  });

  let html = '<option value="">Semua Tahun</option>';

  tahunSet.forEach((t) => {
    html += `<option value="${t}">${t}</option>`;
  });

  document.getElementById("filterTahun").innerHTML = html;
}

function rupiah(angka) {
  return "Rp " + new Intl.NumberFormat("id-ID").format(angka);
}
