import express from 'express';
import { checkAuth } from '../middleware/authMiddleware.js';
import { deleteComment, newComment, updateComment } from '../controllers/commentController.js';
const commentRouter = express.Router();

commentRouter.post("/new-comment",checkAuth,newComment);
commentRouter.post("/delete-comment/:commentId",checkAuth,deleteComment);
commentRouter.post("/updateComment/:commentId",checkAuth,updateComment);



export default commentRouter