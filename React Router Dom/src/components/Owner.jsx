import React from 'react'
import { useParams } from 'react-router-dom'

function Owner() {
    const params = useParams();
  return (
    <div>
        {params.owner}
    </div>
  )
}

export default Owner