function Services() {
    const services = [
        {
            id: 1,
            title: 'Веб-разработка',
            description: 'Создание сайтов и веб-приложений под ключ.',
            price: 'от 50 000 ₽',
        },
        {
            id: 2,
            title: 'SEO-продвижение',
            description: 'Комплексное продвижение сайта в поисковых системах.',
            price: 'от 20 000 ₽/мес',
        },
        {
            id: 3,
            title: 'Консалтинг',
            description: 'Профессиональные консультации по вопросам IT.',
            price: 'от 5 000 ₽/час',
        },
        {
            id: 4,
            title: 'Техническая поддержка',
            description: 'Сопровождение и поддержка существующих проектов.',
            price: 'от 10 000 ₽/мес',
        },
    ]

    return (
        <section>
            <h1>Наши услуги</h1>
            <ul className="services-list">
                {services.map((service) => (
                    <li key={service.id} className="service-card">
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <p className="price">
                            <strong>Цена:</strong> {service.price}
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Services