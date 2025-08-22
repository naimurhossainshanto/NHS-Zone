import React from 'react'

const Loaded = () => {
  return (

<div class="flex flex-row gap-2 ">
   
  <div class="w-4 h-4 rounded-full bg-yellow-500 animate-bounce"></div>
  <div
    class="w-4 h-4 rounded-full bg-red-500 animate-bounce [animation-delay:-.3s]"
  ></div>
  <div
    class="w-4 h-4 rounded-full bg-blue-600 animate-bounce [animation-delay:-.5s]"
  ></div>
</div>

  )
}

export default Loaded