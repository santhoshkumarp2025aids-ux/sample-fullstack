
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controller/authcontroller");


const {
    getusers,
    getuserbyId,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/usercontroller");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");


router.post("/register", registerUser);
router.post("/login", loginUser);


router.get(
    "/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

router.get(
    "/getuserbyid",
    authmiddleware,
    getuserbyId
);

router.patch(
    "/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);


router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;
