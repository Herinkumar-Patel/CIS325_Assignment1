// Existing function (kept for compatibility)
function showMessage() {
  alert("Hello! JavaScript is working.");
}

// Dynamic list item creation for dynamic.html
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("dynamic");
  if (!container) return; // Only run on pages that have the dynamic container

  const input = document.getElementById("itemInput");
  const button = document.getElementById("addItemBtn");
  const list = document.getElementById("myList");

  if (!input || !button || !list) return;

  const addListItem = () => {
    const value = (input.value || "").trim();
    if (!value) return;

    const li = document.createElement("li");
    li.textContent = value;
    list.appendChild(li);

    input.value = "";
    input.focus();
  };

  button.addEventListener("click", addListItem);

  // Optional: allow Enter key to add items too
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addListItem();
  });
});
