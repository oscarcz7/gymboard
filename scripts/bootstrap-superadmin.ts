// scripts/bootstrap-superadmin.ts
import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import fs from 'node:fs';

// Carga de la service account (asegúrate de tener ./serviceAccount.json en la raíz del repo)
const sa = JSON.parse(fs.readFileSync('./serviceAccount.json', 'utf8'));
initializeApp({ credential: cert(sa) });

// Variables (puedes sobreescribirlas por env)
const SUPERADMIN_EMAIL = process.env.SUPERADMIN_EMAIL ?? 'ocatota@gmail.com';
const SUPERADMIN_PASSWORD = process.env.SUPERADMIN_PASSWORD ?? 'Password1234';
const ORG_ID = process.env.SUPERADMIN_ORG_ID ?? 'ORG_PLATFORM';
const BRANCH_IDS: string[] = []; // superadmin no requiere branches
const TENANT_ID = process.env.SUPERADMIN_TENANT_ID ?? ORG_ID; // usa ORG_ID por defecto

async function ensureSuperAdmin() {
  const auth = getAuth();
  const db = getFirestore();

  // 1) Buscar o crear usuario
  let user;
  try {
    user = await auth.getUserByEmail(SUPERADMIN_EMAIL);
  } catch {
    user = await auth.createUser({
      email: SUPERADMIN_EMAIL,
      password: SUPERADMIN_PASSWORD,
      displayName: 'Platform Super Admin',
      emailVerified: true,
    });
  }

  // Claims remain the source of global authorization; Firestore membership aligns with multi-tenant reads
  // 2) Claims
  await auth.setCustomUserClaims(user.uid, {
    role: 'super-admin',
    orgId: ORG_ID,
    branchIds: BRANCH_IDS,
  });

  // 3) Documento en Firestore (para lista/gestión)
  await db.collection('users').doc(user.uid).set(
    {
      email: SUPERADMIN_EMAIL,
      role: 'super-admin',
      orgId: ORG_ID,
      branchIds: BRANCH_IDS,
      createdAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  // 4) Asegurar tenant base (idempotente)
  const tenantRef = db.collection('tenants').doc(TENANT_ID);
  await tenantRef.set(
    {
      name: 'Platform', // cambia si deseas nombrar la organización
      plan: 'enterprise',
      status: 'active',
      createdAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  // 5) Vincular membership del superadmin en el tenant
  const membershipRef = tenantRef.collection('memberships').doc(user.uid);
  await membershipRef.set(
    {
      role: 'super-admin',
      status: 'active',
      createdAt: FieldValue.serverTimestamp(),
      userRef: db.doc(`users/${user.uid}`),
    },
    { merge: true }
  );

  console.log('✅ Superadmin listo:', SUPERADMIN_EMAIL, 'uid:', user.uid, '→ tenant:', TENANT_ID);
}

ensureSuperAdmin().catch((e) => {
  console.error(e);
  process.exit(1);
});