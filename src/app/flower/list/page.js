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

export default function FlowerList() {
  const [flowers, setFlowers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const { state: authState } = useAuth();

  const fetchFlowers = async () => {
    setLoading(true);
    try {
      const res = await get("/flower/get-flower-list");
      setFlowers(res.data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFlowers();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      try {
        await del(`/flower/delete-by-id/${id}`);
        fetchFlowers();
      } catch (e) {
        alert("Delete failed");
      }
    }
  };

  const columns = [
    { name: "Flower Name", selector: (row) => row.flowerName, sortable: true },
    { name: "Price", selector: (row) => row.price, sortable: true },
    {
      name: "Flower Type",
      selector: (row) => row.flowerTypeName || "",
      sortable: false,
    },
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
      <h3 className="mb-4">Flower List</h3>
      {loading ? (
        <Spinner color="danger" />
      ) : (
        <DataTable
          data={flowers}
          columns={columns}
          striped
          highlightOnHover
          pagination
        />
      )}
      {editRow && (
        <EditFlowerDialog
          flower={editRow}
          onClose={() => {
            setEditRow(null);
            fetchFlowers();
          }}
        />
      )}
    </>
  );
}

function EditFlowerDialog({ flower, onClose }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({ mode: "onSubmit" });
  const [flowerTypes, setFlowerTypes] = useState([]);

  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const res = await get("/flower-type/get-all");
        setFlowerTypes(res.data);
      } catch (e) {}
    };
    fetchTypes();
    setValue("flowerName", flower.flowerName);
    setValue("price", flower.price);
    setValue("flowerTypeId", flower.flowerTypeId);
  }, [flower]);

  return (
    <Modal isOpen toggle={onClose}>
      <ModalHeader toggle={onClose}>Update Flower</ModalHeader>
      <ModalBody>
        <Row className="mb-3">
          <Col md={6}>
            <input
              type="text"
              className="form-control"
              placeholder="Flower Name"
              {...register("flowerName", { required: "Required" })}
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
              {...register("price", { required: "Required" })}
            />
            {errors?.price && (
              <span className="text-danger">{errors.price.message}</span>
            )}
          </Col>
        </Row>
        <Row className="mb-3">
          <Col md={6}>
            <select className="form-control" {...register("flowerTypeId")}>
              <option value="">Select Type</option>
              {flowerTypes.map((ft) => (
                <option key={ft.id} value={ft.id}>
                  {ft.name} ({ft.color})
                </option>
              ))}
            </select>
          </Col>
        </Row>
      </ModalBody>
      <ModalFooter>
        <Button
          className="btn btn-success"
          onClick={handleSubmit(async (data) => {
            try {
              data.price = parseFloat(data.price);
              data.flowerTypeId = data.flowerTypeId
                ? parseInt(data.flowerTypeId)
                : null;
              await patch(`/flower/update-by-id/${flower.id}`, data);
              onClose();
            } catch (error) {
              alert(
                "Failed to update flower. " +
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
