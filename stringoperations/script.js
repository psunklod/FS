const stringInput = document.getElementById('stringInput');
const lengthResult = document.getElementById('lengthResult');
const reversedResult = document.getElementById('reversedResult');
const uppercaseResult = document.getElementById('uppercaseResult');
const lowercaseResult = document.getElementById('lowercaseResult');

function reverseString() {
    const input = stringInput.value;
    reversedResult.value = input.split('').reverse().join('');
}

function toUpperCase() {
    const input = stringInput.value;
    uppercaseResult.value = input.toUpperCase();
}

function toLowerCase() {
    const input = stringInput.value;
    lowercaseResult.value = input.toLowerCase();
}

function getLength() {
    const input = stringInput.value;
    lengthResult.textContent = input.length;
}

function clearAll() {
    stringInput.value = '';
    lengthResult.textContent = '0';
    reversedResult.value = '';
    uppercaseResult.value = '';
    lowercaseResult.value = '';
    stringInput.focus();
}

stringInput.addEventListener('input', function() {
    lengthResult.textContent = this.value.length;
});
