const totalEl = document.getElementById("totalServices");

async function loadHome() {
  const { data, error } = await client
    .from("services")
    .select("*");

  if (error) {
    console.log(error);
    return;
  }

  totalEl.textContent = data.length;
}

loadHome();

