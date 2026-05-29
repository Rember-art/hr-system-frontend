import './App.css';
import React, { useState } from 'react';
import axios from 'axios';
import { Routes, Route, useNavigate,useParams  } from 'react-router-dom';



// ② 详细画面（暂时先显示这个，下一步再完善）
function EmployeeDetail() {

  const {id} = useParams();
  const [employee, setEmployee] = useState(null);

   React.useEffect(() => {
    // 用 id 调用后端API，获取该员工的信息
    axios.get(`http://localhost:8082/api/employees/${id}`)
      .then((res) => {
        setEmployee(res.data.data);
      });
  }, []);

    //修改（修改员工信息）
  const handleSave = () => {
  axios.put(`http://localhost:8082/api/employees/${employee.empId}`, employee)
    .then((res) => {
      alert('保存しました！');
    });
};
  // 数据还没加载完时显示loading
  if (!employee) return <div>読み込み中...</div>;

  return (
    <div>
      <h2>従業員詳細</h2>
      <p>社員番号：{employee.empId}</p>
      <p>氏名：<input value={employee.empName}
       onChange={(e) => setEmployee({ ...employee, empName:e.target.value})
       }></input></p>
      <p>部署：<input  value={employee.department}
      onChange={(e) => setEmployee({ ...employee, department:e.target.value})}>
      </input></p>
      <p>雇用形態：<input value={employee.empType} 
      onChange={(e) => setEmployee({ ...employee, empType:e.target.value})
      }></input></p>
      <button onClick={handleSave}>保存</button>
    </div>
  );
}

export default EmployeeDetail;