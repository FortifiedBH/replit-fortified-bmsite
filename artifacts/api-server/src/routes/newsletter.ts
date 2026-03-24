import { Router, type IRouter } from "express";
import { SubscribeNewsletterBody } from "@workspace/api-zod";
import { db, newsletterSubscribersTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/newsletter", async (req, res) => {
  const parsed = SubscribeNewsletterBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      error: "Please provide a valid email address.",
    });
  }

  try {
    await db
      .insert(newsletterSubscribersTable)
      .values({ email: parsed.data.email })
      .onConflictDoNothing({ target: newsletterSubscribersTable.email });

    return res.json({
      success: true,
      message: "You have been subscribed successfully!",
    });
  } catch (err) {
    console.error("Failed to insert newsletter subscription:", err);
    return res.status(500).json({
      success: false,
      error: "An internal error occurred. Please try again later.",
    });
  }
});

export default router;
