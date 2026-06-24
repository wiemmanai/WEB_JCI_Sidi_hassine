document.addEventListener('DOMContentLoaded', function() {
    // Données complètes des membres par année
    const memberData = {
        "2025": {
            "bacem-2025": {
                fullName: "Bacem Nefzi",
                position: "Président",
                year: "2025",
                bio: "Bacem Nefzi dirige la JCI Sidi Hssin en 2025 avec le thème 'TOGETHER WE THRIVE™'. Son leadership se concentre sur le développement des membres et l'impact communautaire.",
                email: "bacem.nefzi@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: [                    
                    "2025 : Président JCI Sidi Hassine",
                    "2024 : Vice Président Chargé de Programme et Relation Extérieur (VPPRE)",
                    "2023 : Trésorier",
                    "2022 : Commissaire aux Comptes",
                    "2021 : Membre"]
            },
            "ranime-2025": {
                fullName: "Ranime Bouhjar",
                position: "Past Présidente",
                year: "2025",
                bio: "Ranime apporte son expérience de présidente 2024 pour guider le nouveau bureau vers l'excellence.",
                email: "ranime.bouhjar@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: []
            },
            "abdelwaheb-2025": {
                fullName: "Abdelwaheb Rezgi",
                position: "Conseiller Juridique",
                year: "2025",
                bio: "En tant que Conseiller Juridique, Abdelwaheb veille au respect des statuts et règlements. Il est également Directeur Business Network Event pour la JCI Tunisie Zone A.",
                email: "abdelwaheb.rezgi@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: [
                   
                ]
            },
            // Ajoutez les autres membres 2024...
        },
        "2024": {
            "ranime-2024": {
                fullName: "Ranime Bouhjar",
                position: "Présidente",
                year: "2024",
                bio: "Ranime a dirigé la JCI Sidi Hssin en 2024 avec le thème 'Accomp|essens | extraordinaire', mettant l'accent sur le développement personnel et l'engagement communautaire.",
                email: "ranime.bouhjar@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: [
                    "2025 : Past Présidente Immédiate",
                    "2024 : Présidente JCI SIDI HASSINE",
                    "2023 : Vice Présidente Chargé de Formation et Dévelopement (VPFD)",
                    "2022 : Membre",
                    "2021 : Membre Observateur"]
            },
            "abdelwaheb-2024": {
                fullName: "Abdelwaheb Rezgi",
                position: "Past Président",
                year: "2024",
                bio: "Ancien Président 2023, Abdelwaheb a apporté son soutien et son expérience à la nouvelle équipe dirigeante.",

                email: "abdelwaheb.rezgi@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: []
            },
            // membres 2023...
        },
        "2023": {
            "abdelwaheb-2023": {
                fullName: "Abdelwaheb Rezgi",
                position: "Président",
                year: "2023",
                bio: "Abdelwaheb Rezgi a dirigé la JCI Sidi Hssin en 2023 avec une vision stratégique axée sur le développement des compétences et l'impact communautaire.",
                phone: "+216 XX XXX XXX",
                email: "abdelwaheb.rezgi@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: [  
                    "2025 : Directeur Business Network Event de la JCI Tunisie Zone A",
                    "2025 : Conseiller Juridique à JCI SIDI HASSINE",
                    "2024 : Past Président Immédiat JCI SIDI HASSINE",
                    "2023 : Président JCI SIDI HASSINE",
                    "2022 : Secrétaire Général à JCI SIDI HASSINE",
                    "2021 : Membre et Conseiller fundraising à JCI SIDI HASSINE"]
            },
            "emna-2023": {
                fullName: "Emna Rebai",
                position: "Secrétaire Générale",
                year: "2023",
                bio: "Emna a géré avec efficacité l'administration et la communication interne de l'organisation en 2023.",
                phone: "+216 XX XXX XXX",
                email: "emna.rebai@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: []
            },
            // membres 2022
        },
        "2022": {
            "oumaima-2022": {
                fullName: "Oumaima Chaaouri",
                position: "Présidente",
                year: "2022",
                bio: "Oumaima a dirigé la JCI Sidi Hssin en 2022 avec un focus sur la consolidation de l'organisation.",
                email: "oumaima.chaaouri@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: [
                    "2025 : Directeur Business Network Event de la JCI Tunisie Zone A",
                    "2025 : Conseiller Juridique à JCI SIDI HASSINE",
                    "2024 : Past Président Immédiat JCI SIDI HASSINE",
                    "2023 : Président JCI SIDI HASSINE",
                    "2022 : Secrétaire Général à JCI SIDI HASSINE",
                    "2021 : Membre et Conseiller fundraising à JCI SIDI HASSINE"]
            },
            "abdelwaheb-2022": {
                fullName: "Abdelwaheb Rezgi",
                position: "Secrétaire Général",
                year: "2022",
                bio: "En tant que Secrétaire Général en 2022, Abdelwaheb a organisé les activités administratives et les réunions du bureau.",
                email: "abdelwaheb.rezgi@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: []
            },
            // membres 2021
        },
        "2021": {
            "moataz-2021": {
                fullName: "Moataz Fatnassi",
                position: "Président",
                year: "2021",
                bio: "Moataz a été le premier président de la JCI Sidi Hssin, établissant les bases de l'organisation locale.",
                email: "moataz.fatnassi@jcisidihssin.tn",
                facebook: "#",
                linkedin: "#",
                instagram: "#",
                journey: [  
                    "2025 : Directeur Business Network Event de la JCI Tunisie Zone A",
                    "2025 : Conseiller Juridique à JCI SIDI HASSINE",
                    "2024 : Past Président Immédiat JCI SIDI HASSINE",
                    "2023 : Président JCI SIDI HASSINE",
                    "2022 : Secrétaire Général à JCI SIDI HASSINE",
                    "2021 : Membre et Conseiller fundraising à JCI SIDI HASSINE"]
            },
            
        }
    };

    // Éléments du DOM
    const modal = document.getElementById('member-modal');
    const closeModal = document.querySelector('.close-modal');
    const yearBtns = document.querySelectorAll('.year-btn');
    const boardMembers = document.querySelectorAll('.board-member');

    // Gestion du changement d'année
    yearBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const year = this.dataset.year;
            
            // Mettre à jour le bouton actif
            yearBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Afficher/masquer les bureaux par année
            document.querySelectorAll('.executive-board').forEach(board => {
                board.style.display = board.dataset.year === year ? 'block' : 'none';
            });
        });
    });

    // Ouvrir le modal CV
    boardMembers.forEach(member => {
        member.addEventListener('click', function() {
            const memberId = this.dataset.member;
            const currentYear = this.closest('.executive-board').dataset.year;
            const member = memberData[currentYear]?.[memberId];
            
            if (member) {
                // Remplir le modal avec les données du membre
                document.getElementById('modal-image').src = this.querySelector('img').src;
                document.getElementById('modal-name').textContent = member.fullName;
                document.getElementById('modal-position').textContent = member.position;
                document.getElementById('modal-year').textContent = `Mandat ${currentYear}`;
                document.getElementById('modal-bio').textContent = member.bio;
                document.getElementById('modal-phone').textContent = member.phone;
                document.getElementById('modal-email').textContent = member.email;
                
                // Mettre à jour les réseaux sociaux
                document.getElementById('modal-facebook').href = member.facebook;
                document.getElementById('modal-linkedin').href = member.linkedin;
                document.getElementById('modal-instagram').href = member.instagram;
                
                // Afficher ou masquer la section parcours
                const journeySection = document.getElementById('member-journey');
                const journeyList = document.getElementById('journey-list');
                
                if (member.journey && member.journey.length > 0) {
                    journeySection.style.display = 'block';
                    journeyList.innerHTML = '';
                    
                    member.journey.forEach(item => {
                        const li = document.createElement('li');
                        li.textContent = item;
                        journeyList.appendChild(li);
                    });
                } else {
                    journeySection.style.display = 'none';
                }
                
                // Afficher le modal
                modal.style.display = 'block';
                setTimeout(() => modal.classList.add('show'), 10);
            }
        });
    });

    // Fermer le modal
    closeModal.addEventListener('click', function() {
        modal.classList.remove('show');
        setTimeout(() => modal.style.display = 'none', 300);
    });

    // Fermer le modal en cliquant à l'extérieur
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.style.display = 'none', 300);
        }
    });

    // Menu mobile
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Fermer le menu en cliquant sur un lien
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });

    // Animation au scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.board-member, .director-member');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if(elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initialisation des animations
    const allMembers = document.querySelectorAll('.board-member, .director-member');
    allMembers.forEach((member, index) => {
        member.style.opacity = '0';
        member.style.transform = 'translateY(30px)';
        member.style.transition = `all 0.5s ease ${index * 0.1}s`;
    });

    // Gestion des animations
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

    // Activer l'année par défaut (2025)
    document.querySelector('.year-btn[data-year="2025"]').click();
});