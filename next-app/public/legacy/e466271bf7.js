(function () {
            const form = document.getElementById('demoForm');
            if (!form) return;
            const name = document.getElementById('demoName');
            const email = document.getElementById('demoEmail');
            const company = document.getElementById('demoCompany');
            const role = document.getElementById('demoRole');
            const msg = document.getElementById('demoFormMsg');
            const btn = form.querySelector('.demo-submit');
            const ENDPOINT = 'https://api.hsforms.com/submissions/v3/integration/submit/46858200/e0e3d811-7d5b-471a-a841-94695e88184f';
            const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

            const setMsg = (text, type) => {
                msg.textContent = text;
                msg.className = 'demo-form-msg' + (type ? ' is-' + type : '');
            };

            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (!name.value.trim()) return setMsg('Please enter your full name.', 'error');
                if (!EMAIL_RE.test(email.value.trim())) return setMsg('Please enter a valid work email.', 'error');

                const fields = [
                    { name: 'firstname', value: name.value.trim() },
                    { name: 'email', value: email.value.trim() }
                ];
                if (company.value.trim()) fields.push({ name: 'company', value: company.value.trim() });
                if (role.value.trim()) fields.push({ name: 'jobtitle', value: role.value.trim() });

                btn.disabled = true;
                setMsg('Submitting…', '');
                try {
                    const res = await fetch(ENDPOINT, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ fields, context: { pageUri: location.href, pageName: document.title } })
                    });
                    if (res.ok) {
                        setMsg('Thanks! We’ll be in touch shortly.', 'success');
                        form.reset();
                    } else {
                        const err = await res.json().catch(() => null);
                        console.error('HubSpot submit failed:', err);
                        setMsg('Something went wrong. Please try again.', 'error');
                    }
                } catch (err) {
                    console.error('HubSpot submit error:', err);
                    setMsg('Network error. Please try again.', 'error');
                } finally {
                    btn.disabled = false;
                }
            });
        })();