const searchInput = document.querySelector("#bookSearch");
const bookCards = [...document.querySelectorAll(".book-card")];
const emptyState = document.querySelector("#emptyState");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  bookCards.forEach((card) => {
    const searchableText = `${card.dataset.search} ${card.textContent}`.toLowerCase();
    const matches = searchableText.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
});

const notifyForm = document.querySelector("#notifyForm");
const formMessage = document.querySelector("#formMessage");

notifyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.querySelector("#bookTitle").value.trim();
  formMessage.textContent = `Thanks! Your request for "${title}" has been noted in this demo.`;
  notifyForm.reset();
});

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
