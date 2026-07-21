const todoContainer = document.getElementById("todoContainer");
const closeTodo = document.getElementById("closeTodo");

function openTodo() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    todoContainer.classList.add("show");
}

const savedTodos = JSON.parse(localStorage.getItem("amphibia-todos")) || {};

document.querySelectorAll(".todoItem").forEach(item => {
    const id = item.dataset.id;

    if (savedTodos[id]) {
        item.classList.add("checked");
    }

    item.addEventListener("click", () => {
        item.classList.toggle("checked");

        savedTodos[id] = item.classList.contains("checked");
        localStorage.setItem("amphibia-todos", JSON.stringify(savedTodos));
    });
});

closeTodo.addEventListener("click", (e) => {
    e.stopPropagation();
    todoContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});