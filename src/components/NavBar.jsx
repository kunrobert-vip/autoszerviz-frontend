import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex gap-4">
      <Link to="/">Főoldal</Link>
      <Link to="/customers">Ügyfelek</Link>
      <Link to="/vehicles">Járművek</Link>
      <Link to="/workorders">Munkalapok</Link>
      <Link to="/parts">Alkatrészek</Link>
      <Link to="/mechanics">Szerelők</Link>
    </nav>
  );
}