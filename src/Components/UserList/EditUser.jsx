import { useState } from 'react'
import { useUserStore } from '../../store/UserStore'

const EditUser = ({ user, Close }) => {

    const editUser = useUserStore((state) => state.editUser)

    const [form, setForm] = useState({
        name: user.name,
        email: user.email,
        age: user.age,
        role: user.role,
    })

    const handleChange = (e) => {
        setForm(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        editUser({ ...form, id: user.id, age: Number(form.age) })
        Close()
    }

    return (
        <div className='flex justify-center items-center bg-[rgba(0,0,0,0.5)] absolute top-0 left-0 h-full w-full'>
            <div className='bg-[#1A1D27] p-5 relative w-[30%] h-[65%] border rounded-xl border-[#2d334f]'>
                <h1 className='text-lg font-semibold tracking-widest'>Update User</h1>

                <form onSubmit={handleSubmit} className='p-6 flex flex-col gap-2 rounded'>
                    <label className='text-[#64748B] text-sm tracking-widest'>Full Name</label>
                    <input
                        name='name'
                        required
                        value={form.name}
                        onChange={handleChange}
                        className='bg-[#12141E] text-sm tracking-widest px-3 py-2 rounded shadow'
                        type="text"
                        placeholder='eg. Afzan Iftikhar'
                    />
                    <label className='text-[#64748B] text-sm tracking-widest'>Email</label>
                    <input
                        name='email'
                        required
                        value={form.email}
                        onChange={handleChange}
                        className='bg-[#12141E] px-3 py-2 rounded shadow'
                        type="email"
                        placeholder='eg. Afzan@gmail.com'
                    />
                    <label className='text-[#64748B] text-sm tracking-widest'>Age</label>
                    <input
                        name='age'
                        required
                        value={form.age}
                        onChange={handleChange}
                        className='bg-[#12141E] px-3 py-2 rounded shadow'
                        type="number"
                        placeholder='eg. 28'
                    />
                    <label className='text-[#64748B] text-sm tracking-widest'>Role</label>
                    <select
                        name='role'
                        required
                        value={form.role}
                        onChange={handleChange}
                        className='bg-[#12141E] text-sm tracking-widest px-3 py-2 rounded shadow'
                    >
                        <option>Viewer</option>
                        <option>Admin</option>
                        <option>Editor</option>
                    </select>

                    <div className='absolute bottom-5 right-4 flex gap-5'>
                        <button
                            type='button'
                            onClick={Close}
                            className='px-3 py-2 border border-[#64748B] text-[#64748B] rounded cursor-pointer active:scale-95 tracking-widest text-sm'>
                            Cancel
                        </button>
                        <button
                            type='submit'
                            className='px-3 py-2 border bg-[#C4B5FD] border-[#C4B5FD] text-black rounded cursor-pointer active:scale-95 tracking-widest text-sm'>
                            Update User
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditUser