
import axios from 'axios';

const TEST_URL = 'http://localhost:3000/api/chat/message';

async function testChat() {
    console.log(`Testing Chat Endpoint at ${TEST_URL}...`);

    const payload = {
        message: "Do you have any radiators for a CAT excavator?",
        history: [
            { role: 'assistant', content: 'Hello! How can I help you regarding our machinery or services today?' }
        ],
        userId: "test-user-123"
    };

    try {
        const response = await axios.post(TEST_URL, payload);
        console.log("Response Status:", response.status);
        console.log("Response Data:", response.data);
    } catch (error: any) {
        if (error.response) {
            console.error("Error Response Status:", error.response.status);
            console.error("Error Response Data:", error.response.data);
        } else {
            console.error("Error Message:", error.message);
            console.error("Full Error:", error);
        }
    }
}

testChat();
