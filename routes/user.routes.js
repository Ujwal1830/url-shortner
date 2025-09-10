import express from 'express';
import { loginPostRequestBodySchema, signupPostRequestBodySchema } from '../validation/request.validation.js';
import { hashPasswordWithSalt } from '../utils/hash.js';
import { createUser, getUserByEmail } from '../services/user.service.js';
import { createUserToken } from '../utils/token.js';


const router = express.Router();

router.post('/signup', async (req, res) => {
    const validationResult = await signupPostRequestBodySchema.safeParseAsync(req.body);

    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error.format() });
    }
    const { firstname, lastname, email, password } = validationResult.data;

    const existingUser = await getUserByEmail(email);

    if (existingUser) {
        return res.status(400).json({ error: `User already exists with email: ${email}` });
    }
    const { salt, password: hashedPassword } = hashPasswordWithSalt(password);

    const user = await createUser(email, firstname, lastname, salt, hashedPassword);

    return res.status(201).json({
        status: 'success',
        data: {
            userId: user.id
        }
    })
})

router.post('/login', async (req, res) => {
    const validationResult = await loginPostRequestBodySchema.safeParseAsync(req.body);
    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error.format() });
    }
    const { email, password } = validationResult.data;

    const existingUser = await getUserByEmail(email);
    if (!existingUser) return res.status(400).json({ error: `User with email: ${email} does not exist` });

    const { password: hashedPassword } = hashPasswordWithSalt(password, existingUser.salt);
    if (hashedPassword !== existingUser.password) return res.status(400).json({ error: 'Invalid credentials' });

    const token = await createUserToken({ id: existingUser.id });

    return res.json({
        status: 'success',
        data: {
            userId: existingUser.id,
            token
        }
    });
})

export default router;