import  { useState } from 'react'
import AddUser from '../UserList/AddUser'

const Navbar = () => {
  const [showForm,setShowForm] = useState(false)

  const formhandler = () =>{
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
  }

  return (
    <div className='border-b  p-5 flex justify-between items-center'>
        <h2 className='text-xl font-bold'>CRUD-APP</h2>
        <button
        onClick={formhandler}
        className='px-4 py-2 bg-[#C4B5FD] text-black tracking-widest active:scale-95 hover:bg-[#b2a0fd] cursor-pointer rounded text-sm'>+ Add User</button>
        
      {showForm && <AddUser Close={closeForm} />}  
      

    </div>
  )
}

export default Navbar