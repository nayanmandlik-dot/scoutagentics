document.addEventListener('DOMContentLoaded', function() {
            const searchInput = document.getElementById('caseStudySearch');
            const caseStudyCards = document.querySelectorAll('.case-study-card');
            const noResultsMessage = document.getElementById('noResultsMessage');
            const paginationContainer = document.getElementById('paginationContainer');
            const paginationList = document.getElementById('paginationList');
            
            const itemsPerPage = 9;
            let currentPage = 1;
            
            // Function to show/hide cards based on current page
            function displayCards() {
                const startIndex = (currentPage - 1) * itemsPerPage;
                const endIndex = startIndex + itemsPerPage;
                
                // Get all visible cards (not hidden by search)
                const visibleCards = Array.from(caseStudyCards).filter(card => !card.classList.contains('hidden'));
                
                // Apply pagination to visible cards
                visibleCards.forEach(function(card, index) {
                    if (index >= startIndex && index < endIndex) {
                        card.style.display = '';
                    } else {
                        card.style.display = 'none';
                    }
                });
                
                // Update pagination
                updatePagination(visibleCards.length);
            }
            
            // Function to update pagination controls
            function updatePagination(totalItems) {
                const totalPages = Math.ceil(totalItems / itemsPerPage);
                
                // Clear existing pagination
                paginationList.innerHTML = '';
                
                // Only show pagination if more than 9 items
                if (totalItems > itemsPerPage) {
                    paginationContainer.style.display = 'block';
                    
                    // Previous button
                    const prevItem = document.createElement('li');
                    prevItem.className = `page-item nav-arrow ${currentPage === 1 ? 'disabled' : ''}`;
                    prevItem.innerHTML = `<a class="page-link" href="#" aria-label="Previous"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i></a>`;
                    prevItem.addEventListener('click', function(e) {
                        e.preventDefault();
                        if (currentPage > 1) {
                            currentPage--;
                            displayCards();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                    });
                    paginationList.appendChild(prevItem);

                    // Build a truncated list of pages with ellipsis gaps
                    // e.g. 1 ... 4 5 6 ... 10  (always shows first, last, current +/- 1)
                    const delta = 1;
                    const pages = [];
                    for (let i = 1; i <= totalPages; i++) {
                        if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
                            pages.push(i);
                        }
                    }
                    const pageList = [];
                    let last = 0;
                    pages.forEach(function(p) {
                        if (last) {
                            if (p - last === 2) {
                                pageList.push(last + 1);      // single gap -> show the number
                            } else if (p - last > 2) {
                                pageList.push('...');         // larger gap -> ellipsis
                            }
                        }
                        pageList.push(p);
                        last = p;
                    });

                    // Page number buttons
                    pageList.forEach(function(p) {
                        const pageItem = document.createElement('li');
                        if (p === '...') {
                            pageItem.className = 'page-item ellipsis';
                            pageItem.innerHTML = `<span class="page-link">&hellip;</span>`;
                            paginationList.appendChild(pageItem);
                            return;
                        }
                        pageItem.className = `page-item ${p === currentPage ? 'active' : ''}`;
                        pageItem.innerHTML = `<a class="page-link" href="#">${p}</a>`;
                        pageItem.addEventListener('click', function(e) {
                            e.preventDefault();
                            currentPage = p;
                            displayCards();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        });
                        paginationList.appendChild(pageItem);
                    });

                    // Next button
                    const nextItem = document.createElement('li');
                    nextItem.className = `page-item nav-arrow ${currentPage === totalPages ? 'disabled' : ''}`;
                    nextItem.innerHTML = `<a class="page-link" href="#" aria-label="Next"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`;
                    nextItem.addEventListener('click', function(e) {
                        e.preventDefault();
                        if (currentPage < totalPages) {
                            currentPage++;
                            displayCards();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                    });
                    paginationList.appendChild(nextItem);
                } else {
                    paginationContainer.style.display = 'none';
                }
            }
            
            // Search functionality - Global search across multiple fields
            if (searchInput) {
                searchInput.addEventListener('input', function() {
                    const searchTerm = this.value.toLowerCase().trim();
                    let visibleCount = 0;
                    
                    // Reset to first page when searching
                    currentPage = 1;
                    
                    caseStudyCards.forEach(function(card) {
                        // Get searchable text from multiple sources
                        const dataSearchTitle = (card.getAttribute('data-search-title') || '').toLowerCase();
                        const cardTitleElement = card.querySelector('.card-title');
                        const cardTitle = cardTitleElement ? cardTitleElement.textContent.toLowerCase().trim() : '';
                        const cardImage = card.querySelector('.card-img-top');
                        const imageAlt = cardImage ? (cardImage.getAttribute('alt') || '').toLowerCase() : '';
                        
                        // Combine all searchable text
                        const searchableText = `${dataSearchTitle} ${cardTitle} ${imageAlt}`.toLowerCase();
                        
                        // Check if search term matches any part of the searchable text
                        if (searchTerm === '' || searchableText.includes(searchTerm)) {
                            card.classList.remove('hidden');
                            visibleCount++;
                        } else {
                            card.classList.add('hidden');
                        }
                    });
                    
                    // Display cards with pagination
                    displayCards();
                    
                    // Show/hide no results message
                    if (visibleCount === 0 && searchTerm !== '') {
                        noResultsMessage.style.display = 'block';
                        paginationContainer.style.display = 'none';
                    } else {
                        noResultsMessage.style.display = 'none';
                    }
                });
            }
            
            // Initial display
            displayCards();
        });