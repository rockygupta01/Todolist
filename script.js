// Handle dropdown toggle on click (for mobile)
document.querySelectorAll(".dropbtn").forEach(button => {
    button.addEventListener("click", function () {
      const dropdown = this.nextElementSibling;
      dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    });
  });
  
  // Close dropdowns if clicked outside
  window.onclick = function (event) {
    if (!event.target.matches('.dropbtn')) {
      document.querySelectorAll(".dropdown-content").forEach(menu => {
        menu.style.display = "none";
      });
    }
  };
  