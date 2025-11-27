const btn = document.getElementById('submit');
const input = document.getElementById('content');
const chatMessage = document.getElementById('chat-message');

// When a user clicks the button:

btn.addEventListener('click', function() {
    const userMessage = input.value;
    if (!userMessage)
        return;

    // Clear the input
    input.value = '';

    // Send the user message to Gemini
    fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
    {
        method: "POST",
        headers: {
            'X-goog-api-key': GEMINI_API_KEY
        },
        body: JSON.stringify({
            contents: [
                {
                    "parts": [
                        {
                            text: userMessage,
                        },
                    ],
                },
            ],
        }),
    }
    ).then((res)=> {
        res.json().then((json)=> {
            console.log(json);
            // Extract valuable information
            const responseText = json.candidates[0].content.parts[0].text;
            // Add the response to the chat message box
            chatMessage.textContent = responseText;
        });
    });

});