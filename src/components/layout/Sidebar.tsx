
import {
    Activity,
    BarChart3,
    Box,
    Factory,
    Gauge,
    Home,
    Info,
    Settings,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigationItems = [
    { path: '/dashboard', label: 'Главная', icon: Home },
    { path: '/equipment', label: 'Оборудование', icon: Factory },
    { path: '/digital-twins', label: 'Цифровые двойники', icon: Box },
    { path: '/monitoring', label: 'Мониторинг', icon: Activity },
    { path: '/analytics', label: 'Аналитика', icon: BarChart3 },
    { path: '/settings', label: 'Настройки', icon: Settings },
    { path: '/about', label: 'О системе', icon: Info },
]

export function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <div className="brand-icon">
                    <Gauge size={28} />
                </div>

                <div className="brand-text">
                    <strong>Digital Twin</strong>
                    <span>Platform</span>
                </div>
            </div>

            <nav className="sidebar-navigation">
                <span className="navigation-label">МЕНЮ</span>

                {navigationItems.map((item) => {
                    const Icon = item.icon

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `navigation-item ${isActive ? 'active' : ''}`
                            }
                        >
                            <Icon size={20} strokeWidth={1.8} />
                            <span>{item.label}</span>
                        </NavLink>
                    )
                })}
            </nav>

            <div className="sidebar-footer">
                <span className="online-indicator" />
                <div>
                    <strong>Система онлайн</strong>
                    <span>Версия 0.1.0</span>
                </div>
            </div>
        </aside>
    )
}
