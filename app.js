async function callEchoApi() {
    const msgInput = document.getElementById("echo-input");
    const resultDiv = document.getElementById("echo-result");

    const msg = msgInput.value || "default";

    try {
        const res = await fetch(`${ECHO_API_BASE_URL}/echo?msg=` + encodeURIComponent(msg));
        const text = await res.text();
        resultDiv.innerText = text;
    } catch (err) {
        console.error(err);
        resultDiv.innerText = "Error calling echo-api";
    }
}

async function callHelloApi() {
    const resultDiv = document.getElementById("hello-result");

    try {
        const res = await fetch(`${HELLO_API_BASE_URL}/hello`);
        const text = await res.text();
        resultDiv.innerText = text;
    } catch (err) {
        console.error(err);
        resultDiv.innerText = "Error calling hello-api";
    }
}