const Issue = require("../models/Issue");

exports.createIssue = async (req, res) => {
  const issue = await Issue.create({
    title: req.body.title,
    description: req.body.description,
    createdBy: req.user.userId
  });
  res.json(issue);
};

exports.getMyIssues = async (req, res) => {
  const issues = await Issue.find({ createdBy: req.user.userId });
  res.json(issues);
};

exports.getAllIssues = async (req, res) => {
  const issues = await Issue.find().populate("createdBy", "name email");
  res.json(issues);
};

exports.updateStatus = async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  const flow = ["OPEN", "IN_PROGRESS", "RESOLVED"];

  if (flow.indexOf(req.body.status) !== flow.indexOf(issue.status) + 1)
    return res.status(400).json({ error: "Invalid status transition" });

  issue.status = req.body.status;
  await issue.save();
  res.json(issue);
};
