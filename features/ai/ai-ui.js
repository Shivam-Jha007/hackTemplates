import { askAI } from "./ai.js";

export async function generateAIResponse() {

  const input = document.getElementById("aiInput").value;

  const output = document.getElementById("aiOutput");

  output.innerText = "Thinking...";

  const result = await askAI(input);

  output.innerText = result;
}
document
  .getElementById("askai")
  .addEventListener("click", generateAIResponse);