 
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const chatRows = document.querySelectorAll(".chat-row");

const navItems = document.querySelectorAll(".nav-item");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase().trim();

  chatRows.forEach(row => {
    const name = row.dataset.name.toLowerCase();
    row.classList.toggle("hidden", !name.includes(query));
  });

  clearSearch.style.display = query ? "block" : "none";
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.dispatchEvent(new Event("input"));
});

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(nav => nav.classList.remove("active"));
    item.classList.add("active");
  });
});

document.getElementById("editBtn").addEventListener("click", () => {
  alert("Режим редактирования чатов");
});

document.getElementById("addBtn").addEventListener("click", () => {
  alert("Создание новой группы");
});

document.getElementById("composeBtn").addEventListener("click", () => {
  alert("Новое сообщение");
});
