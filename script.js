document.addEventListener('DOMContentLoaded', function () {
    const dropdown = document.querySelector('.dropdown');
    const dropdownBtn = document.querySelector('.dropdown-btn');
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    const systemTypeInput = document.querySelector('input[name="system_type"]');
    const slider = document.querySelector('input[name="percentage"]');
    const percentage = document.querySelector('.percentage');
    const fileInput = document.querySelector('input[name="file"]');
    const fileInputLabel = document.querySelector('.file-input-label');
    const submitBtn = document.querySelector('.order-block__send-button');

    // Dropdown functionality
    function toggleDropdown() {
        dropdown.classList.toggle('open');
    }

    function closeDropdown() {
        dropdown.classList.remove('open');
    }

    dropdownBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleDropdown();
    });

    dropdownItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            dropdownBtn.textContent = this.textContent;
            systemTypeInput.value = this.dataset.value;
            closeDropdown();
        });
    });

    document.addEventListener('click', function (e) {
        if (!dropdown.contains(e.target)) {
            closeDropdown();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeDropdown();
        }
    });

    // Slider functionality
    slider.addEventListener('input', function () {
        percentage.textContent = this.value + '%';
    });

    // File input functionality
    fileInput.addEventListener('change', function () {
        if (this.files && this.files.length > 0) {
            fileInputLabel.innerHTML = '<img src="images/icons/file.svg" alt=""> ' + this.files[0].name;
        } else {
            fileInputLabel.innerHTML = '<img src="images/icons/file.svg" alt=""> Прикрепить файл';
        }
    });
    
    submitBtn.addEventListener('click', function () {
        const formData = new FormData();
        if (systemTypeInput.value) formData.append('system_type', systemTypeInput.value);

        const emailInput = document.querySelector('input[name="email"]');
        const nameInput = document.querySelector('input[name="name"]');

        if (emailInput.value) formData.append('email', emailInput.value);
        if (nameInput.value) formData.append('name', nameInput.value);
        formData.append('percentage', slider.value);
        if (fileInput.files[0]) formData.append('file', fileInput.files[0]);

        console.log('Данные формы готовы к отправке:');
        for (let [key, value] of formData.entries()) {
            console.log(key + ': ' + value);
        }
    });
});