const catalog = document.querySelector("#carta");
const categories = Array.from(catalog.querySelectorAll(".menu-category"));
const offerCards = document.querySelectorAll(".offer-card");
const menuSection = document.querySelector("#menu");

function showCategory(categoryId) {
  const selectedCategory = document.getElementById(categoryId);
  const selectedSection = selectedCategory.closest(".menu-category");

  catalog.hidden = false;
  categories.forEach((category) => {
    category.hidden = category !== selectedSection;
  });
  selectedSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

offerCards.forEach((card) => {
  const link = card.querySelector(".card-link");
  const categoryId = link.getAttribute("href").slice(1);

  link.addEventListener("click", (event) => {
    event.preventDefault();
    showCategory(categoryId);
  });

  card.addEventListener("click", (event) => {
    if (!event.target.closest("a")) {
      showCategory(categoryId);
    }
  });
});

catalog.querySelectorAll(".menu-back").forEach((button) => {
  button.addEventListener("click", () => {
    catalog.hidden = true;
    categories.forEach((category) => {
      category.hidden = false;
    });
    menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
