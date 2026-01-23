const form = document.getElementById("leadForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const { error } = await client
    .from("leads")
    .insert([{ name, email, message }]);

  if (error) {
    console.log(error);
    return;
  }

  alert("Message sent! ✅");
  form.reset();
});


