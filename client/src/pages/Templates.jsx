import { useState, useEffect } from "react";
import { getTemplates, getCategories, getFavorites } from "../api";
import TemplateCard from "../components/TemplateCard";
import { useAuth } from "../context/AuthContext";

export default function Templates() {
  const { isLoggedIn } = useAuth();
  const [templates, setTemplates] = useState([]);
  const [categories, setCategories] = useState([]);
  const [favoritedIds, setFavoritedIds] = useState(new Set());
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [isLoggedIn]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [tmplRes, catRes] = await Promise.all([
        getTemplates(),
        getCategories(),
      ]);
      setTemplates(tmplRes.data.templates);
      setCategories(catRes.data.categories);

      if (isLoggedIn) {
        const favRes = await getFavorites();
        const ids = new Set(favRes.data.favorites.map((f) => f.id));
        setFavoritedIds(ids);
      }
    } catch (err) {
      console.error("Failed to load templates:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = (templateId, isFavorited) => {
    setFavoritedIds((prev) => {
      const updated = new Set(prev);
      if (isFavorited) updated.add(templateId);
      else updated.delete(templateId);
      return updated;
    });
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await getTemplates({
        search: search || undefined,
        category: selectedCategory || undefined,
      });
      setTemplates(res.data.templates);
    } catch (err) {
      console.error("Search failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = async (cat) => {
    setSelectedCategory(cat);
    setLoading(true);
    try {
      const res = await getTemplates({
        search: search || undefined,
        category: cat || undefined,
      });
      setTemplates(res.data.templates);
    } catch (err) {
      console.error("Filter failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Template Library</h1>
        <p className="text-gray-500 mt-2">Browse and save your favorite templates</p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-8 flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search templates..."
            className="input-field flex-1"
          />
          <button onClick={handleSearch} className="btn-primary px-5">
            Search
          </button>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => handleCategoryChange("")}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === ""
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="bg-gray-200 h-48 w-full" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-full" />
                <div className="h-3 bg-gray-100 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      ) : templates.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-xl font-semibold text-gray-700">No templates found</p>
          <p className="text-gray-400 mt-1">Try a different search or category</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              isFavorited={favoritedIds.has(template.id)}
              onFavoriteToggle={handleFavoriteToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
