const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");
    themeBtn.innerHTML = " Light Mode";

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML = " Light Mode";
        localStorage.setItem("theme", "dark");

    } else {

        themeBtn.innerHTML = "Dark Mode";
        localStorage.setItem("theme", "light");

    }

});