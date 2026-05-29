import './App.css';
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function EmployeeAdd(){
    const navigate = useNavigate();

    const [employee,setEmployee] = useState({
        empId:'',
        empName:'',
        department:'',
        empType:''
    });

    const handleAdd = () => {
  axios.post('http://localhost:8082/api/employees', employee)
    .then((res) => {
      alert('登録しました！');
      navigate('/'); // 登録后跳回一览画面
    });
};

    return (

        
        <div className='container'>
            <h2>新规登录</h2>
           <p>社员番号：<input type='text' value={employee.empId} onChange={(e) => setEmployee({ ...employee, empId: e.target.value })}></input></p> 
            
             <p>社员姓名：<input type='text' value={employee.empName} onChange={(e) => setEmployee({ ...employee, empName: e.target.value })}></input></p> 
            
            <p>雇用形態：<input type='text' value={employee.empType} 
             onChange={(e) => setEmployee({ ...employee, empType: e.target.value })} /></p>

            <select value={employee.department} onChange={(e) =>  setEmployee({ ...employee, department: e.target.value })}>
          <option value=''>全部署</option>
          <option>営業部</option>
          <option>人事部</option>
          <option>開発部</option>
        </select>

        <button onClick={handleAdd}>登录</button>

        </div>
    )
}

export default EmployeeAdd;