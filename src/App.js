import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Exercise1 from './components/Exercise1';
import Exercise2 from './components/Exercise2';

function App() {
  return (
    <BrowserRouter>
      <div className="main-layout">
        
        <nav className="navbar">
          <h2>Menu Bài Tập</h2>
          <ul>
            <li>
              <Link to="/bai1">Bài 1: Trò Chơi Đoán Số</Link>
            </li>
            <li>
              <Link to="/bai2">Bài 2: Quản lý tiến độ học tập</Link>
            </li>
          </ul>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<h3 style={{ textAlign: 'center' }}>Vui lòng chọn bài tập ở menu bên trái.</h3>} />
            
            <Route path="/bai1" element={<Exercise1 />} />
            
            <Route path="/bai2" element={<Exercise2 />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;