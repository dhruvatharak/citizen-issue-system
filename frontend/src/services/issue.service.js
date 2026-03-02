import { db } from "./firebase";
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  doc, 
  updateDoc, 
  serverTimestamp 
} from "firebase/firestore";

const COLLECTION_NAME = "issues";

// 1. Report a new issue
export const reportIssue = async (issueData, userId) => {
  try {
    await addDoc(collection(db, COLLECTION_NAME), {
      ...issueData,
      userId,
      status: "PENDING", // Default status
      createdAt: new Date().toISOString(),
      timestamp: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error reporting issue:", error);
    throw error;
  }
};

// 2. Subscribe to issues (Real-time updates)
export const subscribeToIssues = (callback) => {
  const q = query(collection(db, COLLECTION_NAME), orderBy("timestamp", "desc"));
  return onSnapshot(q, (snapshot) => {
    const issues = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(issues);
  });
};

// 3. Update issue status (Admin only functionality)
export const updateIssueStatus = async (issueId, newStatus) => {
  const issueRef = doc(db, COLLECTION_NAME, issueId);
  try {
    await updateDoc(issueRef, { status: newStatus });
  } catch (error) {
    console.error("Error updating status:", error);
    throw error;
  }
};