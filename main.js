// Initialize Lucide icons
lucide.createIcons();

// View Management
const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const targetView = item.getAttribute('data-view');
        
        // Update Navigation UI
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        // Switch Views with Animation
        views.forEach(view => {
            view.classList.remove('active');
            if (view.id === `view-${targetView}`) {
                view.classList.add('active');
                // Re-trigger animation
                view.style.animation = 'none';
                view.offsetHeight; // trigger reflow
                view.style.animation = null;
            }
        });

        // Simple haptic simulation
        if (window.navigator.vibrate) {
            window.navigator.vibrate(10);
        }
    });
});

// Mock Interaction Logic
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
        // Visual feedback
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 100);

        if (window.navigator.vibrate) {
            window.navigator.vibrate(20);
        }

        // Random stat change simulation for demo
        const stats = ['health', 'happiness', 'hunger', 'energy'];
        const randomStat = stats[Math.floor(Math.random() * stats.length)];
        const fill = document.querySelector(`.stat-fill.${randomStat}`);
        if (fill) {
            let currentWidth = parseInt(fill.style.width);
            let newWidth = Math.max(0, Math.min(100, currentWidth + (Math.random() > 0.5 ? 5 : -5)));
            fill.style.width = `${newWidth}%`;
        }
    });
});

// Balance Update Animation
function updateBalance(amount) {
    const balanceEl = document.getElementById('balance');
    const current = parseInt(balanceEl.innerText.replace('$', '').replace(',', ''));
    const target = current + amount;
    
    // Simple counter animation
    let start = current;
    const duration = 500;
    const startTime = performance.now();
    
    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(start + (target - start) * progress);
        balanceEl.innerText = `$${value.toLocaleString()}`;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    requestAnimationFrame(animate);
}

// Global brand console log
console.log('%c RICH LIFE SIMULATOR %c PREMIUM UI LOADED ', 
    'background: #d4af37; color: #000; font-weight: bold; padding: 4px; border-radius: 4px 0 0 4px;', 
    'background: #1a1a1e; color: #fff; padding: 4px; border-radius: 0 4px 4px 0;');
