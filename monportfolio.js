const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Configuration initiale
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Variables
let points = []; // Historique des positions
const maxPoints = 40; // Longueur de la traînée (ajustez ce chiffre pour une traînée plus ou moins longue)
let mouse = { x: 0, y: 0 };

// Écouteur d'événement : Suivre la souris
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// La boucle d'animation principale
function animate() {
    requestAnimationFrame(animate);
    
    // 1. Effet de fondu pour effacer les anciennes traces
    // On dessine un rectangle semi-transparent sur tout l'écran à chaque image
    ctx.fillStyle = 'rgba(17, 17, 17, 0.25)'; // Le dernier chiffre gère la vitesse de disparition (0.1 = lent, 0.5 = rapide)
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Ajouter la position actuelle au tableau
    points.push({ x: mouse.x, y: mouse.y });

    // 3. Garder la taille du tableau fixe (supprimer les vieux points)
    if (points.length > maxPoints) {
        points.shift();
    }

    // 4. Dessiner la ligne
    ctx.beginPath();
    ctx.lineCap = 'round'; // Bords arrondis
    ctx.lineJoin = 'round'; // Jonctions arrondies
    ctx.strokeStyle = '#ff3333'; // Couleur Rouge F1
    ctx.lineWidth = 4; // Épaisseur du trait
    
    // Effet "Glow" (Lueur)
    ctx.shadowBlur = 15; 
    ctx.shadowColor = '#ff0000';

    // Relier les points entre eux
    if (points.length > 0) {
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
            // Lissage simple des points
            ctx.lineTo(points[i].x, points[i].y);
        }
    }
    ctx.stroke();
    
    // Réinitialiser le shadow pour ne pas affecter d'autres dessins potentiels (bonne pratique)
    ctx.shadowBlur = 0;
}

// Lancer l'animation
animate();

// Gérer le redimensionnement de la fenêtre pour que le canvas reste en plein écran
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});


        // Contrôler la lecture des vidéos au survol
        const projectVideos = document.querySelectorAll('.project-video');
        
        projectVideos.forEach(video => {
            const projectMedia = video.closest('.project-media');
            
            projectMedia.addEventListener('mouseenter', () => {
                video.play();
            });
            
            projectMedia.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0; // Réinitialise au début
            });
        });
    </>