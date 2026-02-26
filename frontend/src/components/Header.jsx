import { useState, useEffect } from 'react'

function Header() {
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="pos-header">
            <div className="header-brand-wrap">
                <span className="header-brand">Nexcrest</span>
                <span className="header-pos-tag">POS</span>
            </div>

            <div className="header-clock-pill">
                <span className="clock-icon">🕐</span>
                <span className="clock-time">
                    {time.toLocaleTimeString('en-US', { hour12: false })}
                </span>
            </div>

            <div className="header-user">
                <div className="user-avatar">A</div>
                <div>
                    <div className="user-name">Admin</div>
                    <div className="user-role">Store Manager</div>
                </div>
            </div>
        </div>
    )
}

export default Header
