const Post = require("../../Database/post.model");
const User = require("../../Database/user.model");
const Comment = require("../../Database/comment.model");
const { Op, fn, col } = require("sequelize");

// Define associations (only once, called from main.js)
const defineAssociations = () => {
  User.hasMany(Post, { foreignKey: "userId" });
  Post.belongsTo(User, { foreignKey: "userId" });
  Post.hasMany(Comment, { foreignKey: "postId" });
  Comment.belongsTo(Post, { foreignKey: "postId" });
  User.hasMany(Comment, { foreignKey: "userId" });
  Comment.belongsTo(User, { foreignKey: "userId" });
};

// ── 1. Create new post (new instance + save) ──────────────────────────────────
const createPost = async (postData) => {
  const post = new Post(postData);
  await post.save();
  return { status: 201, data: { message: "Post created successfully." } };
};

// ── 2. Delete post by id (only owner can delete) ─────────────────────────────
const deletePost = async (postId, userId) => {
  const post = await Post.findByPk(postId);
  if (!post) return { status: 404, data: { message: "Post not found." } };
  if (post.userId !== Number(userId)) {
    return {
      status: 403,
      data: { message: "You are not authorized to delete this post." },
    };
  }
  await post.destroy(); // soft delete because paranoid: true
  return { status: 200, data: { message: "Post deleted." } };
};

// ── 3. Get all posts with user and comments (selected fields) ─────────────────
const getPostsWithDetails = async () => {
  const posts = await Post.findAll({
    attributes: ["id", "title"],
    include: [
      {
        model: User,
        attributes: ["id", "name"],
      },
      {
        model: Comment,
        attributes: ["id", "content"],
      },
    ],
  });
  return { status: 200, data: posts };
};

// ── 4. Get all posts with comment count ───────────────────────────────────────
const getPostsWithCommentCount = async () => {
  const posts = await Post.findAll({
    attributes: [
      "id",
      "title",
      [fn("COUNT", col("Comments.id")), "commentCount"],
    ],
    include: [
      {
        model: Comment,
        attributes: [],
      },
    ],
    group: ["Post.id"],
  });
  return { status: 200, data: posts };
};

module.exports = {
  defineAssociations,
  createPost,
  deletePost,
  getPostsWithDetails,
  getPostsWithCommentCount,
};
