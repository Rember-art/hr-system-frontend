import { Routes, Route, useNavigate,useParams  } from 'react-router-dom';
import EmployeeDetail from './pages/EmployeeDetail';
import EmployeeList from './pages/EmployeeList';
import EmployeeAdd from './pages/EmployeeAdd';



// ③ App：配置路由
function App() {
  return (
    <Routes>
      <Route path="/" element={<EmployeeList />} />
      <Route path="/detail/:id" element={<EmployeeDetail />} />
       <Route path="/add" element={<EmployeeAdd />} />
    </Routes>
  );
}


export default App;