import "./header.css"
import { useState } from "react"
export default function Header() {
    const [input, setInput] = useState("")

    return (
        <header >
            <h3> <i className="bi bi-youtube icon "></i> kero tube</h3>
            <div className="input-box">
                <input value={input} type="text" placeholder="search here" onChange={(e) => {
                    setInput(e.target.value)
                }} />
                <i className="bi bi-search"></i>
            </div>
            <div className="icons">
                <i className="bi bi-bell-fill"></i>
                <i className="bi bi-moon-fill"></i>
                <i className="bi bi-search menu-btn"></i>
                <span>k</span>
            </div>
        </header>
    )
}