let log = document.getElementById("log");

let messages = [
"Scanning system files...",
"Firewall bypass detected...",
"Accessing user data...",
"Encrypting files...",
"WARNING: Unknown intrusion detected...",
"Tracking IP address...",
"System compromise level: HIGH"
];

function goFull() {
    let elem = document.documentElement;

    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    }

    startFakeHack();
}

function startFakeHack() {
    let i = 0;

    let interval = setInterval(() => {
        if (i < messages.length) {
            log.innerHTML += messages[i] + "<br>";
            i++;
        } else {
            clearInterval(interval);
            showPrank();
        }
    }, 1200);
}

function showPrank() {
    document.body.innerHTML = `
        <div style="color:lime; font-family:monospace; text-align:center; margin-top:200px;">
            <h1>You are hacked</h1>
            <p>Systems were hacked.</p>
        </div>
    `;
}