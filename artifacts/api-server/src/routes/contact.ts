import { Router, type IRouter } from "express";
import { SubmitContactFormBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactFormBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: "Validation failed: " + parsed.error.issues.map(i => i.message).join(", ") });
  }

  const { firstName, lastName, email } = parsed.data;

  console.log(`Contact form submission from ${firstName} ${lastName} (${email})`);

  return res.json({ success: true, message: "Thank you for your inquiry. We will be in touch shortly." });
});

export default router;
