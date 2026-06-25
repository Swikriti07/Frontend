import Sidebar from "./components/Sidebar";
import Footer from "./components/footer";
import Forms from "./components/form";

function App() {
  return (
    <>
      <Sidebar />
      <div className="min-h-[90vh]">
        <Forms />
      </div>
      <Footer />
    </>
  );
}

export default App;
