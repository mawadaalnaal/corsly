import React from "react";
import { NavLink } from "react-router-dom";
import styles from "../styles/Admin/AdminSidebar.module.css";
import { User, BookOpen, MessagesSquare, LogOut, Home } from "lucide-react";
import { useDispatch } from "react-redux";
import {  useNavigate } from 'react-router-dom';
import { logout } from '../features/auth/authSlice';
const AdminSidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const getLinkClass = ({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.brandMark}>mn</div>
      </div>
      <nav className={styles.nav}>
        <ul>
          <li>
            <NavLink to="/" className={getLinkClass}>
              <Home size={18} /> الرئيسية
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/users" className={getLinkClass}>
              <User size={18} /> المستخدمين
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/courses" className={getLinkClass}>
              <BookOpen size={18} /> الكورسات
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/recommendations" className={getLinkClass}>
              <MessagesSquare size={18} /> التوصيات
            </NavLink>
          </li>
          <li>
            
             <button className={styles.button} onClick={handleLogout}>  <LogOut size={18} /> تسجيل الخروج</button> 
            
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
