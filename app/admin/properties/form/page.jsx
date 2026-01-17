"use client";

import { useState } from "react";
import BasicDetails from "./components/BasicDetails";
import Description from "./components/Description";
import { Button } from "@nextui-org/react";
import toast from "react-hot-toast";
 
import {createNewProperty,updateProperty} from '../../../../lib/firestore/products/write'
 

import { useRouter, useSearchParams } from "next/navigation";

export default function Page() {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const handleData = (key, value) => {
    setData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      if (id) {
        await updateProperty({ data: { ...data, id } });
        toast.success("Property updated successfully");
      } else {
        await createNewProperty({ data });
        toast.success("Property created successfully");
      }
      router.push("/admin/properties");
    } catch (error) {
      toast.error(error.message);
    }
    setIsLoading(false);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
      className="flex flex-col gap-5 p-5"
    >
      <div className="flex justify-between items-center">
        <h1 className="font-semibold text-lg">
          {id ? "Update Property" : "Create Property"}
        </h1>
        <Button type="submit" isLoading={isLoading}>
          {id ? "Update" : "Create"}
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-5">
        <BasicDetails data={data} handleData={handleData} />
        <Description data={data} handleData={handleData} />
      </div>
    </form>
  );
}
