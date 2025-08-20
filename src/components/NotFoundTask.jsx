import { useNavigate } from "react-router-dom";

export const NotFoundTask = () => {
    const navigate = useNavigate();
    return (
        <>
            <h1 style={{"color": "white"}}>this page not found</h1>
            <button style={{"width": "250px"}} onClick={() => navigate("/")}>Назад</button>
        </>
    )
}