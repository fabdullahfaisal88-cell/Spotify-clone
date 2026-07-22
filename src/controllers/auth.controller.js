// const userModel = require('../models/user.model');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');

// async function registerUser(req, res) {
//     try {
//         const { username, email, password, role } = req.body;

//         // Check if user already exists (case-insensitive)
//         const isUserAlreadyExists = await userModel.findOne({
//             $or: [
//                 { username: username },
//                 { email: email }
//             ]
//         });

//         if (isUserAlreadyExists) {
//             return res.status(409).json({ message: 'User already exists' });
//         }

//         // Hash password
//         const hash = await bcrypt.hash(password, 10);

//         // Create user (set default role if not provided)
//         const user = await userModel.create({
//             username,
//             email,
//             password: hash,
//             role: role || 'user'   // default role
//         });

//         // Generate JWT
//         const token = jwt.sign(
//             { id: user._id, role: user.role },
//             process.env.JWT_SECRET,
//             { expiresIn: '7d' }   // good practice
//         );

//         // Set cookie (httpOnly for security)
//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
//         });

//         // Send response
//         res.status(201).json({
//             message: 'User registered successfully',
//             user: {
//                 id: user._id,
//                 username: user.username,
//                 email: user.email,
//                 role: user.role
//             }
//         });

//     } catch (error) {
//         console.error('Registration error:', error);
//         res.status(500).json({ message: 'Server error', error: error.message });
//     }
// }


// async function loginUser(req, res) {
//     const { username, email, password } = req.body;

//     const user = await userModel.findOne({
//         $or: [
//             { username: username },
//             { email: email }
//         ]
//     })

//     if (!user) {
//         return res.status(401).json({ message: 'Invalid credentials' });
//     }

//     const isPasswordValid=await bcrypt.compare(password, user.password);

//     if (!isPasswordValid) {
//         return res.status(401).json({ message: 'Invalid credentials' });
//     }

//     const token = jwt.sign({
//         id: user._id,
//         role: user.role
//     }, process.env.JWT_SECRET)

//     res.status(200).json({
//         message: 'Login successful',
//         user:{
//             id: user._id,
//             username: user.username,
//             email: user.email,
//             role: user.role
//         }
//     });

// }

// module.exports = { registerUser, loginUser };



const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function registerUser(req, res) {
    try {
        const { username, email, password, role } = req.body;

        // Check if user already exists (case-insensitive)
        const isUserAlreadyExists = await userModel.findOne({
            $or: [
                { username: username },
                { email: email }
            ]
        });

        if (isUserAlreadyExists) {
            return res.status(409).json({ message: 'User already exists' });
        }

        // Hash password
        const hash = await bcrypt.hash(password, 10);

        // Create user (set default role if not provided)
        const user = await userModel.create({
            username,
            email,
            password: hash,
            role: role || 'user'   // default role
        });

        // Generate JWT
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Set cookie (httpOnly for security)
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // Send response
        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
}

async function loginUser(req, res) {
    try {
        const { username, email, password } = req.body;

        const user = await userModel.findOne({
            $or: [
                { username: username },
                { email: email }
            ]
        });

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        // ✅ FIX: cookie is now actually set
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(200).json({
            message: 'Login successful',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
}

module.exports = { registerUser, loginUser };