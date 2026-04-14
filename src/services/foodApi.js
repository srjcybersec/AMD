import axios from "axios";

export async function searchOpenFoodFacts(term) {
  const response = await axios.get(
    `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
      term
    )}&search_simple=1&action=process&json=1&page_size=5`
  );

  return response.data?.products ?? [];
}
