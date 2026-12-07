
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controller/authcontroller");

const {
    getusers,
    getuserdata,
    updateuserprofile
} = require("../controller/usercontroller");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerUser);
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

router.patch("/updateuserprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)

module.exports = router;
