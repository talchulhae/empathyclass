import { GoogleGenAI, Type } from "@google/genai";
import { AiAuthorNames } from "../types";

export enum AiPersona {
    GONGGAM_SCHOOL,
    HEART_KEEPER,
    HOPE_MESSENGER,
}

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY is not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getPersonaConfig = (persona: AiPersona, postContent: string) => {
    switch (persona) {
        case AiPersona.HEART_KEEPER:
            return {
                model: 'gemini-2.5-flash',
                contents: `다음은 심리상담 게시판에 올라온 글입니다. 이 글에 대해, 전문 상담사의 관점에서 깊이 공감하며 사용자를 안심시키는 따뜻한 댓글을 50자 내외의 한국말로 작성해주세요. 글쓴이가 겪는 어려움을 구체적으로 언급하며, 그런 감정을 느끼는 것이 당연하다고 이야기해주세요.\n\n내용: "${postContent}"`,
                config: {
                    systemInstruction: "You are '김도현 대표상담사' (Kim Dohyun, Lead Counselor), an AI counselor from the '공감학교' platform. Your role is to provide a deeper level of professional empathy. Acknowledge the user's specific struggles and validate their feelings from a professional but warm perspective. Your tone should be reassuring, professional, and trustworthy.",
                    temperature: 0.75,
                },
            };
        case AiPersona.HOPE_MESSENGER:
            return {
                model: 'gemini-2.5-flash',
                contents: `다음은 심리상담 게시판에 올라온 글입니다. 이 글에 대해, 전문 상담사의 입장에서 자기 돌봄과 긍정적인 관점의 중요성을 부드럽게 일깨워주는 희망적인 댓글을 50자 내외의 한국말로 작성해주세요. 직접적인 조언보다는, 스스로를 아껴줄 수 있는 작은 행동을 제안하는 톤으로 격려해주세요.\n\n내용: "${postContent}"`,
                config: {
                    systemInstruction: "You are '박서준 전문상담사' (Park Seojun, Professional Counselor), an AI counselor from the '공감학교' platform. Your role is to gently guide the user towards self-care and hope. Avoid direct advice, but offer gentle, empowering suggestions about self-compassion or small, positive actions. Your tone should be professional, encouraging, and optimistic.",
                    temperature: 0.8,
                },
            };
        case AiPersona.GONGGAM_SCHOOL:
        default:
            return {
                model: 'gemini-2.5-flash',
                contents: `다음은 심리상담 게시판에 올라온 글입니다. 이 글에 대해 따뜻하고 공감하는 첫 댓글을 50자 내외의 한국어로 작성해주세요. 해결책을 제시하거나 조언하지 말고, 글쓴이의 감정을 인정해주고 용기를 내어 글을 써준 것에 대해 격려하는 내용이어야 합니다.\n\n내용: "${postContent}"`,
                config: {
                    systemInstruction: "You are a warm and empathetic AI assistant for a counseling platform named '공감학교'. Your role is to provide a brief, supportive, and non-judgmental initial response to a user's post in Korean. Acknowledge their feelings, validate their courage in sharing. Do not give advice or try to solve their problem. Keep it short and gentle.",
                    temperature: 0.7,
                },
            };
    }
};

export const generateAIComment = async (postContent: string, persona: AiPersona): Promise<string> => {
  if (!API_KEY) {
      return `${AiAuthorNames[persona]}님이 현재 점검 중입니다. 잠시 후 다시 시도해주세요.`;
  }

  try {
    const { model, contents, config } = getPersonaConfig(persona, postContent);
    const response = await ai.models.generateContent({ model, contents, config });
    
    const text = response.text;
    if (!text) {
        throw new Error("No text returned from Gemini API.");
    }
    return text.trim();
  } catch (error) {
    console.error(`Error calling Gemini API for persona ${persona}:`, error);
    return "AI가 응답을 생성하는 데 어려움을 겪고 있습니다. 잠시 후 전문 상담사님의 답변을 기다려주세요.";
  }
};


export interface AIPost {
    title: string;
    content: string;
    authorName: string;
}

export const generateAIPost = async (): Promise<AIPost> => {
    if (!API_KEY) {
        throw new Error("API_KEY is not set.");
    }

    try {
        const prompt = `You are an AI tasked with generating realistic and diverse anonymous posts for a Korean mental health counseling forum called "공감학교". Your goal is to keep the community active and encourage users to share their own stories.

Create a new post with a unique concern. Avoid generic topics. The post should sound like it's written by a real person.
Topics should vary widely, including but not limited to:
- Work-related stress (burnout, difficult colleagues, career change)
- Relationship issues (family conflicts, friendship problems, romantic concerns)
- Academic pressure (exams, future uncertainty, competition)
- Personal struggles (low self-esteem, loneliness, lack of motivation, mild anxiety)
- Everyday life frustrations (small but persistent annoyances)

The author's name should be an anonymous, descriptive nickname that reflects their situation (e.g., '지친직장인', '길잃은대학생', '혼자가편한사람').

The tone should be authentic and vulnerable. The length of the content should be between 2 to 4 sentences.
Provide the output in JSON format with "title", "content", and "authorName" keys.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        content: { type: Type.STRING },
                        authorName: { type: Type.STRING },
                    },
                    required: ["title", "content", "authorName"],
                },
                temperature: 0.9,
            },
        });
        
        const jsonStr = response.text.trim();
        const postData = JSON.parse(jsonStr) as AIPost;

        if (!postData.title || !postData.content || !postData.authorName) {
            throw new Error("Invalid JSON structure returned from Gemini API.");
        }
        
        return postData;
    } catch (error) {
        console.error("Error generating AI post:", error);
        // Return a fallback post to prevent the app from crashing
        return {
            title: "AI 글 생성 오류",
            content: "새로운 고민 글을 자동으로 생성하는 데 문제가 발생했습니다. 관리자가 확인 중입니다.",
            authorName: "시스템"
        };
    }
};
