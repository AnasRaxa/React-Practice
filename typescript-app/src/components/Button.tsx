
type user = {
      disabled: boolean
      label: string
      handleClick: ()=> void
}

const Button = ({disabled,label,handleClick}: user) => {
  return (
    <button onClick={handleClick} disabled={disabled}>{label}</button>
  )
}

export default Button