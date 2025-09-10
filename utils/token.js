import jwt from 'jsonwebtoken';
import { userTokenSchema } from '../validation/token.validation.js';

const JWT_SECRET = process.env.JWT_SECRET;

export async function createUserToken(payload) {
    const validationResult = userTokenSchema.safeParse(payload);
    if (validationResult.error) throw new Error(validationResult.error.message);

    const payloadValidatedData = validationResult.data;

    const token = jwt.sign(payloadValidatedData, JWT_SECRET, { expiresIn: '1d' })
    return token;
}

export async function validateUserToken(token) {
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const validationResult = userTokenSchema.safeParse(decoded);
        if (validationResult.error) throw new Error(validationResult.error.message);

        return { payload: validationResult.data };
    } catch (error) {
        throw new Error('Invalid token');
    }
}