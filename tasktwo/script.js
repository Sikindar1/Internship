// Form Validation
document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("form-message");

    if (!name || !email) {
        message.textContent = "All fields are required!";
        message.style.color = "red";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "Enter a valid email!";
        message.style.color = "red";
    } else {
        message.textContent = "Form submitted successfully!";
        message.style.color = "green";
    }
});

// To-Do List
function addTask() {
    let input = document.getElementById("task-input");
    let task = input.value.trim();
    if (task === "") return;

    let li = document.createElement("li");
    li.innerHTML = task + ' <button onclick="removeTask(this)">Remove</button>';
    document.getElementById("task-list").appendChild(li);
    input.value = "";
}

function removeTask(button) {
    button.parentElement.remove();
}
