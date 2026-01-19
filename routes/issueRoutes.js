const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { isEmployee, isAdmin } = require("../middleware/roleMiddleware");
const controller = require("../controllers/issueController");

router.post("/", auth, isEmployee, controller.createIssue);
router.get("/my", auth, isEmployee, controller.getMyIssues);
router.get("/", auth, isAdmin, controller.getAllIssues);
router.put("/:id/status", auth, isAdmin, controller.updateStatus);

module.exports = router;
