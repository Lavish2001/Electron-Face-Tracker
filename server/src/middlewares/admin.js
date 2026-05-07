const { verifyJWT } = helper();
const { User } = model();

module.exports = async (req, res, next) => {
    let { authorization } = req.headers;
    try {
        if (authorization && authorization.startsWith("Bearer")) {
            let token = authorization.split(" ")[1];
            if (token) {
                let { _id } = await verifyJWT(token);
                let user = await User.findById(_id);
                if(user && user.admin) {
                    req.admin = user;
                    return next();
                }
            }
        };
        return res.status(401).json({ success: false, message: "Invalid token" })
    } catch (error) {
        console.log(error);
        next(error);
    }
};