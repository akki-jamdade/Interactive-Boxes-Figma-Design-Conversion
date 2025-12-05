document.querySelectorAll('.offer-radio').forEach(radio => {
    radio.addEventListener('change', function () {

        document.querySelectorAll('.offer-box')
            .forEach(box => box.classList.remove('active'));

        document.querySelectorAll('.dropdown-container')
            .forEach(d => d.style.display = 'none');

        const offerBox = this.closest('.offer-box');
        offerBox.classList.add('active');

        offerBox.querySelector('.dropdown-container').style.display = 'block';
    });
});
