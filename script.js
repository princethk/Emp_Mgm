

// Function to register an employee
function registerEmployee() {
    // Get form inputs
    const firstName = document.getElementById("firstName")?.value.trim();
    const lastName = document.getElementById("lastName")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value.trim();
    const confirmPassword = document.getElementById("confirmPassword")?.value.trim();
    const address = document.getElementById("address")?.value.trim();
    const contactNumber = document.getElementById("contactNumber")?.value.trim();

    // Validate required fields
    if (!firstName || !lastName || !email || !password || !confirmPassword || !address || !contactNumber) {
        alert("Please fill in all required fields.");
        return;
    }

    // Validate password match
    if (password !== confirmPassword) {
        alert("Passwords do not match. Please try again.");
        return;
    }

    // Generate a random employee ID
    const employeeId = "EMP" + Math.floor(100000 + Math.random() * 900000);

    // Create employee object
    const employeeDetails = {
        id: employeeId,
        firstName,
        lastName,
        email,
        password,
        address,
        contactNumber,
    };

    // Retrieve existing employees or initialize empty array
    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    // Check if employee already exists
    if (employees.some(employee => employee.email === email)) {
        alert("Employee already exists with the same email.");
        return;
    }

    // Add new employee to the array
    employees.push(employeeDetails);

    // Save updated employees list back to localStorage
    localStorage.setItem("employees", JSON.stringify(employees));

    // Display success popup
    document.getElementById("empIdDisplay").textContent = employeeId;
    document.getElementById("empNameDisplay").textContent = `${firstName} ${lastName}`;
    document.getElementById("successPopup").style.display = "block";

    // Clear form fields after submission
    document.getElementById("registrationForm").reset();
}

// Function to register a customer
function registerCustomer() {
    // Get form inputs
    const name = document.getElementById("name")?.value.trim();
    const accountNumber = document.getElementById("account")?.value.trim();
    const ifsc = document.getElementById("ifsc")?.value.trim();
    const balance = document.getElementById("balance")?.value.trim();
    const aadhaar = document.getElementById("aadhaar")?.value.trim();
    const pan = document.getElementById("pan")?.value.trim();
    const dob = document.getElementById("dob")?.value;
    const gender = document.getElementById("gender")?.value;
    const maritalStatus = document.getElementById("marital")?.value;
    const email = document.getElementById("email")?.value.trim();
    const contact = document.getElementById("contact")?.value.trim();
    const password = document.getElementById("password")?.value.trim();
    const address = document.getElementById("address")?.value.trim();

    // Validate required fields
    if (!name || !accountNumber || !ifsc || !balance || !aadhaar || !pan || !dob || !gender ||
        !maritalStatus || !email || !contact || !password || !address) {
        alert("Please fill in all required fields.");
        return;
    }

    // Generate a random customer SSN ID
    const ssnId = "CUST" + Math.floor(100000 + Math.random() * 900000);

    // Create customer object
    const customerDetails = {
        SSN_ID: ssnId,
        Name: name,
        AccountNumber: accountNumber,
        IFSC: ifsc,
        Balance: balance,
        Aadhaar: aadhaar,
        PAN: pan,
        DOB: dob,
        Gender: gender,
        MaritalStatus: maritalStatus,
        Email: email,
        Contact: contact,
        Password: password,
        Address: address,
    };

    // Retrieve existing customers or initialize empty array
    let customers = JSON.parse(localStorage.getItem("customers")) || [];

    // Check if customer already exists
    if (customers.some(customer => customer.Email === email)) {
        alert("Customer already exists with the same email.");
        return;
    }

    // Add new customer to the array
    customers.push(customerDetails);

    // Save updated customers list back to localStorage
    localStorage.setItem("customers", JSON.stringify(customers));

    // Display success popup
    const custIdDisplay = document.getElementById("custIdDisplay");
    const custNameDisplay = document.getElementById("custNameDisplay");
    if (custIdDisplay && custNameDisplay) {
        custIdDisplay.textContent = ssnId;
        custNameDisplay.textContent = name;
        document.getElementById("successPopup").style.display = "block";
    } else {
        console.error("❌ Error: custIdDisplay or custNameDisplay not found in the DOM.");
    }

    // Clear form fields after submission
    document.getElementById("customerRegistrationForm").reset();
}

// Function to close the popup
function closePopup() {
    // Hide the success popup
    document.getElementById("successPopup").style.display = "none";

    // Redirect to the login page
    window.location.href = "login.html";
}

// Event listener for DOMContentLoaded
document.addEventListener("DOMContentLoaded", function () {
    // Handle employee registration form submission
    const employeeRegistrationForm = document.getElementById("registrationForm");
    if (employeeRegistrationForm) {
        employeeRegistrationForm.addEventListener("submit", function (event) {
            event.preventDefault();
            registerEmployee();
        });
    }

    // Handle customer registration form submission
    const customerRegistrationForm = document.getElementById("customerRegistrationForm");
    if (customerRegistrationForm) {
        customerRegistrationForm.addEventListener("submit", function (event) {
            event.preventDefault();
            registerCustomer();
        });
    }
});

// Function to handle login for both customer and employee
function handleLogin(type) {
    let enteredId, enteredPassword, storageKey, idKey, passwordKey;

    if (type === "customer") {
        enteredId = document.getElementById("customerId")?.value.trim();
        enteredPassword = document.getElementById("customerPassword")?.value.trim();
        storageKey = "customers";
        idKey = "SSN_ID"; // Customer unique identifier
        passwordKey = "Password"; // Ensure correct case
    } else if (type === "employee") {
        enteredId = document.getElementById("employeeId")?.value.trim();
        enteredPassword = document.getElementById("employeePassword")?.value.trim();
        storageKey = "employees";
        idKey = "id"; // Employee unique identifier
        passwordKey = "password"; // Ensure correct case
    }

    // Retrieve stored data from localStorage
    let storedData = JSON.parse(localStorage.getItem(storageKey)) || [];

    console.log("🔍 Stored Data:", storedData);
    console.log("🆔 Entered ID:", enteredId);
    console.log("🔑 Entered Password:", enteredPassword);

    // Find the user in the stored data
    let user = storedData.find(user =>
        user[idKey] === enteredId && user[passwordKey] === enteredPassword
    );

    if (user) {
        console.log("✅ User Found:", user);
        alert("Login successful! Redirecting...");

        // Store the logged-in customer's SSN_ID in localStorage
        if (type === "customer") {
            localStorage.setItem("loggedInCustomerId", user.SSN_ID);
            console.log("Logged-in Customer ID stored:", user.SSN_ID); // Debugging
        }

        let redirectPage = type === "customer" ? "cutdash.html" : "empHome.html";
        window.location.href = redirectPage; // Redirect based on user type
    } else {
        console.log("❌ User Not Found!");
        alert("Invalid ID or Password! Please try again.");
    }
}


