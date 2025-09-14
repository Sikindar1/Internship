// To-Do List with Local Storage
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let taskList = document.getElementById("task-list");
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.innerHTML = task + ' <button onclick="removeTask(' + index + ')">Remove</button>';
        taskList.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("task-input");
    let task = input.value.trim();
    if (task === "") return;
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value = "";
    loadTasks();
}

function removeTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

window.onload = function() {
    loadTasks();
    displayProducts();
};

// Product Listing with Filtering and Sorting
const products = [
    { name: "Laptop", category: "electronics", price: 1000, rating: 4.5 },
    { name: "T-Shirt", category: "clothing", price: 20, rating: 4.0 },
    { name: "Book", category: "books", price: 15, rating: 5.0 },
    { name: "Headphones", category: "electronics", price: 50, rating: 4.2 }
];

function displayProducts(filtered = products) {
    let container = document.getElementById("product-list");
    container.innerHTML = "";
    filtered.forEach(p => {
        let div = document.createElement("div");
        div.className = "product";
        div.textContent = p.name + " - $" + p.price + " - Rating: " + p.rating;
        container.appendChild(div);
    });
}

function filterProducts() {
    let filter = document.getElementById("filter").value;
    let filtered = (filter === "all") ? products : products.filter(p => p.category === filter);
    displayProducts(filtered);
}

function sortProducts() {
    let sort = document.getElementById("sort").value;
    let sorted = [...products];
    if (sort === "price") {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sort === "rating") {
        sorted.sort((a, b) => b.rating - a.rating);
    }
    displayProducts(sorted);
}
