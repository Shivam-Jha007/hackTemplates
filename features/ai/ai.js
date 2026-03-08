export async function askAI(prompt) {

  const response = await fetch("http://localhost:3000/api/ai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ prompt })
  });

  const data = await response.json();

  return data.result;
}