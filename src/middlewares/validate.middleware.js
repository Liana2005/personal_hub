function validateMiddleware (schema) {
    return (req, res) => {
        const { error } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }
    
    };
}
   module.exports = validateMiddleware;