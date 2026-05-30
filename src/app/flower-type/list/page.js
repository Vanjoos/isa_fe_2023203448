"use client";
import { useEffect, useState } from "react";
import { get, del, patch } from "@/core/httpClient";
import DataTable from "react-data-table-component";
import {
  Button,
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Row,
  Col,
} from "reactstrap";
import { CiEdit, CiTrash } from "react-icons/ci";
import { useForm } from "react-hook-form";
import { useAuth } from "@/contexts/authContext";

export default function FlowerTypeList() {
  const [flowerTypes, setFlowerTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const { state: authState } = useAuth();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await get("/flower-type/get-all");
      setFlowerTypes(res.data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      try {
        await del(`/flower-type/delete-by-id/${id}`);
        fetchData();
      } catch (e) {
        alert("Delete failed");
      }
    }
  };

  const columns = [
    { name: "ID", selector: (row) => row.id, sortable: true },
    { name: "Name", selector: (row) => row.name, sortable: true },
    ...(authState.role === "EMPLOYEE"
      ? [
          {
            name: "Options",
            cell: (row) => (
              <>
                <Button
                  className="btn btn-light me-1"
                  onClick={() => setEditRow(row)}
                >
                  <CiEdit />
                </Button>
                <Button
                  className="btn btn-light"
                  onClick={() => handleDelete(row.id)}
                >
                  <CiTrash />
                </Button>
              </>
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <h3 className="mb-4">Flower Type List</h3>
      {loading ? (
        <Spinner color="danger" />
      ) : (
        <DataTable
          data={flowerTypes}
          columns={columns}
          striped
          highlightOnHover
          pagination
        />
      )}
      {editRow && (
        <EditFlowerTypeDialog
          flowerType={editRow}
          onClose={() => {
            setEditRow(null);
            fetchData();
          }}
        />
      )}
    </>
  );
}

function EditFlowerTypeDialog({ flowerType, onClose }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({ mode: "onSubmit" });

  useEffect(() => {
    setValue("name", flowerType.name);
  }, [flowerType]);

  return (
    <Modal isOpen toggle={onClose}>
      <ModalHeader toggle={onClose}>Update Flower Type</ModalHeader>
      <ModalBody>
        <Row className="mb-3">
          <Col md={6}>
            <input
              type="text"
              className="form-control"
              placeholder="Name"
              {...register("name", { required: "Required" })}
            />
            {errors?.name && (
              <span className="text-danger">{errors.name.message}</span>
            )}
          </Col>
        </Row>
      </ModalBody>
      <ModalFooter>
        <Button
          className="btn btn-success"
          onClick={handleSubmit(async (data) => {
            try {
              await patch(`/flower-type/update-by-id/${flowerType.id}`, data);
              onClose();
            } catch (error) {
              alert(
                "Failed to update flower type. " +
                  (error.response?.data?.message || error.message),
              );
            }
          })}
        >
          Submit
        </Button>
        <Button color="secondary" onClick={onClose}>
          Cancel
        </Button>
      </ModalFooter>
    </Modal>
  );
}
