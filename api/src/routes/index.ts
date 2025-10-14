import { Router } from "express";
import { getWelcomeMessage } from "../controllers/chat.controller";
const router = Router();

router.get("/", getWelcomeMessage);

export default router;
