document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if(menuToggle && navMenu) { // Vérifie que les éléments existent
      menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Changement d'icône
        const icon = menuToggle.querySelector('i');
        if(navMenu.classList.contains('active')) {
          icon.classList.replace('fa-bars', 'fa-times');
        } else {
          icon.classList.replace('fa-times', 'fa-bars');
        }
      });
    } else {
      console.error("Éléments du menu non trouvés !");
    }
  });
  // Fonction de copie dans le presse-papiers
function setupContactCopy() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        const link = item.querySelector('.contact-link');
        const notification = item.querySelector('.copy-notification');
        
        link.addEventListener('click', function(e) {
            // Empêche le comportement par défaut seulement pour les clics (pas les touches)
            if (e.type === 'click') {
                e.preventDefault();
            }
            
            const textToCopy = this.getAttribute('data-clipboard-text');
            
            // Copie dans le presse-papiers
            navigator.clipboard.writeText(textToCopy).then(() => {
                // Affiche la notification
                item.classList.add('copied');
                
                // Cache la notification après 2 secondes
                setTimeout(() => {
                    item.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error('Erreur lors de la copie: ', err);
            });
        });
        
        // Permet toujours l'ouverture du client mail/tel avec la touche Entrée
        link.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                return true; // Laisse le lien fonctionner normalement
            }
        });
    });
}

// Initialisation quand la page est chargée
document.addEventListener('DOMContentLoaded', function() {
    setupContactCopy();
});
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navigation = document.querySelector('.navigation');
  
  if (menuToggle && navigation) {
      menuToggle.addEventListener('click', function() {
          navigation.classList.toggle('active');
      });
  }
  
  // Years accordion functionality
  const yearButtons = document.querySelectorAll('.year-btn');
  
  yearButtons.forEach(button => {
      button.addEventListener('click', function() {
          const yearItem = this.parentElement;
          const yearContent = this.nextElementSibling;
          
          // Close all other year items
          document.querySelectorAll('.year-item').forEach(item => {
              if (item !== yearItem) {
                  item.querySelector('.year-btn').classList.remove('active');
                  item.querySelector('.year-content').style.maxHeight = null;
              }
          });
          
          // Toggle current year item
          this.classList.toggle('active');
          
          if (yearContent.style.maxHeight) {
              yearContent.style.maxHeight = null;
          } else {
              yearContent.style.maxHeight = yearContent.scrollHeight + 'px';
          }
      });
  });
  
  // Open the first year by default
  if (yearButtons.length > 0) {
      yearButtons[0].click();
  }
});