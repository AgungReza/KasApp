checkLogin();

loadNavbar();

loadData();

function loadNavbar() {
  fetch("components/navbar.html")
    .then((r) => r.text())

    .then((html) => {
      navbar.innerHTML = html;
    });
}

async function loadData() {
  const user = getUser();

  const data = await API("get", {
    user_id: user.user_id,
  });

  let html = "";

  data.forEach((d) => {
    html += `

<tr>

<td>${d[2]}</td>

<td>${d[4]}</td>

<td>${d[5]}</td>

<td>

<button onclick="hapus('${d[0]}')">

Delete

</button>

</td>

</tr>

`;
  });

  list.innerHTML = html;
}

async function hapus(id) {
  const user = getUser();

  await API("delete", {
    id,

    user_id: user.user_id,
  });

  loadData();
}
