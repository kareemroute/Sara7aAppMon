import joi from "joi";
import { generalFields } from "../../Middlewares/validation.middlewre.js";
import { logoutEnum } from "../../Utils/token/token.utils.js";
import { fileValidation } from "../../Utils/multer/local.multer.js";

export const shareProfileValdation = {
  params: joi.object({
    userId: generalFields.id.required(),
  }),
};

export const updateProfileValidation = {
  body: joi.object({
    firstName: generalFields.firstName,
    lastName: generalFields.lastName,
    phone: generalFields.phone,
    gender: generalFields.gender,
  }),
};

export const freezeAccountValidation = {
  params: joi.object({
    userId: generalFields.id,
  }),
};

export const restoreAccountValdation = {
  params: joi.object({
    userId: generalFields.id.required(),
  }),
};

export const hardDeletedAccountValidation = {
  params: joi.object({
    userId: generalFields.id.required(),
  }),
};

export const updatePasswordValidation = {
  body: joi.object({
    flag: joi
      .string()
      .valid(...Object.values(logoutEnum))
      .default(logoutEnum.stayLoggedIn),
    oldPassword: generalFields.password.required(),
    password: generalFields.password.not(joi.ref("oldPassword")).required(),
    confirmPassword: generalFields.confirmPassword,
  }),
};

export const profileImageValidation = {
  file: joi
    .object({
      fieldname: generalFields.file.fieldname.valid("image").required(),
      originalname: generalFields.file.originalname.required(),
      mimetype: generalFields.file.mimetype
        .valid(...fileValidation.images)
        .required(),
      size: generalFields.file.size.max(5 * 1024 * 1024).required(), // 5MB
      path: generalFields.file.path.required(),
      filename: generalFields.file.filename.required(),
      destination: generalFields.file.destination.required(),
      encoding: generalFields.file.encoding,
      finalPath: generalFields.file.finalPath.required(),
    })
    .required(),
};

export const coverImagesValidation = {
  files: joi
    .array()
    .items(
      joi
        .object({
          fieldname: generalFields.file.fieldname.valid("image").required(),
          originalname: generalFields.file.originalname.required(),
          mimetype: generalFields.file.mimetype
            .valid(...fileValidation.images)
            .required(),
          size: generalFields.file.size.max(5 * 1024 * 1024).required(), // 5MB
          path: generalFields.file.path.required(),
          filename: generalFields.file.filename.required(),
          destination: generalFields.file.destination.required(),
          encoding: generalFields.file.encoding,
          finalPath: generalFields.file.finalPath.required(),
        })
        .required()
    )
    .min(0)
    .max(5)
    .required(),
};
