async function sendToGemini(prompt) {
  const apiKey = localStorage.getItem("gemini_key")?.trim();
  if (!apiKey) {
    return "أدخل مفتاح Gemini API أولًا من إعدادات الواجهة.";
  }

  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
    encodeURIComponent(apiKey);

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });

  const data = await res.json();
  if (!res.ok) {
    return data?.error?.message || "تعذر الاتصال بالخدمة.";
  }

  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "لم يصل نص من النموذج."
  );
}

