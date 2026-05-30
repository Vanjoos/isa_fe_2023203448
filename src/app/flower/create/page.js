"use client";
import { useForm } from "react-hook-form";
import { Button, Col, Row } from "reactstrap";
import { post } from "@/core/httpClient";
import { useEffect, useState } from "react";
import { get } from "@/core/httpClient";

export default function FlowerCreate() {
  const [flowerTypes, setFlowerTypes] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: "onSubmit" });

  useEffect(() => {
    const fetchFlowerTypes = async () => {
      try {
        const res = await get("/flower-type/get-all");
        setFlowerTypes(res.data);
      } catch (e) {
        console.error(e);
      }
    };
    fetchFlowerTypes();
  }, []);

  const onSubmit = async (data) => {
    try {
      data.price = parseFloat(data.price);
      data.flowerTypeId = parseInt(data.flowerTypeId);
      await post("/flower/create", data);
      alert("Flower created successfully!");
      reset();
    } catch (error) {
      alert(
        "Failed to create flower. " + (error.response?.data?.message || ""),
      );
    }
  };

  return (
    <>
      <h3 className="mb-4">Create Flower</h3>
      <Row className="mb-3">
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="Flower Name"
            {...register("flowerName", {
              required: "Flower Name is required!",
            })}
          />
          {errors?.flowerName && (
            <span className="text-danger">{errors.flowerName.message}</span>
          )}
        </Col>
        <Col md={6}>
          <input
            type="number"
            step="0.01"
            className="form-control"
            placeholder="Price"
            {...register("price", {
              required: "Price is required!",
              min: { value: 0, message: "Price must be positive" },
            })}
          />
          {errors?.price && (
            <span className="text-danger">{errors.price.message}</span>
          )}
        </Col>
      </Row>
      <Row className="mb-3">
        <Col md={6}>
          <select
            className="form-control"
            {...register("flowerTypeId", {
              required: "Flower type is required!",
            })}
          >
            <option value="">Select Flower Type</option>
            {flowerTypes.map((ft) => (
              <option key={ft.id} value={ft.id}>
                {ft.name} ({ft.color})
              </option>
            ))}
          </select>
          {errors?.flowerTypeId && (
            <span className="text-danger">{errors.flowerTypeId.message}</span>
          )}
        </Col>
      </Row>
      <Row>
        <Col md="12">
          <Button
            className="btn btn-primary"
            type="button"
            onClick={handleSubmit(onSubmit)}
          >
            Submit
          </Button>
        </Col>
      </Row>
    </>
  );
}
