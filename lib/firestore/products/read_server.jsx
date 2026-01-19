import { db } from "@/lib/firebase";
import { collection, doc, getDoc, getDocs, orderBy, query, where } from "firebase/firestore";

// ✅ Named export
export const getProductById = async (id) => {
  const snap = await getDoc(doc(db, "products", id));
  if (snap.exists()) return { id: snap.id, ...snap.data() };
  return null;
};

export const getProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), orderBy("timestampCreate", "desc"))
  );
  return list.docs.map((snap) => ({ id: snap.id, ...snap.data() }));
};

export const getFeaturedProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), where("isFeatured", "==", true))
  );
  return list.docs.map((snap) => ({ id: snap.id, ...snap.data() }));
};

export const getProductsByCategory = async ({ categoryId }) => {
  const list = await getDocs(
    query(
      collection(db, "products"),
      where("categoryId", "==", categoryId),
      orderBy("timestampCreate", "desc")
    )
  );
  return list.docs.map((snap) => ({ id: snap.id, ...snap.data() }));
};

