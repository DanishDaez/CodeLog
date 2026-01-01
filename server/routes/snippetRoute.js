const router = require("express").Router();
const {
  getSnippet,
  addSnippet,
  editSnippet,
  deleteSnippet,
} = require("../controller/snippetController");
const { createUser, login } = require("../controller/userController");
const { isUser } = require("../middlewares/authMiddleware");

router.get("/snippet", getSnippet);
router.post("/snippet", isUser, addSnippet);
router.put("/snippet/:id", isUser, editSnippet);
router.delete("/snippet/:id", isUser, deleteSnippet);

router.post("/signup", createUser);
router.post("/login", login);
module.exports = router;
