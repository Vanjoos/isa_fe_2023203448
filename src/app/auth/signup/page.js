"use client";
import { useForm } from "react-hook-form";
import { Button, Col, Row } from "reactstrap";
import { post } from "@/core/httpClient";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onSubmit" });

  const onSubmit = async (data) => {
    try {
      await post("/auth/signup", data);
      alert("Registration successful! Please login.");
      router.push("/auth/login");
    } catch (error) {
      alert("Registration failed. " + (error.response?.data?.message || ""));
    }
  };

  return (
    <>
      <h3 className="mb-4">Sign Up</h3>
      <Row className="mb-3">
        <Col md={6}>
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            {...register("email", {
              required: "Email is required!",
            })}
          />
          {errors?.email && (
            <span className="text-danger">{errors.email.message}</span>
          )}
        </Col>
      </Row>
      <Row className="mb-3">
        <Col md={6}>
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            {...register("password", {
              required: "Password is required!",
            })}
          />
          {errors?.password && (
            <span className="text-danger">{errors.password.message}</span>
          )}
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <Button
            className="btn btn-primary"
            type="button"
            onClick={handleSubmit(onSubmit)}
          >
            Sign Up
          </Button>
        </Col>
      </Row>
    </>
  );
}
