import { QrCodeGenerator } from "./components/Generate/QrCodeGenerator"
import { QrCodeScanner } from "./components/Scan/QrCodeScanner"
import Navigation from "./components/Navigation/Navigation"
import {Routes, Route} from "react-router-dom"
import { GenerateHistory } from "./components/GenerateHistory"
import { ScanHistory } from "./components/ScanHistory"
const Layout = () => {
    return (
        <div>
            <Navigation />
            {/* <QrCodeGenerator />
            <QrCodeScanner /> */}
            <Routes>
                <Route path="/qrCode/generate" element={<QrCodeGenerator />} />
                <Route path="/qrCode/scan" element={<QrCodeScanner />} />
                <Route path="/qrCode/generate-history" element={<GenerateHistory />} />
                <Route path="/qrCode/scan-history" element={<ScanHistory />} />
            </Routes>
        </div>
    )
}

export default Layout