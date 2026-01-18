document.addEventListener('DOMContentLoaded', () => {
    // Add subtle hover animations to stats
    const stats = document.querySelectorAll('.stat');
    stats.forEach(stat => {
        stat.addEventListener('mouseenter', () => {
            stat.style.transform = 'translateY(-5px)';
            stat.style.transition = 'transform 0.3s ease';
        });
        stat.addEventListener('mouseleave', () => {
            stat.style.transform = 'translateY(0)';
        });
    });

    // Animate timeline items on scroll
    const timelineItems = document.querySelectorAll('.timeline-item');
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                entry.target.style.transition = 'all 0.6s ease-out';
            }
        });
    }, observerOptions);

    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(20px)';
        observer.observe(item);
    });

    // Parallax effect for the background overlay
    window.addEventListener('scroll', () => {
        const overlay = document.querySelector('.background-overlay');
        const scrolled = window.pageYOffset;
        overlay.style.transform = `translateY(${scrolled * 0.1}px)`;
    });

    // Toggle colorize on profile photo click
    const profilePhoto = document.querySelector('.profile-photo');
    if (profilePhoto) {
        profilePhoto.addEventListener('click', () => {
            profilePhoto.classList.toggle('colorized');
        });
    }
});
