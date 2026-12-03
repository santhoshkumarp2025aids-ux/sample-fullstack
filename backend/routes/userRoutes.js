
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controller/authcontroller");

const {
    getusers,
    getuserdata
} = require("../controller/usercontroller");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

// ithu Register kku
router.post("/register", registerUser);

// ithu Login kku
router.post("/login", loginUser);


router.get(
    "/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);


router.get(
    "/getuserdata",
    authmiddleware,
    getuserdata
);

module.exports = router;
