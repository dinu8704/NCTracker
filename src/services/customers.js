import { db } from "./firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";

// Fetch all users
export const getCustomers = async () => {
  const usersCollection = collection(db, "ksnp_users");
  const snapshot = await getDocs(usersCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Add new customers
export const addCustomer = async (data) => {
  try {
    const docRef = await addDoc(collection(db, "ksnp_users"), data);
    return docRef.id;
  } catch (e) {
    console.error("Error adding document:", e);
    return 0;
  }
};