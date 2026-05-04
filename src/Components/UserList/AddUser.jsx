import  { useState } from 'react'
import { useUserStore } from '../../store/UserStore'



const AddUser = ({Close}) => {

    const addUser = useUserStore((state) => state.addUser)



    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [age, setAge] = useState("")
    const [role,setRole] = useState('Viewer')
    
  

   
    const submitHandler = (e) => {
        e.preventDefault()

        console.log('submitted', { name, email, age, role })
       addUser({ name, email, age: Number(age), role }) 
        Close()

        setName('')
        setAge('')
        setEmail('')
        setRole('')

        

    }

  return (
    <div className='flex justify-center items-center bg-[rgba(0,0,0,0.5)] absolute top-0 left-0 h-full w-full'>

    <div className='bg-[#1A1D27] p-5 relative w-[30%] h-[65%] border rounded-xl  border-[#2d334f] ' >
        <h1 className='text-lg font-semibold tracking-widest'>Add New User </h1>

     <form
     onSubmit={submitHandler}
     
     className=' p-6 flex flex-col gap-2 rounded' >
        <label className='text-[#64748B] text-sm tracking-widest'>Full Name</label>
        <input
        required
        value={name}
        onChange={(e) => {
            setName(e.target.value)
        }}
        className='bg-[#12141E] text-sm tracking-widest px-3 py-2 text-md rounded shadow'
        type="text" placeholder='eg. Afzan Iftikhar' />
        <label className='text-[#64748B] text-sm tracking-widest'>Email</label>
        <input
        required
        value={email}
        onChange={(e) => {
            setEmail(e.target.value)
        }}
        className='bg-[#12141E] px-3 py-2 text-md rounded shadow'
        type="email" placeholder='eg. Afzan@gmail.com' />
        <label className='text-[#64748B] text-sm tracking-widest'>Age</label>
        <input 
        required
        value={age}
        onChange={(e)=>{
            setAge(e.target.value)
        }}
        className='bg-[#12141E] px-3 py-2 text-md rounded shadow'
        type="number" placeholder='eg.28' />
        <label className='text-[#64748B] text-sm tracking-widest'>Role</label>
        <select
        className='bg-[#12141E] text-sm tracking-widest px-3 py-2 text-md rounded shadow'
        required
        value={role}
        onChange={(e) => {
            setRole(e.target.value)
        }}
        >
            <option className=''>Viewer</option>
            <option className=''>Admin</option>
            <option className=''>Editor</option>
        </select>

    <div className='absolute bottom-5 right-4 flex gap-5 '>
        <button
        type='button'
        onClick={() => {
            Close()
        }}
        className='px-3 py-2 border border-[#64748B] text-[#64748B] rounded cursor-pointer active:scale-95 tracking-widest text-sm'>Cancel</button>
        <button
        type='submit'
        className='px-3 py-2 border bg-[#C4B5FD] border-[#C4B5FD] text-black rounded cursor-pointer active:scale-95 tracking-widest text-sm'>Add User</button>
    </div>

     </form>
    </div>

    
    </div>
  )
}

export default AddUser