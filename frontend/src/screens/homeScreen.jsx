import NavBar from "../components/navbar";

function HomeScreen(){
    return(
        <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden font-sans">
            <NavBar />
            <h1>Welcome to the Home Screen</h1>
        </div>
    );
}
export default HomeScreen;