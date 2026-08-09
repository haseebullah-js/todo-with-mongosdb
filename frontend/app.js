const input = document.getElementById("todoInput");
const descriptionInput = document.getElementById("todoDescriptionInput");
const addButton = document.getElementById("addTodoButton");
const todoList = document.getElementById("todoList");

const API = "http://localhost:3000/todos";

async function loadTodos() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to fetch todos");
        }

        const todos = await response.json();

        todoList.innerHTML = "";

        if (todos.length === 0) {
            todoList.innerHTML = `
                <li class="empty">
                    No todos found
                </li>
            `;
            return;
        }

        todos.forEach(todo => {
            showTodo(todo);
        });

    } catch (error) {
        console.error("Load error:", error);
    }
}

function showTodo(todo) {
    const li = document.createElement("li");

    li.className = "todo-item";

    li.innerHTML = `
        <div class="todo-title">
            ${todo.title}
        </div>

        <div class="todo-description">
            ${todo.description || "No description"}
        </div>

        <div class="todo-buttons">

            <button
                class="edit-btn"
                onclick="editTodo('${todo._id}')"
            >
                Edit
            </button>

            <button
                class="delete-btn"
                onclick="deleteTodo('${todo._id}')"
            >
                Delete
            </button>

        </div>
    `;

    todoList.appendChild(li);
}

addButton.addEventListener("click", async () => {
    const title = input.value.trim();
    const description = descriptionInput.value.trim();

    if (!title) {
        alert("Please enter todo title");
        return;
    }

    try {
        const response = await fetch(API, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: title,
                description: description
            })
        });

        if (!response.ok) {
            const error = await response.json();
            alert(error.error);
            return;
        }

        await response.json();

        input.value = "";
        descriptionInput.value = "";

        loadTodos();

    } catch (error) {
        console.error("Add Todo Error:", error);
    }
});

async function deleteTodo(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this todo?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            const error = await response.json();
            alert(error.error);
            return;
        }

        loadTodos();

    } catch (error) {
        console.error("Delete Error:", error);
    }
}

async function editTodo(id) {
    try {
        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Todo not found");
        }

        const todo = await response.json();

        const newTitle = prompt(
            "Enter new title:",
            todo.title
        );

        if (newTitle === null) {
            return;
        }

        const newDescription = prompt(
            "Enter new description:",
            todo.description || ""
        );

        if (newDescription === null) {
            return;
        }

        const updateResponse = await fetch(`${API}/${id}`, {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: newTitle,
                description: newDescription
            })
        });

        if (!updateResponse.ok) {
            const error = await updateResponse.json();
            alert(error.error);
            return;
        }

        loadTodos();

    } catch (error) {
        console.error("Edit Error:", error);
    }
}

loadTodos();