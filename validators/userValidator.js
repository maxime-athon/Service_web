const { body, validationResult } = require('express-validator');

const userRegisterValidator = [
    body('username')
    .isString()
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("Please enter your username")
    .isLength({ min: 5, max: 20}),

    body('email')
    .isEmail()
    .notEmpty()
    .withMessage("Please enter your email")
    .normalizeEmail(),

    body('password')
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Pleaser enter valid password")
    .isLength({ min: 8, max: 255 })
    .withMessage("Password must be at least 8 characters long"),

    body('role')
    .isIn(['superadmin', 'admin', 'employeur', 'candidat'])
    .withMessage("Please select your role")
    .optional(),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array()[0].msg });
        }
        next();
    }
];


const userLoginValidator = [
    body('email')
    .isEmail()
    .notEmpty()
    .withMessage("Please enter your email")
    .normalizeEmail(),

    body('password')
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Pleaser enter valid password")
    .isLength({ min: 8, max: 255 })
    .withMessage("Password must be at least 8 characters long"),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array()[0].msg });
        }
        next();
    }
];



module.exports = { userRegisterValidator, userLoginValidator };