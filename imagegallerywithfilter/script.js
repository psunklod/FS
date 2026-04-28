document.addEventListener('DOMContentLoaded', function() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const imageCount = document.getElementById('imageCount');
    const noImages = document.getElementById('noImages');
    const gallery = document.querySelector('.gallery');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter gallery items
            let visibleCount = 0;
            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.classList.remove('hidden');
                    visibleCount++;
                } else if (item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hidden');
                    visibleCount++;
                } else {
                    item.classList.add('hidden');
                }
            });

            // Update count and show/hide message
            imageCount.textContent = visibleCount;
            if (visibleCount === 0) {
                noImages.style.display = 'block';
                gallery.style.display = 'none';
            } else {
                noImages.style.display = 'none';
                gallery.style.display = 'grid';
            }
        });
    });
});
