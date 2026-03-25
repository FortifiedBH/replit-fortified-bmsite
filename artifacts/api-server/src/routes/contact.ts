import { Router, type IRouter } from "express";
import { SubmitContactFormBody } from "@workspace/api-zod";
import { db, contactsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  if (req.body._hp && req.body._hp !== "") {
    return res.json({ success: true, message: "Thank you for your inquiry." });
  }

  const loadedAt = Number(req.body._loadedAt);
  if (loadedAt && Date.now() - loadedAt < 3000) {
    return res.status(400).json({ success: false, error: "Submission rejected." });
  }

  const parsed = SubmitContactFormBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      error: "Validation failed: " + parsed.error.issues.map(i => i.message).join(", "),
    });
  }

  try {
    await db.insert(contactsTable).values({
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      email: parsed.data.email,
      phone: parsed.data.phone ?? null,
      interest: parsed.data.interest ?? null,
      role: parsed.data.role ?? null,
      message: parsed.data.message ?? null,
    });

    return res.json({
      success: true,
      message: "Thank you for your inquiry. We will be in touch shortly.",
    });
  } catch (err) {
    console.error("Failed to insert contact submission:", err);
    return res.status(500).json({
      success: false,
      error: "An internal error occurred. Please try again later.",
    });
  }
});

export default router;
