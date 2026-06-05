const {
  bulkCreateComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails,
} = require("./comment.services");

// POST /comments
const bulkCreate = async (req, res) => {
  try {
    const result = await bulkCreateComments(req.body.comments);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// PATCH /comments/:commentId
const update = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;
    const result = await updateComment(commentId, userId, content);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// POST /comments/find-or-create
const findOrCreate = async (req, res) => {
  try {
    const result = await findOrCreateComment(req.body);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET /comments/search?word=...
const search = async (req, res) => {
  try {
    const result = await searchComments(req.query.word);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET /comments/newest/:postId
const newest = async (req, res) => {
  try {
    const result = await getNewestComments(req.params.postId);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET /comments/details/:id
const details = async (req, res) => {
  try {
    const result = await getCommentDetails(req.params.id);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { bulkCreate, update, findOrCreate, search, newest, details };
