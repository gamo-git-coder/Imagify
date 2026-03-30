import jwt from 'jsonwebtoken'

const userAuth = async (req, res, next) => {
    const token = req.headers.token || req.query.token;

    if (!token) {
        return res.json({ success: false, message: 'Not Authorized. Login Again' })
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        // if (!req.body) req.body = {};   // ✅ FIX HERE

        if (tokenDecode.id) {
            req.userId = tokenDecode.id;
        } else {
            return res.json({ success: false, message: 'Not Authorized. Login Again' })
        }

        next();

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export default userAuth;