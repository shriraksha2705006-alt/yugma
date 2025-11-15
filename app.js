function register() {
    let user = {
        name: document.getElementById("name").value,
        class: document.getElementById("class").value,
        subject: document.getElementById("subject").value,
        email: document.getElementById("email").value,
        college: document.getElementById("college").value,
        phone: document.getElementById("phone").value,
        password: document.getElementById("password").value,
        level: 1,
        score: 0,
        badges: 0
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Account created!");
    window.location.href = "login.html";
}

function login() {
    let loginData = document.getElementById("loginData").value;
    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) return alert("No user found!");

    if (loginData === user.email || loginData === user.phone || loginData === user.password) {
        window.location.href = "dashboard.html";
    } else {
        alert("Incorrect details!");
    }
}

window.onload = () => {
    let user = JSON.parse(localStorage.getItem("user"));
    if (user && document.getElementById("userName")) {
        document.getElementById("userName").innerText = user.name;
        document.getElementById("level").innerText = user.level;
        document.getElementById("score").innerText = user.score;
        document.getElementById("badges").innerText = user.badges;
    }
}
