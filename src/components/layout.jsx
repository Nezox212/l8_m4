import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function Layout() {
    const location = useLocation()

    return (
        <div className="layout">
            <Header />
            <div className="current-path">
                Текущая страница: <strong>{location.pathname}</strong>
            </div>
            <main className="main-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default Layout