import { menu } from "./data.js";

const addButtons = document.querySelectorAll(".add-btn");
const ordersShow = document.getElementById("orders-show");

addButtons.forEach(button => {
    button.addEventListener("click", function () {
        const meal = button.closest(".meal");
        const item = getItemFromMeal(meal);

        item.quantity = 1;

        showQuantityControl(meal);
        updateQuantityText(meal, item.quantity);
        renderOrder();
    });
});

function getItemFromMeal(meal) {
    const id = Number(meal.dataset.id);
    return menu.get(id);
}

function showQuantityControl(meal) {
    meal.querySelector(".add-btn").style.display = "none";
    meal.querySelector(".quantity-control").classList.remove("hidden");
}

function hideQuantityControl(meal) {
    meal.querySelector(".add-btn").style.display = "inline";
    meal.querySelector(".quantity-control").classList.add("hidden");
}

function updateQuantityText(meal, quantity) {
    meal.querySelector(".quantity").textContent = quantity;
}

function renderOrder() {
    let orderHTML = "";

    menu.forEach(item => {
        if (item.quantity > 0) {
            const total = item.price * item.quantity;

            orderHTML += `
                <div class="order-details">
                    <div class="order-name">
                        <p>${item.name}</p>
                        <button>remove</button>
                    </div>
                    <p>$${total}</p>
                </div>
            `;
        }
    });

    ordersShow.innerHTML = orderHTML;
}