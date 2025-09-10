import React, { useState } from 'react'

interface IUserDetail{
    name: string
}

function Ex01() {
    const [user, setUser] = useState<IUserDetail>({name: "Pham Viet Hung"})

  return (
    <div>Fullname: {user.name}</div>
  )
}

export default Ex01