document.addEventListener("DOMContentLoaded", function () {

    /* =====================
       MODE SOMBRE
    ===================== */
    const darkBtn = document.getElementById("darkModeToggle");
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") document.body.classList.add("dark");
    if (darkBtn) {
        darkBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
        darkBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark");
            localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
            darkBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
        });
    }

    /* =====================
       PROFIL UTILISATEUR
    ===================== */
    const loginBtn = document.getElementById("loginBtn");
    if (loginBtn) {
        const savedUser = localStorage.getItem("user");
        if (savedUser) loginBtn.textContent = savedUser;

        loginBtn.addEventListener("click", function () {
            const username = prompt("Nom d'utilisateur :");
            if (username) {
                localStorage.setItem("user", username);
                loginBtn.textContent = username;
            }
        });
    }

    /* =====================
       RECHERCHE
    ===================== */
    const searchInput = document.getElementById("search");
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const value = this.value.toLowerCase().trim();
            const cards = document.querySelectorAll(".card");
            cards.forEach(card => {
                const description = card.querySelector("p");
                if (!description) return;
                card.style.display = description.textContent.toLowerCase().includes(value) ? "" : "none";
            });
        });
    }

    /* =====================
       LIKES, ENREGISTREMENTS, TÉLÉCHARGEMENT
    ===================== */
    let savedImages = JSON.parse(localStorage.getItem("saved")) || [];
    let likes = JSON.parse(localStorage.getItem("likes")) || {};

    const cards = document.querySelectorAll(".card");
    cards.forEach((card, index) => {

        const img = card.querySelector("img");

        // LIKE
        const likeContainer = card.querySelector(".like-container");
        const likeCount = card.querySelector(".like-count");
        if (likes[index]) likeCount.textContent = likes[index];

        likeContainer.addEventListener("click", () => {
            likes[index] = likes[index] ? likes[index] + 1 : 1;
            likeCount.textContent = likes[index];
            localStorage.setItem("likes", JSON.stringify(likes));
        });

        // ENREGISTRER
        const saveBtn = card.querySelector(".save-btn");
        saveBtn.addEventListener("click", () => {
            const src = img.src;
            if (!savedImages.includes(src)) {
                savedImages.push(src);
                localStorage.setItem("saved", JSON.stringify(savedImages));
                alert("Image enregistrée !");
            }
        });

        // TÉLÉCHARGER
        const downloadBtn = card.querySelector(".download-btn");
        downloadBtn.addEventListener("click", () => {
            const link = document.createElement("a");
            link.href = img.src;
            link.download = "ReMatch-image.jpg";
            link.click();
        });

    });

});