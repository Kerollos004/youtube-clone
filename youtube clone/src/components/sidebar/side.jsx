import "./side.css"

export default function Side() {
    return (
        <aside>
            <ul>
                <li>
                    <div>
                        <i className="bi bi-house"></i>
                        <span>home</span>
                    </div>
                </li>
                <li>
                    <div>
                        <i className="bi bi-play-btn"></i>
                        <span>subscribtions</span>
                    </div>
                </li>
                <li>
                    <div>
                        <i className="bi bi-person"></i>
                        <span>you</span>
                    </div>
                </li>
                <li>
                    <div>
                        <i className="bi bi-arrow-down"></i>
                        <span>downloads</span>
                    </div>
                </li>
            </ul>
        </aside>
    )
}