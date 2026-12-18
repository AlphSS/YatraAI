const { GoogleGenerativeAI } = require('@google/generative-ai');

// Fallback chain for high availability
const CANDIDATE_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.8-flash',
];

const getGeminiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  return new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
};

const executeWithFallback = async (genAI, taskFn) => {
  let lastError;
  for (const modelName of CANDIDATE_MODELS) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      return await taskFn(model);
    } catch (err) {
      lastError = err;
      if (err.status === 400 && err.message?.includes('API key')) {
        throw err;
      }
      console.warn(`[Gemini] Model ${modelName} encountered error: ${err.message}. Trying next fallback...`);
    }
  }
  throw lastError;
};

const extractJSON = (text) => {
  // Try direct parse
  try {
    return JSON.parse(text);
  } catch (e) {}

  // Try extracting from code blocks
  const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeBlockMatch) {
    try {
      return JSON.parse(codeBlockMatch[1].trim());
    } catch (e) {}
  }

  // Try finding JSON object
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch (e) {}
  }

  throw new Error('Unable to extract valid JSON from AI response');
};

const generateTripPlan = async (tripData) => {
  const genAI = getGeminiClient();

  const {
    source, destination, startDate, endDate, numberOfDays,
    travelers, budget, currency, travelStyle, interests,
    transportPreference, hotelPreference, foodPreference,
  } = tripData;

  const prompt = `You are an expert travel planning assistant. Create a realistic, detailed day-by-day travel itinerary.

Trip Details:
- From: ${source}
- To: ${destination}
- Start Date: ${startDate}
- End Date: ${endDate}
- Number of Days: ${numberOfDays}
- Travelers: ${travelers}
- Budget: ${budget} ${currency || 'INR'}
- Travel Style: ${travelStyle || 'General'}
- Interests: ${interests ? interests.join(', ') : 'General sightseeing'}
- Transport Preference: ${transportPreference || 'Any'}
- Hotel Preference: ${hotelPreference || 'Mid-range'}
- Food Preference: ${foodPreference || 'Local cuisine'}

IMPORTANT RULES:
1. Do NOT invent fake phone numbers, exact prices, or guaranteed business details
2. Use real, well-known place names that can be verified
3. Respect the budget - keep estimated costs realistic
4. Optimize travel routes - group nearby attractions
5. Avoid impossible schedules
6. Return ONLY valid JSON, no extra text

Return this exact JSON structure:
{
  "tripTitle": "string",
  "summary": "string",
  "totalEstimatedCost": number,
  "currency": "${currency || 'INR'}",
  "days": [
    {
      "day": 1,
      "date": "${startDate}",
      "title": "string",
      "morning": [
        {
          "place": "string",
          "description": "string",
          "duration": "string",
          "estimatedCost": number,
          "distance": "string",
          "transport": "string"
        }
      ],
      "afternoon": [],
      "evening": [],
      "night": [],
      "restaurants": [
        {
          "name": "string",
          "cuisine": "string",
          "priceRange": "string",
          "recommendedDish": "string"
        }
      ],
      "hotel": {
        "name": "string",
        "area": "string",
        "estimatedCostPerNight": number,
        "amenities": ["string"]
      },
      "estimatedCost": number,
      "travelTips": ["string"]
    }
  ],
  "hiddenGems": [
    {
      "name": "string",
      "description": "string",
      "whyVisit": "string",
      "bestTime": "string",
      "estimatedCost": number
    }
  ],
  "localFood": [
    {
      "name": "string",
      "description": "string",
      "where": "string"
    }
  ],
  "safetyTips": ["string"],
  "packingList": ["string"]
}`;

  try {
    const result = await executeWithFallback(genAI, (model) => model.generateContent(prompt));
    const text = result.response.text();
    const parsed = extractJSON(text);
    return { success: true, data: parsed };
  } catch (error) {
    if (error.message?.includes('429') || error.status === 429) {
      return { success: false, error: 'quota_exceeded', message: 'AI service quota reached. Please try again later.' };
    }
    if (error.message?.includes('API key') || error.status === 400) {
      return { success: false, error: 'api_key_invalid', message: 'AI configuration error. Please contact administrator.' };
    }
    return { success: false, error: 'generation_failed', message: error.message };
  }
};

const chatWithAssistant = async (messages, tripContext = null) => {
  const genAI = getGeminiClient();

  let systemContext = `You are Yatra AI Assistant, an expert travel planning AI. You help users plan trips, find places, get travel advice, and answer travel-related questions. Be helpful, concise, and practical.`;

  if (tripContext) {
    systemContext += `

Current Trip Context:
- Destination: ${tripContext.destination}
- Source: ${tripContext.source}
- Dates: ${tripContext.startDate} to ${tripContext.endDate}
- Budget: ${tripContext.budget} ${tripContext.currency}
- Travelers: ${tripContext.travelers}
- Travel Style: ${tripContext.travelStyle}
Use this context when answering questions about the user's current trip.`;
  }

  const chatHistory = messages.slice(0, -1).map(msg => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }],
  }));

  const lastMessage = messages[messages.length - 1];

  try {
    const response = await executeWithFallback(genAI, async (model) => {
      const chat = model.startChat({
        history: [
          { role: 'user', parts: [{ text: 'System: ' + systemContext }] },
          { role: 'model', parts: [{ text: 'Understood! I am Yatra AI Assistant, ready to help with your travel planning.' }] },
          ...chatHistory,
        ],
      });

      const result = await chat.sendMessage(lastMessage.content);
      return result.response.text();
    });

    return { success: true, response };
  } catch (error) {
    if (error.message?.includes('429') || error.status === 429) {
      return { success: false, message: 'AI service is temporarily unavailable. The quota has been reached. Please try again later.' };
    }
    return { success: false, message: 'Unable to get AI response. Please try again.' };
  }
};

const generateHiddenGems = async (destination, interests = []) => {
  const genAI = getGeminiClient();

  const prompt = `You are a travel expert. Find 6 hidden gems and lesser-known attractions in ${destination}.
Interests: ${interests.length > 0 ? interests.join(', ') : 'General travel'}

Return ONLY valid JSON:
[
  {
    "name": "string",
    "description": "string",
    "whyVisit": "string",
    "bestTime": "string",
    "estimatedCost": number,
    "safetyInfo": "string",
    "nearestLandmark": "string"
  }
]`;

  try {
    const result = await executeWithFallback(genAI, (model) => model.generateContent(prompt));
    const text = result.response.text();
    const parsed = extractJSON(text);
    return { success: true, data: Array.isArray(parsed) ? parsed : parsed.gems || [] };
  } catch (error) {
    return { success: false, message: 'Unable to generate hidden gems suggestions.' };
  }
};

module.exports = { generateTripPlan, chatWithAssistant, generateHiddenGems };
