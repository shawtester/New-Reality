"use client";

import { useProperties } from "@/lib/firestore/products/read";
import { Button, CircularProgress } from "@nextui-org/react";
import { Edit2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ListView() {
  const [pageLimit, setPageLimit] = useState(10);
  const [lastSnapDocList, setLastSnapDocList] = useState([]);

  useEffect(() => {
    setLastSnapDocList([]);
  }, [pageLimit]);

  const { data, isLoading, error, lastSnapDoc } = useProperties({
    pageLimit,
    lastSnapDoc:
      lastSnapDocList.length === 0
        ? null
        : lastSnapDocList[lastSnapDocList.length - 1],
  });

  const handleNext = () => {
    if (lastSnapDoc) {
      setLastSnapDocList((prev) => [...prev, lastSnapDoc]);
    }
  };

  const handlePrev = () => {
    setLastSnapDocList((prev) => prev.slice(0, -1));
  };

  if (isLoading) return <CircularProgress />;
  if (error) return <div>{error}</div>;

  return (
    <div className="bg-white p-5 rounded-xl">
      <table className="w-full border-separate border-spacing-y-2">
        <thead>
          <tr>
            <th>SN</th>
            <th>Title</th>
            <th>Location</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data?.map((item, index) => (
            <Row
              key={item.id}
              item={item}
              index={index + lastSnapDocList.length * pageLimit}
            />
          ))}
        </tbody>
      </table>

      <div className="flex justify-between mt-4">
        <Button
          size="sm"
          variant="bordered"
          isDisabled={lastSnapDocList.length === 0}
          onClick={handlePrev}
        >
          Previous
        </Button>

        <Button
          size="sm"
          variant="bordered"
          isDisabled={!lastSnapDoc}
          onClick={handleNext}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

/* 👇👇👇 Row COMPONENT MUST BE HERE 👇👇👇 */

function Row({ item, index }) {
  const router = useRouter();

  return (
    <tr className="bg-gray-50">
      <td className="px-3 py-2 text-center">{index + 1}</td>

      <td className="px-3 py-2">{item?.title}</td>

      <td className="px-3 py-2">{item?.location}</td>

      <td className="px-3 py-2">
        ₹ {item?.minPrice} – ₹ {item?.maxPrice}
      </td>

      <td className="px-3 py-2">
        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded">
          {item?.status}
        </span>
      </td>

      <td className="px-3 py-2 text-center">
        <Button
          isIconOnly
          size="sm"
          onClick={() =>
            router.push(`/admin/properties/form?id=${item.id}`)
          }
        >
          <Edit2 size={14} />
        </Button>
      </td>
    </tr>
  );
}
