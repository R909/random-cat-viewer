import { useEffect, useState } from "react";
import { fetchRandomCat } from "./services/api";
import CatCard from "./components/CatCard";
import Loader from "./components/Loader";

export default function App() {
  const [cat, setCat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadCat = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetchRandomCat();
    //   const image = res?.data?.url || res?.data?.image || "";
      console.log("image",res);

      setCat(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const init = async () => {
    await loadCat();
  };
  init();
}, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-200 flex flex-col items-center justify-center p-4">
      
      <h1 className="text-3xl font-bold mb-6">🐱 Random Cat Viewer</h1>

       <button
        onClick={loadCat}
        disabled={loading}
        className="mt-6 mb-4 px-6 py-3 bg-pink-500 text-white rounded-full shadow hover:bg-pink-600 transition disabled:bg-gray-400"
      >
        {loading ? "Loading..." : "Show Another Cat 🐾"}
      </button>

      {loading && <Loader />}

      {error && (
        <p className="text-red-500 mb-4">{error}</p>
      )}

      {!loading && cat && <CatCard cat={cat} />}

     
    </div>
  );
}