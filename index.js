function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    const ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12;

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;
    document.getElementById("ampm").innerHTML = ampm;
}
updateClock();
setInterval(updateClock, 1000);

const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
themeToggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {

        themeIcon.classList.remove('bi-moon-fill');
        themeIcon.classList.add('bi-sun-fill');

        themeToggleBtn.classname = "btn btn-sm p-3 fs-4";
    } else {

        themeIcon.classList.remove('bi-sun-fill');
        themeIcon.classList.add('bi-moon-fill');

        themeToggleBtn.className = "btn btn-sm p-3 fs-4";
    }
})