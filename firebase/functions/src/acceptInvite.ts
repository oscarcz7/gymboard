// functions/src/acceptInvite.ts
import {onCall, HttpsError} from "firebase-functions/v2/https";
import {initializeApp} from "firebase-admin/app";
import {getFirestore, FieldValue} from "firebase-admin/firestore";

initializeApp();

interface AcceptInviteData {
  tenantId: string;
  inviteId: string;
}

export const acceptInvite = onCall<AcceptInviteData>(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "login required");

  const {tenantId, inviteId} = request.data;
  const uid = request.auth.uid;

  const db = getFirestore();
  const inviteRef = db.doc(`tenants/${tenantId}/invitations/${inviteId}`);
  const snap = await inviteRef.get();

  if (!snap.exists) throw new HttpsError("not-found", "Invite not found");

  const invite = snap.data()!;
  if (invite.status !== "pending") {
    throw new HttpsError("failed-precondition", "Invite not pending");
  }

  const membershipRef = db.doc(`tenants/${tenantId}/memberships/${uid}`);
  await membershipRef.set(
    {
      role: invite.role, // "admin" | "manager" | ...
      status: "active",
      createdAt: FieldValue.serverTimestamp(),
    },
    {merge: true}
  );

  await inviteRef.update({
    status: "accepted",
    acceptedBy: uid,
    acceptedAt: FieldValue.serverTimestamp(),
  });

  return {ok: true};
});
