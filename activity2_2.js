const form = document.getElementById('courseForm');
const message = document.getElementById('output');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    validateCourseForm();
});

function showMessage(text, color) {
    message.innerText = text;
    message.style.color = color;
}

function validateCourseForm() {
    const studentName = document.getElementById('studentName').value.trim();
    const course = document.querySelector('input[name="course"]:checked');
    const schedule = document.querySelectorAll('.:checked');

    if (studentName === '') {
        showMessage('Student name is required.', 'red');
        return;
    }

    if (!course) {
        showMessage('Please select a course.', 'red');
        return;
    }

    if (schedule.length === 0) {
        showMessage('Please select at least one schedule.', 'red');
        return;
    }
    showMessage('Registration successful!', 'green');
}