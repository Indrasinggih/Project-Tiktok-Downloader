
export default async function handler(req, res) {
  try {
    const { url } = req.query;

    const response = await fetch("https://www.tikwm.com/api/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const data = await response.json();

    if (!data || !data.data || !data.data.play) {
      return res.status(400).json({ error: "Invalid link" });
    }

    res.status(200).json({
      download: data.data.play
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}
