const form = document.getElementById('orderForm');
const message = document.getElementById('status');
form.addEventListener('submit', function (event) {
    event.preventDefault();
    validateOrderForm();
});

function showMessage(text, color) {
    message.innerText = text;
    message.style.color = color;
}

function validateOrderForm() {
    const productName = document.getElementById('product').value.trim();
    const quantity = document.getElementById('quantity').value.trim();
    const deliveryTime = document.getElementById('delivery').value;
    if (productName === '') {
        showMessage('Customer name is required.', 'red');
        return;
    }
    if (deliveryTime === '') {
        showMessage('Please input your delivery time', 'red');
        return;
    }
    if (quantity === '' || isNaN(quantity) || Number(quantity) <= 0) {
        showMessage('Please enter a valid quantity.', 'red');
        return;
    }
    showMessage('Order details are valid.', 'green');
}