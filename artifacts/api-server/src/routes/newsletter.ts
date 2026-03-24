import { Router, type IRouter } from "express";
import { SubscribeNewsletterBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/newsletter", async (req, res) => {
  const parsed = SubscribeNewsletterBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: "Please provide a valid email address." });
  }

  const { email } = parsed.data;

  console.log(`Newsletter subscription: ${email}`);

  return res.json({ success: true, message: "You have been subscribed successfully!" });
});

export default router;
