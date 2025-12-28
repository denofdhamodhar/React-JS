import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../store/counter'

function Counter() {

  let counter = useSelector(state => state.counter)
  let dispatch = useDispatch()
  return (
    <div className='m-3'>
        <h3>{counter}</h3>
        <div>
            <button onClick={() => dispatch( increment("") )}  className='btn btn-success me-2'>+</button>
            <button onClick={() => dispatch( decrement("") )}  className='btn btn-danger'>-</button>
        </div>
    </div>
  )
}

export default Counter