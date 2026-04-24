function showMenu() {
    const menu = document.querySelector(".menu");
    const btn = document.getElementById("menu");

    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
        btn.innerText = "✖";
    } else {
        btn.innerText = "≡";
    }
}