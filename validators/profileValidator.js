const { body, validationResult } = require('express-validator');

const profileValidator = [
    body('firstName')
    .isString()
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("Please enter your first name"),


    body('lastName')
    .isString()
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("Please enter your last name"),


    body('dateOfBirth')
    .isDate()
    .notEmpty()
    .withMessage("Please enter your date of birth"),

    body('gender')
    .isIn(['male', 'female'])
    .notEmpty()
    .withMessage("Please select your gender"),

    body('phone')
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Please enter your phone number"),

    body('about')
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Please enter your about"),

    body('address')
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Please enter your address"),

    body('type')
    .isIn(['entreprise', 'particulier'])
    .notEmpty()
    .withMessage("Please select your type"),

    body('website')
    .isURL()
    .notEmpty()
    .withMessage("Please enter your website"),

    body('socialMedias')
    .isArray()
    .notEmpty()
    .withMessage("Please enter your social media"),

    body('educations')
    .isArray()
    .notEmpty()
    .withMessage("Please enter your educations"),


    body('skills')
    .isArray()
    .notEmpty()
    .withMessage("Please enter your skills"),

    body('languages')
    .isArray()
    .notEmpty()
    .withMessage("Please enter your languages"),


    body('hobbies')
    .isArray()
    .notEmpty()
    .withMessage("Please enter your hobbies"),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array()[0].msg });
        }
        next();
    }
];


module.exports = profileValidator;