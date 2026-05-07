let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = null;

/* REGISTER */
function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (users.find(u => u.email === email)) {
        alert("Email exists!");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered!");
}

/* LOGIN */
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Wrong data");
        return;
    }

    switchPage("dashboard");

    document.getElementById("welcome").innerText =
        "Welcome " + user.name;

    showUsers();
}

/* SWITCH PAGE (حركة انتقال احترافية) */
function switchPage(pageId) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

/* SHOW USERS */
function showUsers() {
    render(users);
    updateStats();
}

function render(data) {
    let box = document.getElementById("users");
    box.innerHTML = "";

    data.forEach((u, i) => {
        box.innerHTML += `
      <div class="card">
        👤 ${u.name}<br>
        📧 ${u.email}<br><br>

        <button onclick="editUser(${i})">✏️</button>
        <button onclick="deleteUser(${i})">❌</button>
      </div>
    `;
    });
}

/* SEARCH */
function searchUsers() {
    let v = document.getElementById("search").value.toLowerCase();

    let filtered = users.filter(u =>
        u.name.toLowerCase().includes(v) ||
        u.email.toLowerCase().includes(v)
    );

    render(filtered);
}

/* DELETE */
function deleteUser(i) {
    users.splice(i, 1);
    localStorage.setItem("users", JSON.stringify(users));
    showUsers();
}

/* EDIT */
function editUser(i) {
    editIndex = i;

    document.getElementById("editName").value = users[i].name;
    document.getElementById("editEmail").value = users[i].email;
    document.getElementById("editPassword").value = users[i].password;

    document.getElementById("modal").classList.remove("hidden");
}

function saveEdit() {
    users[editIndex] = {
        name: document.getElementById("editName").value,
        email: document.getElementById("editEmail").value,
        password: document.getElementById("editPassword").value
    };

    localStorage.setItem("users", JSON.stringify(users));

    closeModal();
    showUsers();
}

function closeModal() {
    document.getElementById("modal").classList.add("hidden");
}

/* STATS */
function updateStats() {
    document.getElementById("stats").innerText =
        "👥 Total Users: " + users.length;
}

/* THEME */
function toggleTheme() {
    document.body.classList.toggle("light");
}

/* LOGOUT */
function logout() {
    switchPage("auth");
}