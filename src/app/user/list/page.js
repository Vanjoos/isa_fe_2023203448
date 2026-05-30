"use client";
import useListData from "@/hooks/useListData";
import DataTable from "react-data-table-component";
import { useEffect, useState } from "react";
import { Button, Row, Spinner } from "reactstrap";
import { CiEdit, CiTrash } from "react-icons/ci";
import { useListActions } from "@/contexts/listActionContext";
import listAction from "@/core/listAction";
import AllUserDialogs from "@/elements/User/AllUserDialogs";
import { del } from "@/core/httpClient";
import { useAuth } from "@/contexts/authContext";

const getTableColumns = (role) => {
  const columns = [
    {
      name: "First Name",
      selector: (row) => `${row.firstName}`,
      sortable: false,
    },
    {
      name: "Last Name",
      selector: (row) => `${row.lastName}`,
      sortable: false,
    },
    {
      name: "Email",
      selector: (row) => `${row.email}`,
      sortable: false,
    },
  ];

  if (role === "EMPLOYEE") {
    columns.push({
      name: "Options",
      cell: (row) => {
        const { dispatch } = useListActions();

        const handleDelete = async () => {
          if (confirm("Are you sure you want to delete this user?")) {
            try {
              await del(`/user/delete-by-id/${row.id}`);
              dispatch({ type: listAction.RELOAD, payload: true });
            } catch (error) {
              alert("Failed to delete user.");
            }
          }
        };

        return (
          <>
            <Button
              className="btn btn-light mb-1 me-1"
              variant="outline-light"
              onClick={() => {
                dispatch({ type: listAction.UPDATE, payload: row });
              }}
            >
              <CiEdit />
            </Button>
            <Button
              className="btn btn-light mb-1"
              variant="outline-light"
              onClick={handleDelete}
            >
              <CiTrash />
            </Button>
          </>
        );
      },
      sortable: false,
    });
  }

  return columns;
};

export default function UserList() {
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const { state: listState, dispatch } = useListActions();
  const { state: authState } = useAuth();

  const tableColumns = getTableColumns(authState.role);

  const { getData, loading, data } = useListData(
    `user/get-page-list?pageNumber=${pageNumber - 1}&pageSize=${pageSize}`,
  );

  useEffect(() => {
    getData(
      `user/get-page-list?pageNumber=${pageNumber - 1}&pageSize=${pageSize}`,
    );
  }, [pageSize, pageNumber]);

  useEffect(() => {
    if (listState.reload) {
      getData(
        `user/get-page-list?pageNumber=${pageNumber - 1}&pageSize=${pageSize}`,
      ).then(() => {
        dispatch({ type: listAction.RESET });
      });
    }
  }, [listState]);

  const handlePageChange = async (page) => {
    setPageNumber(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    setPageNumber(page);
    setPageSize(newPerPage);
  };

  return (
    <>
      <h3 className="mb-4">User List</h3>
      {data != null && (
        <DataTable
          data={data.users}
          columns={tableColumns}
          striped={true}
          noHeader={true}
          pagination
          paginationServer
          progressPending={loading}
          paginationTotalRows={data.totalElements}
          onChangePage={handlePageChange}
          onChangeRowsPerPage={handlePerRowsChange}
          progressComponent={<Spinner color="danger">Loading...</Spinner>}
          highlightOnHover
        />
      )}
      <AllUserDialogs />
    </>
  );
}
