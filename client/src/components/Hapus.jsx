import React from 'react'
import { Button } from 'react-bootstrap'

function Hapus({hapus,id}) {
    function hapusData(){
        hapus(id)
    }
  return (
    <>
    <Button variant='danger' onClick={hapusData}>Hapus</Button>
    </>
  )
}

export default Hapus