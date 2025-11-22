
document.addEventListener('DOMContentLoaded', () => {
    const binStatus = document.querySelectorAll('.bin-status');
    binStatus.forEach(bin => {
        const status = bin.classList[1];
        let height = 0;
        if (status === 'status-half') {
            height = 50;
        } else if (status === 'status-full') {
            height = 100;
        }
        bin.style.setProperty('--fill-height', `${height}%`);
    });

    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        const height = bar.style.height;
        bar.style.setProperty('--bar-height', height);
        bar.style.height = '0';
        setTimeout(() => {
            bar.style.height = height;
        }, 100);
    });
});
