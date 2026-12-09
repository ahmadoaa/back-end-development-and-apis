import path from "path";
import fs from "fs";

const DB_PATH = path.join(import.meta.dirname, "../data/users.json");

export function readUsers() {
    const data = fs.readFileSync(DB_PATH, "utf-8").trim();
    if (!data) return [];
    return JSON.parse(data);
}

export function writeUsers(usersArray) {
    fs.writeFileSync(DB_PATH, JSON.stringify(usersArray, null, 2));
}

export function findByEmail(email) {
    return readUsers().find((user) => user.email === email) || null;
}

export function findById(id) {
    return readUsers().find((user) => user.id === id) || null;
}