// Stop video when modal is closed
    document.addEventListener('DOMContentLoaded', function() {
        var youtubeModal = document.getElementById('youtubeVideoModal');
        var youtubeFrame = document.getElementById('youtubeVideoFrame');
        var originalVideoSrc = 'https://www.youtube.com/embed/9HclNHuzB7s?autoplay=1&mute=1&rel=0';
        
        if (youtubeModal && youtubeFrame) {
            // Function to stop the video completely
            function stopVideo() {
                if (youtubeFrame) {
                    // Set src to empty string to stop video immediately
                    youtubeFrame.src = '';
                }
            }
            
            // Function to start the video
            function startVideo() {
                if (youtubeFrame) {
                    youtubeFrame.src = originalVideoSrc;
                }
            }
            
            // Stop video when modal starts hiding (before animation) - this is more immediate
            youtubeModal.addEventListener('hide.bs.modal', function (e) {
                stopVideo();
            });
            
            // Also stop when modal is fully hidden (backup)
            youtubeModal.addEventListener('hidden.bs.modal', function () {
                stopVideo();
            });
            
            // Start video when modal is shown
            youtubeModal.addEventListener('show.bs.modal', function () {
                startVideo();
            });
            
            // Handle close button clicks directly for immediate stop
            var closeButtons = youtubeModal.querySelectorAll('[data-bs-dismiss="modal"], .btn-close');
            closeButtons.forEach(function(btn) {
                btn.addEventListener('click', function(e) {
                    // Stop video immediately when close button is clicked
                    stopVideo();
                });
            });
            
            // Handle clicking outside the modal (backdrop click)
            youtubeModal.addEventListener('click', function(e) {
                if (e.target === youtubeModal) {
                    stopVideo();
                }
            });
        }
    });