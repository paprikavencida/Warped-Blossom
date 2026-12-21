const tabs = document.querySelectorAll(".collection-tab");
const items = document.querySelectorAll(".clothing-card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {

    const filter = tab.dataset.filter;

    // Atualiza a aba selecionada
    tabs.forEach((button) => {
      button.classList.remove("active");
      button.setAttribute("aria-pressed", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-pressed", "true");

    // Filtra as peças
    items.forEach((item) => {
      const collection = item.dataset.collection;

      if (filter === "all" || collection === filter) {
        item.hidden = false;
      } else {
        item.hidden = true;
      }
    });

  });
});
