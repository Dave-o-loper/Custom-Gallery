const galleryImages = document.querySelectorAll(".gallery img");
const lightbox  = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox__img");
const caption = document.getElementById("caption");
const closeBtn = document.querySelector(".close");

galleryImages.forEach(img => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
        caption.textContent = img.alt;
    });
});

closeBtn.addEventListener ("click", () => {
    lightbox.style.display = "none";
});

 lightbox.addEventListener("click",   (e) => {
    if (e.target !== lightboxImg && e.target !== caption)  {
        lightbox.style.display = "none";
    }
});