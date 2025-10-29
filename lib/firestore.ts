'use client';
import { db } from './firebase';
import {
  collection, query, where, getDocs, addDoc, updateDoc, doc, deleteDoc,
} from 'firebase/firestore';

export async function listByOrg<T>(col: string, orgId: string) {
  const q = query(collection(db, col), where('orgId', '==', orgId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as T[];
}

export async function listByOrgBranch<T>(col: string, orgId: string, branchId: string) {
  const q = query(collection(db, col),
    where('orgId', '==', orgId),
    where('branchId', '==', branchId)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as T[];
}

export const addItem = (col: string, data: any) => addDoc(collection(db, col), data);
export const updateItem = (col: string, id: string, data: any) => updateDoc(doc(db, col, id), data);
export const removeItem = (col: string, id: string) => deleteDoc(doc(db, col, id));