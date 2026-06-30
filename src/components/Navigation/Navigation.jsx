import { Link } from "react-router-dom"
import s from "./Navigation.module.css"
const Navigation = () => {
    return (
        <nav className={s.container}>
            <Link to="/generate">Генерировать QR Code</Link>
            <Link to="/scan">Сканировать QR Code</Link>
            <Link to="/scan-history"> История сканирования</Link>
            <Link to="/generate-history"> История генерации</Link>
        </nav>
    )
}

export default Navigation
