function reverseNumber() {
    let numInput = document.getElementById("num").value;

    // Check if empty or invalid
    if (numInput.trim() === "" || isNaN(numInput)) {
        document.getElementById("result").textContent =
            "Error! Please enter a valid number.";
        return;
    }

    let num = Number(numInput);
    let n = Math.abs(num);
    let rev = 0;

    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }

    document.getElementById("result").textContent =
        `Reversed Number: ${Math.sign(num) * rev}`;
}
