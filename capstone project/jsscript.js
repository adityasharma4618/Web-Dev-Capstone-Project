
document.addEventListener("DOMContentLoaded", function () {

    // IMAGE PREVIEW
    const projectImages = document.querySelectorAll(".project-image img");

    const imagePreview = document.getElementById("imagePreview");
    const previewImage = document.getElementById("previewImage");
    const closePreview = document.getElementById("closePreview");

    projectImages.forEach(function (image) {

        image.addEventListener("click", function () {

            imagePreview.style.display = "flex";
            previewImage.src = image.src;

        });

    });

    // Close preview
    closePreview.addEventListener("click", function () {
        imagePreview.style.display = "none";
    });

    // Close outside image
    imagePreview.addEventListener("click", function (event) {

        if (event.target === imagePreview) {
            imagePreview.style.display = "none";
        }

    });

    // Close with Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            imagePreview.style.display = "none";
        }

    });


    // BACK TO TOP BUTTON
    const backToTop = document.getElementById("backToTop");

    // Show button on scrolling
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    // Scroll to top
    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

