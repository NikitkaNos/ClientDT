import {
    Bell,
    ChevronDown,
    Search,
} from 'lucide-react'

interface HeaderProps {
    searchTerm: string
    onSearchChange: (value: string) => void
}

export function Header({
    searchTerm,
    onSearchChange,
}: HeaderProps) {
    return (
        <header className="app-header">
            <div className="header-search">
                <Search size={19} />

                <input
                    type="search"
                    placeholder="Поиск оборудования..."
                    value={searchTerm}
                    onChange={(event) => onSearchChange(event.target.value)}
                />
            </div>

            <div className="header-actions">
                <button
                    type="button"
                    className="icon-button notification-button"
                    aria-label="Уведомления"
                >
                    <Bell size={20} />
                    <span className="notification-dot" />
                </button>

                <div className="header-divider" />

                <button type="button" className="user-profile">
                    <span className="user-avatar">ИВ</span>

                    <span className="user-name">Инженер</span>

                    <ChevronDown size={16} />
                </button>
            </div>
        </header>
    )
}