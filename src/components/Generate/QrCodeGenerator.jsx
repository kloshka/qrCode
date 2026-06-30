import {QRCodeSVG} from "qrcode.react";
import { useState } from "react";
import s from "./qrCodeGenerator.module.css"
import { GENERATE_DATA } from "../../../constants.js"

const QrCodeGenerator = () => {
    const [value, setValue] = useState("") 
    const [result, setResult] = useState("")
    const onClickHandler = (event) => {
        setResult(value)
        setValue("")
        const prevData = JSON.parse(localStorage.getItem(GENERATE_DATA) || "[]")
        localStorage.setItem(GENERATE_DATA, JSON.stringify([...prevData, value]))
    }
    const onChangeHandler = (event) => {
        setValue(event.target.value)
        setResult("")
    }

    return (
        <div className={s.container}>

            <input 
                type="text" 
                value={value} 
                placeholder="Введите текст..."
                onChange={onChangeHandler} 
                className={s.input}
            >
            </input>
            <button className={s.button} type="button" onClick={onClickHandler}>Generate QR Code</button>
            {result && (
                <div className={s.qrWrapper}>
                    <QRCodeSVG 
                        value={result} 
                        size={200}
                    />
                </div>
            )}
        </div>
    )
}

export { QrCodeGenerator }