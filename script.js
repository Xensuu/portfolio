// A. Change Theme Button (Dark Mode / Light Mode)
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = 'Toggle Light Mode';
    } else {
        themeBtn.textContent = 'Toggle Dark Mode';
    }
});

// B. Edit Job Title Feature
const editJobBtn = document.getElementById('editJobBtn');
editJobBtn.addEventListener('click', function() {
    const newJob = prompt('Enter your new job title:');
    if (newJob !== null && newJob.trim() !== '') {
        document.getElementById('jobTitle').textContent = newJob;
    }
});

// C. Show/Hide Skills Feature
const toggleSkillsBtn = document.getElementById('toggleSkillsBtn');
const skillsSection = document.getElementById('skillsSection');
toggleSkillsBtn.addEventListener('click', function() {
    if (skillsSection.style.display === 'none') {
        skillsSection.style.display = 'block';
        toggleSkillsBtn.textContent = 'Hide Skills';
    } else {
        skillsSection.style.display = 'none';
        toggleSkillsBtn.textContent = 'Show Skills';
    }
});

// D. Live Character Counter for Textarea
const msgBox = document.getElementById('msgBox');
const counter = document.getElementById('counter');
msgBox.addEventListener('keyup', function() {
    const remaining = 200 - msgBox.value.length;
    counter.textContent = remaining;
});

// E. Form Validation Before Sending
function validateForm() {
    const nameField = document.getElementById('nameField').value;
    const emailField = document.getElementById('emailField').value;
    
    if (nameField.trim() === '') {
        alert('Please enter your name!');
        return false;
    }
    
    if (emailField.trim() === '') {
        alert('Please enter your email!');
        return false;
    }
    
    alert('Form submitted successfully!');
    return true;
}

// F. Automatically Display Today's Date in Footer
window.addEventListener('load', function() {
    const dateDisplay = document.getElementById('dateDisplay');
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = 'Today is ' + today.toLocaleDateString('en-US', options);
});

// G. Extra Feature: Greeting Based on Time
window.addEventListener('load', function() {
    const greetingElement = document.getElementById('greeting');
    const hour = new Date().getHours();
    let greeting;
    
    if (hour < 12) {
        greeting = 'Good Morning!';
    } else if (hour < 18) {
        greeting = 'Good Afternoon!';
    } else {
        greeting = 'Good Evening!';
    }
    
    greetingElement.textContent = greeting;
});