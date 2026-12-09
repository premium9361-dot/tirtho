import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  generateReferenceId,
  type CallbackRequestInput,
  type CallbackRequestRecord,
  type CallbackRequestStatus,
  type SupportRequestInput,
  type SupportRequestRecord,
  type SupportRequestStatus,
} from '../utils/supportLogic';
import type { PlatformName } from '../data/platforms';

function toDate(value: unknown): Date {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  if (value instanceof Date) {
    return value;
  }
  return new Date();
}

export async function submitSupportRequest(input: SupportRequestInput): Promise<string> {
  const requestId = generateReferenceId('VT');
  const collectionPath = 'support_requests';

  try {
    const docRef = doc(db, collectionPath, requestId);
    await setDoc(docRef, {
      requestId,
      fullName: input.fullName.trim(),
      contactNumber: input.contactNumber.trim(),
      country: input.country.trim(),
      platform: input.platform.trim() as PlatformName,
      problemCategory: input.problemCategory.trim(),
      problemDescription: input.problemDescription.trim(),
      preferredContactMethod: input.preferredContactMethod || 'WhatsApp',
      status: 'New',
      internalNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return requestId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${collectionPath}/${requestId}`);
  }
}

export async function submitCallbackRequest(input: CallbackRequestInput): Promise<string> {
  const callbackId = generateReferenceId('CB');
  const collectionPath = 'callback_requests';

  try {
    const docRef = doc(db, collectionPath, callbackId);
    await setDoc(docRef, {
      callbackId,
      name: input.name.trim(),
      contactNumber: input.contactNumber.trim(),
      preferredTime: input.preferredTime.trim(),
      shortMessage: input.shortMessage.trim(),
      status: 'New',
      internalNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return callbackId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${collectionPath}/${callbackId}`);
  }
}

export async function fetchSupportRequestsForAdmin(): Promise<SupportRequestRecord[]> {
  const collectionPath = 'support_requests';
  try {
    const q = query(
      collection(db, collectionPath),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((snap) => {
      const data = snap.data();
      return {
        id: snap.id,
        requestId: String(data.requestId ?? snap.id),
        fullName: String(data.fullName ?? ''),
        email: data.email ? String(data.email) : undefined,
        contactNumber: String(data.contactNumber ?? ''),
        country: String(data.country ?? ''),
        platform: String(data.platform ?? 'Instagram'),
        problemCategory: String(data.problemCategory ?? ''),
        problemDescription: String(data.problemDescription ?? ''),
        preferredContactMethod: data.preferredContactMethod ?? 'WhatsApp',
        status: (data.status as SupportRequestStatus) ?? 'New',
        internalNotes: String(data.internalNotes ?? ''),
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionPath);
  }
}

export async function updateSupportRequestAdmin(
  requestId: string,
  updates: {
    status: SupportRequestStatus;
    internalNotes: string;
  }
): Promise<void> {
  const path = `support_requests/${requestId}`;
  try {
    const docRef = doc(db, 'support_requests', requestId);
    await updateDoc(docRef, {
      status: updates.status,
      internalNotes: updates.internalNotes.slice(0, 4000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteSupportRequestAdmin(requestId: string): Promise<void> {
  const path = `support_requests/${requestId}`;
  try {
    await deleteDoc(doc(db, 'support_requests', requestId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchCallbackRequestsForAdmin(): Promise<CallbackRequestRecord[]> {
  const collectionPath = 'callback_requests';
  try {
    const q = query(
      collection(db, collectionPath),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((snap) => {
      const data = snap.data();
      return {
        id: snap.id,
        callbackId: String(data.callbackId ?? snap.id),
        name: String(data.name ?? ''),
        contactNumber: String(data.contactNumber ?? ''),
        preferredTime: String(data.preferredTime ?? ''),
        shortMessage: String(data.shortMessage ?? ''),
        status: (data.status as CallbackRequestStatus) ?? 'New',
        internalNotes: String(data.internalNotes ?? ''),
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionPath);
  }
}

export async function updateCallbackRequestAdmin(
  callbackId: string,
  updates: {
    status: CallbackRequestStatus;
    internalNotes: string;
  }
): Promise<void> {
  const path = `callback_requests/${callbackId}`;
  try {
    const docRef = doc(db, 'callback_requests', callbackId);
    await updateDoc(docRef, {
      status: updates.status,
      internalNotes: updates.internalNotes.slice(0, 2000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCallbackRequestAdmin(callbackId: string): Promise<void> {
  const path = `callback_requests/${callbackId}`;
  try {
    await deleteDoc(doc(db, 'callback_requests', callbackId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function verifyAdminRecord(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}
