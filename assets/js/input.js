checkLogin();

loadNavbar();

function loadNavbar() {
  fetch("components/navbar.html")
    .then((r) => r.text())

    .then((html) => {
      navbar.innerHTML = html;
    });
}

async function save() {
  const user = getUser();

  await API("add", {
    user_id: user.user_id,

    tanggal,

    jenis,

    judul,

    nominal,

    keterangan: "",
  });

  alert("Berhasil");
}
