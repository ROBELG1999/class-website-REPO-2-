'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       HELPERS
       ========================================== */
    // localStorage can throw (private mode, blocked cookies), so never call it bare.
    const storage = {
        get(key) {
            try { return localStorage.getItem(key); } catch (e) { return null; }
        },
        set(key, value) {
            try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
        }
    };

    /* ==========================================
       1. LIGHT / DARK MODE TOGGLE
       ========================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const applyTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);

        if (!themeToggleBtn) return;
        const isLight = theme === 'light';
        themeToggleBtn.textContent = isLight ? '🌙' : '☀️';
        themeToggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    };

    applyTheme(storage.get('theme') === 'light' ? 'light' : 'dark');

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            storage.set('theme', nextTheme);
            applyTheme(nextTheme);
        });
    }

    /* ==========================================
       2. MOBILE NAV TOGGLE
       ========================================== */
    const navToggle = document.querySelector('.nav-toggle');
    const primaryNav = document.querySelector('#primary-navigation');

    if (navToggle && primaryNav) {
        const setNav = (open) => {
            primaryNav.classList.toggle('nav-active', open);
            navToggle.setAttribute('aria-expanded', String(open));
        };

        navToggle.addEventListener('click', () => {
            setNav(!primaryNav.classList.contains('nav-active'));
        });

        // Escape closes the menu and returns focus to the toggle
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && primaryNav.classList.contains('nav-active')) {
                setNav(false);
                navToggle.focus();
            }
        });

        // Close after choosing a link
        primaryNav.addEventListener('click', (e) => {
            if (e.target.closest('a')) setNav(false);
        });

        // Reset state when resizing up to the desktop layout
        window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
            if (e.matches) setNav(false);
        });
    }

    /* ==========================================
       3. MANIFESTO BUTTON (Home Page)
       ========================================== */
    const manifestoBtn = document.getElementById('manifesto-btn');
    const manifestoText = document.getElementById('manifesto-text');

    if (manifestoBtn && manifestoText) {
        manifestoBtn.addEventListener('click', () => {
            manifestoText.textContent = 'We are the archivists of the forgotten. The city speaks in spray paint and broken glass. Document everything. Trust no one.';
            manifestoText.style.color = 'var(--accent-color)';
            manifestoBtn.textContent = 'MANIFESTO DECRYPTED';
            manifestoBtn.disabled = true; // styled by .primary-btn:disabled

            // A disabled button drops keyboard focus, so move it somewhere sensible
            manifestoText.setAttribute('tabindex', '-1');
            manifestoText.focus();
        });
    }

    /* ==========================================
       4. STREET LOG LIST (Projects Page)
       ========================================== */
    const addLogBtn = document.getElementById('add-log-btn');
    const logInput = document.getElementById('log-input');
    const logList = document.getElementById('log-list');

    if (addLogBtn && logInput && logList) {
        const addLogItem = () => {
            const text = logInput.value.trim();
            if (text === '') {
                logInput.focus();
                return;
            }

            const li = document.createElement('li');
            const label = document.createElement('span');
            label.textContent = text; // textContent keeps user input as plain text

            const deleteBtn = document.createElement('button');
            deleteBtn.type = 'button';
            deleteBtn.textContent = 'X';
            deleteBtn.className = 'delete-btn';
            deleteBtn.setAttribute('aria-label', `Remove ${text}`);

            deleteBtn.addEventListener('click', () => {
                li.remove();
                logInput.focus(); // the removed button had focus; don't leave it on <body>
            });

            li.append(label, deleteBtn);
            logList.appendChild(li);

            logInput.value = '';
            logInput.focus();
        };

        addLogBtn.addEventListener('click', addLogItem);
        // keypress is deprecated; keydown is the supported event
        logInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addLogItem();
            }
        });
    }

    /* ==========================================
       5. IMAGE GALLERY (Projects Page)
       ========================================== */
    const galleryGrid = document.getElementById('gallery-grid');

    if (galleryGrid) {
        // width and height are the real photo sizes: they hold the card open before the photo loads
        const projectImages = [
            { src: 'images/graffiti-01.jpg', width: 1100, height: 514, alt: 'Blue and white graffiti lettering painted on a railway freight wagon', title: 'Freight Line', category: 'Train Art' },
            { src: 'images/graffiti-02.jpg', width: 1100, height: 514, alt: 'Tags and a painted face on a white utility box with a barred window', title: 'Utility Box', category: 'Tagging' },
            { src: 'images/graffiti-05.jpg', width: 1100, height: 514, alt: 'Painted horse and carriage mural on a large door in a stone wall', title: 'Carriage Door', category: 'Mural' },
            { src: 'images/graffiti-06.jpg', width: 514, height: 1100, alt: 'Two small pixel mosaics of aliens, one pink and one green, on a cream wall', title: 'Double Invasion', category: 'Mosaic' },
            { src: 'images/graffiti-07.jpg', width: 514, height: 1100, alt: 'Black and white tag of a face with sunglasses and a cigarette above brick stairs', title: 'Shades', category: 'Stencil' },
            { src: 'images/graffiti-08.jpg', width: 514, height: 1100, alt: 'Black paint figure with wings sprayed on a pale wooden door', title: 'Winged Mark', category: 'Stencil' },
            { src: 'images/graffiti-09.jpg', width: 1100, height: 514, alt: 'Long wall of colourful throw-up letters with cars parked below', title: 'Throw-Ups', category: 'Wall Art' },
            { src: 'images/graffiti-10.jpg', width: 1100, height: 514, alt: 'Purple and pink lettering with a cartoon devil holding dice on a yellow wall', title: 'Roll the Dice', category: 'Graffiti' },
            { src: 'images/graffiti-11.jpg', width: 1100, height: 514, alt: 'Yellow pixel mosaic of a space invader on a building corner', title: 'Invader', category: 'Mosaic' },
            { src: 'images/photo-04.jpg', width: 1100, height: 514, alt: 'Wall with dark lettering, a devil figure and many tags beside a tree', title: 'Devil Wall', category: 'Street Art' },
            { src: 'images/photo-05.jpg', width: 1100, height: 514, alt: 'Mural of two large eyes painted on a city wall above layers of tags', title: 'The Observer', category: 'Mural' },
            { src: 'images/ptsd.jpg', width: 1100, height: 563, alt: 'Black and white horror manga collage of three faces', title: 'Nightmare Panels', category: 'Dark Fantasy' },
            { src: 'images/berserk.jpg', width: 1100, height: 794, alt: 'Black and white dark fantasy manga close-up of an armoured warrior', title: 'Ink & Armor', category: 'Dark Fantasy' }
        ];

        // Local fallback image: no network request, so it can't fail like an external placeholder host
        const FALLBACK_SRC = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="250">' +
            '<rect width="100%" height="100%" fill="#ff003c"/>' +
            '<text x="50%" y="50%" fill="#ffffff" font-family="sans-serif" font-size="18" ' +
            'text-anchor="middle" dominant-baseline="middle">IMAGE NOT FOUND</text></svg>'
        );

        const fragment = document.createDocumentFragment();

        projectImages.forEach(image => {
            const card = document.createElement('article');
            card.className = 'project-card';

            const img = document.createElement('img');
            img.src = image.src;
            img.alt = image.alt;
            img.width = image.width;
            img.height = image.height;
            img.loading = 'lazy';
            img.decoding = 'async';
            // Replaces the inline onerror attribute (which breaks under a strict CSP)
            img.addEventListener('error', () => {
                img.src = FALLBACK_SRC;
                img.style.objectFit = 'contain';
            }, { once: true });

            const title = document.createElement('h2');
            title.textContent = image.title;

            const category = document.createElement('p');
            category.textContent = image.category;

            card.append(img, title, category);
            fragment.appendChild(card);
        });

        galleryGrid.replaceChildren(fragment);
    }

    /* ==========================================
       6. FORM VALIDATION (Contact Page)
       ========================================== */
    const form = document.getElementById('contact-form');

    if (form) {
        const MIN_MESSAGE_LENGTH = 10;
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const successMsg = document.getElementById('success-msg');
        const charCounter = document.getElementById('char-counter');

        // Use our own messages instead of the browser's native validation bubbles
        form.noValidate = true;

        // Make the success message announce itself to screen readers
        if (successMsg) successMsg.setAttribute('role', 'status');

        const getErrorSpan = (input) => document.getElementById(`${input.id}-error`);

        const updateCounter = (length) => {
            if (!charCounter) return;
            charCounter.textContent = `${length} characters (min. ${MIN_MESSAGE_LENGTH})`;
            charCounter.style.color = length === 0 ? ''
                : length < MIN_MESSAGE_LENGTH ? 'var(--error-red)'
                : 'var(--success-green)';
        };

        const resetForm = () => {
            form.reset();
            [nameInput, emailInput, messageInput].forEach(clearError);
            updateCounter(0);
        };

        function showError(input, message) {
            const errorSpan = getErrorSpan(input);
            if (errorSpan) errorSpan.textContent = message;
            input.setAttribute('aria-invalid', 'true');
            input.classList.add('bad-input');
        }

        function clearError(input) {
            const errorSpan = getErrorSpan(input);
            if (errorSpan) errorSpan.textContent = '';
            input.removeAttribute('aria-invalid');
            input.classList.remove('bad-input', 'good-input');
        }

        messageInput.addEventListener('input', () => {
            clearError(messageInput);
            if (successMsg) successMsg.textContent = '';

            const length = messageInput.value.length;
            updateCounter(length);
            if (length > 0) {
                messageInput.classList.add(length < MIN_MESSAGE_LENGTH ? 'bad-input' : 'good-input');
            }
        });

        [nameInput, emailInput].forEach(input => {
            input.addEventListener('input', () => {
                clearError(input);
                if (successMsg) successMsg.textContent = '';
            });
        });

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            let isValid = true;

            [nameInput, emailInput, messageInput].forEach(clearError);

            if (nameInput.value.trim() === '') {
                showError(nameInput, 'Name is required.');
                isValid = false;
            }

            const emailValue = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (emailValue === '') {
                showError(emailInput, 'Email is required.');
                isValid = false;
            } else if (!emailRegex.test(emailValue)) {
                showError(emailInput, 'Please enter a valid email address.');
                isValid = false;
            }

            if (messageInput.value.trim().length < MIN_MESSAGE_LENGTH) {
                showError(messageInput, `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`);
                isValid = false;
            }

            if (isValid) {
                resetForm();
                if (successMsg) successMsg.textContent = 'Message checked. This form is a demo and does not send yet.';
            } else {
                // Focus the first invalid field in page order
                const firstInvalid = form.querySelector('[aria-invalid="true"]');
                if (firstInvalid) firstInvalid.focus();
            }
        });
    }

    /* ==========================================
       7. SHOW / HIDE COVERS (Gallery Page 2)
       ========================================== */
    const coversBtn = document.getElementById('covers-btn');
    const coversGrid = document.getElementById('covers-grid');

    if (coversBtn && coversGrid) {
        const setCovers = (show) => {
            coversGrid.hidden = !show;
            coversBtn.setAttribute('aria-expanded', String(show));
            coversBtn.textContent = show ? 'HIDE COVERS' : 'SHOW COVERS';
        };

        coversBtn.addEventListener('click', () => setCovers(coversGrid.hidden));
    }

    /* ==========================================
       8. FOOTER YEAR
       ========================================== */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ==========================================
       9. RANDOM QUOTE (reads the cards on this page)
       ========================================== */
    const quoteDisplay = document.getElementById('quote-display');
    const newQuoteBtn = document.getElementById('new-quote-btn');

    if (quoteDisplay && newQuoteBtn) {
        quoteDisplay.setAttribute('aria-live', 'polite');

        // The quotes come from the cards above, so there is no second copy of the text.
        // In every card the first <p> is the quote and .quote-source is the credit.
        const quotes = [...document.querySelectorAll('.quote-list blockquote')]
            .map(card => {
                const text = card.querySelector('p');
                const source = card.querySelector('.quote-source');
                return {
                    text: text ? text.textContent.trim().replace(/^“|”$/g, '') : '',
                    author: source ? source.textContent.replace(/\s+/g, ' ').trim() : ''
                };
            })
            .filter(quote => quote.text && quote.author);

        // This is the last block, so stop here when the page has no quote cards.
        if (!quotes.length) {
            quoteDisplay.textContent = 'No quotes found on this page.';
            return;
        }

        // One wrapper, so the flex container does not split the text into columns.
        const makeQuote = quote => {
            const text = document.createElement('p');
            text.textContent = `"${quote.text}"`;

            const author = document.createElement('p');
            author.className = 'quote-author';
            author.textContent = `— ${quote.author}`;

            const wrapper = document.createElement('div');
            wrapper.append(text, author);
            return wrapper;
        };

        // The number of the quote on screen. -1 means none is shown yet.
        let shown = -1;

        const show = index => {
            quoteDisplay.replaceChildren(makeQuote(quotes[index]));
            shown = index;
        };

        const showQuote = () => {
            // Pick a random quote, but never the one already on screen.
            let index = Math.floor(Math.random() * quotes.length);
            if (index === shown) index = (index + 1) % quotes.length;
            show(index);
        };

        // The box keeps one height: measure the tallest quote at this width
        // and reserve that height, so the button cannot move the page.
        const reserveHeight = () => {
            const previous = shown;
            let tallest = 0;

            quoteDisplay.style.minHeight = '0';
            quotes.forEach(quote => {
                quoteDisplay.replaceChildren(makeQuote(quote));
                tallest = Math.max(tallest, quoteDisplay.offsetHeight);
            });
            quoteDisplay.style.minHeight = `${tallest}px`;

            if (previous >= 0) show(previous);
        };

        reserveHeight();
        showQuote();
        newQuoteBtn.addEventListener('click', showQuote);

        // The tallest quote changes with the screen width, so measure again after a resize.
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(reserveHeight, 150);
        });
    }

    /* ==========================================
       10. QUOTE GROUP JUMP LINKS
       ========================================== */
    // Move focus to the heading so the next Tab starts in that group. The browser still scrolls.
    document.querySelectorAll('.quote-jump a').forEach(link => {
        link.addEventListener('click', () => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) target.focus({ preventScroll: true });
        });
    });

});
