document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector('[aria-label="Open menu"]');
  let menu = document.querySelector(".categories");

  if (!menu) {
    menu = document.createElement("nav");
    menu.className = "categories page-menu";
    menu.innerHTML = `
      <a class="category" href="index.html"><i class="material-icons">home</i>Home</a>
      <a class="category" href="search.html"><i class="material-icons">search</i>Search</a>
      <a class="category" href="explore.html"><i class="material-icons">explore</i>Explore</a>
      <a class="category" href="subscriptions.html"><i class="material-icons">subscriptions</i>Subscriptions</a>
      <a class="category" href="library.html"><i class="material-icons">video_library</i>Library</a>
      <a class="category" href="watch.html"><i class="material-icons">play_circle</i>Watch video</a>
    `;
    menu.setAttribute("aria-label", "Site menu");
    document.body.insertBefore(menu, document.querySelector("main"));
  }

  menu.id = "site-menu";
  menuButton.setAttribute("aria-controls", menu.id);

  // Start with the menu hidden every time a page loads.
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");

  menuButton.addEventListener("click", function () {
    const isOpen = document.body.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
});
