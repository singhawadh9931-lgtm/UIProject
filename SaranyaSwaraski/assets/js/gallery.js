const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");

document.querySelectorAll("[data-image]").forEach((item) => {
    item.addEventListener("click", () => {
        lightboxImage.src = item.dataset.image;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
    });
});

function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
}

lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
});

const enquiryForm = document.querySelector("#enquiryForm");
enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    enquiryForm.querySelector(".form-status").textContent =
        "Thank you. Our team will contact you shortly.";
    enquiryForm.reset();
});