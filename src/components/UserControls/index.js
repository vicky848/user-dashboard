
import './index.css'

const UserControls = ({searchText,setSearchText,filterBy,setFilterBy,sortBy,setSortBy,sortOrder,setSortOrder}) => {
  
    // search

    const handleSearch =(event) => {
        setSearchText(event.target.value)

    }


    // filter

    const handleFilter =(event)=> {
        setFilterBy(event.target.value)

    }
    // sort 

    const handleSort = (event) => {
        setSortBy(event.target.value)

    }

    const handelAscDesc = (event) => {
        setSortOrder(event.target.value)

    }



  return (
   <div className='user-control-container'>
     <div className='user-controls'>
         <input
        type="text"
        className="form-control"
        placeholder="Search..."
        value={searchText}
        onChange={handleSearch}
      />



       <select className="form-select" value={filterBy} onChange={handleFilter}>
        <option value="firstName">First Name</option>
        <option value="lastName">Last Name</option>
        <option value="email">Email</option>
        <option value="department">Department</option>
      </select>



       <select className="form-select" value={sortBy} onChange={handleSort}>
        <option value="">Sort By</option>
        <option value="firstName">First Name</option>
        <option value="lastName">Last Name</option>
        <option value="email">Email</option>
        <option value="department">Department</option>
      </select>

        <select className="form-select" value={sortOrder} onChange={handelAscDesc} >
        <option value="asc">Asc</option>
        <option value="desc">Desc</option>
      </select>
      
    </div>

   </div>
  )
}

export default UserControls
