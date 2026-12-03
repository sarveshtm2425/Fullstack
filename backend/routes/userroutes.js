const express = require("express");
const router = express.Router();

const { getUser, getuserbyId } = require("../controller/usercontroller");
const authmiddleware = require("../middleware/authmiddle");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getUser
);

router.get("/getuserbyif",
    authmiddleware,
    getuserbyId
);

module.exports = router;