// PWA Service Worker Registration and Install Prompt
class PWA {
    constructor() {
        this.deferredPrompt = null;
        this.installPrompt = document.getElementById('installPrompt');
        this.installBtn = document.getElementById('installBtn');
        this.dismissBtn = document.getElementById('dismissBtn');
        
        this.init();
    }

    init() {
        // Check if we're in a supported environment
        if (!this.isSupportedEnvironment()) {
            console.log('PWA features not supported in this environment (file:// protocol)');
            return;
        }
        
        this.clearOldCache();
        this.registerServiceWorker();
        this.setupInstallPrompt();
        this.setupBeforeInstallPrompt();
        this.checkForUpdates();
        this.forceUpdate();
    }

    // Check if environment supports PWA features
    isSupportedEnvironment() {
        const protocol = window.location.protocol;
        const hostname = window.location.hostname;
        
        // PWA features require HTTPS or localhost
        if (protocol === 'file:') {
            console.log('PWA features require HTTPS or localhost. Current protocol:', protocol);
            return false;
        }
        
        if (protocol === 'http:' && hostname !== 'localhost' && hostname !== '127.0.0.1') {
            console.log('PWA features require HTTPS for non-localhost domains');
            return false;
        }
        
        return true;
    }

    // Clear old cache and force fresh manifest
    clearOldCache() {
        // Only run if caches API is available
        if (!('caches' in window)) {
            console.log('Caches API not supported');
            return;
        }

        // Clear any cached manifest
        caches.keys().then(cacheNames => {
            cacheNames.forEach(cacheName => {
                if (cacheName.includes('blue-cafe')) {
                    caches.delete(cacheName);
                    console.log('Cleared old cache:', cacheName);
                }
            });
        }).catch(error => {
            console.log('Failed to clear cache:', error);
        });

        // Force browser to reload manifest
        const manifestLink = document.querySelector('link[rel="manifest"]');
        if (manifestLink) {
            const originalHref = manifestLink.href;
            manifestLink.href = originalHref + '?v=' + Date.now();
            setTimeout(() => {
                manifestLink.href = originalHref;
            }, 100);
        }
    }

    // Force update to clear old cache
    forceUpdate() {
        if (!('serviceWorker' in navigator)) {
            console.log('Service Worker not supported');
            return;
        }

        navigator.serviceWorker.getRegistrations().then(registrations => {
            registrations.forEach(registration => {
                registration.update();
            });
        }).catch(error => {
            console.log('Failed to force update:', error);
        });
    }

    // Register Service Worker
    registerServiceWorker() {
        if (!('serviceWorker' in navigator)) {
            console.log('Service Worker not supported');
            return;
        }

        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                    
                    // Check for updates
                    registration.addEventListener('updatefound', () => {
                        const newWorker = registration.installing;
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                this.showUpdatePrompt();
                            }
                        });
                    });
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }

    // Setup Install Prompt
    setupInstallPrompt() {
        if (this.installBtn) {
            this.installBtn.addEventListener('click', () => {
                this.installPWA();
            });
        }

        if (this.dismissBtn) {
            this.dismissBtn.addEventListener('click', () => {
                this.hideInstallPrompt();
            });
        }
    }

    // Setup Before Install Prompt
    setupBeforeInstallPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            // Prevent Chrome 67 and earlier from automatically showing the prompt
            e.preventDefault();
            
            // Stash the event so it can be triggered later
            this.deferredPrompt = e;
            
            // Show the install prompt after a delay
            setTimeout(() => {
                this.showInstallPrompt();
            }, 3000);
        });
    }

    // Show Install Prompt
    showInstallPrompt() {
        if (this.installPrompt && this.deferredPrompt) {
            this.installPrompt.style.display = 'block';
            this.installPrompt.classList.add('show');
        }
    }

    // Hide Install Prompt
    hideInstallPrompt() {
        if (this.installPrompt) {
            this.installPrompt.classList.remove('show');
            setTimeout(() => {
                this.installPrompt.style.display = 'none';
            }, 300);
        }
    }

    // Install PWA
    installPWA() {
        if (this.deferredPrompt) {
            this.deferredPrompt.prompt();
            
            this.deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('User accepted the install prompt');
                } else {
                    console.log('User dismissed the install prompt');
                }
                this.deferredPrompt = null;
                this.hideInstallPrompt();
            }).catch(error => {
                console.log('Install prompt error:', error);
                this.deferredPrompt = null;
                this.hideInstallPrompt();
            });
        }
    }

    // Show Update Prompt
    showUpdatePrompt() {
        const updatePrompt = document.createElement('div');
        updatePrompt.className = 'update-prompt';
        updatePrompt.innerHTML = `
            <div class="update-content">
                <h3>Update Available</h3>
                <p>A new version of Blue Cafe is available</p>
                <button id="updateBtn" class="update-btn">Update Now</button>
                <button id="updateDismissBtn" class="dismiss-btn">Later</button>
            </div>
        `;
        
        document.body.appendChild(updatePrompt);
        
        // Add event listeners
        updatePrompt.querySelector('#updateBtn').addEventListener('click', () => {
            this.updatePWA();
        });
        
        updatePrompt.querySelector('#updateDismissBtn').addEventListener('click', () => {
            updatePrompt.remove();
        });
    }

    // Update PWA
    updatePWA() {
        if (navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
        }
        window.location.reload();
    }

    // Check for Updates
    checkForUpdates() {
        if (!('serviceWorker' in navigator)) {
            return;
        }

        navigator.serviceWorker.ready.then(registration => {
            registration.update();
        }).catch(error => {
            console.log('Failed to check for updates:', error);
        });
    }

    // Request Notification Permission
    requestNotificationPermission() {
        if ('Notification' in window) {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    console.log('Notification permission granted');
                }
            }).catch(error => {
                console.log('Failed to request notification permission:', error);
            });
        }
    }

    // Show Notification
    showNotification(title, options = {}) {
        if ('Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification(title, {
                // Remove icon references to prevent 404 errors
                ...options
            });
            
            notification.addEventListener('click', () => {
                window.focus();
                notification.close();
            });
        }
    }

    // Get App Status
    getAppStatus() {
        return {
            isInstalled: window.matchMedia('(display-mode: standalone)').matches,
            isOnline: navigator.onLine,
            hasServiceWorker: 'serviceWorker' in navigator,
            isSupported: this.isSupportedEnvironment()
        };
    }
}

// Initialize PWA
document.addEventListener('DOMContentLoaded', () => {
    try {
        window.pwa = new PWA();
    } catch (error) {
        console.log('Failed to initialize PWA:', error);
    }
});

// Handle online/offline events
window.addEventListener('online', () => {
    console.log('App is online');
    if (window.pwa) {
        window.pwa.showNotification('Blue Cafe', {
            body: 'You are back online!'
        });
    }
});

window.addEventListener('offline', () => {
    console.log('App is offline');
    if (window.pwa) {
        window.pwa.showNotification('Blue Cafe', {
            body: 'You are offline. Some features may be limited.'
        });
    }
});

// Global error handling
window.addEventListener('error', (event) => {
    console.log('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.log('Unhandled promise rejection:', event.reason);
}); 