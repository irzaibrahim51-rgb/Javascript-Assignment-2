function checkLeapYear() {
    // Get the value from the input field
    const yearInput = document.getElementById('yearInput').value;
    const resultDiv = document.getElementById('result');
    
    // Parse the input to an integer
    const year = parseInt(yearInput);

    // Reset classes
    resultDiv.className = 'result';
    
    // Check if the input is a valid number
    if (!yearInput || isNaN(year)) {
        resultDiv.innerText = "Please enter a valid year.";
        resultDiv.classList.add('show', 'error');
        return;
    }

    // Logic for checking leap year using strictly IF and ELSE
    // A year is a leap year if:
    // 1. It is divisible by 4
    // 2. BUT if it's divisible by 100, it must ALSO be divisible by 400

    let isLeap = false;

    if (year % 4 === 0) {
        if (year % 100 === 0) {
            if (year % 400 === 0) {
                // Divisible by 400 -> Leap Year
                isLeap = true;
            } else {
                // Divisible by 100 but not 400 -> Not a Leap Year
                isLeap = false;
            }
        } else {
            // Divisible by 4 but not 100 -> Leap Year
            isLeap = true;
        }
    } else {
        // Not divisible by 4 -> Not a Leap Year
        isLeap = false;
    }

    // Display the result
    if (isLeap) {
        resultDiv.innerText = year + " is a Leap Year! 🎉";
        resultDiv.classList.add('show', 'leap');
    } else {
        resultDiv.innerText = year + " is NOT a Leap Year. 📅";
        resultDiv.classList.add('show', 'not-leap');
    }
}
