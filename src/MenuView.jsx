import { menuItems } from "./data.js"
import { useRef } from "react"
import "./App.css"
export function MenuView() {
    const listRef = useRef(null);
    const scrollLeft = () => {
        listRef.current.scrollBy({left: -200, behavior: 'smooth'});
    }
    const scrollRight = () => {
        listRef.current.scrollBy({left: 200, behavior: 'smooth'});
    }
    return (
        <div className="menu-view">
            <button onClick={scrollLeft} className="left-btn"></button>
            <ul ref={listRef}>
                {menuItems.map((item, index) => (
                    <li key={index} className="menu-items">{item}</li>
                ))}
            </ul>
            <button onClick={scrollRight} className="right-btn"></button>
        </div>
    );
}