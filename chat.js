import readlineSync from "readline-sync";

import { geminiAiAgent } from "./agent.js";

import { getWeatherDetails } from "./lib/utils.js";
import { SYSTEM_PROMPT } from "./lib/constants.js";

const tools = {
  getWeatherDetails: getWeatherDetails,
};

export async function chat() {
  while (true) {
    const q = readlineSync.question("What can we help you with? >> ");

    const messages = [
      { role: "system", text: SYSTEM_PROMPT },
      { role: "user", text: q },
    ];

    let done = false;

    while (!done) {
      const response = await geminiAiAgent.models.generateContent({
        model: "gemini-2.5-flash",
        contents: messages,
      });

      let result = response.text.trim();

      if (result.startsWith("```")) {
        result = result
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();
      }

      const call = JSON.parse(result);

      messages.push({
        role: "assistant",
        text: result,
      });

      if (call.type === "output") {
        console.log(`🤖 : ${call?.output}`);
        done = true;
        break;
      } else if (call.type === "action") {
        const fn = tools[call.function];

        if (!fn) {
          throw new Error(`Tool ${call.function} not found`);
        }

        const observation = fn(call.input);
        const obs = { type: "observation", observation };

        messages.push({
          role: "user",
          text: JSON.stringify(obs),
        });
      }
    }
  }
}
