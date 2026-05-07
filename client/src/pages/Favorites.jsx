import { useState, useEffect } from "react";
import { getFavorites } from "../api";
import TemplateCard from "../components/TemplateCard";
import { Link } from "react-router-dom";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const res = await getFavorites();
      setFavorites(res.data.favorites);
    } catch (err) {
      console.error("Failed to load favorites:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = (templateId, isFavorited) => {
    if (!isFavorited) {
      setFavorites((prev) => prev.filter((f) => f.id !== templateId));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">❤️ My Favorites</h1>
        <p className="text-gray-500 mt-2">Templates you've saved for later</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="bg-gray-200 h-48 w-full" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-6xl mb-4">💔</p>
          <p className="text-xl font-semibold text-gray-700">No favorites yet</p>
          <p className="text-gray-400 mt-2 mb-6">
            Browse the template library and hit the heart icon to save templates here.
          </p>
          <Link to="/templates" className="btn-primary inline-block">
            Browse Templates
          </Link>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-400 mb-6">
            {favorites.length} template{favorites.length !== 1 ? "s" : ""} saved
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                isFavorited={true}
                onFavoriteToggle={handleFavoriteToggle}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
