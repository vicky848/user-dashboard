
import { useState ,useEffect } from 'react'
import './index.css'

const UserForm = ({onSubmit, initialData}) => {
 const [firstName, setFirstName] = useState("");
 const [lastName, setLastName] = useState("");
 const [email, setEmail] = useState("");
 const [department, setDepartment] = useState("")
 const [error, setError] = useState("");




// edit mode


useEffect(() => {
    if (initialData) {
     
      setFirstName(initialData.firstName || "");
      setLastName(initialData.lastName || "");
      setEmail(initialData.email || "");
      setDepartment(initialData.department || "");
    } else {
      
      setFirstName("");
      setLastName("");
      setEmail("");
      setDepartment("");
    }
  }, [initialData]);






//   onchange fist name 

const onChangeFirstName = (event) => {
  setFirstName(event.target.value)
}

// onchange last name 


const onChangeLastName = (event) => {
  setLastName(event.target.value)
}

// onchange email 


const onChangeEmail = (event) => {
  setEmail(event.target.value)
} 


// onchange department 

const onChangeDepartment = (event) => {
  setDepartment(event.target.value)
}


//  form submit

const handleSubmit = (event) => {
  event.preventDefault();


    if (!firstName.trim() || !lastName.trim() || !email.trim() || !department.trim()) {
      setError("All fields are required!");
      return;
    }


  const userData = {
    id: initialData ?  initialData.id:Date.now(),
    firstName,
    lastName,
    email,
    department,

  };
  onSubmit(userData)

}




  return (
<div className='user-input'>
  <form className='input-form' onSubmit={handleSubmit}>
    <div>
      <label htmlFor = "firstName"className='label'>First Name  </label>
     <div>
       <input type ="text" 
       className='input'
       value={firstName}
       onChange={onChangeFirstName}
        placeholder='First Name...'/>
     </div>

    </div>
    <div>
      <label htmlFor = "lastName" className='label'>Last Name  </label>
    <div>
        <input type ="text"
         className='input'
         value={lastName}
         onChange={onChangeLastName}
          placeholder='Last Name...'/>
    </div>

    </div>
    <div>
      <label htmlFor = "email" className='label'>Email  </label>
      <div>
        <input type ="text"
         className='input'
         value={email}
         onChange={onChangeEmail}
          placeholder='Email...'/>
      </div>

    </div>
    <div>
      <label htmlFor="department" className='label'>Department  </label>
      <div>
        <input type ="text"
         className='input'
         value={department}
         onChange={onChangeDepartment}
          placeholder='Department...'/>

      </div>
    </div>
    <button type='submit' className='button add'>Add</button>

     {error && <p className="error-msg">{error}</p>}
  
  </form>
 
    


</div>
  )
}

export default UserForm
