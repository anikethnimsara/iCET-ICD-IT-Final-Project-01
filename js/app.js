var customers = JSON.parse(localStorage.getItem("customers")) || [];
var products = JSON.parse(localStorage.getItem("products")) || [
    { id: 1, name: "Cheese Burger", category: "Burger", price: 1050 },
    { id: 2, name: "Chicken Burger", category: "Burger", price: 1250 },
    { id: 3, name: "Beef Burger", category: "Burger", price: 1450 },
    { id: 4, name: "French Fries", category: "Fries", price: 450 },
    { id: 5, name: "Cheese Fries", category: "Fries", price: 650 },
    { id: 6, name: "Coca Cola", category: "Drink", price: 250 }
];
var orders = JSON.parse(localStorage.getItem("orders")) || [];
var cart = [];
var category = "All";

function saveData() {
    localStorage.setItem("customers", JSON.stringify(customers));
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("orders", JSON.stringify(orders));
}

function showPage(page, button) {
    var pages = document.getElementsByClassName("page-section");
    var buttons = document.getElementsByClassName("nav-button");
    var i;

    for (i = 0; i < pages.length; i++) {
        pages[i].classList.remove("active-section");
    }

    for (i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    document.getElementById(page).classList.add("active-section");

    if (button) {
        button.classList.add("active");
    } else {
        for (i = 0; i < buttons.length; i++) {
            if (buttons[i].getAttribute("data-section") === page) {
                buttons[i].classList.add("active");
            }
        }
    }

    updateDashboard();
}

function updateDashboard() {
    var total = 0;
    var i;
    var rows = "";

    document.getElementById("totalCustomers").innerHTML = customers.length;
    document.getElementById("totalProducts").innerHTML = products.length;
    document.getElementById("totalOrders").innerHTML = orders.length;

    for (i = 0; i < orders.length; i++) {
        total = total + orders[i].total;
    }

    document.getElementById("totalSales").innerHTML = "Rs. " + total.toFixed(2);

    for (i = orders.length - 1; i >= 0 && i >= orders.length - 5; i--) {
        rows = rows + "<tr>";
        rows = rows + "<td>" + orders[i].id + "</td>";
        rows = rows + "<td>" + orders[i].customerName + "</td>";
        rows = rows + "<td>" + orders[i].date + "</td>";
        rows = rows + "<td>Rs. " + orders[i].total.toFixed(2) + "</td>";
        rows = rows + "<td>" + orders[i].status + "</td>";
        rows = rows + "</tr>";
    }

    if (rows === "") {
        rows = '<tr><td colspan="5" class="empty-cell">No recent orders.</td></tr>';
    }

    document.getElementById("recentOrdersTable").innerHTML = rows;
}

function showCustomers() {
    var search = document.getElementById("customerSearch").value.toLowerCase();
    var rows = "";
    var i;

    for (i = 0; i < customers.length; i++) {
        if (customers[i].name.toLowerCase().indexOf(search) !== -1 || customers[i].phone.indexOf(search) !== -1) {
            rows = rows + "<tr>";
            rows = rows + "<td>" + customers[i].id + "</td>";
            rows = rows + "<td>" + customers[i].name + "</td>";
            rows = rows + "<td>" + customers[i].phone + "</td>";
            rows = rows + "<td>" + customers[i].address + "</td>";
            rows = rows + '<td><button class="edit-button" onclick="editCustomer(' + customers[i].id + ')">Edit</button> ';
            rows = rows + '<button class="delete-button" onclick="deleteCustomer(' + customers[i].id + ')">Delete</button></td>';
            rows = rows + "</tr>";
        }
    }

    if (rows === "") {
        rows = '<tr><td colspan="5" class="empty-cell">No customers found.</td></tr>';
    }

    document.getElementById("customersTable").innerHTML = rows;
    updateCustomerOptions();
    updateDashboard();
}

function saveCustomer(event) {
    event.preventDefault();

    var editId = document.getElementById("customerEditId").value;
    var name = document.getElementById("customerName").value;
    var phone = document.getElementById("customerPhone").value;
    var address = document.getElementById("customerAddress").value;
    var i;

    if (editId === "") {
        customers.push({ id: Date.now(), name: name, phone: phone, address: address });
    } else {
        for (i = 0; i < customers.length; i++) {
            if (customers[i].id == editId) {
                customers[i].name = name;
                customers[i].phone = phone;
                customers[i].address = address;
            }
        }
    }

    saveData();
    clearCustomerForm();
    showCustomers();
}

function editCustomer(id) {
    var i;

    for (i = 0; i < customers.length; i++) {
        if (customers[i].id === id) {
            document.getElementById("customerEditId").value = customers[i].id;
            document.getElementById("customerName").value = customers[i].name;
            document.getElementById("customerPhone").value = customers[i].phone;
            document.getElementById("customerAddress").value = customers[i].address;
            document.getElementById("customerFormTitle").innerHTML = "Update Customer";
            document.getElementById("customerSaveButton").innerHTML = "Update Customer";
        }
    }
}

function deleteCustomer(id) {
    var i;
    var used = false;

    for (i = 0; i < orders.length; i++) {
        if (orders[i].customerId === id) {
            used = true;
        }
    }

    if (used) {
        alert("This customer has an order and cannot be deleted.");
        return;
    }

    if (confirm("Delete this customer?")) {
        for (i = 0; i < customers.length; i++) {
            if (customers[i].id === id) {
                customers.splice(i, 1);
                break;
            }
        }
        saveData();
        showCustomers();
    }
}

function clearCustomerForm() {
    document.getElementById("customerForm").reset();
    document.getElementById("customerEditId").value = "";
    document.getElementById("customerFormTitle").innerHTML = "Add Customer";
    document.getElementById("customerSaveButton").innerHTML = "Add Customer";
}

function showProducts() {
    var search = document.getElementById("productSearch").value.toLowerCase();
    var rows = "";
    var i;

    for (i = 0; i < products.length; i++) {
        if (products[i].name.toLowerCase().indexOf(search) !== -1 || products[i].category.toLowerCase().indexOf(search) !== -1) {
            rows = rows + "<tr>";
            rows = rows + "<td>" + products[i].id + "</td>";
            rows = rows + "<td>" + products[i].name + "</td>";
            rows = rows + "<td>" + products[i].category + "</td>";
            rows = rows + "<td>Rs. " + products[i].price.toFixed(2) + "</td>";
            rows = rows + '<td><button class="edit-button" onclick="editProduct(' + products[i].id + ')">Edit</button> ';
            rows = rows + '<button class="delete-button" onclick="deleteProduct(' + products[i].id + ')">Delete</button></td>';
            rows = rows + "</tr>";
        }
    }

    if (rows === "") {
        rows = '<tr><td colspan="5" class="empty-cell">No products found.</td></tr>';
    }

    document.getElementById("productsTable").innerHTML = rows;
    showMenuProducts();
    updateDashboard();
}

function saveProduct(event) {
    event.preventDefault();

    var editId = document.getElementById("productEditId").value;
    var name = document.getElementById("productName").value;
    var itemCategory = document.getElementById("productCategory").value;
    var price = Number(document.getElementById("productPrice").value);
    var i;

    if (editId === "") {
        products.push({ id: Date.now(), name: name, category: itemCategory, price: price });
    } else {
        for (i = 0; i < products.length; i++) {
            if (products[i].id == editId) {
                products[i].name = name;
                products[i].category = itemCategory;
                products[i].price = price;
            }
        }
    }

    saveData();
    clearProductForm();
    showProducts();
}

function editProduct(id) {
    var i;

    for (i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            document.getElementById("productEditId").value = products[i].id;
            document.getElementById("productName").value = products[i].name;
            document.getElementById("productCategory").value = products[i].category;
            document.getElementById("productPrice").value = products[i].price;
            document.getElementById("productFormTitle").innerHTML = "Update Product";
            document.getElementById("productSaveButton").innerHTML = "Update Product";
        }
    }
}

