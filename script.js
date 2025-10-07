// script.js

document.getElementById('checkBtn').addEventListener('click', function() {
    const newsText = document.getElementById('newsInput').value.trim();
    const resultDiv = document.getElementById('result');
    const resLabel = document.getElementById('resLabel');
    const resText = document.getElementById('resText');

    if(newsText === "") {
        alert("Please enter some text to check.");
        return;
    }

    // Simple demo: check for a few keywords (fake news heuristic for presentation)
    const fakeKeywords = ["clickbait", "shocking", "fake", "hoax", "unbelievable"];
    let isFake = fakeKeywords.some(word => newsText.toLowerCase().includes(word));

    resultDiv.classList.remove('hidden');
    if(isFake) {
        resLabel.textContent = "⚠️ Likely Fake News";
        resText.textContent = "This news contains suspicious keywords. Model integration is next.";
        resultDiv.style.backgroundColor = "#ffe5e5";
    } else {
        resLabel.textContent = "✅ Likely Real News";
        resText.textContent = "No suspicious keywords found in this demo check.";
        resultDiv.style.backgroundColor = "#e5ffe5";
    }
});
