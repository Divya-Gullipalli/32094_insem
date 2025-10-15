import React, { useState}from 'react';
import AdminPanel from './AdminPanel';
import UserPanel from './UserPanel';
import './styles.css';

const Project = () => {
    const [role, setRole] = useState(null);
  return (
    <div className="container">
      <h1>Nutrient Analyzer App</h1>
      <div className="role-selector">
        <button onClick={() => setRole('admin')}>Admin</button>
        <button onClick={() => setRole('user')}>User</button>
        </div>

         {role === 'admin' && <AdminPanel />}
      {role === 'user' && <UserPanel />}
    </div>
  )
}

export default Project

