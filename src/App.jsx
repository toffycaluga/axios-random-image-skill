import { useCallback, useEffect, useState } from "react";
import FetchImageButton from "./components/FetchImageButton";
import RandomImageCard from "./components/RandomImageCard";
import { getRandomImage } from "./services/imageApi";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRandomImage = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const newImage = await getRandomImage();

      setImage(newImage);
    } catch (requestError) {
      console.error("Error fetching image:", requestError);

      setError(
        "No fue posible obtener una imagen. Inténtalo nuevamente.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRandomImage();
  }, [fetchRandomImage]);

  return (
    <main className="app">
      <section className="random-image-section">
        <h1>Random Image</h1>

        {isLoading && !image && (
          <p className="status-message">Loading image...</p>
        )}

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <RandomImageCard image={image} />

        <FetchImageButton
          onFetchImage={fetchRandomImage}
          isLoading={isLoading}
        />
      </section>
    </main>
  );
}

export default App;