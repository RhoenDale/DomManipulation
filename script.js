// A. Part A: Form Validation and Submission Logic

// Get the form element and the message area element using their IDs
const form = document.getElementById('reservationForm');
const messageArea = document.getElementById('message-area');
// Get all required input fields for validation
const requiredInputs = form.querySelectorAll('[required]');

// Add an event listener for the form submission
form.addEventListener('submit', function(event) {
    // 1. Prevent automatic form submission [cite: 22]
    event.preventDefault();

    // Clear previous messages and error styling
    messageArea.innerHTML = '';
    requiredInputs.forEach(input => input.classList.remove('error-border'));

    // Check if the form is valid (check all required fields)
    let isFormValid = true;

    // Check all required fields [cite: 23]
    requiredInputs.forEach(input => {
        let value = input.type === 'radio' ? form.querySelector('input[name="' + input.name + '"]:checked') : input.value.trim();

        if (!value) {
            isFormValid = false;
            // 2. Add error styling to the empty field [cite: 27]
            input.classList.add('error-border');
        }
    });

    if (isFormValid) {
        // 3. If all fields are valid: Display success message [cite: 75]
        const successMessage = document.createElement('div'); // Use createElement() [cite: 123]
        successMessage.className = 'success-message';
        successMessage.textContent = '✅ Reservation successful! We look forward to seeing you at Dev Heaven Hotel.';
        
        messageArea.appendChild(successMessage); // Use appendChild() [cite: 124]

        // 4. Reset the form fields 
        form.reset(); 

    } else {
        // 5. If a field is empty: Display an alert message [cite: 25]
        alert('Please fill out all required fields.');
    }
});


// B. Part B: DOM Interactivity (Focus Effect)

// Get all input fields that aren't the submit button
const allInputs = form.querySelectorAll('input, select, textarea');

allInputs.forEach(input => {
    // Change the background color of a text box when it is focused [cite: 131]
    input.addEventListener('focus', function() {
        // We added the :focus rule to the CSS, but we can also add a class here if needed
        // For simplicity, we are using the CSS :focus pseudo-class
    });

    // Optional: Remove the error border when the user starts typing
    input.addEventListener('input', function() {
        if (input.value.trim() !== '' || input.checked) {
            input.classList.remove('error-border');
        }
    });
});

// C. Part B: DOM Interactivity (Dynamic Message on Change)
// Example: Add a dynamic message next to the Adults input once it's filled
const adultsInput = document.getElementById('adults');
const adultsRow = adultsInput.parentElement; // Get the parent div of the input

adultsInput.addEventListener('change', function() {
    // Find any existing dynamic message and remove it
    let existingMessage = adultsRow.querySelector('.dynamic-message');
    if (existingMessage) {
        adultsRow.removeChild(existingMessage);
    }

    if (this.value > 0) {
        // Dynamically add a message (You have filled this field!) [cite: 135]
        const dynamicMessage = document.createElement('span');
        dynamicMessage.className = 'dynamic-message';
        dynamicMessage.style.color = 'yellowgreen';
        dynamicMessage.style.fontSize = '12px';
        dynamicMessage.style.marginLeft = '10px';
        dynamicMessage.textContent = '✔️ Count Set!';

        adultsRow.appendChild(dynamicMessage);
    }
});