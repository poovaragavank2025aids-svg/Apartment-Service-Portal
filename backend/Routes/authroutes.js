const express = require("express")
const router = express.Router();

const {registerAdmin,loginAdmin} = require("../controller/authcontroller")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")

router.post("/register",registerAdmin);

router.post("/login", loginAdmin);


