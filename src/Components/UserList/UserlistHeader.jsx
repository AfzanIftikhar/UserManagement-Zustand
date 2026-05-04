

const UserlistHeader = () => {
  return (
    <div>
        <div className='flex items-start text-sm bg-[#12141E] justify-between uppercase p-3 text-[#64748B]'>
            <h2 className=' w-1/3  capitalize tracking-tight font-mono'>USER</h2>
            <p className='w-1/3  tracking-tight font-mono'>EMAIL</p>
            <h4 className='w-1/6  tracking-tight font-mono'>AGE</h4>
            <div className='w-1/5'>

            <h3 className=' w-1/3 text-center  tracking-tight  font-mono   rounded-2xl '>ROLE</h3>
            </div>
            <div className=' w-1/4 flex gap-4'>
            <h2 className=' w-1/3 text-center  tracking-tight  font-mono   rounded-2xl'>ACTIONS</h2>
            </div>
        </div>
    </div>
  )
}

export default UserlistHeader