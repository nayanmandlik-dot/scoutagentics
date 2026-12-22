function toggleSection(element) {
        const section = element.closest('.nav-section');
        const isExpanded = section.classList.contains('expanded');

        // Close all sections
        document.querySelectorAll('.nav-section').forEach(s => {
            s.classList.remove('expanded');
            s.querySelector('.nav-section-title').classList.remove('expanded');
            s.querySelector('.nav-section-title .chevron-icon').classList.remove('fa-chevron-down');
            s.querySelector('.nav-section-title .chevron-icon').classList.add('fa-chevron-right');
        });

        // Toggle current section
        if (!isExpanded) {
            section.classList.add('expanded');
            element.classList.add('expanded');
            element.querySelector('.chevron-icon').classList.remove('fa-chevron-right');
            element.querySelector('.chevron-icon').classList.add('fa-chevron-down');

            // Show the first sub-item content of this section
            const firstLink = section.querySelector('.nav-items a');
            if (firstLink) {
                const sectionId = firstLink.getAttribute('href').replace('#', '');
                showSection(sectionId);
            }
        }
    }

    function showSection(sectionId) {
        // Hide all content sections
        document.querySelectorAll('.doc-content-section').forEach(s => {
            s.classList.remove('active');
        });

        // Show the selected section
        const target = document.getElementById(sectionId);
        if (target) {
            target.classList.add('active');
        }

        // Update active state on nav links
        document.querySelectorAll('.nav-items a').forEach(a => {
            a.classList.remove('active');
        });
        const activeLink = document.querySelector('.nav-items a[href="#' + sectionId + '"]');
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Scroll content area to top smoothly
        window.scrollTo({ top: document.querySelector('.doc-container').offsetTop - 80, behavior: 'smooth' });
    }

    // Attach click handlers to all nav-items links to prevent default anchor behavior
    document.addEventListener('DOMContentLoaded', function() {
        document.querySelectorAll('.nav-items a').forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                var sectionId = this.getAttribute('href').replace('#', '');
                showSection(sectionId);
            });
        });
    });