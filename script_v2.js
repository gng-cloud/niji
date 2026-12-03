document.addEventListener('DOMContentLoaded', () => {
    // 1. Optimized Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Performance boost: stop watching once revealed
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Premium Navbar Logic
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 3. Smooth Anchor Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = nav.offsetHeight;
                window.scrollTo({
                    top: target.offsetTop - (navHeight + 20),
                    behavior: 'smooth'
                });
            }
        });
    });

});

// 4. Formulaire « Rejoindre le Dojo » (envoi via Web3Forms)
document.addEventListener('DOMContentLoaded', () => {
    const dialog = document.getElementById('trial-dialog');
    const openBtns = document.querySelectorAll('[data-open-trial]');
    if (!dialog || !openBtns.length) return;
    let lastOpener = openBtns[0];

    const form = document.getElementById('trial-form');
    const formView = document.getElementById('trial-form-view');
    const successView = document.getElementById('trial-success-view');
    const successMsg = document.getElementById('trial-success-msg');
    const errorBox = document.getElementById('trial-error');
    const submitBtn = document.getElementById('trial-submit');
    const nameInput = document.getElementById('trial-name');
    const phoneInput = document.getElementById('trial-phone');
    const slotInput = document.getElementById('trial-slot');

    const PHONE_RE = /^(?:(?:\+|00)33|0)[1-9](?:\d{8})$/;

    const showError = (html) => { errorBox.innerHTML = html; errorBox.hidden = false; };
    const clearError = () => { errorBox.hidden = true; errorBox.textContent = ''; };

    openBtns.forEach(btn => btn.addEventListener('click', () => {
        lastOpener = btn;
        formView.hidden = false;
        successView.hidden = true;
        clearError();
        dialog.showModal();
        nameInput.focus();
    }));

    const closeDialog = () => dialog.close();
    document.getElementById('trial-close').addEventListener('click', closeDialog);
    dialog.querySelectorAll('[data-trial-close]').forEach(b => b.addEventListener('click', closeDialog));
    // Clic sur le fond : fermeture
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeDialog(); });
    // Le focus revient sur le bouton qui a ouvert la modale
    dialog.addEventListener('close', () => lastOpener.focus());

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (submitBtn.disabled) return; // envoi déjà en cours (ex. touche Entrée)
        clearError();

        [nameInput, phoneInput, slotInput].forEach(f => f.classList.remove('invalid'));
        const name = nameInput.value.trim();
        const phone = phoneInput.value.replace(/[\s.\-]/g, '');
        let firstInvalid = null;
        const flag = (el) => { el.classList.add('invalid'); firstInvalid = firstInvalid || el; };
        if (!name) flag(nameInput);
        if (!PHONE_RE.test(phone)) flag(phoneInput);
        if (!slotInput.value) flag(slotInput);
        if (firstInvalid) {
            showError('Merci de renseigner tous les champs, avec un numéro de téléphone français valide.');
            firstInvalid.focus();
            return;
        }

        submitBtn.disabled = true;
        const originalLabel = submitBtn.textContent;
        submitBtn.textContent = 'Envoi en cours…';

        try {
            const data = Object.fromEntries(new FormData(form));
            data['Nom'] = name;
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(data)
            });
            const json = await res.json();
            if (!res.ok || !json.success) throw new Error(json.message || 'Erreur');

            const firstName = name.split(/\s+/)[0];
            successMsg.textContent = `Merci ${firstName}, c'est bien reçu ! Un membre du club vous appelle très vite pour confirmer votre venue.`;
            formView.hidden = true;
            successView.hidden = false;
            successMsg.focus();
            form.reset();
        } catch (err) {
            showError('Votre demande n\'a pas pu être envoyée. Vous pouvez nous joindre au <a href="tel:+33661296091">06 61 29 60 91</a> ou par mail à <a href="mailto:nijikendoka@outlook.fr">nijikendoka@outlook.fr</a>.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
        }
    });
});
