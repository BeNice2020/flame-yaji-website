
/* =========================================
   FLAME & YAJI - SHARED JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION MENU
========================================= */

// Select the mobile menu button and navigation menu.
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

// Check that the elements exist before adding events.
if (menuToggle && mobileMenu) {

    menuToggle.addEventListener("click", function () {

        // Show or hide the mobile navigation.
        mobileMenu.classList.toggle("hidden");

        // Update the accessibility state.
        const isExpanded = !mobileMenu.classList.contains("hidden");
        menuToggle.setAttribute("aria-expanded", isExpanded);

        // Change the menu icon.
        const menuIcon = menuToggle.querySelector("i");

        if (menuIcon) {
            menuIcon.classList.toggle("ri-menu-line");
            menuIcon.classList.toggle("ri-close-line");
        }
    });

    // Close the mobile menu after clicking a navigation link.
    const mobileLinks = mobileMenu.querySelectorAll("a");

    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mobileMenu.classList.add("hidden");
            menuToggle.setAttribute("aria-expanded", "false");

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.add("ri-menu-line");
                menuIcon.classList.remove("ri-close-line");
            }

        });

    });

}


/* =========================================
   2. MENU CATEGORY FILTER
========================================= */

// Select all category buttons and food cards.
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

// Only run this code when the menu page is open.
if (filterButtons.length > 0 && menuCards.length > 0) {

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Get the category selected by the customer.
            const selectedCategory = button.getAttribute("data-filter");

            // Check every food card.
            menuCards.forEach(function (card) {

                const foodCategory = card.getAttribute("data-category");

                // Show all items or only matching categories.
                if (
                    selectedCategory === "all" ||
                    selectedCategory === foodCategory
                ) {

                    card.classList.remove("hidden");

                } else {

                    card.classList.add("hidden");

                }

            });

            // Remove the active style from every button.
            filterButtons.forEach(function (filterButton) {

                filterButton.classList.remove("active");

            });

            // Highlight the button that was clicked.
            button.classList.add("active");

        });

    });

}


/* =========================================
   3. ORDER FORM VALIDATION
========================================= */

// Select the order form and confirmation message.
const orderForm = document.getElementById("order-form");
const formMessage = document.getElementById("form-message");

// Run this code only when the contact page is open.
if (orderForm && formMessage) {

    orderForm.addEventListener("submit", function (event) {

        // Stop the browser from reloading the page.
        event.preventDefault();

        // Get the values entered by the customer.
        const customerName = document.getElementById("customer-name").value.trim();

        const customerPhone = document.getElementById("customer-phone").value.trim();

        const mealCategory = document.getElementById("meal-category").value;

        const orderDetails = document.getElementById("order-details").value.trim();

        const orderMethod = document.getElementById("order-method").value;

        // Check that all required fields have been completed.
        if (
            customerName === "" ||
            customerPhone === "" ||
            mealCategory === "" ||
            orderDetails === "" ||
            orderMethod === ""
        ) {

            formMessage.textContent =
                "Please complete all fields before submitting your enquiry.";

            formMessage.className =
                "mt-6 p-4 rounded-lg text-center font-semibold bg-red-100 text-red-700";

            return;

        }

        // Check that the phone number contains at least 7 digits.
        const phoneDigits = customerPhone.replace(/\D/g, "");

        if (phoneDigits.length < 7) {

            formMessage.textContent =
                "Please enter a valid phone number.";

            formMessage.className =
                "mt-6 p-4 rounded-lg text-center font-semibold bg-red-100 text-red-700";

            return;

        }

        // Display the successful submission message.
        formMessage.textContent =
            "Thank you, " + customerName +
            "! Your " + mealCategory +
            " enquiry for " + orderMethod.toLowerCase() +
            " has been recorded in this demo.";

        formMessage.className =
            "mt-6 p-4 rounded-lg text-center font-semibold bg-green-100 text-green-700";

        // Clear the form after successful submission.
        orderForm.reset();

    });

}


/* =========================================
   4. SCROLL TO TOP BUTTON
========================================= */

// Select the scroll-to-top button.
const scrollTopButton = document.getElementById("scroll-top");

if (scrollTopButton) {

    // Listen for page scrolling.
    window.addEventListener("scroll", function () {

        // Show the button after scrolling down 300 pixels.
        if (window.scrollY > 300) {

            scrollTopButton.classList.remove("hidden");

        } else {

            scrollTopButton.classList.add("hidden");

        }

    });

    // Scroll smoothly to the top when clicked.
    scrollTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   5. SCROLLREVEAL ANIMATIONS
========================================= */

// Check that the ScrollReveal library has loaded.
if (typeof ScrollReveal !== "undefined") {

    // Initialize ScrollReveal with default settings.
    const reveal = ScrollReveal({

        distance: "40px",
        duration: 1000,
        delay: 100,
        easing: "ease-in-out",
        reset: false

    });

    // Animate elements with the reveal class.
    reveal.reveal(".reveal", {

        origin: "bottom",
        interval: 150

    });

}
