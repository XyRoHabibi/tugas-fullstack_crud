import React, { useEffect, useState } from 'react'
import ListData from '../components/ListData'
import axios from 'axios'
import { Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
function Admin() {
  const navigasi=useNavigate()
    const[rows,setRows]=useState([])
    async function getData(){
        await axios.get('http://localhost:3001/artikel').then((response)=>{
          setRows(response.data)
        })     
    }
    useEffect(()=>{
      getData()
    },[])
  return (
    <>
    <div className='mt-2'>
      <Button className='my-2' onClick={()=>navigasi('/admin/tambah')}>Tambah Data</Button>
    <ListData getData={getData} rows={rows}/>
    </div>
    </>
  )
}

export default Admin