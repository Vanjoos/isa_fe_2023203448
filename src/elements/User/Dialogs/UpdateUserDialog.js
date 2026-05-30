import {
  Button,
  Col,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
} from "reactstrap";
import { useListActions } from "@/contexts/listActionContext";
import listAction from "@/core/listAction";
import { useForm } from "react-hook-form";
import { patch } from "@/core/httpClient";
import { useEffect } from "react";

export const UpdateUserDialog = ({ isOpen }) => {
  const { state, dispatch } = useListActions();

  const toggle = () => dispatch({ type: listAction.RESET });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    mode: "onSubmit",
    defaultValues: state.row,
  });

  useEffect(() => {
    setValue("firstName", state.row.firstName);
    setValue("lastName", state.row.lastName);
    setValue("email", state.row.email);
    setValue("id", state.row.id);
    setValue("password", "");
    setValue("roleId", state.row.roleId);
  }, [state]);

  return (
    <Modal isOpen={isOpen} toggle={toggle}>
      <ModalHeader toggle={toggle}>Update User</ModalHeader>
      <ModalBody>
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
              placeholder="New Password (optional)"
              {...register("password")}
            />
          </Col>
        </Row>
        <Row className="mb-3">
          <Col md={6}>
            <input
              type="number"
              className="form-control"
              placeholder="Role ID"
              {...register("roleId")}
            />
          </Col>
        </Row>
      </ModalBody>
      <ModalFooter>
        <Button
          className="btn btn-success"
          type="button"
          onClick={() => {
            handleSubmit(async (data) => {
              try {
                const email = state.row.email;
                // Don't send password if empty (backend validator rejects empty string)
                if (!data.password) {
                  delete data.password;
                }
                if (data.roleId) {
                  data.roleId = parseInt(data.roleId);
                }
                await patch(`/user/update-by-email/${email}`, data);
                dispatch({ type: listAction.RELOAD, payload: true });
              } catch (error) {
                alert(
                  "Failed to update user. " +
                    (error.response?.data?.message || error.message),
                );
              }
            })();
          }}
        >
          Submit
        </Button>
        <Button color="secondary" onClick={toggle}>
          Cancel
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default UpdateUserDialog;
