const Anthropic = require("@anthropic-ai/sdk");
const Complaint = require("../models/Complaint");

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// @desc  Analyze complaint using AI
// @route POST /api/ai/analyze
const analyzeComplaint = async (req, res) => {
  const { complaintId } = req.body;
  try {
    const complaint = await Complaint.findById(complaintId);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    const prompt = `You are an AI assistant for a Smart Complaint Management System in India.

Analyze the following complaint and respond ONLY in this exact JSON format:
{
  "priority": "Low | Medium | High | Critical",
  "department": "Name of responsible department",
  "summary": "1-2 sentence summary of the complaint",
  "autoResponse": "A polite automated response message to the user (2-3 sentences)"
}

Complaint Details:
- Title: ${complaint.title}
- Category: ${complaint.category}
- Description: ${complaint.description}
- Location: ${complaint.location}

Rules:
- Priority: Critical = safety/health risk, High = urgent public issue, Medium = moderate, Low = minor
- Department: Match to Indian civic departments (e.g., Jal Board, NPCL/BSES, PWD, Municipal Corporation)
- Summary: Concise and professional
- AutoResponse: Empathetic and helpful

Respond ONLY with the JSON, no extra text.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 500,
      messages: [{ role: "user", content: prompt }],
    });

    const aiText = message.content[0].text.trim();
    let aiData;
    try {
      aiData = JSON.parse(aiText);
    } catch {
      // Fallback if JSON parse fails
      aiData = {
        priority: "Medium",
        department: "Municipal Corporation",
        summary: complaint.description.substring(0, 100),
        autoResponse: "Thank you for registering your complaint. Our team will review it shortly.",
      };
    }

    // Save AI results to complaint
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      complaintId,
      {
        aiPriority: aiData.priority,
        aiDepartment: aiData.department,
        aiSummary: aiData.summary,
        aiResponse: aiData.autoResponse,
      },
      { new: true }
    );

    res.json({
      message: "AI analysis completed",
      analysis: aiData,
      complaint: updatedComplaint,
    });
  } catch (error) {
    console.error("AI Error:", error.message);
    res.status(500).json({ message: "AI analysis failed", error: error.message });
  }
};

module.exports = { analyzeComplaint };