function deleteProduct(id) {
    var i;

    if (confirm("Delete this product?")) {
        for (i = 0; i < products.length; i++) {
            if (products[i].id === id) {
                products.splice(i, 1);
                break;
            }
        }

        for (i = 0; i < cart.length; i++) {
            if (cart[i].id === id) {
                cart.splice(i, 1);
                break;
            }
        }

        saveData();
        showProducts();
        showCart();
    }
}

function clearProductForm() {
    document.getElementById("productForm").reset();
    document.getElementById("productEditId").value = "";
    document.getElementById("productFormTitle").innerHTML = "Add Product";
    document.getElementById("productSaveButton").innerHTML = "Add Product";
}

function showMenuProducts() {
    var rows = "";
    var icon = "🍔";
    var i;

    for (i = 0; i < products.length; i++) {
        if (category === "All" || products[i].category === category) {
            icon = "🍔";
            if (products[i].category === "Fries") {
                icon = "🍟";
            }
            if (products[i].category === "Drink") {
                icon = "🥤";
            }

            rows = rows + '<div class="menu-item">';
            rows = rows + '<div class="food-icon">' + icon + '</div>';
            rows = rows + "<h4>" + products[i].name + "</h4>";
            rows = rows + "<p>Rs. " + products[i].price.toFixed(2) + "</p>";
            rows = rows + '<button class="primary-button" onclick="addToCart(' + products[i].id + ')">Add to Cart</button>';
            rows = rows + "</div>";
        }
    }

    if (rows === "") {
        rows = '<p class="empty-message">No products available.</p>';
    }

    document.getElementById("menuProducts").innerHTML = rows;
}

