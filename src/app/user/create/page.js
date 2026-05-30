"use client";
import { useForm } from "react-hook-form";
import { Button, Col, Row } from "reactstrap";
import { post } from "@/core/httpClient";

export default function UserCreate() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: "onSubmit" });

  const onSubmit = async (data) => {
    try {
      data.roleId = parseInt(data.roleId);
      await post("/user/create-user", data);
      alert("User created successfully!");
      reset();
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        JSON.stringify(error.response?.data) ||
        error.message;
      alert("Failed to create user. " + msg);
    }
  };

  return (
    <>
      <h3 className="mb-4">Create User</h3>
      <Row className="mb-3">
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="First Name"
            {...register("firstName", {
              required: "First Name is required!",
              maxLength: 50,
              minLength: 3,
            })}
          />
          {errors?.firstName && (
            <span className="text-danger">{errors.firstName.message}</span>
          )}
        </Col>
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="Last Name"
            {...register("lastName", {
              required: "Last Name is required!",
              maxLength: 50,
              minLength: 3,
            })}
          />
          {errors?.lastName && (
            <span className="text-danger">{errors.lastName.message}</span>
          )}
        </Col>
      </Row>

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
        <Col md={6}>
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            {...register("password", {
              required: "Password is required!",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
              pattern: {
                value:
                  /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
                message:
                  "Password must contain letters, numbers, and a special character (@$!%*#?&)",
              },
            })}
          />
          {errors?.password && (
            <span className="text-danger">{errors.password.message}</span>
          )}
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <input
            type="number"
            className="form-control"
            placeholder="Role ID"
            {...register("roleId", {
              required: "Role ID is required!",
            })}
          />
          {errors?.roleId && (
            <span className="text-danger">{errors.roleId.message}</span>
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
