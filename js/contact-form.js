/**
 * Portfolio contact form → Web3Forms → email notification.
 */
(function () {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const msg = document.getElementById('form-msg');
    const SETUP_HINT =
        'Form not configured yet. Email saijaumang@gmail.com directly, or ask the site owner to add a Web3Forms access key (see docs/CONTACT-FORM-SETUP.md).';

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const honeypot = form.querySelector('[name="bot-field"]');
        if (honeypot && honeypot.value.trim()) return;

        const accessKey = (window.UMANG_WEB3FORMS_KEY || '').trim();
        if (!accessKey) {
            if (msg) {
                msg.textContent = SETUP_HINT;
                msg.classList.add('form-msg-err');
            }
            return;
        }

        const btn = form.querySelector('button[type="submit"]') || form.querySelector('button');
        const original = btn.innerHTML;
        btn.innerHTML = '<span>Sending...</span>';
        btn.disabled = true;
        if (msg) {
            msg.textContent = '';
            msg.classList.remove('form-msg-err');
        }

        const fd = new FormData(form);
        const senderEmail = String(fd.get('email') || '').trim();
        const payload = {
            access_key: accessKey,
            subject: 'New portfolio message — umangsaija.in',
            from_name: 'Umang Portfolio (umangsaija.in)',
            name: fd.get('name'),
            email: senderEmail,
            company: fd.get('company') || '(not provided)',
            message: fd.get('message'),
            replyto: senderEmail,
            botcheck: '',
        };

        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify(payload),
            });
            const data = await res.json().catch(() => ({}));

            if (res.ok && data.success) {
                if (msg) {
                    msg.textContent =
                        'Thanks — your message was sent. I will reply to the email you provided shortly.';
                }
                form.reset();
            } else {
                if (msg) {
                    msg.textContent =
                        data.message ||
                        'Could not send right now. Please email saijaumang@gmail.com directly.';
                    msg.classList.add('form-msg-err');
                }
            }
        } catch {
            if (msg) {
                msg.textContent =
                    'Network error — please try again or email saijaumang@gmail.com directly.';
                msg.classList.add('form-msg-err');
            }
        } finally {
            setTimeout(() => {
                btn.innerHTML = original;
                btn.disabled = false;
            }, 400);
        }
    });
})();
