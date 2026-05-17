// NEW Gemini code
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const getMovieSuggestions = async (mood) => {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `I am feeling ${mood}. Suggest 5 movies that match this mood. 
  Return ONLY a JSON array like this, nothing else:
  ["Movie 1", "Movie 2", "Movie 3", "Movie 4", "Movie 5"]`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  // Parse the movie list
  const movies = JSON.parse(text.replace(/```json|```/g, "").trim());
  return movies;
};