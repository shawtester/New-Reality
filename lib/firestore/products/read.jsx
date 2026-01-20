"use client";

import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

export function useProperties() {
  const { data, error } = useSWRSubscription(
    ["properties"],
    ([path], { next }) => {
      const q = query(
        collection(db, path),
        orderBy("timestampCreate", "desc")
      );

      const unsub = onSnapshot(
        q,
        (snapshot) =>
          next(
            null,
            snapshot.docs.length === 0
              ? []
              : snapshot.docs.map((doc) => ({
                  id: doc.id,
                  ...doc.data(),
                }))
          ),
        (err) => next(err, null)
      );

      return () => unsub();
    }
  );

  return {
    data,
    error: error?.message,
    isLoading: data === undefined,
  };
}
