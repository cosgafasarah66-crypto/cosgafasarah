"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorite((favorite) => !favorite)}
      className="mb-8 rounded bg-pink-600 px-4 py-2 text-white hover:bg-pink-700"
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
