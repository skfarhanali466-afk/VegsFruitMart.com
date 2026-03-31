$(document).ready(function() {

    // --- Smooth Scroll for Navigation ---
    // Select all links with hashes (e.g., #services, #contact)
    $('a[href*="#"]')
        // Exclude links that don't have a hash or are just "#"
        .not('[href="#"]')
        .not('[href="#0"]')
        .on('click', function(event) {
            
            // Check if the target is on the same page
            if (
                location.pathname.replace(/^\//, '') === this.pathname.replace(/^\//, '') 
                && 
                location.hostname === this.hostname
            ) {
                // Find element to scroll to
                let target = $(this.hash);
                target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
                
                // If the target exists
                if (target.length) {
                    // Prevent default anchor click behavior
                    event.preventDefault();
                    
                    // Smooth scroll
                    $('html, body').animate({
                        scrollTop: target.offset().top - 70 // Subtract a bit for fixed navigation/padding
                    }, 1000, function() {
                        // Callback function after animation (optional)
                        // window.location.hash = hash; 
                    });
                }
            }
        });

    // --- Simple Card Hover Effect (using jQuery to add a class) ---
    $('.service-card').hover(
        function() {
            // Mouse Enter
            $(this).css('box-shadow', '0 8px 25px rgba(0, 0, 0, 0.15)');
        },
        function() {
            // Mouse Leave
            $(this).css('box-shadow', '0 4px 15px rgba(0, 0, 0, 0.05)');
        }
    );

});