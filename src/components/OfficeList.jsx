import { useEffect, useState } from "react"
import axios from 'axios'





function OfficeList(){
    const [offices, setOffices] = useState([])
    const[search, setSearch] = useState('')

    useEffect(() =>{
        axios
        .get('http://localhost:1014/api/offices')
        .then((response) => setOffices(response.data))
        .catch(() => alert('could not load offices'))
    },[])
    const filteredOffices = offices.filter(
        (office) =>
            String(office.name) .toLowerCase() .includes(search.toLowerCase())||
            String(office.officeNumber) .toLowerCase().includes(search.toLowerCase())

    )
function handleDelete(id){
    if(!window.confirm('Delete this office?'))return
    axios
    .delete(`http://localhost:1014/api/offices/${id}`)
    .then(() => setOffices(offices.filter((o) => o.id !==id)))
    .catch(() => alert('failed to delete'))
}


return(
    <div>
        <h2>Offices</h2>

        <input
        type="text"
        placeholder="search by office name or number"
        value={search}
        onChange={(e)  => setSearch(e.target.value)}
        />

        <table border="1" cellPadding="8">

            <thead>
                <tr>
                    <th>Office Name</th>
                    <th>Office Number</th>
                    <th>Action</th>
                    
                </tr>
            </thead>
            <tbody>
                {filteredOffices.map((office) =>(
                    <tr key={office.id}>
                        <td>{office.name}</td>
                        <td>{office.officeNumber}</td>
                        <td>
                            <button onClick={() => handleDelete(office.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>

                ))}
            </tbody>
        </table>



    </div>
)}

export default OfficeList

