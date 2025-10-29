// functions/src/setPlatformRole.ts
import * as admin from "firebase-admin";
import {onCall, HttpsError} from "firebase-functions/v2/https";

admin.initializeApp();

interface SetPlatformRoleRequest {
  uid: string;
  platformRole: "super-admin" | "support" | null;
}

export const setPlatformRole = onCall<SetPlatformRoleRequest>(
  async (request) => {
    const {auth, data} = request;
    if (
      !auth?.token?.platformRole ||
      auth.token.platformRole !== "super-admin"
    ) {
      throw new HttpsError("permission-denied", "Not allowed");
    }
    const {uid, platformRole} = data; // "super-admin" | "support" | null
    await admin
      .auth()
      .setCustomUserClaims(uid, platformRole ? {platformRole} : {});
    return {ok: true};
  }
);
