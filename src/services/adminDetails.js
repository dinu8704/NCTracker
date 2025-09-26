// src/services/firestoreService.js
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

// Fetch all users (example)
export const getUsers = async () => {
  const usersCollection = collection(db, "login");
  const snapshot = await getDocs(usersCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
