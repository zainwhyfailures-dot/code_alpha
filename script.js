function calculateAge() {
    const dobInput = document.getElementById('dob').value;
    const errorEl = document.getElementById('error');
    const resultEl = document.getElementById('result');
    errorEl.style.display = 'none';
    errorEl.classList.remove('show');
    if (!dobInput) {
        errorEl.textContent = '⚠️ Please select your date of birth';
        errorEl.style.display = 'flex';
        errorEl.classList.add('show');
        return;
    }
    const birthDate = new Date(dobInput);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    birthDate.setHours(0, 0, 0, 0);
    if (birthDate > today) {
        errorEl.textContent = ' ⚠️ Date of birth cannot be in the future';
        errorEl.style.display = 'flex';
        errorEl.classList.add('show');
        return;
    }
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
    if (days < 0) {
        months--;
        const prevMonthLastDay = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();
        days += prevMonthLastDay;
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    if (years === 0 && months === 0 && days === 0) {
        years = 0;
        months = 0;
        days = 0;
    }
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('birth-date-display').textContent =
        birthDate.toLocaleDateString('en-US', options);

    resultEl.classList.add('show');
    resultEl.scrollIntoView({ behavior: 'smooth' });
}
function resetCalculator() {
    const resultEl = document.getElementById('result');
    const dobInput = document.getElementById('dob');

    resultEl.classList.remove('show');
    dobInput.value = '';
    setTimeout(() => {
        dobInput.focus();
    }, 300);
}
document.addEventListener('DOMContentLoaded', () => {
    const dobInput = document.getElementById('dob');

    dobInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            calculateAge();
        }
    });
    const today = new Date().toISOString().split('T')[0];
    dobInput.setAttribute('max', today);

    console.log('%c✅ Professional Age Calculator loaded successfully!', 'color: #2563eb; font-weight: bold;');
});