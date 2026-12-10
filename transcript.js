exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  if (event.httpMethod !== "GET") {
    return { statusCode: 405, headers, body: JSON.stringify({ message: "Method not allowed." }) };
  }

  const params = new URLSearchParams(event.rawQuery || "");
  const videoUrl = params.get("video_url");
  const lang = params.get("lang");

  if (!videoUrl || !/^[a-zA-Z0-9_-]{11}$/.test(videoUrl)) {
    return { statusCode: 400, headers, body: JSON.stringify({ message: "Please provide a valid YouTube video ID." }) };
  }

  const upstream = new URL("https://api.freetranscriptapi.com/v1/transcript");
  upstream.searchParams.set("video_url", videoUrl);
  if (lang) upstream.searchParams.set("lang", lang);

  try {
    const apiHeaders = { "Accept": "application/json" };
    if (process.env.FREETRANSCRIPT_API_KEY) {
      apiHeaders.Authorization = `Bearer ${process.env.FREETRANSCRIPT_API_KEY}`;
    }

    const response = await fetch(upstream.toString(), {
      method: "GET",
      headers: apiHeaders,
      signal: AbortSignal.timeout(55000)
    });
    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { message: "The transcript provider returned an unexpected response." }; }

    if (!response.ok) {
      const message = data?.error?.message || data?.message || "Transcript provider request failed.";
      return { statusCode: response.status, headers, body: JSON.stringify({ message }) };
    }

    return { statusCode: 200, headers, body: JSON.stringify(data) };
  } catch (error) {
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({ message: "Could not reach the transcript service. Please try again shortly." })
    };
  }
};