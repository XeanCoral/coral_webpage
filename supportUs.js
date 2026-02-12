document.addEventListener('DOMContentLoaded', function() {
    const supportForm = document.getElementById('supportForm');
    if (supportForm) {
        supportForm.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Thank you for your support! We appreciate your contribution.');
        }); 
    }
});             