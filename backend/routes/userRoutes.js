const express = require("express")
const router = express.Router();

const {
    registerUser,
    getUsers,
    loginUser,
    getusers,
    getuserdata} = require("../controller/usercontroller");
    
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register",registerUser);
router.post("/login",loginUser)

router.get("/getusers",authmiddleware,getusers)

router.get("/getuserdata",authmiddleware,getuserdata)

module.exports = router