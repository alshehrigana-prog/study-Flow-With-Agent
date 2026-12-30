export default {
  async fetch(request, env) {
    const site = 'https://alshehrigana-prog.github.io';
    const headers = {
      'Access-Control-Allow-Origin': site,
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Content-Type'
    };
    const reply = (data, status = 200) => Response.json(data, { status, headers });

    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST' || request.headers.get('Origin') !== site)
      return reply({ error: 'Not allowed' }, 403);

    try {
      const { text, today } = await request.json();
      if (!text || text.length > 300) return reply({ error: 'Invalid text' }, 400);

      const prompt = `Today is ${today}. Turn this study request (Arabic or English) into JSON
with keys “name”, “date” (YYYY-MM-DD) and “priority” (High, Medium or Low).
Request: ${text}`;

      const models = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest'];
let res;
for (const model of models) {
  res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    });
  if (res.ok) break;
}

      if (!res.ok) return reply({ error: 'Gemini error ' + res.status }, 502);
      const data = await res.json();
      return reply(JSON.parse(data.candidates[0].content.parts[0].text));
    } catch (e) {
      return reply({ error: 'Something went wrong' }, 500);
    }
  }
};