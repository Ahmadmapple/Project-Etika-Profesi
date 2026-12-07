import NavBar from "../components/navbar";

function ProfileScreen(){
    return(
        <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden font-sans">
            <NavBar />
            <h1>Welcome to the Profile Screen</h1>
        </div>
    );
}
export default ProfileScreen;