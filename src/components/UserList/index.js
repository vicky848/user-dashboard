
import UserItem from '../UserItem'
import './index.css'

const UserList = ({users, onDelete, onEdit}) => {
  return (
    <div className='userlist-container'>
        <h2 className='userlist-heading'>User Management Dashboard</h2>
        <ul className='user-list-container'>      
             {
                users.map((eachItem) => (
                <UserItem
                key={eachItem.id}
                userDetails={eachItem}
                onEdit={onEdit}
                onDelete={onDelete}
                
                />

                ))
             }

        </ul>
      
    </div>
  )
}

export default UserList
