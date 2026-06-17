import React from 'react'
import "./index.css"

const Pagination = ({handlePrev, handleNext, currentPage, data}) => {
  return (
	<div className='Pagination'>
	<button onClick={handlePrev} disabled={currentPage === 1}>Prev</button>
	<div className='page-number'>
	{currentPage}/{data ? Math.ceil(data.totalHits / 8) : 0}
	</div>
	<button onClick={handleNext} disabled={!data || currentPage >= Math.ceil(data.totalHits / 8)}>Next</button>
	</div>
  )
}

export default Pagination;