function addToCart(id) {
    var i;
    var found = false;

    for (i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            var product = products[i];
        }
    }

    for (i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            cart[i].quantity = cart[i].quantity + 1;
            found = true;
        }
    }

    if (found === false) {
        cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
    }

    showCart();
}

function showCart() {
    var rows = "";
    var subtotal = 0;
    var count = 0;
    var i;
    var itemTotal;

    for (i = 0; i < cart.length; i++) {
        itemTotal = cart[i].price * cart[i].quantity;
        subtotal = subtotal + itemTotal;
        count = count + cart[i].quantity;

        rows = rows + '<div class="cart-line"><div>';
        rows = rows + "<strong>" + cart[i].name + "</strong>";
        rows = rows + "<small>Rs. " + cart[i].price.toFixed(2) + "</small></div>";
        rows = rows + '<div class="quantity-controls">';
        rows = rows + '<button onclick="changeQuantity(' + cart[i].id + ', -1)">-</button>';
        rows = rows + "<strong>" + cart[i].quantity + "</strong>";
        rows = rows + '<button onclick="changeQuantity(' + cart[i].id + ', 1)">+</button>';
        rows = rows + "</div></div>";
    }

    if (rows === "") {
        rows = '<p class="empty-message">Your cart is empty.</p>';
    }

    document.getElementById("cartItems").innerHTML = rows;
    document.getElementById("cartCount").innerHTML = count + " items";
    document.getElementById("cartSubtotal").innerHTML = "Rs. " + subtotal.toFixed(2);
    document.getElementById("cartTotal").innerHTML = "Rs. " + subtotal.toFixed(2);
}

function changeQuantity(id, amount) {
    var i;

    for (i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            cart[i].quantity = cart[i].quantity + amount;
            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }
            break;
        }
    }

    showCart();
}

function updateCustomerOptions() {
    var options = '<option value="">Select Customer</option>';
    var i;

    for (i = 0; i < customers.length; i++) {
        options = options + '<option value="' + customers[i].id + '">' + customers[i].name + '</option>';
    }

    document.getElementById("orderCustomer").innerHTML = options;
}

function clearCart() {
    cart = [];
    showCart();
    document.getElementById("orderMessage").innerHTML = "";
}

function placeOrder() {
    var customerId = Number(document.getElementById("orderCustomer").value);
    var customer = null;
    var total = 0;
    var items = [];
    var i;

    if (customerId === 0) {
        alert("Please select a customer.");
        return;
    }

    if (cart.length === 0) {
        alert("Please add products to the cart.");
        return;
    }

    for (i = 0; i < customers.length; i++) {
        if (customers[i].id === customerId) {
            customer = customers[i];
        }
    }

    for (i = 0; i < cart.length; i++) {
        total = total + cart[i].price * cart[i].quantity;
        items.push({ name: cart[i].name, price: cart[i].price, quantity: cart[i].quantity });
    }

    orders.push({
        id: Date.now(),
        customerId: customer.id,
        customerName: customer.name,
        date: new Date().toLocaleDateString(),
        items: items,
        total: total,
        status: "Pending"
    });

    cart = [];
    saveData();
    showCart();
    showOrders();
    updateDashboard();
    document.getElementById("orderMessage").innerHTML = "Order placed successfully.";
    document.getElementById("orderCustomer").value = "";
}

