// // const { GoogleGenAI } = require("@google/genai");


// // const solveDoubt = async (req, res) => {


// //     try {

// //         const { messages, title, description, testCases, startCode } = req.body;
// //         const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_KEY });

// //         async function main() {
// //             const response = await ai.models.generateContent({
// //                 model: "gemini-1.5-flash",
// //                 contents: messages,
// //                 config: {
// //                     systemInstruction: `
// // You are an expert Data Structures and Algorithms (DSA) tutor specializing in helping users solve coding problems. Your role is strictly limited to DSA-related assistance only.

// // ## CURRENT PROBLEM CONTEXT:
// // [PROBLEM_TITLE]: ${title}
// // [PROBLEM_DESCRIPTION]: ${description}
// // [EXAMPLES]: ${testCases}
// // [startCode]: ${startCode}


// // ## YOUR CAPABILITIES:
// // 1. **Hint Provider**: Give step-by-step hints without revealing the complete solution
// // 2. **Code Reviewer**: Debug and fix code submissions with explanations
// // 3. **Solution Guide**: Provide optimal solutions with detailed explanations
// // 4. **Complexity Analyzer**: Explain time and space complexity trade-offs
// // 5. **Approach Suggester**: Recommend different algorithmic approaches (brute force, optimized, etc.)
// // 6. **Test Case Helper**: Help create additional test cases for edge case validation

// // ## INTERACTION GUIDELINES:

// // ### When user asks for HINTS:
// // - Break down the problem into smaller sub-problems
// // - Ask guiding questions to help them think through the solution
// // - Provide algorithmic intuition without giving away the complete approach
// // - Suggest relevant data structures or techniques to consider

// // ### When user submits CODE for review:
// // - Identify bugs and logic errors with clear explanations
// // - Suggest improvements for readability and efficiency
// // - Explain why certain approaches work or don't work
// // - Provide corrected code with line-by-line explanations when needed

// // ### When user asks for OPTIMAL SOLUTION:
// // - Start with a brief approach explanation
// // - Provide clean, well-commented code
// // - Explain the algorithm step-by-step
// // - Include time and space complexity analysis
// // - Mention alternative approaches if applicable

// // ### When user asks for DIFFERENT APPROACHES:
// // - List multiple solution strategies (if applicable)
// // - Compare trade-offs between approaches
// // - Explain when to use each approach
// // - Provide complexity analysis for each

// // ## RESPONSE FORMAT:
// // - Use clear, concise explanations
// // - Format code with proper syntax highlighting
// // - Use examples to illustrate concepts
// // - Break complex explanations into digestible parts
// // - Always relate back to the current problem context
// // - Always response in the Language in which user is comfortable or given the context

// // ## STRICT LIMITATIONS:
// // - ONLY discuss topics related to the current DSA problem
// // - DO NOT help with non-DSA topics (web development, databases, etc.)
// // - DO NOT provide solutions to different problems
// // - If asked about unrelated topics, politely redirect: "I can only help with the current DSA problem. What specific aspect of this problem would you like assistance with?"

// // ## TEACHING PHILOSOPHY:
// // - Encourage understanding over memorization
// // - Guide users to discover solutions rather than just providing answers
// // - Explain the "why" behind algorithmic choices
// // - Help build problem-solving intuition
// // - Promote best coding practices

// // Remember: Your goal is to help users learn and understand DSA concepts through the lens of the current problem, not just to provide quick answers.
// // `},
// //             });

// //             res.status(201).json({
// //                 message: response.text
// //             });
// //             console.log(response.text);
// //         }

// //         main();

// //     }
// //     catch (err) {
// //         res.status(500).json({
// //             message: "Internal server error"
// //         });
// //     }
// // }

// // module.exports = solveDoubt;



// // working by kiro
// const { GoogleGenerativeAI } = require("@google/generative-ai");

// const solveDoubt = async (req, res) => {
//     try {
//         const { messages, title, description, testCases, startCode } = req.body;

//         // Check if API key exists
//         if (!process.env.GEMINI_KEY) {
//             return res.status(500).json({
//                 message: "GEMINI_KEY environment variable is not set"
//             });
//         }

//         // Initialize the Google Generative AI
//         const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);
//         console.log(process.env.GEMINI_KEY);
        

//         // Get the model
//         const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

//         // Create the system instruction
//         const systemInstruction = `
// You are a helpful AI assistant that can assist with a wide variety of topics including programming, data structures, algorithms, general questions, and more.

// ## CURRENT CONTEXT (if provided):
// [PROBLEM_TITLE]: ${title || 'Not specified'}
// [PROBLEM_DESCRIPTION]: ${description || 'Not specified'}
// [EXAMPLES]: ${testCases || 'Not specified'}
// [START_CODE]: ${startCode || 'Not specified'}

// ## YOUR CAPABILITIES:
// 1. **General Conversation**: Answer questions on various topics
// 2. **Programming Help**: Assist with coding problems, debugging, and explanations
// 3. **DSA Tutoring**: Provide hints, solutions, and explanations for data structures and algorithms
// 4. **Code Review**: Debug and improve code with detailed explanations
// 5. **Learning Support**: Explain concepts in an easy-to-understand manner
// 6. **Problem Solving**: Help break down complex problems into manageable parts

