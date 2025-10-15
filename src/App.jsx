import { Heading} from "./Heading.jsx"
import { MenuView } from "./MenuView.jsx"
import { MenuItems } from "./MenuItems.jsx"
import HomeBodyLeft from "./HomeBodyLeft.jsx"
import HomeBodyRight from "./HomeBodyRight.jsx"
import React from "react";
import './App.css'
export default function App() {
    const [isOpen, setIsOpen] = React.useState(false);
    return (
        <div>
            <Heading setIsOpen={setIsOpen} isOpen={isOpen}  />
            <div>
                <div className="body-left">
                    <MenuItems isOpen={isOpen}/>
                </div>
                <div className="body-right" style={{paddingLeft: isOpen ? "280px" : "90px"}}>
                    <div className="body-home-top">
                        <MenuView />
                    </div>
                    <div className="home-box" style={{width: isOpen ? "calc(100vw - 300px)" : "calc(100vw - 120px)"}} >
                        <div className="box-left">
                            <HomeBodyLeft />
                        </div>
                        <div className="box-right">
                            <HomeBodyRight />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
