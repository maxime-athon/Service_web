const { body, validationResult } = require('express-validator');

const offreValidator = [
    body('title')
    .isString()
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("Please enter your title"),

    body('description')
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Please enter a description"),

    body('company')
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Please enter a company"),

    body('mode')
    .isIn(['Remote', 'Presence'])
    .notEmpty()
    .withMessage("Please select a mode"),

    body('location')
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Please enter a location"),

    body('contrat')
    .isIn(['CDI', 'CDD', 'Stage', 'Freelance', 'Alternance'])
    .notEmpty()
    .withMessage("Please select a contrat"),


    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, message: errors.array()[0].msg });
        }
        next();
    }
];

module.exports = offreValidator;
