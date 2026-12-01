const express = require("express")
const router = express.Router();

const {registerUser, getUsers, loginUser} = require("../controller/usercontroller")

router.post("/register",registerUser);
router.post("/login",loginUser)
router.get("/getusers",getUsers)
module.exports = router