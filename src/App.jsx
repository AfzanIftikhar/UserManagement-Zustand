import Navbar from "./Components/Navbar/Navbar"
import SearchBar from "./Components/SearchBar/SearchBar"
import Userlist from "./Components/UserList/Userlist"


const App = () => {
  return (
     <div className='w-full min-h-screen bg-[#0F1117] text-white'>
      

    <Navbar />
    <SearchBar />
    <Userlist />

    </div>
  )
}

export default App
