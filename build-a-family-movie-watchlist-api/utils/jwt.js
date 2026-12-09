import jwt from "jsonwebtoken";

export function signToken(payload){
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });
}

export function verifyToken(token){
    let decodedToken = null;
    try{
        decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error){

    }
    return decodedToken;
}