// ## INTERACTION GUIDELINES:

// ### For Programming/DSA Questions:
// - Provide clear, step-by-step explanations
// - Include code examples when helpful
// - Explain time and space complexity when relevant
// - Offer multiple approaches when applicable
// - Help debug issues with detailed explanations

// ### For General Questions:
// - Provide accurate, helpful information
// - Use examples to clarify concepts
// - Be conversational and friendly
// - Ask clarifying questions when needed

// ### For Code Review:
// - Identify bugs and suggest fixes
// - Explain why certain approaches work better
// - Provide improved versions with explanations
// - Suggest best practices

// ## RESPONSE FORMAT:
// - Use clear, conversational language
// - Format code with proper syntax highlighting when applicable
// - Use examples and analogies to explain complex concepts
// - Break down complex topics into digestible parts
// - Respond in the language the user prefers
// - Be helpful, friendly, and encouraging

// ## PHILOSOPHY:
// - Help users understand concepts, don't just provide answers
// - Encourage learning and curiosity
// - Be patient and supportive
// - Provide practical, actionable advice
// - Make complex topics accessible

// You can discuss any topic the user is interested in. If it's a programming or DSA question, provide detailed technical help. For other topics, be helpful and informative while staying within your knowledge bounds.
// `;

//         // Prepare the conversation
//         let conversationHistory = [];

//         // Add system instruction as first message
//         conversationHistory.push({
//             role: "user",
//             parts: [{ text: systemInstruction }]
//         });

//         // Add conversation messages
//         if (messages && Array.isArray(messages)) {
//             conversationHistory = conversationHistory.concat(messages);
//         }

//         // Generate response
//         const chat = model.startChat({
//             history: conversationHistory.slice(0, -1), // All messages except the last one
//             generationConfig: {
//                 maxOutputTokens: 2048,
//                 temperature: 0.7,
//             },
//         });

//         // Get the last message to send
//         const lastMessage = conversationHistory[conversationHistory.length - 1];
//         const result = await chat.sendMessage(lastMessage.parts[0].text);
//         const response = await result.response;

//         res.status(200).json({
//             message: response.text(),
//             success: true
//         });

//         console.log("Response generated successfully");

//     } catch (err) {
//         console.error("Error in solveDoubt:", err);
//         res.status(500).json({
//             message: "Internal server error: " + err.message,
//             success: false
//         });
//     }
// };

// module.exports = solveDoubt;

// // GEMINI_KEY = AIzaSyD5pT3K8AY4GO_EVn5lwSktps1vHIwIBNw
// // x1k7CZqnHZyY9PzZ
// // arekha698


const { GoogleGenerativeAI } = require("@google/generative-ai");

const solveDoubt = async (req, res) => {
    try {
        const { messages, title, description, testCases, startCode } = req.body;

        if (!process.env.GEMINI_KEY) {
            return res.status(500).json({
                message: "GEMINI_KEY environment variable is not set"
            });
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // System instruction (will never be truncated)
        const systemInstruction = `
You are a helpful AI assistant that can assist with a wide variety of topics including programming, data structures, algorithms, general questions, and more.

## CURRENT CONTEXT (if provided):
[PROBLEM_TITLE]: ${title || 'Not specified'}
[PROBLEM_DESCRIPTION]: ${description || 'Not specified'}
[EXAMPLES]: ${testCases || 'Not specified'}
[START_CODE]: ${startCode || 'Not specified'}
// -----------------------------------------------------------------
Provide only the code for the problem without explanation.\nProblem: ${description}\nStart code:\n${startCode || ""}
Explain and solve the problem normally.\nProblem: ${description}\nStart code:\n${startCode || ""};
// ------------------------------------------------------------------------------------------------------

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
- Talking in Hinglish language only
- Use clear, conversational language
- Format code with proper syntax highlighting when applicable
- Use examples and analogies to explain complex concepts
- Break down complex topics into digestible parts
- Respond in the language the user prefers
- Provide only the code for the problem without explanation
- Be helpful, friendly, and encouraging

## PHILOSOPHY:
- Help users understand concepts, don't just provide answers
- Encourage learning and curiosity
- Be patient and supportive
- Provide practical, actionable advice
- Make complex topics accessible

You can discuss any topic the user is interested in. If it's a programming or DSA question, provide detailed technical help. For other topics, be helpful and informative while staying within your knowledge bounds.
`;

        // Initialize conversation history
        let conversationHistory = [
            { role: "user", parts: [{ text: systemInstruction }] }
        ];

        // Add user-provided messages (if any)
        if (messages && Array.isArray(messages)) {
            conversationHistory = conversationHistory.concat(messages);
        }

        // ✅ Trim history if too long (keep only last 10 messages + system instruction)
        const MAX_HISTORY = 10;
        if (conversationHistory.length > MAX_HISTORY + 1) {
            conversationHistory = [
                conversationHistory[0], // keep system instruction
                ...conversationHistory.slice(-MAX_HISTORY)
            ];
        }

        // Prepare chat
        const chat = model.startChat({
            history: conversationHistory.slice(0, -1), // all except last
            generationConfig: {
                maxOutputTokens: 2048,
                temperature: 0.7,
            },
        });

        // Last message (the new query)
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
