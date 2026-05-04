
import { useUserStore } from '../../store/UserStore'

const SearchBar = () => {

    
    const SearchUser = useUserStore(state => state.SearchUser)
    

  return (
    <div className='w-full flex justify-center align-center    mt-4'>
      <input
        
       onChange={(e)=>{

        return SearchUser(e.target.value)

       }}

      className='border w-full p-2 ml-39 mr-39 rounded tracking-widest outline-none bg-[#13151F] border-[#13151F] text-sm'
      type="text" placeholder='Search By Name...' />
    </div>
  )
}

export default SearchBar
