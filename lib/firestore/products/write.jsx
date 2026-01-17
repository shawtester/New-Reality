import { db } from "@/lib/firebase";
import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
} from "firebase/firestore";

/* ================= CREATE ================= */
export const createNewProperty = async ({ data }) => {
  if (!data?.title) throw new Error("Project name is required");
  if (!data?.location) throw new Error("Location is required");
  // ❌ categoryId validation REMOVED

  const newId = doc(collection(db, "ids")).id;

  await setDoc(doc(db, `properties/${newId}`), {
    id: newId,

    /* ===== BASIC ===== */
    title: data.title,
    slug: data.slug || "",
    location: data.location,
    address: data.address || "",

    /* ===== CATEGORY / TYPE (OPTIONAL) ===== */
    categoryId: data.categoryId || "",
    propertyType: data.propertyType || "",

    /* ===== PROJECT TAG ===== */
    projectTag: data.projectTag || "normal", // new_launch | trending | featured

    /* ===== DETAILS ===== */
    developerName: data.developerName || "",
    reraNumber: data.reraNumber || "",

    /* ===== PRICE ===== */
    minPrice: data.minPrice || 0,
    maxPrice: data.maxPrice || 0,
    areaSqft: data.areaSqft || 0,

    /* ===== CONFIG ===== */
    configurations: data.configurations || [],

    /* ===== CONTENT ===== */
    overviewDescription: data.overviewDescription || "",

    /* ===== AMENITIES / GALLERY ===== */
    amenities: data.amenities || [],
    gallery: data.gallery || [],

    /* ===== FLAGS ===== */
    isActive: true,

    timestampCreate: Timestamp.now(),
  });
};

/* ================= UPDATE ================= */
export const updateProperty = async ({ data }) => {
  if (!data?.id) throw new Error("Property ID is required");

  await setDoc(
    doc(db, `properties/${data.id}`),
    {
      ...data,
      timestampUpdate: Timestamp.now(),
    },
    { merge: true }
  );
};

/* ================= DELETE ================= */
export const deleteProperty = async ({ id }) => {
  if (!id) throw new Error("Property ID is required");

  await deleteDoc(doc(db, `properties/${id}`));
};
