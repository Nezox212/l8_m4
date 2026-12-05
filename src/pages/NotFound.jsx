import { useNavigate } from 'react-router-dom'

function NotFound() {
    const navigate = useNavigate()

    return (
        <section className="not-found">
            <h1>404</h1>
            <p>Страница не найдена</p>
            <button onClick={() => navigate('/')} className="back-btn">
                Вернуться на главную
            </button>
        </section>
    )
}

export default NotFound