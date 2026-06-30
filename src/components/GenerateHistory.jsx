import { GENERATE_DATA } from "../../constants.js"
import { QRCodeSVG } from "qrcode.react";
export const GenerateHistory = () => {
    const data = JSON.parse(localStorage.getItem(GENERATE_DATA) || "[]")

    return (
        <div>
            {data.map((text) => {
                return (  
                    <div style={{display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px"}}>
                        <p key={text}>{text}</p>
                        <QRCodeSVG 
                            value={text} 
                            size={100}
                        />
                    </div> 
                )}
            )}
        </div>
    )
}