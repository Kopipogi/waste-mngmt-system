document.addEventListener('DOMContentLoaded', function() {
    const notificationIcon = document.querySelector('.notification');
    const notificationPanel = document.getElementById('notification-panel');

    if (notificationIcon && notificationPanel) {
        notificationIcon.addEventListener('click', function(event) {
            event.stopPropagation();
            notificationPanel.classList.toggle('show');
        });
    }

    window.addEventListener('click', function(e) {
        if (notificationPanel && notificationPanel.classList.contains('show') && !notificationPanel.contains(e.target)) {
            notificationPanel.classList.remove('show');
        }
    });

    if (notificationPanel) {
        notificationPanel.addEventListener('click', function(event) {
            event.stopPropagation();
        });
    }
});
