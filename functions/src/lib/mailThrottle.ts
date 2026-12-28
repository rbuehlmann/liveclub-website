import { createHash } from "crypto";
import { Timestamp } from "firebase-admin/firestore";
import { db } from "../firebaseAdmin";

const MIN_INTERVAL_MS = 60_000;

// True if a mail for this key may be sent now. rateLimits/* has no rules
// entry, so clients can neither read nor write it.
export async function allowMail(kind: string, key: string): Promise<boolean> {
  const id = createHash("sha256").update(`${kind}:${key.toLowerCase()}`).digest("hex");
  const ref = db.collection("rateLimits").doc(id);
  return db.runTransaction(async (tx) => {
    const last = (await tx.get(ref)).data()?.lastSentAt as Timestamp | undefined;
    if (last && Date.now() - last.toMillis() < MIN_INTERVAL_MS) return false;
    tx.set(ref, { lastSentAt: Timestamp.now() });
    return true;
  });
}
