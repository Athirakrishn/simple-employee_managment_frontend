import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AddEdit from './AddEdit'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { faEdit } from '@fortawesome/free-regular-svg-icons'

function Home() {
  return (
    <div>
<Header/>   
<div className="container" >
  <h1 className="text-center my-5 ">
  EMPLOYEES
  </h1>
  <button className='float-end bg-'> <AddEdit/> </button>
  <table className="table table-stripped my-5">
    <thead>
      <tr >
      <th className='text-light'>No</th>
      <th className='text-light'>Name</th>
      <th className='text-light'>Email</th>
      <th className='text-light'>Salary</th>
      <th className='text-light'>Designation</th>
      <th className='text-light'>----</th>
     </tr>
    </thead>
    <tbody>
      <tr>
        <th className=' '>1</th>
        <th className=' '>a</th>
        <th className=' '>hj</th>
        <th className=' '>567</th>
        <th className=' '>jjh</th>
        <th className=' '>
          <AddEdit/>
          <button className='btn text-danger'> <FontAwesomeIcon icon={faTrash}/> </button>
          <button className='btn text-primary'> <FontAwesomeIcon icon={faEdit}/> </button>
        </th>
      </tr>
    </tbody>
  </table>
</div>




<Footer/>
    </div>
  )
}

export default Home