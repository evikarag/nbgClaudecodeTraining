document.addEventListener("DOMContentLoaded", function () {
    var slides = document.querySelectorAll("section");
    var dots = document.querySelectorAll(".nav-dot");
    var currentSlide = 0;

    function goToSlide(index) {
        if (index < 0 || index >= slides.length) return;
        currentSlide = index;
        slides[index].scrollIntoView({ behavior: "smooth" });
        updateDots();
    }

    function updateDots() {
        dots.forEach(function (dot, i) {
            dot.classList.toggle("active", i === currentSlide);
        });
    }

    function detectCurrentSlide() {
        var scrollTop = window.scrollY || document.documentElement.scrollTop;
        var viewportHeight = window.innerHeight;
        var closest = 0;
        var closestDist = Infinity;

        slides.forEach(function (slide, i) {
            var dist = Math.abs(slide.offsetTop - scrollTop - viewportHeight * 0.1);
            if (dist < closestDist) {
                closestDist = dist;
                closest = i;
            }
        });

        currentSlide = closest;
        updateDots();
    }

    dots.forEach(function (dot, i) {
        dot.addEventListener("click", function () {
            goToSlide(i);
        });
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
            e.preventDefault();
            goToSlide(currentSlide + 1);
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
            e.preventDefault();
            goToSlide(currentSlide - 1);
        }
    });

    var scrollTimeout;
    window.addEventListener("scroll", function () {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(detectCurrentSlide, 100);
    });

    updateDots();
});
