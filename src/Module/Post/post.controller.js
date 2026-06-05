const {
  createPost,
  deletePost,
  getPostsWithDetails,
  getPostsWithCommentCount,
} = require("./post.services");

// POST /posts
const addPost = async (req, res) => {
  try {
    const result = await createPost(req.body);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// DELETE /posts/:postId  — userId sent as query param or body
const removePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.body.userId || req.query.userId;
    const result = await deletePost(postId, userId);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET /posts/details
const postsDetails = async (req, res) => {
  try {
    const result = await getPostsWithDetails();
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET /posts/comment-count
const commentCount = async (req, res) => {
  try {
    const result = await getPostsWithCommentCount();
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { addPost, removePost, postsDetails, commentCount };
