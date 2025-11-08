const box = document.getElementById("search-box");
const container = document.getElementById("suggestions");

box.onclick = () => {
  var items = [];

  fetch("https://countriesnow.space/api/v0.1/countries")
    .then((response) => response.json())
    .then((json) => {
      const items = json.data;

      console.dir(json.data);

      container.innerHTML = items
        .map((countryObj) => `<p>${countryObj.country}</p>`)
        .join("");

      container.style.display = "block";
    });
};

document
  .getElementById("search-container")
  .addEventListener("mouseleave", () => {
    container.style.display = "none";
  });
