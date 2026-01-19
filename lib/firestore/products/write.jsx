import { db, storage } from "@/lib/firebase";
import { collection, deleteDoc, doc, setDoc, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export const createNewProperty = async ({ data }) => {
  if (!data?.title) throw new Error("Project name is required");
  if (!data?.location) throw new Error("Location is required");

  const newId = doc(collection(db, "ids")).id;

  let imageURL = "";

  if (data.image) {
    const storageRef = ref(storage, `properties/${newId}`);
    await uploadBytes(storageRef, data.image);
    imageURL = await getDownloadURL(storageRef);
  }

  await setDoc(doc(db, `properties/${newId}`), {
    id: newId,
    title: data.title,
    slug: data.slug || "",
    location: data.location,
    developer: data.developer || "",
    areaRange: data.areaRange || "",
    reraNumber: data.reraNumber || "",
    lastUpdated: data.lastUpdated || "",
    configurations: data.configurations || [],
    priceRange: data.priceRange || "",
    image: imageURL,

    overview: {
      title: data.overview?.title || "",
      subtitle: data.overview?.subtitle || "",
      description: data.overview?.description || "",
    },

    floorPlans: data.floorPlans || [],
    amenities: data.amenities || [],
    locationPoints: data.locationPoints || [],
    faq: data.faq || [],
    disclaimer: data.disclaimer || "",
    gallery: data.gallery || [],

    isActive: true,
    timestampCreate: Timestamp.now(),
  });
};

export const updateProperty = async ({ data }) => {
  await setDoc(
    doc(db, `properties/${data.id}`),
    { ...data, timestampUpdate: Timestamp.now() },
    { merge: true }
  );
};

export const deleteProperty = async ({ id }) => {
  await deleteDoc(doc(db, `properties/${id}`));
};
