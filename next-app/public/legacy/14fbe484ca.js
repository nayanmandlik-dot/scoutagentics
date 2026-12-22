document.addEventListener("DOMContentLoaded", function () {
            var gotoTop = document.getElementById("gotoTop");
            if (!gotoTop) return;
            window.addEventListener("scroll", function () {
                if (window.scrollY > 300) {
                    gotoTop.classList.add("show");
                } else {
                    gotoTop.classList.remove("show");
                }
            });
            gotoTop.addEventListener("click", function () {
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        });