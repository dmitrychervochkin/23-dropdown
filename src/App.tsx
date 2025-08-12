import { useState } from "react";
import "./App.scss";
import { Dropdown } from "./components";

function App() {
    const [isOpen, setIsOpen] = useState(false);
    const [page, setPage] = useState("Home");

    return (
        <div className="app">
            <button className="app__btn" onClick={() => setIsOpen(!isOpen)}>{`${
                isOpen ? "Закрыть" : "Открыть"
            } dropdown`}</button>
            <Dropdown isOpen={isOpen} setIsOpen={setIsOpen} setPage={setPage} />
            <div className="page">{page} page</div>
        </div>
    );
}

export default App;
