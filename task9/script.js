let count = 1;

const numberText = document.getElementById("lvl");
const button = document.getElementById("lvlup");

if (button) {  // Only run if button exists
    button.addEventListener("click", function() {
        
        if (count < 6) {
            count = count + 1;      
            numberText.innerText = count; 
        } else {
            alert("Max Level Reached!"); 
        }
    });
}

const myForm = document.querySelector('form');

if (myForm) {  // Only run if form exists
    myForm.addEventListener('submit', function(e) {
        e.preventDefault();
        document.getElementById('success').style.display = 'block';
    });
}

const resetButton = document.getElementById('resett');

if (resetButton) {
    resetButton.addEventListener('click', function() {
        document.getElementById('success').style.display = 'none';
    });
}