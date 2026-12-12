const catalog = document.querySelector("#carta");
const categoriesContainer = catalog.querySelector(".catalog-categories");
const offerCards = document.querySelectorAll(".offer-card");
const menuSection = document.querySelector("#menu");
const categoryLabels = {
  dulce: { title: "Pastelería y cosas dulces", label: "DULCE", id: "menu-pasteleria" },
  salado: { title: "Comidas saladas", label: "SALADO", id: "menu-comidas" },
};

function showCategory(categoryId) {
  const selectedCategory = document.getElementById(categoryId);
  if (!selectedCategory) return;

  const selectedSection = selectedCategory.closest(".menu-category");
  catalog.hidden = false;
  Array.from(categoriesContainer.children).forEach((category) => {
    category.hidden = category !== selectedSection;
  });
  selectedSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function createProductCard(product, category) {
  const article = document.createElement("article");
  article.className = "menu-item";

  const image = document.createElement("div");
  image.className = `menu-item-image menu-item-${category}`;
  if (product.image) {
    const photo = document.createElement("img");
    photo.src = product.image;
    photo.alt = product.name;
    photo.loading = "lazy";
    image.append(photo);
  } else {
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = product.icon || "🍋";
    image.append(icon);
  }

  const copy = document.createElement("div");
  copy.className = "menu-item-copy";
  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = categoryLabels[category].label;
  const title = document.createElement("h4");
  title.textContent = product.name;
  const description = document.createElement("p");
  description.textContent = product.description || "";
  const price = document.createElement("p");
  price.className = "menu-item-price";
  price.textContent = Number.isFinite(product.price)
    ? new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(product.price)
    : "Consultar precio";

  const availability = document.createElement("p");
  availability.className = `menu-item-availability${product.available === false ? " unavailable" : ""}`;
  availability.textContent = product.available === false ? "No disponible" : "Disponible";

  copy.append(eyebrow, title, description, price, availability);
  article.append(image, copy);
  return article;
}

function renderProducts(products) {
  ["dulce", "salado"].forEach((category) => {
    const categoryProducts = products.filter((product) => product.category === category);
    if (!categoryProducts.length) return;

    const section = document.createElement("section");
    section.className = "menu-category";
    section.setAttribute("aria-labelledby", categoryLabels[category].id);

    const heading = document.createElement("h3");
    heading.className = "menu-category-title";
    heading.id = categoryLabels[category].id;
    heading.textContent = categoryLabels[category].title;

    const grid = document.createElement("div");
    grid.className = "catalog-grid";
    categoryProducts.forEach((product) => grid.append(createProductCard(product, category)));

    const back = document.createElement("button");
    back.className = "menu-back";
    back.type = "button";
    back.textContent = "Volver a las categorías";
    back.addEventListener("click", () => {
      catalog.hidden = true;
      Array.from(categoriesContainer.children).forEach((item) => { item.hidden = false; });
      menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    section.append(heading, grid, back);
    categoriesContainer.append(section);
  });
}

fetch("data/products.json")
  .then((response) => {
    if (!response.ok) throw new Error("No se pudo cargar el catálogo.");
    return response.json();
  })
  .then(renderProducts)
  .catch(() => {
    categoriesContainer.textContent = "No pudimos cargar el menú en este momento. Probá de nuevo más tarde.";
  });

offerCards.forEach((card) => {
  const link = card.querySelector(".card-link");
  const categoryId = link.getAttribute("href").slice(1);

  link.addEventListener("click", (event) => {
    event.preventDefault();
    showCategory(categoryId);
  });

  card.addEventListener("click", (event) => {
    if (!event.target.closest("a")) showCategory(categoryId);
  });
});
