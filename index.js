import { menu } from "./data.js";

const addButtons = document.querySelectorAll(".add-btn");
const ordersShow = document.getElementById("orders-show");
const increaseOrderBtn = document.querySelectorAll(".plus-btn")
const decreaseOrderBtn = document.querySelectorAll(".minus-btn")
const totalOrders = document.getElementById("total-price")
const removeBtn = document.querySelectorAll(".remove-order")
const completeBtn = document.getElementById("complete-btn") 
const payForm = document.querySelector(".pay-details")
const overlay = document.querySelector(".overlay")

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

increaseOrderBtn.forEach(button=>{
    button.addEventListener("click" , function(){
        const meal = button.closest(".meal")
        const item = getItemFromMeal(meal)
        let quantity = item.quantity

        if (quantity<5){
            quantity+=1
            item.quantity = quantity
            updateQuantityText(meal , quantity)
            renderOrder()
        }else{
            button.disabled = true
        }
    })
})

decreaseOrderBtn.forEach(button=>{
    button.addEventListener("click" , function(){
        const meal = button.closest(".meal")
        const item = getItemFromMeal(meal)
        const increaseBtn = meal.querySelector(".plus-btn");
        let quantity = item.quantity

        quantity -= 1; 
        item.quantity = quantity; 
        if (quantity === 0) { hideQuantityControl(meal); } 
        else { updateQuantityText(meal, quantity); } 
        increaseBtn.disabled = false; 
        renderOrder();
    })
})

ordersShow.addEventListener("click", function (e) {
    if (!e.target.classList.contains("remove-order")) return;

    const order = e.target.closest(".order-details");
    const id = Number(order.dataset.id);

    const item = menu.get(id);
    item.quantity = 0;

    const meal = document.querySelector(`.meal[data-id="${id}"]`);

    hideQuantityControl(meal);

    renderOrder();
})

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
    let total = 0;

    menu.forEach((item, id) => {
        if (item.quantity > 0) {
            const total_item = item.price * item.quantity;
            total += total_item;

            orderHTML += `
                <div class="order-details" data-id="${id}">
                    <div class="order-name">
                        <p>${item.quantity} X</p>
                        <p>${item.name}</p>
                        <button class="remove-order">remove</button>
                    </div>
                    <p class="total-price">$${total_item}</p>
                </div>
            `
        }
    })

    ordersShow.innerHTML = orderHTML;
    renderTotal(total);
}


function renderTotal(total){
    totalOrders.textContent = "$"+total
}

completeBtn.addEventListener("click" , function(){
   const price= Number(totalOrders.textContent.slice(1))
    if(price > 0){
        payForm.classList.remove("hidden")
        overlay.classList.remove("hidden")

    } 
})






