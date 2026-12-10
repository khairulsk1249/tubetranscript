
exports.handler = async () => ({
  statusCode: 200,
  headers: {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  },
  body: JSON.stringify({
    ok: true,
    service: "TubeTranscript backend",
    message: "Netlify Functions are deployed."
  })
});
