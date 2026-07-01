document.getElementById('profileForm').addEventListener('submit', async function(e) {
    e.preventDefault(); // ⚠️ Crucial: Stops the web browser from printing or reloading!
    
    const followers = document.getElementById('followers').value;
    const following = document.getElementById('following').value;

    const dataPackage = {
        followers_count: followers,
        friends_count: following
    };

    try {
        // Sends the numbers to the Python Flask backend running on Port 5000
        const response = await fetch('http://localhost:5000/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dataPackage)
        });

        const answer = await response.json();

        if (answer.is_fake === true) {
            document.getElementById('resultDisplay').style.color = "red";
            document.getElementById('resultDisplay').innerText = "🚨 Result: FAKE ACCOUNT!";
        } else {
            document.getElementById('resultDisplay').style.color = "green";
            document.getElementById('resultDisplay').innerText = "✅ Result: REAL ACCOUNT!";
        }
    } catch (error) {
        document.getElementById('resultDisplay').style.color = "orange";
        document.getElementById('resultDisplay').innerText = "Error: Cannot reach Python backend.";
    }
});
