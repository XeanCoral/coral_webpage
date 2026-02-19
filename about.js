

    function openForm() {
        document.getElementById("myForm").style.display = "block";
      }
    document.addEventListener('DOMContentLoaded', function() {
        const aboutLink = document.querySelector('nav a[href="about.html"]');
        aboutLink.addEventListener('click', function(event) {
            event.preventDefault();
            alert('You are already on the About page!');
        });
    });
    
document.addEventListener('DOMContentLoaded', function() {
    const aboutSections = document.querySelectorAll('.about-section');
    aboutSections.forEach(section => {  
        section.addEventListener('click', function() {
            alert('You clicked on an about section!');
        });
    });
});
  function closeForm() {
        document.getElementById("myForm").style.display = "none";
      }