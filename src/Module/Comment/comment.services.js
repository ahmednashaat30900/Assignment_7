const Comment = require("../../Database/comment.model");
const User = require("../../Database/user.model");
const Post = require("../../Database/post.model");
const { Op } = require("sequelize");

// ── 1. Bulk create comments ───────────────────────────────────────────────────
const bulkCreateComments = async (comments) => {
  await Comment.bulkCreate(comments);
  return { status: 201, data: { messaeg: "comments created." } };
};

// ── 2. Update comment content (only owner) ────────────────────────────────────
const updateComment = async (commentId, userId, content) => {
  const comment = await Comment.findByPk(commentId);
  if (!comment) return { status: 404, data: { message: "comment not found." } };
  if (comment.userId !== Number(userId)) {
    return {
      status: 403,
      data: { message: "You are not authorized to update this comment." },
    };
  }
  comment.content = content;
  await comment.save();
  return { status: 200, data: { message: "Comment updated." } };
};

// ── 3. findOrCreate comment ───────────────────────────────────────────────────
const findOrCreateComment = async ({ postId, userId, content }) => {
  const [comment, created] = await Comment.findOrCreate({
    where: { postId, userId, content },
    defaults: { postId, userId, content },
  });
  return { status: 200, data: { comment, created } };
};

// ── 4. Search comments by word (findAndCountAll) ──────────────────────────────
const searchComments = async (word) => {
  const result = await Comment.findAndCountAll({
    where: {
      content: { [Op.like]: `%${word}%` },
    },
  });
  if (result.count === 0) {
    return { status: 404, data: { message: "no comments found." } };
  }
  return { status: 200, data: { count: result.count, comments: result.rows } };
};

// ── 5. Get 3 most recent comments for a post ──────────────────────────────────
const getNewestComments = async (postId) => {
  const comments = await Comment.findAll({
    where: { postId },
    order: [["createdAt", "DESC"]],
    limit: 3,
    attributes: ["id", "content", "createdAt"],
  });
  return { status: 200, data: comments };
};

// ── 6. Get comment by PK with User and Post info ──────────────────────────────
const getCommentDetails = async (id) => {
  const comment = await Comment.findByPk(id, {
    include: [
      { model: User, attributes: ["id", "name", "email"] },
      { model: Post, attributes: ["id", "title", "content"] },
    ],
  });
  if (!comment) return { status: 404, data: { message: "no comment found" } };
  return { status: 200, data: comment };
};

module.exports = {
  bulkCreateComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails,
};
