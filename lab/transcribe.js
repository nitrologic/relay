import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ httpOptions: { apiVersion: "v1beta" } });

const audioFile = await ai.files.upload({
	file: "path/to/sample.mp3",
	config: { mimeType: "audio/mp3" },
});

const response = await ai.interactions.create({
	model: "gemini-transcribe-1",
	input: [
		{
		type: "audio",
		uri: audioFile.uri,
		mime_type: audioFile.mimeType,
		},
	],
	generation_config: {
		transcription_config: {
		language_codes: [],
		},
	},
});

console.log(response.output_text);
