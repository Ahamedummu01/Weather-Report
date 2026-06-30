import { Link } from "react-router-dom";

function Navbar() {
    return (
        // Navbar Section
        <section className="Navbar">
            <div className="Navbar__Part1">
                <h1>Student Favourite List</h1>
            </div>
            <div className="Navbar__Part2">
                <h2><Link to="/">Students</Link></h2>
                <h2><Link to="/favourites">Favourites</Link></h2>
            </div>
        </section>
    )
}
export default Navbar;