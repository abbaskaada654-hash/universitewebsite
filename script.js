document.addEventListener('DOMContentLoaded', function() {
    const studentTypeSelect = document.getElementById('studentType');
    const baccalaureateNumberField = document.getElementById('baccalaureateNumberField');
    const loginForm = document.getElementById('loginForm');

    studentTypeSelect.addEventListener('change', function() {
        if (this.value === 'baccalaureate') {
            baccalaureateNumberField.style.display = 'block';
            baccalaureateNumberField.querySelector('input').setAttribute('required', 'required');
        } else {
            baccalaureateNumberField.style.display = 'none';
            baccalaureateNumberField.querySelector('input').removeAttribute('required');
        }
    });

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const selectedType = studentTypeSelect.value;
        const fullName = document.getElementById('fullName').value;

        if (selectedType === 'university') {
            alert('أهلاً بك يا ' + fullName + '! صفحة طلاب الجامعة قيد التطوير حالياً، يرجى المحاولة لاحقاً.');
        } else if (selectedType === 'baccalaureate') {
            window.location.href = 'colleges.html'; 
        } else {
            alert('الرجاء اختيار نوع الطالب (جامعي أو بكالوريا) للمتابعة.');
        }
    });
});