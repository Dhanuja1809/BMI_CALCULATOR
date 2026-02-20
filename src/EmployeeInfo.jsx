import React, { useState } from'react'
function EmployeeInfo()
{
    const[emp,setEmp]=useState({
        fullname:" ",
        phone:" ",
        skills:[],
        country:"  "

})
    const handleEmployee=(e)=>{
        const[name,value,type,checked]=e.target;
        setEmp((prev)=>({
            ...prev,
            [name]:
            type ==="checkbox"
            ? checked?[...prev[name],value]
            :prev[name].filter((item)=>item!==value)
            : value,
        }));
    }
    return(
        <div>
            <form>
                <label>Name</label>
                <input type="text" name="fullname" value={emp.name} onChange={handleEmployee}/>
                <br><br></br></br>
                <lable>phone</lable>
                <input type="text" name="phone" value={emp.name} onChnage={handleEmployee}/>
                <br><br></br></br>
                <label>Skills</label>
                <input type="checkbox" name='skill' value={"java"} onChange={handleEmployee}/>
                <input type='checkbox' name='skill' value={"REACT"} onchange={handleEmployee}/>
                <input type="checkbox" name="skill" value={'ANGULAR'} onchange={handleEmployee}/>

            </form>
        </div>
    )

    
}