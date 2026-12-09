import express from "express";
import bcrypt from "bcryptjs";

import { findByUsername } from "../utils/db.js";
import { signToken } from "../utils/jwt.js";

const router = express.Router();

/*
When a POST request is made to /api/auth/login without a username or password 
field in the request body, the server should return a 400 status.

When a POST request is made to /api/auth/login with a username that does not exist,
the server should return a 401 status.

When a POST request is made to /api/auth/login with a correct username but wrong 
password, the server should return a 401 status.

When a POST request is made to /api/auth/login with valid credentials, the server
should return a 200 status with a JSON body containing a token field.
*/

router.post("/login", async (req, res)=>{
   const username = req.body?.username;
   const password = req.body?.password;

    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
    }

    const user = findByUsername(username);
    if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
        return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = signToken({
        id:user.id,
        name:user.name,
        username:user.username,
        role:user.role
    });
    res.status(200).json({ message: "User registered successfully", token });
});

export default router;