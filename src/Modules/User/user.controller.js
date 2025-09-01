import { Router } from "express";
import * as userService from "./user.service.js";
import {
  authentication,
  authorization,
  tokenTypeEnum,
} from "../../Middlewares/authentication.middleware.js";
import { endPoints } from "./user.authorization.js";
import { validation } from "../../Middlewares/validation.middlewre.js";
import {
  coverImagesValidation,
  freezeAccountValidation,
  hardDeletedAccountValidation,
  profileImageValidation,
  restoreAccountValdation,
  shareProfileValdation,
  updatePasswordValidation,
  updateProfileValidation,
} from "./user.validation.js";
import {
  fileValidation,
  localFileUpload,
} from "../../Utils/multer/local.multer.js";
import { cloudFileUpload } from "../../Utils/multer/cloud.multer.js";
const router = Router();

router.get(
  "/getProfile", // in
  authentication({ tokenType: tokenTypeEnum.access }),
  authorization({ accessRoles: endPoints.getProfile }),
  userService.getSingleUser
);

router.get(
  "/share-profile/:userId",
  validation(shareProfileValdation),
  userService.shareProfile
);

router.patch(
  "/update-profile",
  validation(updateProfileValidation),
  authentication({ tokenType: tokenTypeEnum.access }),
  authorization({ accessRoles: endPoints.updateProfile }),
  userService.updateProfile
);

router.delete(
  "{/:userId}/freeze-account",
  validation(freezeAccountValidation),
  authentication({ tokenType: tokenTypeEnum.access }),
  authorization({ accessRoles: endPoints.freezeAccount }),
  userService.freezeAccount
);
router.patch(
  "/:userId/restore-account",
  validation(restoreAccountValdation),
  authentication({ tokenType: tokenTypeEnum.access }),
  authorization({ accessRoles: endPoints.restoreAccount }),
  userService.restoreAccount
);

router.delete(
  "/:userId/hard-delete",
  validation(hardDeletedAccountValidation),
  authentication({ tokenType: tokenTypeEnum.access }),
  authorization({ accessRoles: endPoints.hardDeletedAccount }),
  userService.hardDeletedAccount
);

router.patch(
  "/update-password",
  validation(updatePasswordValidation),
  authentication({ tokenType: tokenTypeEnum.access }),
  authorization({ accessRoles: endPoints.updatePassword }),
  userService.updatePassword
);

router.patch(
  "/profile-image",
  authentication({ tokenType: tokenTypeEnum.access }),
  // localFileUpload({
  //   customPath: "Users",
  //   validation: [...fileValidation.images],
  // }).single("image"),
  // validation(profileImageValidation),
  cloudFileUpload({ validation: [...fileValidation.images] }).single("image"),
  userService.ProfileImage
);

// coverImages
router.patch(
  "/cover-images",
  authentication({ tokenType: tokenTypeEnum.access }),
  // localFileUpload({
  //   customPath: "Users",
  //   validation: [...fileValidation.images],
  // }).array("images", 5),
  // validation(coverImagesValidation),
  cloudFileUpload({ validation: [...fileValidation.images] }).array("images"),

  userService.coverImages
);

export default router;
