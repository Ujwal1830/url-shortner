import express from 'express';
import { shortenPostRequestBodySchema } from '../validation/request.validation.js';
import { nanoid } from 'nanoid';
import { ensureAuthenticated } from '../middlewares/auth.middleware.js';
import { createUrl, deleteUrlByIdAndUserId, getUrlByShortUrl, getUrlsByUserId } from '../services/url.service.js';

const router = express.Router();

router.post('/shorten', ensureAuthenticated, async (req, res) => {

    const validationResult = await shortenPostRequestBodySchema.safeParseAsync(req.body);
    if (validationResult.error) return res.status(400).json({ error: validationResult.error });

    const { longUrl, shortUrl } = validationResult.data;
    const _shortUrl = shortUrl ?? nanoid(6);
    const result = await createUrl(_shortUrl, longUrl, req.user.id);

    return res.status(201).json({ id: result.id, shortUrl: result.shortUrl, longUrl: result.longUrl });
})

router.get('/urls', ensureAuthenticated, async (req, res) => {
    const result = await getUrlsByUserId(req.user.id);
    return res.status(200).json({
        urls: result
    });
})

router.delete('/:urlid', ensureAuthenticated, async (req, res) => {
    const { urlid } = req.params;
    if (!urlid) return res.status(400).json({ error: 'ID is required' });

    const result = await deleteUrlByIdAndUserId(urlid, req.user.id);

    if (!result) return res.status(404).json({ error: 'URL not found' });

    return res.status(200).json({
        status: 'success',
        deleted: true
    });
});

router.get('/:shortUrl', async (req, res) => {
    const { shortUrl } = req.params;
    if (!shortUrl) return res.status(400).json({ error: 'Short URL is required' });

    const result = await getUrlByShortUrl(shortUrl);

    if (!result) return res.status(404).json({ error: 'Invalid short URL' });

    return res.redirect(result.longUrl);
})


export default router;