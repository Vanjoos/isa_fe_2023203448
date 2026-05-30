"use client";
import { useForm } from "react-hook-form";
import { Button, Col, Row } from "reactstrap";
import { post } from "@/core/httpClient";

export default function FlowerTypeCreate() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: "onSubmit" });

  const onSubmit = async (data) => {
    try {
      await post("/flower-type/create", data);
      alert("Flower type created successfully!");
      reset();
    } catch (error) {
      alert(
        "Failed to create flower type. " +
          (error.response?.data?.message || ""),
      );
    }
  };

  return (
    <>
      <h3 className="mb-4">Create Flower Type</h3>
      <Row className="mb-3">
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="Name"
            {...register("name", {
              required: "Name is required!",
            })}
          />
          {errors?.name && (
            <span className="text-danger">{errors.name.message}</span>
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
