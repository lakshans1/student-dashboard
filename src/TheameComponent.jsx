import { useContext } from "react";
import { TheameContext } from "./TheameContext";

function TheameComponent(){
    const {theme,toggleTheme} = useContext(TheameContext);

    return(
        <div style={{
            backgroundColor : theme === "light" ? "white" : "black",
            color : theme === "light" ? "wgite" : "black",
            minHeight : "100vh",
            padding : "20px"
        }}>

            <h2>Current Theme : {theme}</h2>

            <button onClick={toggleTheme}>
                Toggle Theme
            </button>

        </div>
    )
}

export default TheameComponent;