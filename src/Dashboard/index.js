
import { useState, useEffect } from 'react';
import UserForm from '../components/UserForm'
import UserControls from '../components/UserControls';

import'./index.css'
import UserList from '../components/UserList';
import Pagination from '../components/Pagination';


const Dashboard = () => {

   const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
     
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [searchText, setSearchText] = useState("");
const [filterBy, setFilterBy] = useState("firstName");
const [sortBy, setSortBy] = useState("");
const [sortOrder, setSortOrder] = useState("asc");


useEffect(() => {

  const fetchUsersData = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com//users");
    const data = await response.json()
    const mappedUsers = data.map((user) => ({
      id:user.id,
      firstName:user.name,
      lastName:user.userName,
      email:user.email,
      department:user.company?.name || "N/A"
    }))
    setUsers(mappedUsers)

  }
  fetchUsersData()

}, [])


// ADD USER


const onClickAddUser = async(newUser) => {
  try{

    const response = await fetch("https://jsonplaceholder.typicode.com/users",{
      method : "POST",
      headers : {"Content-Type": "application/json"},
      body: JSON.stringify({
        name:newUser.firstName,
        username: newUser.lastName,
        email: newUser.email,
        company: { name: newUser.department },
      }),


    });
    // eslint-disable-next-line 
    const data = await response.json();
     setUsers([...users, newUser]);
  




  }catch(err){
    console.error(err)
  }
}



// Update User


const onClickUpdateUser = async (updatedUser) => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${updatedUser.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: updatedUser.firstName,
        username: updatedUser.username,
        email: updatedUser.email,
        company: { name: updatedUser.department },
      }),
    });
    await response.json();
    setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    setEditingUser(null);
  } catch (err) {
    console.error("Error updating user:", err);
  }
};

// Delete User 


const onClickDelete = async (id) => {
  try {
    await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    });
    setUsers(users.filter((user) => user.id !== id));
  } catch (err) {
    console.error(err);
  }
};


// filter search sort 


const processedUsers = users
    .filter((user) => {
      const value = user[filterBy]?.toLowerCase() || "";
      return value.includes(searchText.toLowerCase());
    })



    .sort((a, b) => {
      if (!sortBy) return 0;
      const valA = a[sortBy]?.toLowerCase() || "";
      const valB = b[sortBy]?.toLowerCase() || "";
      return sortOrder === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });




// paginatiion logic
 const startIndex = (currentPage - 1) * pageSize;
  const paginatedUsers = users.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.ceil(processedUsers.length / pageSize);


  return (
    <div className='dashboard-container'>
      <UserForm onSubmit = {editingUser ? onClickUpdateUser : onClickAddUser}
        initialData={editingUser}
      
      />

       <UserControls
         searchText={searchText}
         setSearchText={setSearchText}
         filterBy={filterBy}
         setFilterBy={setFilterBy}
         sortBy={sortBy}
         setSortBy={setSortBy}
         sortOrder={sortOrder}
         setSortOrder={setSortOrder}
/>



      <UserList users = {paginatedUsers} onDelete ={onClickDelete}   onEdit={setEditingUser}/>
      <Pagination  
       currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        setPageSize={setPageSize}   />
      
    </div>
  )
}

export default Dashboard
