import { Link } from "react-router-dom"
import s from "./Navigation.module.css"
const Navigation = () => {
    return (
        <nav className={s.container}>
            <Link to="/qrCode/generate">Генерировать QR Code</Link>
            <Link to="/qrCode/scan">Сканировать QR Code</Link>
            <Link to="/qrCode/scan-history"> История сканирования</Link>
            <Link to="/qrCode/generate-history"> История генерации</Link>
        </nav>
    )
}

export default Navigation
