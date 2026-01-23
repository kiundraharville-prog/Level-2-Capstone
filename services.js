const cardsEl = document.getElementById("cards");

async function loadServices() {
  const { data, error } = await client
    .from("services")
    .select("*");

  if (error) {
    console.log(error);
    return;
  }

  cardsEl.innerHTML = data.map(service => `
    <div class="col-12 col-sm-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <img
          src="${service.image_url}"
          class="card-img-top"
          alt="${service.title}"
          style="height:180px; object-fit:cover;"
        >
        <div class="card-body">
          <h5 class="card-title">${service.title}</h5>
          <p class="card-text text-muted">${service.description}</p>
        </div>
      </div>
    </div>
  `).join("");
}

loadServices();