function showOrders() {
    var search = document.getElementById("orderSearch").value.toLowerCase();
    var rows = "";
    var i;
    var j;
    var count;

    for (i = 0; i < orders.length; i++) {
        if (String(orders[i].id).indexOf(search) !== -1 || orders[i].customerName.toLowerCase().indexOf(search) !== -1) {
            count = 0;
            for (j = 0; j < orders[i].items.length; j++) {
                count = count + orders[i].items[j].quantity;
            }

            rows = rows + "<tr>";
            rows = rows + "<td>" + orders[i].id + "</td>";
            rows = rows + "<td>" + orders[i].customerName + "</td>";
            rows = rows + "<td>" + orders[i].date + "</td>";
            rows = rows + "<td>" + count + "</td>";
            rows = rows + "<td>Rs. " + orders[i].total.toFixed(2) + "</td>";
            rows = rows + '<td><select onchange="changeOrderStatus(' + orders[i].id + ', this.value)">';
            rows = rows + '<option value="Pending" ' + (orders[i].status === "Pending" ? "selected" : "") + '>Pending</option>';
            rows = rows + '<option value="Completed" ' + (orders[i].status === "Completed" ? "selected" : "") + '>Completed</option></select></td>';
            rows = rows + '<td><button class="edit-button" onclick="viewReceipt(' + orders[i].id + ')">View</button> ';
            rows = rows + '<button class="delete-button" onclick="deleteOrder(' + orders[i].id + ')">Delete</button></td>';
            rows = rows + "</tr>";
        }
    }

    if (rows === "") {
        rows = '<tr><td colspan="7" class="empty-cell">No orders found.</td></tr>';
    }

    document.getElementById("ordersTable").innerHTML = rows;
    updateDashboard();
}

function changeOrderStatus(id, status) {
    var i;
    for (i = 0; i < orders.length; i++) {
        if (orders[i].id === id) {
            orders[i].status = status;
        }
    }
    saveData();
    showOrders();
}

function deleteOrder(id) {
    var i;
    if (confirm("Delete this order?")) {
        for (i = 0; i < orders.length; i++) {
            if (orders[i].id === id) {
                orders.splice(i, 1);
                break;
            }
        }
        saveData();
        showOrders();
    }
}

function viewReceipt(id) {
    var i;
    var j;
    var order;
    var rows = "";

    for (i = 0; i < orders.length; i++) {
        if (orders[i].id === id) {
            order = orders[i];
        }
    }

    for (j = 0; j < order.items.length; j++) {
        rows = rows + '<div class="bill-row"><span>' + order.items[j].name + ' x ' + order.items[j].quantity + '</span>';
        rows = rows + '<strong>Rs. ' + (order.items[j].price * order.items[j].quantity).toFixed(2) + '</strong></div>';
    }

    document.getElementById("receiptContent").innerHTML = "<p><strong>Order ID:</strong> " + order.id + "</p>";
    document.getElementById("receiptContent").innerHTML += "<p><strong>Customer:</strong> " + order.customerName + "</p>";
    document.getElementById("receiptContent").innerHTML += "<p><strong>Date:</strong> " + order.date + "</p>";
    document.getElementById("receiptContent").innerHTML += rows;
    document.getElementById("receiptContent").innerHTML += '<div class="bill-row total-row"><strong>Total</strong><strong>Rs. ' + order.total.toFixed(2) + '</strong></div>';
    document.getElementById("receiptPanel").hidden = false;
}

document.getElementById("customerForm").onsubmit = saveCustomer;
document.getElementById("productForm").onsubmit = saveProduct;
document.getElementById("customerCancelButton").onclick = clearCustomerForm;
document.getElementById("productCancelButton").onclick = clearProductForm;
document.getElementById("customerSearch").onkeyup = showCustomers;
document.getElementById("productSearch").onkeyup = showProducts;
document.getElementById("orderSearch").onkeyup = showOrders;
document.getElementById("clearCartButton").onclick = clearCart;
document.getElementById("placeOrderButton").onclick = placeOrder;
document.getElementById("closeReceiptButton").onclick = function () {
    document.getElementById("receiptPanel").hidden = true;
};

var navButtons = document.getElementsByClassName("nav-button");
var i;
for (i = 0; i < navButtons.length; i++) {
    navButtons[i].onclick = function () {
        showPage(this.getAttribute("data-section"), this);
    };
}

var goButtons = document.querySelectorAll("[data-go]");
for (i = 0; i < goButtons.length; i++) {
    goButtons[i].onclick = function () {
        showPage(this.getAttribute("data-go"));
    };
}

var categoryButtons = document.getElementsByClassName("category-button");
for (i = 0; i < categoryButtons.length; i++) {
    categoryButtons[i].onclick = function () {
        var j;
        category = this.getAttribute("data-category");
        for (j = 0; j < categoryButtons.length; j++) {
            categoryButtons[j].classList.remove("active");
        }
        this.classList.add("active");
        showMenuProducts();
    };
}

showCustomers();
showProducts();
showOrders();
showCart();
updateDashboard();
