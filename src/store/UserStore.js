import { create } from "zustand";
import users from "../data/users";

export const useUserStore = create ((set) => ({
    users:users,
    filteredUsers:users,
    addUser:(newUser) => set((state) => ({
        users:[...state.users, {...newUser,id: crypto.randomUUID()}]
    })),
    editUser:(updatedUser) => set((state) => ({
       users:state.users.map(u => u.id === updatedUser.id ? {...u, ...updatedUser} : u)
    })),

    DeleteUser:(userId) => set((state) => ({
        users:state.users.filter(user => user.id !== userId)
        
    })),
    SearchUser:(query) => set((state) => {
        
        if(!query){
           return {filteredUsers : state.users}
            
        }
        return {
            filteredUsers:state.users.filter(u => 
                u.name.toLowerCase().includes(query.toLowerCase())
            )
        }
        
    })
}

))