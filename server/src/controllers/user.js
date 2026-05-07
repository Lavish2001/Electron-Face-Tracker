const { validateSchema, createJWT } = helper();
const { User } = model();

const signup = async (req, res, next) => {
    let input = req.body;
    let required_params = ["firstName", "lastName", "email", "password"];
    try {
        let validate = validateSchema(required_params, input);
        if (validate.error) return res.status(400).json({ success: false, message: validate.message });

        let user = await User.findOne({ email: input.email });
        if (user) return res.status(400).json({ success: false, message: "Email already exists" });

        user = await User.create(input);
        let token = await createJWT({ _id: user._id });

        return res.status(201).json({ success: true, message: "User created successfully", token });

    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    let input = req.body;
    let required_params = ["email", "password"];
    try {
        let validate = validateSchema(required_params, input);
        if (validate.error) return res.status(400).json({ success: false, message: validate.message });

        let user = await User.findOne({ email: input.email }).select("+password");
        if (!user) return res.status(400).json({ success: false, message: "Invalid email and password" });

        let validatePassword = await user.comparePassword(input.password);
        if (!validatePassword) return res.status(400).json({ success: false, message: "Invalid email and password" });

        let token = await createJWT({ _id: user._id });

        return res.status(200).json({ success: true, message: "User logged in successfully", token });

    } catch (error) {
        next(error);
    }
};

const me = async (req, res, next) => {
    try {
        return res.status(200).json({ success: true, message: "User data fetched successfully", data: req.user });
    } catch (error) {
        next(error);
    }
};

const all = async (req, res, next) => {

    let { page, limit } = req.query;
    page = Number(page) || 1;
    limit = Number(limit) || 3;
    let skip = (page - 1) * limit;

    try {
        let users = await User.find({ _id: { $ne: req.admin._id }}).skip(skip).limit(limit).sort( { createdAt: -1 });
        return res.status(200).json({ success: true, message: "All Users data fetched successfully", data: users });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    signup,
    login,
    me,
    all
};