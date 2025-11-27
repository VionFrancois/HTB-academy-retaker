// == HTB Academy Retake Extension ==
// Allows reattempting challenges by resetting inputs and simulating flag submission locally.

(function () {
    let retakeMode = false;
    let originalFlags = {};
    let inputsReset = new Set(); // track which inputs have been reset

    // Toggle retake mode
    function toggleRetake() {
        retakeMode = !retakeMode;
        applyRetakeMode();
    }

    // Apply retake mode behavior
    function applyRetakeMode() {
        const inputs = document.querySelectorAll('input.form-control.text-success');
        const submits = document.querySelectorAll('button.btnAnswer');

        // Process all inputs
        inputs.forEach((input, i) => {
            const key = "flag_" + i;

            // Store original flag value
            if (!originalFlags[key]) {
                originalFlags[key] = input.value;
            }

            if (retakeMode) {
                // Remove success styling
                input.classList.remove("text-success");
                // Make input editable
                input.removeAttribute("disabled");

                // Reset value only once
                if (!inputsReset.has(input)) {
                    input.value = "";
                    inputsReset.add(input);
                }

            } else {
                // Restore original flag and styling
                input.value = originalFlags[key];
                input.setAttribute("disabled", "true");
                input.classList.add("text-success");

                // Allow future resets
                inputsReset.delete(input);
            }
        });

        // Process submit buttons
        submits.forEach((btn, i) => {

            // Enable/disable button based on mode
            if (retakeMode) {
                btn.removeAttribute("disabled");
            } else {
                btn.setAttribute("disabled", "true");
            }

            // Avoid multiple event bindings
            if (btn.dataset.retakeBound === "1") return;
            btn.dataset.retakeBound = "1";

            // Local submission simulation
            btn.addEventListener("click", (ev) => {
                if (!retakeMode) return; // normal mode → let HTB handle it

                ev.preventDefault();
                ev.stopPropagation();

                const input = document.querySelectorAll('input.form-control')[i];
                const userFlag = input.value.trim();
                const original = originalFlags["flag_" + i];

                if (!original) {
                    showLocalPopup("Original flag not found.", false);
                    return;
                }

                if (userFlag === original) {
                    showLocalPopup("Correct flag!", true);
                } else {
                    showLocalPopup("Incorrect flag", false);
                }
            });
        });
    }

    // Inject a toggle button in the page
    function injectToggleButton() {
        if (document.getElementById("retakeToggleHTB")) return;

        const btn = document.createElement("button");
        btn.id = "retakeToggleHTB";
        btn.textContent = "Retake Mode";
        btn.style.position = "fixed";
        btn.style.bottom = "20px";
        btn.style.right = "20px";
        btn.style.zIndex = 99999;
        btn.style.padding = "10px 16px";
        btn.style.background = "#ff9800";
        btn.style.color = "white";
        btn.style.border = "none";
        btn.style.borderRadius = "6px";
        btn.style.cursor = "pointer";
        btn.style.boxShadow = "0 2px 8px rgba(0,0,0,0.3)";
        btn.onclick = toggleRetake;

        document.body.appendChild(btn);
    }

    // Observe DOM to inject button and apply mode when page updates
    const observer = new MutationObserver(() => {
        injectToggleButton();
        applyRetakeMode();
    });
    observer.observe(document.body, { childList: true, subtree: true });

})();

// Local popup for feedback
function showLocalPopup(message, success) {
    const popup = document.createElement("div");
    popup.textContent = message;
    popup.style.position = "fixed";
    popup.style.top = "20px";
    popup.style.left = "50%";
    popup.style.transform = "translateX(-50%)";
    popup.style.padding = "12px 20px";
    popup.style.background = success ? "#4caf50" : "#f44336";
    popup.style.color = "white";
    popup.style.borderRadius = "6px";
    popup.style.fontWeight = "bold";
    popup.style.zIndex = 999999;
    popup.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
    popup.style.opacity = "0";
    popup.style.transition = "opacity 0.2s ease-out";

    document.body.appendChild(popup);

    requestAnimationFrame(() => popup.style.opacity = "1");

    setTimeout(() => {
        popup.style.opacity = "0";
        setTimeout(() => popup.remove(), 200);
    }, 1500);
}
