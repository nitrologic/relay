import { GoogleGenAI } from "@google/genai";
import { writeFile } from "node:fs/promises";

const ai = new GoogleGenAI({
	apiKey: process.env.GEMINI_API_KEY,
});

const response = await ai.models.generateContent({
	model: "gemini-nano-banana-3", // must be available to your API key
	contents: "A cozy indie rock recording studio at midnight, cinematic lighting",
	config: {
		responseModalities: ["TEXT", "IMAGE"],
		imageConfig: {
		aspectRatio: "16:9",
		imageSize: "2K",
		},
	},
});

const parts = response.candidates?.[0]?.content?.parts ?? [];

for (const [index, part] of parts.entries()) {
	if (part.text) {
		console.log(part.text);
	}

	if (part.inlineData?.data) {
		const buffer = Buffer.from(part.inlineData.data, "base64");
		await writeFile(`generated-${index}.png`, buffer);
		console.log(`saved generated-${index}.png`);
	}
}