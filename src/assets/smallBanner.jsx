 const SmallBanner = () => {
  return (
    <div className="flex gap-30 flex-24  mt-10 justify-center bg-blue-900 py-10 rounded-lg text-white text-center"> 

  <div className="flex flex-col items-center">
    <h1 className="text-5xl font-bold">50K+</h1>
    <p className="text-gray-300 p-2">Active Users</p>
  </div>

  <div className="flex flex-col items-center">
    <h1 className="text-5xl font-bold">200+</h1>
    <p className="text-gray-300 p-2">Premium Tools</p>
  </div>

  <div className="flex flex-col items-center">
    <h1 className="text-5xl font-bold">4.9</h1>
    <p className="text-gray-300 p-2">Rating</p>
  </div>

</div>
  )
}

export default SmallBanner