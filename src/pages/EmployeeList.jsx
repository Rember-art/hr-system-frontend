import './App.css';
import React, { useState } from 'react';
import axios from 'axios';
import { Routes, Route, useNavigate,useParams  } from 'react-router-dom';


function EmployeeList () {

  const [employeeList, setEmployeeList] = useState([]);
  const [searchName, setSearchName] = useState('');
  const [searchDept, setsearchDept] = useState('');

  const navigate = useNavigate(); // 用来跳转页面

  // 页面加载时从API获取数据
  React.useEffect(() => {
    axios.get('http://localhost:8082/api/employees')
      .then((res) => {
        setEmployeeList(res.data.data);
      });
  }, []);


  // 搜索（从API重新获取，带参数）
 const handleSearch = () => {
   const params = {};
      if(searchName) params.name = searchName;
      if(searchDept) params.department=searchDept;
  axios.get('http://localhost:8082/api/employees',{params})
    .then((res) => {
      setEmployeeList(res.data.data);
    });
};

  return (
    <div className='container'>
      <h2 className='title'>従業員一覧</h2>
      <div className='search'>
        <input
          type='text'
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          placeholder='名前で検索'
          className='input'
        />
        <select className='select-filed' onChange={(e) => setsearchDept(e.target.value)}>
          <option value=''>全部署</option>
          <option>営業部</option>
          <option>人事部</option>
          <option>開発部</option>
        </select>
        <button className='btn' onClick={handleSearch}>検索</button>
        <button onClick={() => navigate('/add')}>新规登录</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>社員番号</th>
            <th>氏名</th>
            <th>部署</th>
            <th>雇用形態</th>
             <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {employeeList.map((emp) => (
            <tr key={emp.empId}>
              <td>{emp.empId}</td>
              <td>{emp.empName}</td>
              <td>{emp.department}</td>
              <td>{emp.empType}</td>
               {/* 点击詳細按钮 → 跳转到 /detail/E001 */}
               <td> <button onClick={() => navigate(`/detail/${emp.empId}`)}>详细信息</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;