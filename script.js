document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    const loadingText = document.getElementById('loading-text');
    const heroVideo = document.getElementById('hero-video');

    function startAnimation() {
        // Hide loader
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }

    if (heroVideo) {
        // Simulate early loading progress while video buffers
        let percent = 0;
        const interval = setInterval(() => {
            if (percent < 90) {
                percent += Math.floor(Math.random() * 10) + 5;
                if (percent > 90) percent = 90;
                loadingText.innerText = `Initializing Systems... ${percent}%`;
            }
        }, 150);

        heroVideo.addEventListener('canplaythrough', () => {
            clearInterval(interval);
            loadingText.innerText = `Initializing Systems... 100%`;
            setTimeout(startAnimation, 300); // slight delay for effect
        });

        // Fallback in case it's already cached and loaded
        if (heroVideo.readyState >= 3) {
            clearInterval(interval);
            loadingText.innerText = `Initializing Systems... 100%`;
            startAnimation();
        }

        // Safety fallback if video fails to load or takes too long (e.g. 5 seconds)
        setTimeout(() => {
            clearInterval(interval);
            startAnimation();
        }, 5000);

    } else {
        startAnimation();
    }
});
