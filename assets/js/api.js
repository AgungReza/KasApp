async function API(action, data = {}) {
  const form = new FormData();

  form.append("action", action);

  for (const key in data) {
    form.append(key, data[key]);
  }

  const res = await fetch(CONFIG.API_URL, {
    method: "POST",

    body: form,
  });

  const text = await res.text();

  return JSON.parse(text);
}
