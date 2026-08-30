let count = 0; 

const cartDisplay = document.getElementById("cart-count");

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        count = count + 1;
        cartDisplay.textContent = count;
    });
});

const filterButtons = document.querySelectorAll(".categories button");

const bookCards = document.querySelectorAll(".book-cards");

filterButtons.forEach(function(button) {
    button.addEventListener ("click"), function() {
        const selected = button.getAttribute("data-filter");
        
    }
})