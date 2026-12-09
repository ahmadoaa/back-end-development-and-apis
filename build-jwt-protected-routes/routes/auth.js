import express from "express";
import { findByEmail, readUsers, writeUsers } from "../utils/db.js";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { signToken } from "../utils/jwt.js";
import authenticate from "../middleware/authenticate.js";
import { blacklistToken } from "../utils/token-blacklist.js";

const router = express.Router();

router.post("/register", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    const user = findByEmail(email);
    if (user) {
        return res.status(409).json({ message: "Email already in use" });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = {
        id: randomUUID(),
        email,
        passwordHash,
        role: "user"
    };
    const users = readUsers();
    users.push(newUser);
    writeUsers(users);

    // create
    const token = signToken(newUser);
    res.status(201).json({ message: "User registered successfully", token });
});

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    const user = findByEmail(email);
    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const newUser = {
        id: user.id,
        email: user.email,
        role: user.role
    };

    const token = signToken(newUser);
    res.status(200).json({ message: "User registered successfully", token });
});

router.get("/profile", authenticate, (req, res) => {
    return res.status(200).json({ user: req.user });
});

router.post("/logout", authenticate, (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token provided" });
    }
    const token = authHeader.split(' ')[1];
    blacklistToken(token);
    return res.status(200).json({ message: "User logged out" });
});

export default router;

