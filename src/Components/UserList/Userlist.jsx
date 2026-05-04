

import { useState } from 'react'
import { useUserStore } from '../../store/UserStore'
import UserlistHeader from './UserlistHeader'
import EditUser from './EditUser'

const Userlist = () => {

  const filteredUsers = useUserStore((state) => state.filteredUsers)
    const [editingUser,setEditingUser] = useState(null)
    const DeleteUser = useUserStore(state => state.DeleteUser)




   
    return (
        <>
            <div className=' w-full mt-5 '>
                <div className='flex justify-center items-center'>

                    <div className='w-[80%]  border rounded border-[#2d334f] '>
                        <UserlistHeader />

                        {filteredUsers.map((user) => {

                            return <div key={user.id} className='flex bg-[#1A1D27] items-start justify-between  p-3 '>
                                <h2 className=' w-1/3 text-base capitalize tracking-wider font-md'>{user.name}</h2>
                                <p className='w-1/3 text-sm tracking-tight font-mono'>{user.email}</p>
                                <h4 className='w-1/6 text-base tracking-wider font-semibold'>{user.age}</h4>
                                <div className='w-1/5'>

                                    <h3 className={`w-1/3 text-center text-sm tracking-wider font-semibold  px-2 py-1 ${user.role == 'Admin' ? 'bg-[#a68bf95e] border-[#A78BFA] border text-[#A78BFA]' : user.role == "Editor" ? 'bg-[#82d6b92c] border-[#33C893] border text-[#33C893]' : 'bg-[#60a5fa62] border-[#60A5FA] border text-[#60A5FA]'} rounded-2xl`}>{user.role}</h3>
                                </div>
                                <div className=' w-1/4 flex gap-4'>
                                    <button
                                       onClick={() => setEditingUser(user)}
                                        className='px-3 py-1 bg-transparent hover:bg-[#A78BFA] hover:text-white cursor-pointer active:scale-95 text-[#A78BFA] border-[#A78BFA] border   rounded-md'>Edit</button>

                                    <button
                                    onClick={()=> 
                                        DeleteUser(user.id)}

                                        
                                        className='px-3 py-1 bg-transparent border-2 hover:bg-red-600 hover:text-white cursor-pointer active:scale-95 border-red-700 text-red-400 rounded-md'>Delete</button>
                                </div>
                            </div>
                        })}

                        {editingUser && <EditUser

                            user={editingUser}
        Close={() => setEditingUser(null)}
                        />}
                    </div>

                </div>



            </div>
        </>
    )
}

export default Userlist