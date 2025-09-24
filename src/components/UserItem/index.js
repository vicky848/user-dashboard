import './index.css'

const UserItem = ({userDetails, onEdit,onDelete}) => {

    const {id, firstName , lastName, email, department}  = userDetails

const   onClickEdit = () => {
  onEdit(id)

}
const  onClickDelete = () => {
  onDelete(id)

}



  return (
   <li className='list-item'>
    <div>
        <p>First Name : {firstName}</p>
     <p>Last Name : {lastName}</p>
     <p> Email : {email}</p>
     <p>Department : {department}</p>
     <div>
        <button className='button-user-item edit' onClick={onClickEdit}>Edit</button>
        <button className='button-user-item delete' onClick={onClickDelete}>Delete</button>
     </div>
    </div>

   </li>
  )
}

export default UserItem
