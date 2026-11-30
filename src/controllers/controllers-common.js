export const handleServerError = (error, res) => {
    console.log(error);
        res.status(500).json({
            ok: false,
            msg: "Server error."
    });
};