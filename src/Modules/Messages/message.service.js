import * as dbService from "../../DB/dbService.js";
import { UserModel } from "../../DB/Models/user.model.js";
import { clouninaryConfig } from "../../Utils/multer/cloudinary.js";
import { MessageModel } from "../../DB/Models/message.model.js";
import { successResponse } from "../../Utils/successResponse.utils.js";

export const sendMessages = async (req, res, next) => {
  const { recieverId } = req.params;
  const { content } = req.body;

  if (
    !(await dbService.findOne({
      model: UserModel,
      filter: {
        _id: recieverId,
        deletedAt: { $exists: false },
        confirmEmail: { $exists: true },
      },
    }))
  )
    return next(new Error("Ivalid Recipent Account", { cause: 404 }));

  // req.files
  const attachments = [];
  if (req.files) {
    for (const file of req.files) {
      const { secure_url, public_id } =
        await clouninaryConfig().uploader.upload(file.path, {
          folder: `Sara7aApp/Messages/${recieverId}`,
        });
      attachments.push({ secure_url, public_id });
    }
  }

  const message = await dbService.create({
    model: MessageModel,
    data: [
      {
        content,
        attachments,
        recieverId,
        senderId: req.user?._id,
      },
    ], // req.user
  });

  return successResponse({
    res,
    statusCode: 201,
    message: "Message Sent Successfully",
    data: { message },
  });
};

export const getMessages = async (req, res, next) => {
  const { userId } = req.params;
  const messages = await dbService.find({
    model: MessageModel,
    filter: {
      recieverId: userId,
    },
    populate: [{ path: "recieverId", select: "email gender -_id" }],
  });
  return successResponse({
    res,
    statusCode: 201,
    message: "Message Sent Successfully",
    data: { messages },
  });
};
