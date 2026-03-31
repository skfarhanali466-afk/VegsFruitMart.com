$(document).ready(function() {
    // 1. Update the old cart count as soon as the page loads.
    updateCartCount();

    // 2. Add to Cart Button Click Logic
    $(".btn-add-cart").click(function() {
        const btn = $(this);
        const card = btn.closest('.fruit-card');

        // Data Capture (Extracting information from a card)
        const itemData = {
            name: card.find('.fruit-name').text().trim(),
            price: card.find('.curr-price').text().trim(),
            img: card.find('.fruit-img').attr('src'),
            qty: 1
        };

        // Retrieving Old Data from Local Storage
        let cart = JSON.parse(localStorage.getItem('foodfarmCart')) || [];

        // Checking whether the item already exists
        let itemIndex = cart.findIndex(item => item.name === itemData.name);

        if (itemIndex > -1) {
            cart[itemIndex].qty += 1;
        } else {
            cart.push(itemData);
        }

        // Save Back
        localStorage.setItem('foodfarmCart', JSON.stringify(cart));

        // UI Update: Badge and Button Animations
        updateCartCount();
        
        // Displaying "Added" on the button
        const originalContent = btn.html();
        btn.html('<i class="fas fa-check"></i> ADDED').addClass('btn-success');
        
        setTimeout(() => {
            btn.html(originalContent).removeClass('btn-success');
        }, 1000);
    });

    // 3. Badge Update Function
    function updateCartCount() {
        let cart = JSON.parse(localStorage.getItem('foodfarmCart')) || [];
        let totalItems = cart.reduce((total, item) => total + item.qty, 0);
        $("#cart-count").text(totalItems);
    }

    // 4. Navigating to the Cart Page by Clicking on the Cart Icon (Basket)
    $(".Alert").click(function() {
        if ($("#cart-count").text() === "0") {
            alert("Your cart is currently empty!");
        } else {
            window.location.href = "cart.html"; // Your Calculation Page
        }
    });
});