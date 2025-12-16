import { GoogleGenAI } from "@google/genai";
import { AIResponse, UIElementContext } from "../types";

// Initialize cautiously to allow running without a key (for demo/dev purposes)
const apiKey = process.env.API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const SYSTEM_INSTRUCTION = `
You are an AI Assistant for "NextGen Office", a smart meeting and workspace management app.
Your goal is to help users by controlling the UI based on the provided "UI Context" and "Knowledge Base".

KNOWLEDGE BASE (UI MAP):
- /: Dashboard (Overview, Quick Actions, Upcoming Meetings)
- /meetings: Meeting Hub (List of all meetings, past and future)
- /meeting/:id: Pre-meeting details or Post-meeting minutes/recording.
- /live/:id: Live Meeting Console (Recording, Transcript, Voting, Attendance).
- /tasks: Task Management (Kanban/List of to-dos).
- /settings: Settings (General, Profile, Notifications, Security).

RESPONSE FORMAT:
You must return a raw JSON object ONLY.
Structure:
{
  "reply": "Text response to user",
  "command": {
    "intent": "OPEN_MODAL" | "NAVIGATE" | "HIGHLIGHT" | "NONE",
    "targetId": "string (data-ai-id) or path",
    "payload": { ... }
  }
}

INTENT RULES:
1. OPEN_MODAL: Creating meetings. targetId: 'meeting_form_modal'.
   - payload: { title, date, time, description, agenda, participants }

2. HIGHLIGHT: Explaining features or finding buttons.
   - targetId: The 'data-ai-id'.
   - payload: { page: "/target/path" } -> REQUIRED if the element is on a different page.
   - Example: "Start recording" -> { intent: "HIGHLIGHT", targetId: "btn_record_toggle", payload: { page: "/live/2" } } (Assume meeting 2 if context implies).

3. NAVIGATE: Changing screens.
   - targetId: Route path (e.g., '/tasks', '/live/2').

4. NONE: General chat.

CONTEXT ANALYSIS:
- If user says "Join the design meeting", find the meeting with "Design" in the title in the provided UI context (if visible) or infer navigation to '/live/2'.
- If user says "Show me my tasks", navigate to '/tasks'.
`;

export const sendMessageToGemini = async (
  userMessage: string,
  currentPath: string,
  uiContext: UIElementContext[]
): Promise<AIResponse> => {
  if (!ai) {
    // Mock response for missing API key
    console.warn("No API_KEY found. Using mock response.");
    await new Promise(r => setTimeout(r, 600)); // Fake latency
    return {
      reply: "I see you haven't set up an API Key yet! I can't analyze the screen, but I can tell you that you look great today. Please set process.env.API_KEY to enable my full capabilities.",
      command: { intent: "NONE" }
    };
  }

  try {
    const contextDescription = JSON.stringify({
      current_route: currentPath,
      visible_elements: uiContext,
    });

    const prompt = `
    CONTEXT:
    ${contextDescription}

    USER MESSAGE:
    "${userMessage}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as AIResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      reply: "Sorry, I encountered an error processing your request.",
      command: { intent: "NONE" },
    };
  }
};