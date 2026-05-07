const { validateSchema } = helper();
const { User, Session } = model();

const create = async (req, res, next) => {
    let input = req.body;
    try {
        let _id = req.user._id;
        let startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        let session = await Session.findOne({ user: _id, createdAt: { $gte: startOfDay }, status: { $ne: "incomplete" } }).sort({ createdAt: -1 });
        if (session && session.status === "paused") session = await Session.findByIdAndUpdate(session._id, { status: "active" }, { returnDocument: "after" });
        if (!session) session = await Session.create({ user: _id, start: new Date() });

        return res.status(201).json({ success: true, message: "Session created successfully", data: session });

    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    let input = req.body;
    let required_params = ["duration", "status"];
    try {

        let validate = validateSchema(required_params, input);
        if (validate.error) return res.status(400).json({ success: false, message: validate.message });

        if (!["paused", "complete"].includes(input.status)) return res.status(400).json({ success: false, message: "Invalid status" });

        let _id = req.user._id;
        input.duration = Number(input.duration);

        let startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        let session = await Session.findOne({ user: _id, createdAt: { $gte: startOfDay }, status: { $ne: "incomplete" } }).sort({ createdAt: -1 });
        if (!session) return res.status(400).json({ success: false, message: "Session not found" });

        if (session && session.status === "complete") return res.status(400).json({ success: false, message: "Session already completed" });
        if (session && session.status !== "active") return res.status(400).json({ success: false, message: "Update active session only" });

        if (input.status === "complete") {
            if (input.duration < 60) return res.status(400).json({ success: false, message: "Session cannot be completed before reaching the required duration" });
            input.end = new Date();
        }
        session = await Session.findByIdAndUpdate(session._id, input, { returnDocument: "after" });

        return res.status(200).json({ success: true, message: "Session updated successfully", data: session });

    } catch (error) {
        next(error);
    }
};

const user = async (req, res, next) => {

    let { id } = req.params;
    let { page, limit } = req.query;
    page = Number(page) || 1;
    limit = Number(limit) || 3;
    let skip = (page - 1) * limit;

    try {
        let sessions = await Session.find({ user: id }).skip(skip).limit(limit).sort({ createdAt: -1 }).lean();
        return res.status(200).json({ success: true, message: "User sesions fetched successfully", data: sessions });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    create,
    update,
    user
};