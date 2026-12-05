import { useNavigate, useLocation } from 'react-router-dom'

function Header() {
    const navigate = useNavigate()
    const location = useLocation()

    const menuItems = [
        { path: '/', label: 'Главная' },
        { path: '/about', label: 'О нас' },
        { path: '/services', label: 'Услуги' },
        { path: '/contacts', label: 'Контакты' },
    ]

    return (
        <header className="header">
            <div className="logo">ИнфоСайт</div>
            <nav className="nav">
                {menuItems.map((item) => (
                    <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className={`nav-btn ${
                            location.pathname === item.path ? 'active' : ''
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
            </nav>
        </header>
    )
}

export default Header