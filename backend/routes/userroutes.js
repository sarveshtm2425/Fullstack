const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getUser} = require("../controller/usercontroller")

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

module.exports = router;