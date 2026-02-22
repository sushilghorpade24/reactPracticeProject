import React, { useState } from 'react';
import { use } from 'react';

const ColegeDeatils = () => {
    // const collegeName="ABC College";
    // collegeName="XYZ College";

    const [collegeName, setCollegeName] = useState("ABC College");
    const [collegeDetails, setCollegeDetails] = useState({
        name: "ABC College",
        location: "City A",
        established: 1990,
        // courses: ["Computer Science", "Business Administration", "Engineering"]
    })

    const [age, setAge] = useState(22);
    const [isActive, setIsActive] = useState(true);
    // it will change the college name to XYZ College
    // const changeCollegeName2=()=>{
    //     setCollegeName("PQR College");
    // }
    // const [enterName,setEnterName]=useState("");    

    return (
        <div>
            <h1>College Details</h1>

            <h2>College Name: {collegeName}</h2>
            <p>Object data binding</p>
            <h1>name:{collegeDetails.name}</h1>
            <h2>Location: {collegeDetails.location}</h2>
            <h2>Established: {collegeDetails.established}</h2>
            <h2>isAcive: {isActive ? "Yes" : "No"}</h2>
            {/* <h2>Courses: {collegeDetails.courses.join(", ")}</h2> */}

            {/* <h2>Course</h2>

            <ul>
                {
                    collegeDetails.courses.map((courses) => (
                        <li>{courses}</li>
                    )
                    )
                }
            </ul> */}


            <h2>{age}</h2>

           {
            isActive &&  <div className='bg-primary col-3 md-6'>div 1</div>
           }        
           <button className='btn btn-secondary' onClick={() => setIsActive(!isActive)}>hide/show</button>
            {/* <h2>StudentName:{enterName}</h2> */}

            {/* <button className='btn btn-primary'  onClick={changeCollegeName2}>Change College Name</button>

                <input type="text" name="entrename" value={enterName} onChange={(e)=>setEnterName(e.target.value)} /> */}
        </div>
    )
}

export default ColegeDeatils;