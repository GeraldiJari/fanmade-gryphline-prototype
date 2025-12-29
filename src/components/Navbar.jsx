export default function Navbar({ onNavigate }) {
  return (
    <div className="fixed top-0 inset-x-0  text-white flex justify-center gap-6 p-4 z-50">
      <button onClick={() => onNavigate("point1")}>Home</button>
      <button onClick={() => onNavigate("point2")}>Games</button>
      <button onClick={() => onNavigate("point3")}>Features</button>
    </div>
  );
}
