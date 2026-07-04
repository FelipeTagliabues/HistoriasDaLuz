import "./App.css";
import { Header } from "./components/Header";
import { Divider } from "./components/Divider";
import { Home } from "./components/Home";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Divider />
      <Home />
      <Divider variant="inferior" />
      <Footer />
    </>
  );
}

export default App;
