// PWA Demo - Main JavaScript file

// PWA Installation
let deferredPrompt;
let isInstalled = false;

// Check if app is already installed
if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) {
    isInstalled = true;
    console.log('PWA is already installed');
}

// Listen for the beforeinstallprompt event
window.addEventListener('beforeinstallprompt', (e) => {
    console.log('PWA install prompt triggered');
    e.preventDefault();
    deferredPrompt = e;
    showInstallBanner();
    showMainInstallButton();
});

// Show install button on main page
function showMainInstallButton() {
    const installBtn = document.getElementById('installBtn');
    if (installBtn) {
        installBtn.style.display = 'inline-block';
        installBtn.style.animation = 'pulse 2s infinite';
        installBtn.onclick = () => {
            installBtn.textContent = '📱 Installing...';
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    installBtn.textContent = '✅ Installed!';
                    installBtn.disabled = true;
                    isInstalled = true;
                    showNotification('App installed successfully! 🎉');
                } else {
                    installBtn.textContent = '📱 Install App';
                }
            });
        };
    }
}

// Check if app is already installed
window.addEventListener('appinstalled', (evt) => {
    console.log('PWA was installed');
    isInstalled = true;
    const installBtn = document.getElementById('installBtn');
    if (installBtn) {
        installBtn.textContent = '✅ Installed!';
        installBtn.disabled = true;
        installBtn.style.display = 'inline-block';
    }
});

// Auto-show install button after 3 seconds if available
setTimeout(() => {
    if (deferredPrompt && !isInstalled) {
        showMainInstallButton();
    } else if (!deferredPrompt && !isInstalled) {
        // Show manual install instructions
        const installBtn = document.getElementById('installBtn');
        if (installBtn) {
            installBtn.style.display = 'inline-block';
            installBtn.textContent = '📱 Install via Menu';
            installBtn.className = 'btn btn-info btn-lg';
            installBtn.onclick = () => {
                alert('To install this PWA:\n\n1. Click the menu button (⋮) in your browser\n2. Look for "Install PWA Demo" or "Add to Home Screen"\n3. Click it to install the app\n\nOr try refreshing the page first!');
            };
        }
    }
}, 3000);

// Show install banner
function showInstallBanner() {
    if (isInstalled) return;
    
    const banner = document.createElement('div');
    banner.className = 'pwa-install-banner';
    banner.innerHTML = `
        <div class="container">
            <div class="row align-items-center">
                <div class="col-md-8">
                    <strong>Install App</strong><br>
                    <small>Install PWA Demo for faster access and offline use</small>
                </div>
                <div class="col-md-4 text-end">
                    <button onclick="installPWA()" class="btn btn-sm">Install</button>
                    <button onclick="dismissInstallBanner()" class="btn btn-sm">Dismiss</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(banner);
    
    // Show banner after a short delay
    setTimeout(() => {
        banner.classList.add('show');
    }, 1000);
}

// Install PWA
function installPWA() {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
            console.log('User accepted the PWA install prompt');
            isInstalled = true;
            showNotification('App installed successfully!', 'success');
        } else {
            console.log('User dismissed the PWA install prompt');
        }
        deferredPrompt = null;
        dismissInstallBanner();
    });
}

// Dismiss install banner
function dismissInstallBanner() {
    const banner = document.querySelector('.pwa-install-banner');
    if (banner) {
        banner.classList.remove('show');
        setTimeout(() => {
            banner.remove();
        }, 300);
    }
}

// Online/Offline detection
window.addEventListener('online', () => {
    console.log('App is online');
    hideOfflineIndicator();
    showNotification('Internet connection restored', 'info');
});

window.addEventListener('offline', () => {
    console.log('App is offline');
    showOfflineIndicator();
    showNotification('App is running offline', 'info');
});

// Show offline indicator
function showOfflineIndicator() {
    let indicator = document.querySelector('.offline-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'offline-indicator';
        indicator.innerHTML = '🔌 No internet connection - App is running offline';
        document.body.appendChild(indicator);
    }
    indicator.classList.add('show');
}

// Hide offline indicator
function hideOfflineIndicator() {
    const indicator = document.querySelector('.offline-indicator');
    if (indicator) {
        indicator.classList.remove('show');
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification-toast ${type}`;
    notification.innerHTML = `
        <div class="d-flex justify-content-between align-items-center">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="btn-close btn-close-white" style="background: none; border: none; color: white; font-size: 1.2em; cursor: pointer;">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Service Worker registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
                
                // Check for updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            showNotification('Có phiên bản mới của ứng dụng. Tải lại trang để cập nhật.', 'info');
                        }
                    });
                });
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Request notification permission
function requestNotificationPermission() {
    if ('Notification' in window) {
        if (Notification.permission === 'default') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    showNotification('Notifications enabled', 'success');
                } else if (permission === 'denied') {
                    showNotification('Notifications disabled', 'error');
                }
            });
        }
    }
}

// Send test notification
function sendTestNotification() {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('PWA Demo', {
            body: 'Đây là thông báo test từ PWA Demo!',
            icon: '/icons/icon-192x192.png',
            badge: '/icons/icon-72x72.png',
            vibrate: [100, 50, 100],
            tag: 'test-notification'
        });
    } else {
        showNotification('Vui lòng bật thông báo trước', 'error');
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('PWA Demo app initialized');
    
    // Request notification permission on first load
    setTimeout(() => {
        requestNotificationPermission();
    }, 2000);
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Shift + I for install prompt
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') {
            e.preventDefault();
            if (deferredPrompt && !isInstalled) {
                installPWA();
            }
        }
        
        // Ctrl/Cmd + Shift + N for test notification
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'N') {
            e.preventDefault();
            sendTestNotification();
        }
    });
    
    // Add install button to navigation if not installed
    if (!isInstalled && deferredPrompt) {
        const navbar = document.querySelector('.navbar-nav');
        if (navbar) {
            const installItem = document.createElement('li');
            installItem.className = 'nav-item';
            installItem.innerHTML = '<a class="nav-link text-dark" href="#" onclick="installPWA(); return false;">📱 Install</a>';
            navbar.appendChild(installItem);
        }
    }
});

// Export functions for global access
window.installPWA = installPWA;
window.dismissInstallBanner = dismissInstallBanner;
window.showNotification = showNotification;
window.sendTestNotification = sendTestNotification;
