import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateToken from "../config/token.js";

const signin = async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = await generateToken(user._id.toString());

        const safeUser = user.toObject();
        delete safeUser.password;

        res.status(200).json({ message: "Login successful", user: safeUser, token });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};

const signup = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email and password are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();

        const token = await generateToken(newUser._id.toString());

        const safeUser = newUser.toObject();
        delete safeUser.password;

        res.status(201).json({ message: "User created successfully", user: safeUser, token });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};

export default { signin, signup };