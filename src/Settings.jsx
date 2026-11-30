import { useNavigate } from "react-router-dom";

function Settings (){
    const navigate = useNavigate();

    return(
        <div>
            <h2>Settings Page</h2>

            <button onClick={()=> navigate("/")}>
                Go to Home
            </button>

            <button onClick={()=> navigate("/profile")}>
                Go to Profile
            </button>
        </div>
    )
}

export default Settings;