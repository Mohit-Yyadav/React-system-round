const Pagination = ({
    totalPages,
    currentPage,
    setCurrentPage,
}) =>{
    return (
        <div> <div className="pagination">
            <button 
            disabled={currentPage === 1}
            onClick={() =>
                setCurrentPage(currentPage - 1)
            }
        >
            Prev
        </button>
        {[...Array(totalPages)].map((_, index) =>(
            <button
            key={index}
            onClick={() =>
                setCurrentPage(index + 1)
            }
            >
                {index + 1}
            </button>
        
        ))}
        <button
        disabled={currentPage === totalPages}
        onClick={() =>
            setCurrentPage(currentPage + 1)
        }
        >
            Next
        </button>
        </div>
        </div>
    );

};

export default Pagination;