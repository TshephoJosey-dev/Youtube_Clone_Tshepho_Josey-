document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector('[aria-label="Open menu"]');
  let menu = document.querySelector(".categories");

  if (!menu) {
    menu = document.createElement("nav");
    menu.className = "categories page-menu";
    document.body.insertBefore(menu, document.querySelector("main"));
  }

  menu.innerHTML = `
    <div class="category-section">
      <a class="category" href="index.html" data-page="index.html"><i class="material-icons">home</i>Home</a>
      <a class="category" href="search.html" data-page="search.html"><i class="material-icons">search</i>Search</a>
      <a class="category" href="explore.html" data-page="explore.html"><i class="material-icons">explore</i>Explore</a>
      <a class="category" href="subscriptions.html" data-page="subscriptions.html"><i class="material-icons">subscriptions</i>Subscriptions</a>
    </div>
    <div class="category-section">
      <a class="category" href="library.html" data-page="library.html"><i class="material-icons">video_library</i>Library</a>
      <a class="category" href="watch.html" data-page="watch.html"><i class="material-icons">play_circle</i>Watch video</a>
      <a class="category" href="library.html"><i class="material-icons">history</i>History</a>
      <a class="category" href="library.html"><i class="material-icons">video_label</i>Your videos</a>
      <a class="category" href="watch.html"><i class="material-icons">watch_later</i>Watch later</a>
      <a class="category" href="library.html"><i class="material-icons">expand_more</i>Show more</a>
    </div>
    <div class="category-section">
      <p class="category_heading">SUBSCRIPTIONS</p>
      <span class="category"><i class="material-icons">account_circle</i>Tshepho Mogashoa</span>
      <span class="category"><i class="material-icons">account_circle</i>Slyza Josey</span>
      <span class="category"><i class="material-icons">account_circle</i>Amogelang Pekane</span>
    </div>
    <div class="category-section">
      <a class="category" href="library.html"><i class="material-icons">settings</i>Settings</a>
      <a class="category" href="library.html"><i class="material-icons">history</i>Report History</a>
      <a class="category" href="library.html"><i class="material-icons">help</i>Help</a>
      <a class="category" href="library.html"><i class="material-icons">feedback</i>Send Feedback</a>
    </div>
    <div class="categories-footer">
      <div class="footer-section">
        <a href="#">About</a>
        <a href="#">Press</a>
        <a href="#">Copyright</a>
        <a href="#">Contact Us</a>
        <a href="#">Creator</a>
        <a href="#">Advertise</a>
        <a href="#">Developers</a>
      </div>
      <div class="footer-section">
        <a href="#">Terms</a>
        <a href="#">Privacy</a>
        <a href="#">Policy &amp; Safety</a>
        <a href="#">How YouTube works</a>
        <a href="#">Test new features</a>
      </div>
      <span class="copyright">&copy; 2026 Zaio YouTube Clone</span>
    </div>
  `;
  menu.setAttribute("aria-label", "Site menu");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const currentLink = menu.querySelector(`[data-page="${currentPage}"]`);
  if (currentLink) {
    currentLink.classList.add("active");
    currentLink.setAttribute("aria-current", "page");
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
