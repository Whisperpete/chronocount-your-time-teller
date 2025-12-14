document.addEventListener('DOMContentLoaded', () => {
    const birthdateInput = document.getElementById('birthdate');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultsDiv = document.getElementById('results');
    const dateError = document.getElementById('date-error');
    
    // Set max date to today
    const today = new Date().toISOString().split('T')[0];
    birthdateInput.setAttribute('max', today);

    calculateBtn.addEventListener('click', () => {
        const birthdate = new Date(birthdateInput.value);
        const today = new Date();
        
        // Validate input
        if (!birthdateInput.value || birthdate > today) {
            dateError.classList.remove('hidden');
            return;
        }
        
        dateError.classList.add('hidden');
        
        // Calculate age
        let years = today.getFullYear() - birthdate.getFullYear();
        let months = today.getMonth() - birthdate.getMonth();
        let days = today.getDate() - birthdate.getDate();
        
        // Adjust for negative months/days
        if (days < 0) {
            months--;
            // Get last day of previous month
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }
        
        if (months < 0) {
            years--;
            months += 12;
        }
        
        // Display results
        document.getElementById('years').textContent = years;
        document.getElementById('months').textContent = months;
        document.getElementById('days').textContent = days;
        
        resultsDiv.classList.remove('hidden');
        
        // Feather icons replacement (in case new elements were added)
        feather.replace();
    });
    
    // Initialize feather icons
    feather.replace();
});