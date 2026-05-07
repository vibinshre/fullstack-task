import { useState } from "react";
import { toggleFavorite } from "../api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function TemplateCard({ template, isFavorited = false, onFavoriteToggle }) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [favorited, setFavorited] = useState(isFavorited);
  const [loading, setLoading] = useState(false);

  const handleFavorite = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    setLoading(true);
    try {
      const res = await toggleFavorite(template.id);
      setFavorited(res.data.favorited);
      if (onFavoriteToggle) onFavoriteToggle(template.id, res.data.favorited);
    } catch (err) {
      console.error("Toggle favorite failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card group">
      <div className="relative overflow-hidden">
        <img
          src={template.thumbnail_url}
          alt={template.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/600x400?text=Template";
          }}
        />
        <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-medium px-2 py-1 rounded-full">
          {template.category}
        </span>
        <button
          onClick={handleFavorite}
          disabled={loading}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-md ${
            favorited
              ? "bg-red-500 text-white hover:bg-red-600"
              : "bg-white text-gray-400 hover:bg-red-50 hover:text-red-500"
          }`}
          title={favorited ? "Remove from favorites" : "Add to favorites"}
        >
          {loading ? (
            <span className="animate-spin text-xs">⏳</span>
          ) : (
            <span className="text-sm">{favorited ? "❤️" : "🤍"}</span>
          )}
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 text-lg mb-1 truncate">{template.name}</h3>
        <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{template.description}</p>
      </div>
    </div>
  );
}
