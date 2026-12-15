const temaDugmesi = document.querySelector("#tema-dugmesi");

temaDugmesi.addEventListener("click", function () {
  document.body.classList.toggle("karanlik-mod");

  if (document.body.classList.contains("karanlik-mod")) {
    temaDugmesi.textContent = "Açık moda geç";
  } else {
    temaDugmesi.textContent = "Koyu moda geç";
  }
});