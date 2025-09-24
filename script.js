// --------------------- Mobile menu toggle ---------------------
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    mobileMenu.classList.toggle('hidden');
});

// --------------------- Close mobile menu when clicking on links ---------------------
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', function() {
        mobileMenu.classList.add('hidden');
    });
});

// --------------------- Smooth Scroll Navbar ---------------------
document.querySelectorAll('nav a, #mobile-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href').substring(1);
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        const navbarHeight = document.querySelector('header').offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY;

        window.scrollTo({
            top: targetPosition - navbarHeight - 10,
            behavior: 'smooth'
        });

        if (this.closest('#mobile-menu')) {
            mobileMenu.classList.add('hidden');
        }
    });
});

// --------------------- Toggle Search Input ---------------------
const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

searchBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    searchInput.classList.toggle("active");

    if (searchInput.classList.contains("active")) {
        searchInput.style.width = "200px";
        searchInput.style.opacity = "1";
        searchInput.focus();
    } else {
        searchInput.style.width = "0px";
        searchInput.style.opacity = "0";
    }
});

// --------------------- Klik di luar untuk menutup menu atau search ---------------------
document.addEventListener('click', function(e) {
    if (!mobileMenu.classList.contains('hidden') && !mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        mobileMenu.classList.add('hidden');
    }

    if (searchInput.classList.contains('active') && !searchInput.contains(e.target) && !searchBtn.contains(e.target)) {
        searchInput.classList.remove('active');
        searchInput.style.width = "0px";
        searchInput.style.opacity = "0";
    }
});

// --------------------- Simpan state awal produk ---------------------
const produkList = document.querySelectorAll(".product-card");
const initialState = [];
produkList.forEach(card => {
    initialState.push({
        element: card,
        hidden: card.classList.contains("hidden-product")
    });
});

// --------------------- Tombol "Lihat Semua Produk" ---------------------
const showAllBtn = document.getElementById("show-all-products");

function toggleAllProducts() {
    const hiddenProducts = document.querySelectorAll(".hidden-product");

    hiddenProducts.forEach(item => {
        if (item.style.display === "block" || item.classList.contains("show")) {
            item.style.display = "none";
            item.classList.remove("show");
        } else {
            item.style.display = "block";
            item.classList.add("show");
        }
    });

    showAllBtn.textContent = showAllBtn.textContent === "Lihat Semua Produk"
        ? "Sembunyikan Produk"
        : "Lihat Semua Produk";
}

showAllBtn.addEventListener("click", toggleAllProducts);

// --------------------- Filter Produk Saat Ketik ---------------------
searchInput.addEventListener("keyup", function () {
    const keyword = this.value.toLowerCase();

    if (keyword === "") {
        initialState.forEach(item => {
            item.element.style.display = item.hidden ? "none" : "block";
        });
        showAllBtn.style.display = "inline-block"; // tampilkan tombol lagi
        return;
    }

    let found = false;
    initialState.forEach(item => {
        const card = item.element;
        const title = card.querySelector("h3").innerText.toLowerCase();
        const desc = card.querySelector("p").innerText.toLowerCase();

        if (title.includes(keyword) || desc.includes(keyword)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    showAllBtn.style.display = "none"; // sembunyikan tombol saat search aktif

    if (!found) console.log("Produk tidak ditemukan!");
});

// --------------------- Scroll ke Produk Saat Enter ---------------------
searchInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        e.preventDefault();
        const keyword = this.value.toLowerCase();
        const navbarHeight = document.querySelector("header").offsetHeight;

        for (let card of produkList) {
            const title = card.querySelector("h3").innerText.toLowerCase();
            const desc = card.querySelector("p").innerText.toLowerCase();

            if (title.includes(keyword) || desc.includes(keyword)) {
                const cardPosition = card.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({
                    top: cardPosition - navbarHeight - 10,
                    behavior: "smooth"
                });
                break;
            }
        }
    }
});


// ===== Scroll Animation JS =====
const scrollElements = document.querySelectorAll(".animate-on-scroll");

const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <=
        (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
};

const displayScrollElement = (element) => {
    element.classList.add("animate");
};

const hideScrollElement = (element) => {
    element.classList.remove("animate");
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 1.25)) {
            displayScrollElement(el);
        } else {
            hideScrollElement(el);
        }
    });
};

window.addEventListener("scroll", () => {
    handleScrollAnimation();
});

// Jalankan sekali untuk elemen yang sudah di viewport saat load
handleScrollAnimation();
