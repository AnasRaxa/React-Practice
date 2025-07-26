export type userType = {
      name: string
      email : string,
      location: string[]
}

type userTypeProp = {
      user: userType
}

const UserInfo = ({user:{name,email,location}}:userTypeProp) => {
  return (
    <div>UserInfo
      {name}
      {email}
      {JSON.stringify(location)}
    </div>
  )
}

export default UserInfo