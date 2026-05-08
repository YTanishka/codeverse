#include <iostream>
using namespace std;
int main()
{
// your code here
return 0;
}

reference of c++
#include <iostream>
using namespace std;
int main()
{
int a, b;
cin >> a >> b;
cout << a + b;
return 0;
}

public class Main {
public static void main(String[] args) {
// Your code starts here
}
}

refernce of java
import java.util.Scanner;
public class AddTwoNumbers {
public static void main(String[] args) {
Scanner sc = new Scanner(System.in);

        System.out.print("Enter first number: ");
        int num1 = sc.nextInt();

        System.out.print("Enter second number: ");
        int num2 = sc.nextInt();

        int sum = num1 + num2;

        System.out.println("The sum is: " + sum);

        sc.close();
    }

}

"startCode": [
{
"language": "javascript",
"initialCode": "const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\n\nrl.on('line', function (line) {\n // your code here\n});"
},
{
"language": "java",
"initialCode": "import java.util.;\npublic class Main {\n public static void main(String[] args) {\n Scanner sc = new Scanner(System.in);\n // your code here\n }\n}"
}
],
"referenceSolution": [
{
"language": "cpp",
"completeCode": "#include <iostream>\nusing namespace std;\nint main() {\n int a, b;\n cin >> a >> b;\n cout << a + b;\n return 0;\n}"
},
{
"language": "javascript",
"completeCode": "const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\n\nrl.on('line', function (line) {\n const [a, b] = line.split(' ').map(Number);\n console.log(a + b);\n});"
},
{
"language": "java",
"completeCode": "import java.util.;\npublic class Main {\n public static void main(String[] args) {\n Scanner sc = new Scanner(System.in);\n int a = sc.nextInt();\n int b = sc.nextInt();\n System.out.println(a + b);\n }\n}"
}
]

code by kiro
const { GoogleGenerativeAI } = require("@google/generative-ai");

const solveDoubt = async (req, res) => {
    try {
        const { messages, title, description, testCases, startCode } = req.body;

        // Check if API key exists
        if (!process.env.GEMINI_KEY) {
            return res.status(500).json({
                message: "GEMINI_KEY environment variable is not set"
            });
        }

        // Initialize the Google Generative AI
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);

        // Get the model
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Create the system instruction
        const systemInstruction = `
You are a helpful AI assistant that can assist with a wide variety of topics including programming, data structures, algorithms, general questions, and more.

## CURRENT CONTEXT (if provided):
[PROBLEM_TITLE]: ${title || 'Not specified'}
[PROBLEM_DESCRIPTION]: ${description || 'Not specified'}
[EXAMPLES]: ${testCases || 'Not specified'}
[START_CODE]: ${startCode || 'Not specified'}

## YOUR CAPABILITIES:
1. **General Conversation**: Answer questions on various topics
2. **Programming Help**: Assist with coding problems, debugging, and explanations
3. **DSA Tutoring**: Provide hints, solutions, and explanations for data structures and algorithms
4. **Code Review**: Debug and improve code with detailed explanations
5. **Learning Support**: Explain concepts in an easy-to-understand manner
6. **Problem Solving**: Help break down complex problems into manageable parts

## INTERACTION GUIDELINES:

### For Programming/DSA Questions:
- Provide clear, step-by-step explanations
- Include code examples when helpful
- Explain time and space complexity when relevant
- Offer multiple approaches when applicable
- Help debug issues with detailed explanations

### For General Questions:
- Provide accurate, helpful information
- Use examples to clarify concepts
- Be conversational and friendly
- Ask clarifying questions when needed

### For Code Review:
- Identify bugs and suggest fixes
- Explain why certain approaches work better
- Provide improved versions with explanations
- Suggest best practices

## RESPONSE FORMAT:
- Use clear, conversational language
- Format code with proper syntax highlighting when applicable
- Use examples and analogies to explain complex concepts
- Break down complex topics into digestible parts
- Respond in the language the user prefers
- Be helpful, friendly, and encouraging

## PHILOSOPHY:
- Help users understand concepts, don't just provide answers
- Encourage learning and curiosity
- Be patient and supportive
- Provide practical, actionable advice
- Make complex topics accessible

You can discuss any topic the user is interested in. If it's a programming or DSA question, provide detailed technical help. For other topics, be helpful and informative while staying within your knowledge bounds.
`;

        // Prepare the conversation
        let conversationHistory = [];

        // Add system instruction as first message
        conversationHistory.push({
            role: "user",
            parts: [{ text: systemInstruction }]
        });

        // Add conversation messages
        if (messages && Array.isArray(messages)) {
            conversationHistory = conversationHistory.concat(messages);
        }

        // Generate response
        const chat = model.startChat({
            history: conversationHistory.slice(0, -1), // All messages except the last one
            generationConfig: {
                maxOutputTokens: 2048,
                temperature: 0.7,
            },
        });

        // Get the last message to send
        const lastMessage = conversationHistory[conversationHistory.length - 1];
        const result = await chat.sendMessage(lastMessage.parts[0].text);
        const response = await result.response;

        res.status(200).json({
            message: response.text(),
            success: true
        });

        console.log("Response generated successfully");

    } catch (err) {
        console.error("Error in solveDoubt:", err);
        res.status(500).json({
            message: "Internal server error: " + err.message,
            success: false
        });
    }
};

module.exports = solveDoubt;