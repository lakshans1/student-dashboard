import TheameProvider from "./TheameContext";
import TheameComponent from "./TheameComponent";

function Theme(){
    return(
        <TheameProvider>
            <TheameComponent/>
        </TheameProvider>
    );
}

export default Theme;