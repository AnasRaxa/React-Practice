import React from 'react'

const FilterTodo = ({name, setName, hideCompleted, setHideCompleted}) => {
  return (
    <div>
      <input
          type="text"
          id="name"
          value={name}
          onChange={e => setName(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={hideCompleted}
          onChange={e => setHideCompleted(e.target.checked)}
        />
        Hide Completed
      </label>
    </div>
  )
}

export default FilterTodo