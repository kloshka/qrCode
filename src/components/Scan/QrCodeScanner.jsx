import { QrCodeGenerator } from "../Generate/QrCodeGenerator"
import { Scanner } from '@yudiel/react-qr-scanner';
import { useState } from "react";
import s from "./qrCodeScanner.module.css" 
import { SCAN_DATA } from "../../../constants.js"

export const QrCodeScanner = () => {
    const [scanned, setScanned] = useState(null)

    const scanHandler = (result) => {
        console.log(result)
        if (!result) return
        const prevData = JSON.parse(localStorage.getItem(SCAN_DATA) || "[]")
        if (prevData.includes(result[0].rawValue)) return
        setScanned(result[0].rawValue)
        localStorage.setItem(SCAN_DATA, JSON.stringify([...prevData, result[0].rawValue]))
    }

    const settings = {
        audio: false,
        finder: false
    }

    return (
        <div className={s.container}>
            <p>{scanned}</p>
            <Scanner
                onScan={scanHandler}
                components={settings}
                styles={{ container: {width: "200px"}}}
            />
        </div>
    )
}