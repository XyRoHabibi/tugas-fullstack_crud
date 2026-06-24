import React from "react";
import { Button, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Hapus from "./Hapus";
import axios from "axios";

function ListData({ rows, getData }) {
  const navigasi = useNavigate();

  async function hapus(id) {
    await axios.delete(`http://localhost:3001/artikel/${id}`).then((response) => {
      getData();
      return response;
    });
  }

  return (
    <>
      <div>
        <Table striped hover bordered>
          <thead>
            <tr>
              <th>JUDUL</th>
              <th>ISI</th>
              <th>PENULIS</th>
              <th>AKSI</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.judul}</td>
                <td>{row.isi}</td>
                <td>{row.penulis}</td>
                <td>
                  <Button
                    className="me-1"
                    onClick={() => navigasi(`/admin/edit/${row.id}`)}
                    variant="success"
                  >
                    Edit
                  </Button>
                  <Hapus hapus={hapus} id={row.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </>
  );
}

export default ListData;
