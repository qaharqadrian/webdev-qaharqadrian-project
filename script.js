document.addEventListener ("DOMContentLoaded", () => {
    const title = document.querySelector("h1");
    const nav = document.querySelector("nav");
    const mainContent = document.querySelector("main");
    const aside = document.querySelector("aside");

    title.textContent = "Belajar Javascript Dasar - Interaksi Pertama!";
    title.addEventListener("click", () => {
        nav.classList.toggle("show-nav");
    });

    document.addEventListener("keydown", (event) => {
        if(event.key === "d") {
            document.body.classList.toggle("dark");
        }

        if(event.key === "f") {
            nav.classList.toggle("font-large");
        }
    });

    let count = 0;
    mainContent.addEventListener("click", () => {
        count++;
        aside.textContent = `Kamu klik konten ini sebanyak ${count} kali`;
    })

    let currentScrollBg = 0;
    document.addEventListener("scroll", () => {
        const scrollPosition = window.scrollY;
        const body = document.body;

        body.classList.remove("scroll-bg-1", "scroll-bg-2", "scroll-bg-3");

        if (scrollPosition > 600) {
            body.classList.add("scroll-bg-3");
        } else if (scrollPosition > 400) {
            body.classList.add("scroll-bg-2");
        } else if (scrollPosition > 200) {
            body.classList.add("scroll-bg-1");
        }
    });
});