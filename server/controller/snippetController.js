const snippetSchema = require("../models/snippetSchema");

module.exports.getSnippet = async (req, res) => {
  try {
    const data = await snippetSchema.find();
    res.json(data);
    console.log(data);
  } catch (err) {
    console.log(err);
  }
};

module.exports.addSnippet = async (req, res) => {
  try {
    const { title, snippet, category } = req.body;
    const userId = req.user._id;
    const newSnippet = await snippetSchema.create({
      title,
      snippet,
      category,
      owner: userId,
    });
    res.json({ message: newSnippet, success: true });
  } catch (err) {
    console.log(`Error: ${err}`);
  }
};

module.exports.editSnippet = async (req, res) => {
  try {
    const userId = req.user._id;
    const { title, snippet, category } = req.body;
    const { id } = req.params;

    const currSnippet = await snippetSchema.findOneAndUpdate(
      { _id: id, owner: userId },
      {
        title: title,
        snippet: snippet,
        category: category,
      },
      { new: true },
    );
    if (!currSnippet) {
      return res
        .status(404)
        .json({ message: "No snippet found or unauthorized" });
    }
    console.log("Updated:", currSnippet);
    res.json(currSnippet);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports.deleteSnippet = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;
    const snippet = await snippetSchema.findById({ _id: id });
    if (!snippet) {
      return res.status(404).json({ message: "NO snippet such found" });
    }
    if (snippet.owner.toString() != userId) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this snippet" });
    }
    await snippetSchema.findByIdAndDelete({ _id: id });
    res.json({ message: "Succesfully deleted", success: true });
    console.log(`Delete: ${snippet}`);
  } catch (err) {
    console.log(err);
  }
};
