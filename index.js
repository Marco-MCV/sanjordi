document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('magic-btn');
    const header = document.getElementById('header');
    const imageContainer = document.getElementById('image-container');
    const garden = document.getElementById('garden');
    const glowEffect = document.getElementById('glow-effect');
    const dragonContainer = document.getElementById('dragon-container');
    const music = document.getElementById('bg-music');

    btn.addEventListener('click', () => {
        // 1. Iniciar Música
        music.play().catch(error => console.log("Audio bloqueado:", error));
        music.volume = 0.6;

        // 2. Animaciones visuales
        header.classList.add('-translate-y-32', 'opacity-90');
        btn.style.opacity = '0';
        btn.style.pointerEvents = 'none';

        // 3. Mostrar Rosa y Dragón
        imageContainer.classList.remove('translate-y-full');
        imageContainer.classList.add('bottom-1/2', 'translate-y-1/2');
        
        glowEffect.classList.remove('opacity-0');
        glowEffect.classList.add('opacity-70');

        dragonContainer.classList.remove('opacity-0');
        dragonContainer.classList.add('opacity-100');

        // 4. Iniciar lluvia de imágenes
        lanzarPetalos();
    });

    function lanzarPetalos() {
    // Esta función crea UN pétalo
    const crearUnPetalo = () => {
        const petalo = document.createElement('img');
        petalo.src = 'petalo.png';
        
        // Tamaños aleatorios para variedad visual
        const sizes = ['w-4', 'w-6', 'w-8'];
        const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
        
        petalo.className = `petalo ${randomSize} h-auto pointer-events-none opacity-90 z-40`;
        
        // Posición horizontal aleatoria (0 a 100% del ancho)
        petalo.style.left = Math.random() * 100 + 'vw';
        
        // Duración de la caída aleatoria (entre 3 y 6 segundos)
        const duracion = Math.random() * 3 + 3;
        petalo.style.animationDuration = duracion + 's';
        
        // Rotación inicial aleatoria
        petalo.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        garden.appendChild(petalo);

        // Importante: Eliminarlo del HTML cuando termine de caer para no ralentizar el móvil
        setTimeout(() => {
            petalo.remove();
        }, duracion * 1000);
    };

    // Lanzamos 15 pétalos de golpe al principio para llenar la pantalla rápido
    for(let i = 0; i < 15; i++) {
        setTimeout(crearUnPetalo, Math.random() * 2000);
    }

    // CREAMOS EL LOOP: lanza un pétalo nuevo cada 300 milisegundos
    setInterval(crearUnPetalo, 300);
}
}); // Aquí se cierra correctamente el DOMContentLoaded