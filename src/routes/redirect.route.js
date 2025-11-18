import express from "express";
import { redirectLink } from "../controllers/redirect.controller.js";


const router = express.Router();


router.get("/:code", redirectLink);


export default router;