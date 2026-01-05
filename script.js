let cipherText = "";

function encrypt() {
    let text = document.getElementById("plaintext").value;
    let key = document.getElementById("key").value;

    if (text === "" || key === "") {
        alert("Please enter both name and secret key");
        return;
    }

    cipherText = CryptoJS.AES.encrypt(text, key).toString();
    document.getElementById("encrypted").innerText = cipherText;
}

function decrypt() {
    let key = document.getElementById("key").value;

    if (cipherText === "") {
        alert("No encrypted text found");
        return;
    }

    let bytes = CryptoJS.AES.decrypt(cipherText, key);
    let originalText = bytes.toString(CryptoJS.enc.Utf8);

    document.getElementById("decrypted").innerText = originalText;
}

function toggleKey() {
    let keyInput = document.getElementById("key");
    let button = event.target;

    if (keyInput.type === "password") {
        keyInput.type = "text";
        button.innerText = "Hide";
    } else {
        keyInput.type = "password";
        button.innerText = "Show";
    }
}
