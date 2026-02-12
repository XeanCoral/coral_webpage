document.addEventListener('DOMContentLoaded', function() {
    const aboutSections = document.querySelectorAll('.about-section');
    aboutSections.forEach(section => {  
        section.addEventListener('click', function() {
            alert('You clicked on an about section!');
        });
    });
});