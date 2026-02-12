document.addEventListener('DOMContentLoaded', function() {
    const homeSections = document.querySelectorAll('.home-section');
    homeSections.forEach(section => {       
        section.addEventListener('click', function() {
            alert('You clicked on a home section!');
        });  
    });
});