document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submit-btn');
    const responseArea = document.getElementById('response-area');
    const questionInput = document.getElementById('question');
    
    // Simulate support response messages
    const responses = [
        "Děkujeme za váš dotaz. Náš tým podpory se mu bude věnovat co nejdříve. Obvykle odpovídáme do 24 hodin.",
        "Přijali jsme váš požadavek. Číslo ticketu bylo zasláno na váš email.",
        "Váš dotaz byl úspěšně odeslán. Děkujeme, že využíváte naše služby."
    ];

    submitBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent actual form submission

        const question = questionInput.value.trim();
        
        if (!question) {
            alert("Prosím, napište svůj dotaz.");
            return;
        }

        // Simulate loading state
        const originalText = submitBtn.innerText;
        submitBtn.innerText = "Odesílání...";
        submitBtn.disabled = true;

        setTimeout(() => {
            // Reset button
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;

            // Show random response
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            const responseTextElement = responseArea.querySelector('.response-text');
            responseTextElement.textContent = randomResponse;

            responseArea.classList.add('visible');
            
            // Clear input
            questionInput.value = '';
            
        }, 1500); // 1.5s delay to simulate network request
    });
});
