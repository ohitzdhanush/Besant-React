import React,{useState} from 'react'
import Data from "./data.json"
import "./index.css"

const App =()=>
{
    const recordsPerPage = 10;
    const totalPages = Math.ceil(Data.length / recordsPerPage);
    const [currentPage, setCurrentPage] = useState(1);

    function getRecords(){
        const startIndex = (currentPage - 1) * recordsPerPage;
        const endIndex = startIndex + recordsPerPage;
        return Data.slice(startIndex, endIndex);
    }

    function handlenext(){
        setCurrentPage(currentPage + 1);
    }

    function handleprev(){
        setCurrentPage(currentPage - 1);
    }

    return(
        <div>
        <table border={1} cellPadding="10" cellSpacing="0">
        <thead>
        <tr>    
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
        </tr>
        </thead>
        <tbody>
       {getRecords().map((item,index) => {
    return (
        <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.email}</td>
        </tr>
    );
})}
        </tbody>
        </table>
        <button onClick={handleprev} disabled={currentPage === 1}>Previous</button>
        <button onClick={handlenext} disabled={currentPage === totalPages}>Next</button>
        </div>
    )
}
export default App;
    

