        // Récupérer les tâches sauvegardées
        let tasks = JSON.parse( localStorage.getItem("myTasks")) || [];
        let currentFilter = "all";
        const taskInput = document.getElementById("taskInput");
        const taskList = document.getElementById("taskList");
        const remaining = document.getElementById("remaining");
        // Sauvegarder les tâches
        function saveTasks() {
            localStorage.setItem(
                "myTasks",
                JSON.stringify(tasks)
            );
        }
        // Ajouter une tâche
        function addTask() {
            const text = taskInput.value.trim();
            // Vérifier si le champ est vide
            if (text === "") {
                alert("Please enter a task!");
                return;
            }
            const newTask = {
                id: Date.now(),
                text: text,
                completed: false
            };
            tasks.push(newTask);
            taskInput.value = "";
            saveTasks();
            displayTasks();
        }
        // Ajouter avec la touche Entrée
        taskInput.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                addTask();
            }
        });
        // Terminer une tâche
        function toggleTask(id) {
            tasks = tasks.map(task => {
                if (task.id === id) {
                    task.completed = !task.completed;
                }
                return task;
            });
            saveTasks();
            displayTasks();
        }
        // Supprimer une tâche
        function deleteTask(id) {
            tasks = tasks.filter(task => task.id !== id);
            saveTasks();
            displayTasks();
        }
        // Modifier une tâche
        function editTask(id) {
            const task = tasks.find(task => task.id === id);
            const newText = prompt(
                "Edit your task:",
                task.text
            );
            if (newText === null) return;
            if (newText.trim() === "") {
                alert("Task cannot be empty!");
                return;
            }
            task.text = newText.trim();
            saveTasks();
            displayTasks();
        }
        // Choisir un filtre
        function setFilter(filter, button) {
            currentFilter = filter;
            document.querySelectorAll(".filter-btn")
                .forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            displayTasks();
        }
        // Afficher les tâches
        function displayTasks() {
            taskList.innerHTML = "";
            let filteredTasks = tasks;
            if (currentFilter === "active") {
                filteredTasks = tasks.filter(
                    task => !task.completed
                );
            }
            if (currentFilter === "completed") {
                filteredTasks = tasks.filter(
                    task => task.completed
                );
            }
            if (filteredTasks.length === 0) {
                taskList.innerHTML =
                    '<li class="empty">No tasks found ♡</li>';
            }
            filteredTasks.forEach(task => {
                const li = document.createElement("li");
                li.className = "task";
                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.checked = task.completed;
                checkbox.addEventListener("change", () => {
                    toggleTask(task.id);
                });
                const span = document.createElement("span");
                span.className = "task-text";
                if (task.completed) {
                    span.classList.add("completed");
                }
                span.textContent = task.text;
                const editButton = document.createElement("button");
                editButton.className = "edit-btn";
                editButton.textContent = "Edit";
                editButton.addEventListener("click", () => {
                    editTask(task.id);
                });
                const deleteButton = document.createElement("button");
                deleteButton.className = "delete-btn";
                deleteButton.textContent = "Delete";
                deleteButton.addEventListener("click", () => {
                    deleteTask(task.id);
                });
                li.appendChild(checkbox);
                li.appendChild(span);
                li.appendChild(editButton);
                li.appendChild(deleteButton);
                taskList.appendChild(li);
            });
            // Calculer les tâches restantes
            const count = tasks.filter(
                task => !task.completed
            ).length;
            remaining.textContent =
                count + (count <= 1
                    ? " task remaining"
                    : " tasks remaining");
        }
        // Afficher les tâches au chargement
        displayTasks();
