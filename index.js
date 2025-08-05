
        // DOM Elements
        const productNameInput = document.getElementById('productName');
        const productPriceInput = document.getElementById('productPrice');
        const productQuantityInput = document.getElementById('productQuantity');
        const addProductBtn = document.getElementById('addProductBtn');
        const cartContainer = document.getElementById('cartContainer');
        const itemCountDisplay = document.getElementById('itemCount');
        const cartSummary = document.getElementById('cartSummary');
        const subtotalDisplay = document.getElementById('subtotal');
        const taxDisplay = document.getElementById('tax');
        const shippingDisplay = document.getElementById('shipping');
        const totalDisplay = document.getElementById('total');
        const checkoutBtn = document.getElementById('checkoutBtn');

        // Cart State
        let cart = [];
        let nextId = 1;

        // Constants
        const TAX_RATE = 0.085; // 8.5%
        const SHIPPING_COST = 5.99;
        const FREE_SHIPPING_THRESHOLD = 50.00;

        // Add Product Function
        function addProduct() {
            const name = productNameInput.value.trim();
            const price = parseFloat(productPriceInput.value);
            const quantity = parseInt(productQuantityInput.value);

            // Validation
            if (!name) {
                alert('Please enter a product name');
                productNameInput.focus();
                return;
            }

            if (!price || price <= 0) {
                alert('Please enter a valid price');
                productPriceInput.focus();
                return;
            }

            if (!quantity || quantity <= 0) {
                alert('Please enter a valid quantity');
                productQuantityInput.focus();
                return;
            }

            // Create product object
            const product = {
                id: nextId++,
                name: name,
                price: price,
                quantity: quantity
            };

            // Add to cart
            cart.push(product);

            // Clear form
            productNameInput.value = '';
            productPriceInput.value = '';
            productQuantityInput.value = '1';
            productNameInput.focus();

            // Update display
            updateCartDisplay();
        }

        // Remove Product Function
        function removeProduct(id) {
            cart = cart.filter(product => product.id !== id);
            updateCartDisplay();
        }

        // Update Quantity Function
        function updateQuantity(id, newQuantity) {
            if (newQuantity <= 0) {
                removeProduct(id);
                return;
            }

            const product = cart.find(p => p.id === id);
            if (product) {
                product.quantity = newQuantity;
                updateCartDisplay();
            }
        }

        // Update Cart Display Function
        function updateCartDisplay() {
            // Update item count
            const totalItems = cart.reduce((sum, product) => sum + product.quantity, 0);
            itemCountDisplay.textContent = totalItems;

            // Clear container
            cartContainer.innerHTML = '';

            if (cart.length === 0) {
                // Show empty cart message
                cartContainer.innerHTML = `
                    <div class="empty-cart">
                        <div style="font-size: 4em; margin-bottom: 20px;">🛒</div>
                        <h3>Your cart is empty</h3>
                        <p>Add some products to get started!</p>
                    </div>
                `;
                cartSummary.style.display = 'none';
                return;
            }

            // Show cart items
            cart.forEach(product => {
                const itemElement = document.createElement('div');
                itemElement.className = 'cart-item';
                itemElement.innerHTML = `
                    <div class="item-name">${product.name}</div>
                    <div class="item-price">$${product.price.toFixed(2)}</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${product.id}, ${product.quantity - 1})">-</button>
                        <span class="qty-display">${product.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${product.id}, ${product.quantity + 1})">+</button>
                    </div>
                    <div class="item-total">$${(product.price * product.quantity).toFixed(2)}</div>
                    <button class="remove-btn" onclick="removeProduct(${product.id})">Remove</button>
                `;
                cartContainer.appendChild(itemElement);
            });

            // Update summary
            updateSummary();
        }

        // Update Summary Function
        function updateSummary() {
            const subtotal = cart.reduce((sum, product) => sum + (product.price * product.quantity), 0);
            const tax = subtotal * TAX_RATE;
            const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
            const total = subtotal + tax + shipping;

            subtotalDisplay.textContent = `$${subtotal.toFixed(2)}`;
            taxDisplay.textContent = `$${tax.toFixed(2)}`;
            shippingDisplay.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
            totalDisplay.textContent = `$${total.toFixed(2)}`;

            // Show/hide shipping message
            const shippingElement = document.getElementById('shipping').parentElement;
            if (subtotal >= FREE_SHIPPING_THRESHOLD && subtotal > 0) {
                shippingElement.innerHTML = `
                    <span>Shipping: <small style="color: #90EE90;">🎉 Free shipping!</small></span>
                    <span>FREE</span>
                `;
            } else {
                shippingElement.innerHTML = `
                    <span>Shipping:</span>
                    <span>$${shipping.toFixed(2)}</span>
                `;
            }

            cartSummary.style.display = 'block';
        }

        // Checkout Function
        function checkout() {
            if (cart.length === 0) return;

            const total = parseFloat(totalDisplay.textContent.replace('$', ''));
            const itemCount = cart.reduce((sum, product) => sum + product.quantity, 0);

            alert(`Order Summary:\n${itemCount} items\nTotal: $${total.toFixed(2)}\n\nThank you for your order!`);
            
            // Clear cart
            cart = [];
            updateCartDisplay();
        }

        // Event Listeners
        addProductBtn.addEventListener('click', addProduct);
        checkoutBtn.addEventListener('click', checkout);

        // Enter key support for form
        [productNameInput, productPriceInput, productQuantityInput].forEach(input => {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    addProduct();
                }
            });
        });

        // Initialize
        productNameInput.focus();