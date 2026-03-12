import { useState } from "react";

function Admin(){

  const [trains,setTrains] = useState([
    {no:"12760",name:"Charminar Express",from:"Hyderabad",to:"Chennai"},
    {no:"12604",name:"Chennai Express",from:"Hyderabad",to:"Chennai"}
  ]);

  const handleChange = (index,field,value)=>{

    const updated = [...trains];

    updated[index][field] = value;

    setTrains(updated);
  };

  return(

    <div>

      <h2>Admin Train Management</h2>

      <table border="1">

        <thead>
          <tr>
            <th>Train No</th>
            <th>Train Name</th>
            <th>From</th>
            <th>To</th>
          </tr>
        </thead>

        <tbody>

          {trains.map((t,index)=>(
            <tr key={index}>

              <td>{t.no}</td>

              <td>
                <input
                  value={t.name}
                  onChange={(e)=>handleChange(index,"name",e.target.value)}
                />
              </td>

              <td>
                <input
                  value={t.from}
                  onChange={(e)=>handleChange(index,"from",e.target.value)}
                />
              </td>

              <td>
                <input
                  value={t.to}
                  onChange={(e)=>handleChange(index,"to",e.target.value)}
                />
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Admin;