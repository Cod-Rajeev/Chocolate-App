import React, { useState } from 'react'

function Counter() {
    let [counter, setcounter] = useState(1);
    const add = () => {
        setcounter (counter +1)
    }
    const remov = () => {
        setcounter (counter -1)
    }
  return (
    <>
    <div className='w-52 h-24  text-center ml-48 border-2 text-xl'>
    <h1 className='mt-4 '>{counter}</h1><button onClick={add}>+</button>
    <button className='ml-5 ' onClick={remov}>-</button>
    </div>
    
    </>
  )
}

export default Counter