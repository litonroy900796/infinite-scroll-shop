import "./App.css";
import ProductsList from "./components/ProductsList";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen p-3">
      <h1 className="text-3xl text-center border-b pb-2 border-blue-500">
        Infinite Scroll system custom
      </h1>
      <ProductsList />
    </div>
  );
}

export default App;
