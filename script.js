 
      // ======== Mobile Menu Toggle ========
      const mobileMenuBtn = document.getElementById("mobile-menu-btn");
      const mobileMenu = document.getElementById("mobile-menu");
      const closeMenuBtn = document.getElementById("close-menu-btn");

      mobileMenuBtn.addEventListener("click", () => {
        mobileMenu.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent scrolling when menu is open
      });

      closeMenuBtn.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        document.body.style.overflow = ""; // Restore scrolling
      });

      // Close mobile menu when clicking outside
      mobileMenu.addEventListener("click", (e) => {
        if (e.target === mobileMenu) {
          mobileMenu.classList.remove("active");
          document.body.style.overflow = "";
        }
      });

      // ======== Mobile Projects Toggle ========
      const mobileProjectsToggle = document.getElementById(
        "mobile-projects-toggle"
      );
      const mobileProjectsMenu = document.getElementById(
        "mobile-projects-menu"
      );

      if (mobileProjectsToggle && mobileProjectsMenu) {
        mobileProjectsToggle.addEventListener("click", () => {
          mobileProjectsMenu.classList.toggle("hidden");
          const icon = mobileProjectsToggle.querySelector("i");
          icon.classList.toggle("rotate-180");
        });
      }

      //======================project filters navbar=========================
      document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
          const filter = this.getAttribute("data-filter");
          const section = this.closest("div").parentElement;
          const list = section.querySelector(".project-list");
          const items = list.querySelectorAll("li");

          // Reset active states
          section.querySelectorAll(".filter-btn").forEach((b) => {
            b.classList.remove("bg-navy", "text-white");
            b.classList.add("bg-gray-100", "text-navy");
          });

          // Set active button style
          this.classList.add("bg-navy", "text-white");
          this.classList.remove("bg-gray-100", "text-navy");

          // Apply filter
          items.forEach((item) => {
            const type = item.getAttribute("data-type");
            item.style.display =
              filter === "all" || type === filter ? "flex" : "none";
          });
        });
      });

      // ======== Hero Slider ========
      let currentSlide = 0;
      const slides = document.querySelectorAll(".slide");
      const dots = document.querySelectorAll(".dot");
      let slideInterval;

      function showSlide(index) {
        slides.forEach((slide) => {
          slide.style.transition = "opacity 0.5s ease-in-out";
        });

        slides.forEach((slide, i) => {
          slide.style.opacity = i === index ? "1" : "0";
          slide.style.zIndex = i === index ? "1" : "0";
        });

        dots.forEach((dot, i) => {
          dot.style.opacity = i === index ? "1" : "0.5";
          dot.style.backgroundColor =
            i === index ? "#ffffff" : "rgba(255, 255, 255, 0.5)";
        });

        currentSlide = index;
      }

      function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
      }

      function startSlider() {
        if (slideInterval) clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 3000);
      }

      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
          startSlider();
          showSlide(index);
        });
      });

      const sliderContainer = document.querySelector(".hero-slider");
      if (sliderContainer) {
        sliderContainer.addEventListener("mouseenter", () =>
          clearInterval(slideInterval)
        );
        sliderContainer.addEventListener("mouseleave", startSlider);
      }

      showSlide(0);
      startSlider();

      // ======== Project Filter ========
      document.addEventListener("DOMContentLoaded", function () {
        const filterTabs = document.querySelectorAll(".filter-tab");
        const projectItems = document.querySelectorAll(".project-item");

        if (filterTabs.length > 0) {
          filterTabs[0].classList.add("bg-navy", "text-white");
        }

        filterTabs.forEach((tab) => {
          tab.addEventListener("click", function () {
            filterTabs.forEach((t) =>
              t.classList.remove("bg-navy", "text-white")
            );
            this.classList.add("bg-navy", "text-white");

            const filter = this.getAttribute("data-filter");

            projectItems.forEach((item) => {
              if (
                filter === "all" ||
                item.getAttribute("data-category") === filter
              ) {
                item.style.display = "block";
              } else {
                item.style.display = "none";
              }
            });
          });
        });
      });

      // ======== Counter Animation ========
      document.addEventListener("DOMContentLoaded", function () {
        const counters = document.querySelectorAll(".count");
        const options = { threshold: 0.5 };

        const startCounting = (entry) => {
          const el = entry.target;
          const target = +el.getAttribute("data-target");
          let count = 0;

          const suffix = el.textContent.includes("K")
            ? "K+"
            : el.textContent.includes("M")
            ? "M+"
            : "+";

          const duration = 1000;
          const startTime = performance.now();

          const updateCount = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            count = Math.floor(easedProgress * target);
            el.textContent = count + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              el.textContent = target + suffix;
            }
          };

          requestAnimationFrame(updateCount);
        };

        const observer = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startCounting(entry);
              observer.unobserve(entry.target);
            }
          });
        }, options);

        counters.forEach((counter) => observer.observe(counter));
      });

      //============Why choose us animation==================
      document.addEventListener("DOMContentLoaded", () => {
        const cards = document.querySelectorAll("#why-choose .opacity-0");

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry, i) => {
              if (entry.isIntersecting) {
                setTimeout(() => {
                  entry.target.classList.remove("opacity-0", "translate-y-10");
                }, i * 200); // delay for row-by-row effect
              }
            });
          },
          { threshold: 0.1 }
        );

        cards.forEach((card) => observer.observe(card));
      });
   