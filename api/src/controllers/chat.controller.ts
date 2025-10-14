import { Request, Response } from "express";

export const getWelcomeMessage = (req: Request, res: Response): void => {
    res.json({ message: "Welcome to Realtime Chat API with Socket.IO 🚀" });
};
