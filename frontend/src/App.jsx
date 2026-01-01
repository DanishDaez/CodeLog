import "./App.css";
import AddSnippet from "./components/AddSnippet";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import SnippetCard from "./components/SnippetCard";

function App() {
  return (
    <>
      <Navbar />
      <AddSnippet />
      <Home />
    </>
  );
}

export default App;
