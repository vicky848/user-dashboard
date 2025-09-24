import './index.css'

const Pagination = ({ currentPage, totalPages, setCurrentPage, pageSize, setPageSize}) => {

// prev
const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
}

// next
const handleNext = () => {
      if (currentPage < totalPages) setCurrentPage(currentPage + 1);
}

  return (
   <div className='pagination-main-container'>
     <div className='pagination-container'>
        <button className='prev' onClick={handlePrev}>
         Prev
        </button>
         <span> Page {currentPage} of {totalPages} </span>
        <button  className='next' onClick={handleNext}>Next</button>


     <select
     
     value={pageSize}
        onChange={(e) => {
          setPageSize(Number(e.target.value));
          setCurrentPage(1); 
        }}
     
     
     >
        <option value={10}>10 per page</option>
        <option value={25}>25 per page</option>
        <option value={50}>50 per page</option>
        <option value={100}>100 per page</option>
     </select>


      
    </div>
   </div>
  )
}

export default Pagination
