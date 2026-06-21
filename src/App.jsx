import Home from "./components/home";
import NavBar from "./components/navbar";

function App() {
  return (
    <main
      className="min-h-screen overflow-hidden border-t-4 border-[#1b76b8] bg-[#282c33] font-mono text-[#ffffff]"
      id="home"
    >
      <NavBar />

      <Home />
    </main>
  );
}

export default App;
