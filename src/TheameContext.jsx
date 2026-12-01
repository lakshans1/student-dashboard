import { createContext,useState } from "react";

export const TheameContext = createContext();

function TheameProvider ({children}){
    const [theme,setTheme] = useState("light");

    const toggleTheme = () =>{

        if (theme === "light"){
            setTheme("dark");
        }else{
            setTheme("light");
        }
    };

    return(
        <TheameContext.Provider value={{theme,toggleTheme}}>
            {children}
        </TheameContext.Provider>
    );

}

export default TheameProvider;