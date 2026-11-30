import { useNavigate } from "react-router-dom";


function Profile (){
    const navigate = useNavigate();

    return(
        <div>
            <h2>Profile Page</h2>

            <button onClick={()=>navigate("/")}>
                Go to Home
            </button>

            <button onClick={()=> navigate("/settings")}>
                Go to Settings
            </button>
        </div>
    );
}

export default Profile;