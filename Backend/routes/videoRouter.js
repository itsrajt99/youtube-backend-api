import express from 'express';
import { checkAuth } from '../middleware/authMiddleware.js';
import { deleteVideo, getMyVideo, getVideoByCategory, getVideoById, getVideos, getVieoByTags, likeVideo, unlikeVideo, updateVideo, uploadVideo } from '../controllers/videoControllers.js';
const videoRouter = express.Router();


videoRouter.post("/upload",checkAuth,uploadVideo);
videoRouter.post("/update/:id",checkAuth,updateVideo)
videoRouter.post("/delete-video",deleteVideo);
videoRouter.post("/getVideos",checkAuth,getVideos);
videoRouter.post("/getMyVideos",checkAuth,getMyVideo);
videoRouter.post("/category/:category",getVideoByCategory);
videoRouter.post("/like-video",checkAuth,likeVideo);
videoRouter.post("/unlike-video",checkAuth,unlikeVideo);
videoRouter.post("/:id",checkAuth,getVideoById);

export default videoRouter;