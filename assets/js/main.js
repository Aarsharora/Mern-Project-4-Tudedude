document.addEventListener('DOMContentLoaded', () => {

    // --- Data Configuration ---
    const services = [
        { id: 1, name: 'Dry Cleaning', price: 200.00, icon: 'fa-shirt' },
        { id: 2, name: 'Wash & Fold', price: 100.00, icon: 'fa-bucket' }, // bucket is approx
        { id: 3, name: 'Ironing', price: 30.00, icon: 'fa-temperature-high' }, // iron approximation
        { id: 4, name: 'Stain Removal', price: 500.00, icon: 'fa-wand-magic-sparkles' },
        { id: 5, name: 'Leather & Suede Cleaning', price: 999.00, icon: 'fa-vest' },
        { id: 6, name: 'Wedding Dress Cleaning', price: 2800.00, icon: 'fa-person-dress' }
    ];

    let cart = [];

    // --- DOM Elements ---
    const servicesListEl = document.getElementById('services-list');
    const cartItemsBodyEl = document.getElementById('cart-items-body');
    const totalPriceEl = document.getElementById('total-price');
    const bookingForm = document.getElementById('booking-form');

    // --- Render Services ---
    function renderServices() {
        servicesListEl.innerHTML = '';

        services.forEach(service => {
            const isInCart = cart.some(item => item.id === service.id);

            const serviceItem = document.createElement('div');
            serviceItem.className = 'service-item';

            serviceItem.innerHTML = `
                <div class="service-info">
                    <i class="fa-solid ${service.icon} service-icon"></i>
                    <span class="service-name">${service.name}</span>
                    <span class="service-price">₹${service.price.toFixed(2)}</span>
                </div>
                <button class="${isInCart ? 'remove-item-btn' : 'add-item-btn'}" data-id="${service.id}">
                    ${isInCart ? 'Remove Item <i class="fa-solid fa-circle-minus"></i>' : 'Add Item <i class="fa-solid fa-circle-plus"></i>'}
                </button>
            `;

            servicesListEl.appendChild(serviceItem);
        });

        // Add event listeners to new buttons
        document.querySelectorAll('.add-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => addToCart(parseInt(e.currentTarget.dataset.id)));
        });

        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => removeFromCart(parseInt(e.currentTarget.dataset.id)));
        });
    }

    // --- Cart Functions ---
    function addToCart(serviceId) {
        const service = services.find(s => s.id === serviceId);
        if (service && !cart.some(item => item.id === serviceId)) {
            cart.push(service);
            renderCart();
            renderServices(); // Re-render services to hide "Add" and show "Remove"
        }
    }

    function removeFromCart(serviceId) {
        cart = cart.filter(item => item.id !== serviceId);
        renderCart();
        renderServices();
    }

    function renderCart() {
        cartItemsBodyEl.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td class="text-right">₹${item.price.toFixed(2)}</td>
            `;
            cartItemsBodyEl.appendChild(row);
        });

        // Update Total
        totalPriceEl.textContent = `₹${total.toFixed(2)}`;

        // Empty state check (optional visual tweak, not in design but good for UX)
        if (cart.length === 0) {
            cartItemsBodyEl.innerHTML = '<tr><td colspan="3" style="text-align:center; color:#94a3b8; padding: 20px;">No items added yet.</td></tr>';
        }
    }

    // --- Form Handling ---
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (cart.length === 0) {
                alert('Please add at least one service to book.');
                return;
            }
            alert('Booking submitted successfully! We will contact you shortly.');
            // Reset logic
            cart = [];
            renderCart();
            renderServices();
            bookingForm.reset();
        });
    }

    // --- Initial Render ---
    renderServices();
    renderCart();

    // Mobile Menu Toggle (Basic)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.main-nav');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            if (nav.style.display === 'block') {
                nav.style.display = 'none';
            } else {
                nav.style.display = 'block';
                nav.style.position = 'absolute';
                nav.style.top = '70px';
                nav.style.left = '0';
                nav.style.width = '100%';
                nav.style.background = 'white';
                nav.style.padding = '20px';
                nav.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
            }
        });
    }
});
