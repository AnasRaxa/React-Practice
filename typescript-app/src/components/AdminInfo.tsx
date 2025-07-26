import type { userType } from "./UserInfo"

export type adminType = userType&{
      role:string
}
type adminTypeProp = {
      admin: adminType
}

const AdminInfo = ({admin:{name,email,location,role}}:adminTypeProp) => {
  return (
    <div>AdminInfo
      {name}
      {email}
      {JSON.stringify(location)}
      {role}
    </div>
  )
}

export default AdminInfo