import axios from 'axios';
import { Button, Form } from 'react-bootstrap';
import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditData() {
  const navigasi = useNavigate();
  const [form, setForm] = useState({});
  const param = useParams();

  const ambilData = useCallback(async () => {
    await axios.get(`http://localhost:3001/artikel/${param.id}`).then((response) => {
      setForm(response.data);
    });
  }, [param.id]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => {
      return { ...prev, [name]: value };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await axios.put(`http://localhost:3001/artikel/${param.id}`, form).then(() => {
      navigasi('/admin');
    });
  }

  useEffect(() => {
    ambilData();
  }, [ambilData]);

  return (
    <>
      <div className='my-2'>
        <Button onClick={() => navigasi('/admin')} variant='secondary'>Kembali</Button>
      </div>
      <Form className='mb-5' onSubmit={handleSubmit}>
        <Form.Label>Judul</Form.Label>
        <Form.Control
          type='text'
          name='judul'
          value={form.judul || ''}
          onChange={handleChange}
        />
        <Form.Label>Isi</Form.Label>
        <Form.Control
          type='text'
          as='textarea'
          name='isi'
          value={form.isi || ''}
          onChange={handleChange}
        />
        <Form.Label>Penulis</Form.Label>
        <Form.Control
          type='text'
          name='penulis'
          value={form.penulis || ''}
          onChange={handleChange}
        />
        <div className='mt-2'>
          <Button type='submit' variant='primary' className='mx-1'>Simpan</Button>
          <Button variant='warning'>Batal</Button>
        </div>
      </Form>
    </>
  );
}

export default EditData;
