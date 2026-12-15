
import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
    '/digital-twins': 'Цифровые двойники',
    '/monitoring': 'Мониторинг',
    '/analytics': 'Аналитика',
    '/settings': 'Настройки',
    '/about': 'О системе',
}

export function PlaceholderPage() {
    const location = useLocation()
    const title = pageTitles[location.pathname] ?? 'Раздел'

    return (
        <div className="placeholder-page">
            <span className="eyebrow">DIGITAL TWIN PLATFORM</span>
            <h1>{title}</h1>
            <p>Этот раздел будет реализован на следующем этапе разработки.</p>
        </div>
    )
}
