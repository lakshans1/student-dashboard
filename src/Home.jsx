import { useNavigate } from "react-router-dom";

function Home(){
    const navigate = useNavigate();

    return(
        <div>
        <h2>Wellcome to the Home Page</h2>

        <button onClick={() => navigate("/profile")}>
            Go to Profile
        </button>

        <button onClick={() => navigate("/settings")}>
            Go to Settings
        </button>
        </div>
    );
}

export default Home;