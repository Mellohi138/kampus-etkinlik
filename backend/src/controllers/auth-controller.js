import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

export async function register(req, res, next) {
    try {
        const { name, email, password } = req.body ?? {};

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                error: { message: "Name, email and password are required" }
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                error: { message: "Password must be at least 6 characters" }
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                error: { message: "Email already registered" }
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email: normalizedEmail,
            passwordHash
        });

        res.status(201).json(user);

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                error: { message: "Email already registered" }
            });
        }

        if (err.name === "ValidationError") {
            return res.status(400).json({
                error: { message: err.message }
            });
        }

        next(err);
    }
}

export async function login(req, res, next) {
    try {
        const { email, password } = req.body ?? {};

        const normalizedEmail =
            typeof email === "string"
                ? email.trim().toLowerCase()
                : "";

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user || typeof password !== "string") {
            return res.status(401).json({
                error: { message: "Invalid email or password" }
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.passwordHash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                error: { message: "Invalid email or password" }
            });
        }

        const token = jwt.sign(
            { sub: user._id.toString() },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        );

        res.status(200).json({
            token,
            user
        });

    } catch (err) {
        next(err);
    }
}

export async function me(req, res, next) {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(401).json({
                error: { message: "Unauthorized" }
            });
        }

        res.json(user);
    } catch (err) {
        next(err);
    }
}
