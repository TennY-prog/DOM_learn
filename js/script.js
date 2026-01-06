// Get the form element from the DOM (Document Object Model) using its ID "contactForm"
// This allows us to listen for form submission events.
const form = document.getElementById("contactForm");


// Get the success toast/notification element that will show when form submission is successful.
const successToast = document.getElementById("successToast");

// * Get all form input element by their ID so we can access thier value and validate them.
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const consentInput = document.getElementById("consent");

// ** HELPER FUNCTIONS
/* Display an error message for a specific form field
    fieldName - The name of the field that has an error
    message - The error message to display
    */
   
function setError(fieldName, message){
    // Find the form control div using the data-field attribute (e.g., data-field="firstName")
    const control = document.querySelector(`.form-control[data-field="${fieldName}"]`);
    // find the error message element for this field (e.g., element with id="firstNameError")
    const errorEl = document.getElementById(`${fieldName}Error`);
    // if either element doesn't exit, the function to prevent errors.
    if(!control || !errorEl) return;
    // Add the "error" CSS class to form control to visually indicate an error.
    // This might  change border color, background, etc. based on your CSS
    control.classList.add("error");
    
    // Set the text content of the error element to show the error messsage
    errorEl.textContent = message;
    
    // Make the error element visible (assuming it's hidden by default)
    errorEl.style.display = "block";
}


// ** Clears any error message for a specific form field.
// fieldName - The name of the field to clear errors from

function clearError(fieldName){

  // Find the form control div using the data-field attribute
    
    const control = document.querySelector(`.form-control[data-field="${fieldName}"]`);

  // Find the error message element for this field
    const errorEl = document.getElementById(`${fieldName}Error`);

  // If either element doesn't exist, exit the function.
  if (!control || !errorEl) return;

//   Remove the "error" CSS class to restore normal styling
    control.classList.remove("error");

    // Clear any error text
    errorEl.textContent = "";

    // Hide the error elemnet
    errorEl.style.display = "none";
}

// * Validate the first name field 
// {boolean} - True if valid, false if invalid
function validateFirstName(){
    // Get the value from the input and trim whitespace.
    const value = firstNameInput.value.trim();

    // Check if the value is empty
    if(!value){
        // If empty, show error message
        setError("firstName", "This field is required");
      
        return false; // Validation failed
    }
    // if valid, clear any existing error.
    clearError("firstName");
    return true; // Validation passed
}

// * Validate the last name field 
// {boolean} - True if valid, false if invalid
function validateLastName(){
    // Get the value from the input and trim whitespace.
    const value = lastNameInput.value.trim();

    // Check if the value is empty
    if(!value){
        // If empty, show error message
        setError("lastName", "This field is required");
      
        return false; // Validation failed
    }
    // if valid, clear any existing error.
    clearError("lastName");
    return true; // Validation passed
}



function validateEmail(){
    // Get the value from the input and trim whitespace.
    const value = emailInput.value.trim();

    // * Regular expression to validate email format 
// Pattern : non-whitespace characters, then @, then non-whitespace, then ., then non-whitespace
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Check if the value is empty
    if(!value){
        // If empty, show error message
        setError("email", "This field is required");
        return false; // Validation failed
    }

    // Check if the email matches the valid format using regex
    if(!emailRegex.test(value)){
      setError("email", "Pleae enter a valid email address");
      return false; // Validation failed
    }
    // if valid, clear any existing error.
    clearError("email");
    return true; // Validation passed
}

// * Validate the query type radio buttons
// {boolean} - True if valid, false if invalid
function validateQueryType(){
  // find which radio button is checked (if any)
    // querySelector returns the first matching element or null if none found.
    const selected = document.querySelector('input[name="queryType"]:checked');

    // if no radio button is selected

    if(!selected){
        setError("queryType", "Please select a query type");
        return false; // Validation failed
    }
    // if valid, clear any existing error.
    clearError("queryType");
    return true; // Validation passed
}



// Validates the message textarea
function validateMessage(){
    // Get the value from the i and trim whitespace.
    const value = messageInput.value.trim();

    // Check if the value is empty
    if(!value){
        // If empty, show error message
        setError("message", "This field is required");
        return false; // Validation failed
    }

    // if valid, clear any existing error.
    clearError("message");
    return true; // Validation passed
}



// Validates the consent checkbox
function validateConsent(){

    // Check if the value is empty
    if(!consentInput.checked){
        // If not checked, show error message
        setError("consent", "To submit this form, please consent to being contacted");
        return false; // Validation failed
    }

    // if checked, clear any error
    clearError("consent");
    return true; // Validation passed
}




// Validates the entire form by checking all fields

function validateForm(){
  // Call all validation functions and store thier results
  const v1 = validateFirstName();
  const v2 = validateLastName();
  const v3 = validateEmail();
  const v4 = validateQueryType();
  const v5 = validateConsent();

  // * Return true only if ALL validation passed (all are true)
  // * Using logical AND: returns only if all conditions are true
  return v1 && v2 && v3 && v4 && v5 && v6;
}

// Show a success notification toast and automatically hides it after 3 seconds
function showSuccessToast(){
  successToast.classList.add('show');
  setTimeout(() => {
    successToast.classList.remove("show");
  }, 3000)
}

// * Resets radio buttons and clears all error messages (for form rest)

function restRadioAndErrors(){

  // Get all radio buttons with name="queryType"
  const radios = document.querySelectorAll('input[name="queryType"]');
  // Loop through each radio button and uncheck it.
  radios.forEach((r) => (r.checked = false));
}

// * EVENT LISTENERS FOR REAL-TIME VALIDATION

// Add blur event listeners to validate fields when user leaves them
// "blur" event fires when an element loses focus (user clicks/tabs away)

// When user leaves first name field, validate it
firstNameInput.addEventListener("blur", validateFirstName);

// When user leaves last name field, validate it.
lastNameInput.addEventListener("blur", validateLastName);

// When user leaves email field, validate it.
emailInput.addEventListener("blur", validateEmail);

// When user leaves message field, validate it.
messageInput.addEventListener("blur", validateMessage);

// When consent checkbox changes (checked/unchecked), validate it.
consentInput.addEventListener("change", validateConsent);


// * get all query type radio buttons

const queryRadios = document.querySelectorAll('input[name="queryType"]');


// Add changes event listener to each radio button.
// When any radio button selection changes, validate the query type.

queryRadios.forEach((radio) =>
  radio.addEventListener("change", validateQueryType)
);

// FORM SUBMIT HANDLER

// Add submit event listener to the form
form.addEventListener("submit", function(e) {
  // Prevent the default form submission (which would reload the page)
  e.preventDefault();

  // Validate the entire form

  const isValid = validateForm();

  // If form is not valid, stop here (don't submit)

  if(!isValid) return;

  // If form IS valid:
  // 1. Reset the form (clears all input value)
  form.reset();

  // 2. reset radio buttons and clear any remaining errors
  restRadioAndErrors();

  // 3. Clear errors for all fields (just to be sure)
  const fields = ["firstName", "lastName", "email", "queryType", "message", "consent"];

  fields.forEach(clearError);
  // 4. Show success notification
  showSuccessToast();
})
