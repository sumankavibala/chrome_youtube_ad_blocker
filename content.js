(function() {
    'use strict';

    const adSelectors = [
        '.ad-showing',
        '.ad-interrupting',
        '.video-ads',
        '.ytp-ad-player-overlay'
    ];

    const skipButtonSelectors = [
        '.ytp-ad-skip-button',
        '.ytp-ad-skip-button-modern',
        '.ytp-skip-ad-button'
    ];

    function skipAds() {
        const video = document.querySelector('video');
        const adContainer = document.querySelector('.ad-showing');

        if (adContainer && video) {
            // 1. Try to click skip button
            for (const selector of skipButtonSelectors) {
                const skipButton = document.querySelector(selector);
                if (skipButton) {
                    skipButton.click();
                    console.log('Ad skipped via button');
                }
            }

            // 2. If no skip button, speed up the video and mute it
            if (video.duration > 0 && !isNaN(video.duration)) {
                video.muted = true;
                video.playbackRate = 16; // Max speed
                video.currentTime = video.duration - 0.1; // Jump to end
                console.log('Ad fast-forwarded');
            }
        }
    }

    // Run periodically to catch dynamically loaded ads
    setInterval(skipAds, 500);

    // Also use MutationObserver for better responsiveness
    const observer = new MutationObserver(() => {
        skipAds();
    });

    function startObserver() {
        const player = document.querySelector('#movie_player');
        if (player) {
            observer.observe(player, { childList: true, subtree: true, attributes: true });
            console.log('AdBlocker: Observer started');
        } else {
            // Retry if player is not yet loaded
            setTimeout(startObserver, 1000);
        }
    }

    startObserver();

    // Clean up UI periodically
    function cleanUI() {
        // Remove upsell dialogs
        const promoPopups = document.querySelectorAll('tp-yt-paper-dialog:has(yt-upsell-dialog-renderer)');
        promoPopups.forEach(popup => {
            const closeBtn = popup.querySelector('#dismiss-button');
            if (closeBtn) closeBtn.click();
            popup.remove();
        });

        // Handle YouTube's "Ad blockers violate TOS" popup
        const antiAdblockPopup = document.querySelector('ytd-enforcement-message-view-model');
        if (antiAdblockPopup) {
            console.log('AdBlocker: Anti-adblock popup detected. Attempting to bypass...');
            antiAdblockPopup.remove();
            
            // Try to resume video if it was paused
            const video = document.querySelector('video');
            if (video && video.paused) {
                video.play();
            }

            // Remove the backdrop/overlay that freezes the UI
            const backdrop = document.querySelector('tp-yt-iron-overlay-backdrop');
            if (backdrop) backdrop.remove();
            
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        }
    }

    setInterval(cleanUI, 2000);

})();
