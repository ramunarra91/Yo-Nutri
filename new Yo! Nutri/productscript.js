// ----- Image Slider -----
const productImage = document.getElementById("product-image");
const dots = document.querySelectorAll(".dot");

const images = [
    "images/mango1.webp",
    "images/mango2.webp",
    "images/mango2.webp"
];

let currentImageIndex = 0;

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        currentImageIndex = index;
        productImage.src = images[index];
        dots.forEach(d => d.classList.remove("active"));
        dot.classList.add("active");
    });
});

// ----- Quantity Selector -----
const minusBtn = document.getElementById("minus");
const plusBtn = document.getElementById("plus");
const quantityInput = document.getElementById("quantity");

minusBtn.addEventListener("click", () => {
    let value = parseInt(quantityInput.value);
    if (value > 1) {
        quantityInput.value = value - 1;
    }
});

plusBtn.addEventListener("click", () => {
    let value = parseInt(quantityInput.value);
    quantityInput.value = value + 1;
});

// ----- Fullscreen Image Viewer -----
const zoomIcon = document.querySelector(".zoom-icon");

// Create fullscreen modal dynamically
const modal = document.createElement("div");
modal.id = "fullscreen-modal";
modal.innerHTML = `
    <div class="modal-content">
        <span class="close-btn">&times;</span>
        <img id="fullscreen-img" src="${images[currentImageIndex]}">
        <div class="modal-nav">
            <span class="prev">&#10094;</span>
            <span class="next">&#10095;</span>
        </div>
    </div>
`;
document.body.appendChild(modal);

const fullscreenImg = document.getElementById("fullscreen-img");
const closeBtn = modal.querySelector(".close-btn");
const prevBtn = modal.querySelector(".prev");
const nextBtn = modal.querySelector(".next");

zoomIcon.addEventListener("click", () => {
    modal.style.display = "flex";
    fullscreenImg.src = images[currentImageIndex];
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

prevBtn.addEventListener("click", () => {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    fullscreenImg.src = images[currentImageIndex];
    productImage.src = images[currentImageIndex];
    updateDots();
});

nextBtn.addEventListener("click", () => {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    fullscreenImg.src = images[currentImageIndex];
    productImage.src = images[currentImageIndex];
    updateDots();
});

function updateDots() {
    dots.forEach(d => d.classList.remove("active"));
    dots[currentImageIndex].classList.add("active");
}