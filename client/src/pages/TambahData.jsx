import React, { useState } from 'react'
import { Button,Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
function TambahData() {
    const navigasi=useNavigate()
    const[form,setForm]=useState({
        judul:"",
        isi:"",
        penulis:""
    })
    function handleChange(e){
        const{name,value}=e.target
        setForm((prev)=>{
            return {...prev,[name]:value}
        })
    }
    async function handleSubmit(e){
        e.preventDefault()
        await axios.post('http://localhost:3001/artikel',form).then((response)=>{
            navigasi('/admin')
        })
        
    }
  return (
    <>
    <div className='my-2'>
        <Button onClick={()=>navigasi('/admin')} variant='secondary'>Kembali</Button>
    </div>
    <Form className='mb-5' onSubmit={handleSubmit}>
        <Form.Label>Judul</Form.Label>
        <Form.Control type='text' name='judul' value={form.judul} onChange={handleChange}/>
        <Form.Label>isi</Form.Label>
        <Form.Control type='text' as='textarea' name='isi' value={form.isi} onChange={handleChange}/>
        <Form.Label>penulis</Form.Label>
        <Form.Control type='text' name='penulis' value={form.penulis} onChange={handleChange}/>
        <div className='mt-2'>
            <Button type='submit' variant='primary' className='mx-1'>Simpan</Button>
            <Button variant='warning'>Batal</Button>
        </div>
    </Form>
    </>
  )
}

export default TambahData