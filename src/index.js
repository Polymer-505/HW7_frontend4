const bookmarkInput = document.getElementById("bookmarkInput");
const addBookmarkBtn = document.getElementById("addBookmarkBtn");
const bookmarkList = document.getElementById("bookmarkList");

let bookmarks = [];

function renderBookmarks() {
  bookmarkList.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    const li = document.createElement("li");

    const a = document.createElement("a");
    a.href = bookmark.startsWith("http") ? bookmark : `https://${bookmark}`;
    a.target = "_blank";
    a.textContent = bookmark;

    const btnGroup = document.createElement("div");
    btnGroup.className = "btn-group";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Редагувати";
    editBtn.className = "edit";
    editBtn.onclick = () => editBookmark(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Видалити";
    deleteBtn.className = "delete";
    deleteBtn.onclick = () => deleteBookmark(index);

    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);
    li.appendChild(a);
    li.appendChild(btnGroup);

    bookmarkList.appendChild(li);
  });
}

function addBookmark() {
  const url = bookmarkInput.value.trim();
  if (url === "") {
    alert("Будь ласка, введіть коректну адресу!");
    return;
  }

  bookmarks.push(url);
  bookmarkInput.value = "";
  renderBookmarks();
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  renderBookmarks();
}

function editBookmark(index) {
  const currentUrl = bookmarks[index];
  const newUrl = prompt("Редагувати закладку:", currentUrl);

  if (newUrl !== null && newUrl.trim() !== "") {
    bookmarks[index] = newUrl.trim();
    renderBookmarks();
  }
}

addBookmarkBtn.addEventListener("click", addBookmark);

bookmarkInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBookmark();
  }
});

//

document.getElementById("saveBtn").addEventListener("click", function () {
  const usernameValue = document.getElementById("username").value;
  const passwordValue = document.getElementById("password").value;

  if (!usernameValue || !passwordValue) {
    alert("Будь ласка, заповніть усі поля!");
    return;
  }

  alert(`Дані для "${usernameValue}" успішно збережено!`);
});

//

import { products } from "../data.js";
import compileTemplate from "./template.hbs";

const container = document.querySelector("#products-container");
const searchInput = document.querySelector("#search-box");

function renderProducts(productsArray) {
  container.innerHTML = compileTemplate(productsArray);
}

renderProducts(products);

searchInput.addEventListener("input", (event) => {
  const query = event.target.value.toLowerCase().trim();

  const filteredProducts = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });

  renderProducts(filteredProducts);
});
