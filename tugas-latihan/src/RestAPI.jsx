import React, { useEffect, useState } from 'react'

function RestAPI() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/data')
      .then(res => res.json())
      .then(json => setData(json))
  }, [])

  return (
    <div>
      <h2>Data dari API:</h2>
      <ul>
        {data.map(item => (
          <li key={item.id}>{item.nama}</li>
        ))}
      </ul>
    </div>
  )
}

export default RestAPI
