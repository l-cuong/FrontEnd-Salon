import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();

    const menuItems = [
        { path: '/reservations', label: '予約管理', icon: '📅' },
        { path: '/dashboard', label: 'ダッシュボード', icon: '📊' },
        { path: '/customers', label: '顧客管理', icon: '👥' },
        { path: '/staff', label: 'スタッフ管理', icon: 'user' },
        { path: '/services', label: 'サービス管理', icon: '☁️' },
        { path: '/finance', label: '財務報告', icon: '💰' },
        { path: '/notifications', label: 'お知らせ管理', icon: '📢' },
        { path: '/campaigns', label: 'キャンペーン管理', icon: '🏳️' },
        { path: '/settings', label: '設定', icon: '⚙️' },
        { path: '/admin-news', label: '運営からのお知らせ', icon: '💬' },
        { path: '/home', label: 'ヘルプとサポート', icon: '❓' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="logo-icon">⚜️</div>
                <h1 className="brand-name">Salon Manager</h1>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button onClick={handleLogout} className="logout-btn">
                    <span className="nav-icon">↪️</span>
                    <span>ログアウト</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
