(function () {
    var openBtn = document.getElementById('openScoutPlatformModal');
    var modal = document.getElementById('scoutPlatformModal');
    var formLoaded = false;

    if (!openBtn || !modal) return;

    // Move modal out of .theiaStickySidebar so CSS transform doesn't trap position:fixed inside the sidebar
    if (modal.parentNode !== document.body) {
      document.body.appendChild(modal);
    }

    function loadHubSpotForm() {
      if (formLoaded) return;
      if (window.hbspt && window.hbspt.forms) {
        window.hbspt.forms.create({
          region: "na1",
          portalId: "46858200",
          formId: "cff9fb26-c5e0-4dc7-adb4-5802511c4d53",
          target: "#scoutHsFormContainer"
        });
        formLoaded = true;
      }
    }

    function openModal() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      loadHubSpotForm();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', openModal);

    modal.querySelectorAll('[data-close-scout-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  })();