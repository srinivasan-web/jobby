import React from 'react'
import './index.css'

const EmployeeList = ({employeeList, salaryList}, props) => {
  const {profileImageUrl, name, shortBio} = props
  return (
    <li>
      <div>
        <img
          src={profileImageUrl}
          alt="website logo"
          className="profile-image"
        />
        <h1>name</h1>
      </div>
    </li>
  )
}

export default EmployeeList
