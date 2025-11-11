const UNSPLASH_ACCESS_KEY = "EAMxDMSXhfQejI8UVOxtpw3e5wcZKC5D10ZSqnl_vxA"; // substitui por uma key real, ou deixa em branco para modo sem conta

export async function getCityImage(city: string) {
  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(city)}&client_id=${UNSPLASH_ACCESS_KEY}&per_page=1`
    );

    if (!response.ok) {
      throw new Error("Erro ao buscar imagem");
    }

    const data = await response.json();
    if (data.results.length > 0) {
      return data.results[0].urls.small;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Erro ao obter imagem:", error);
    return null;
  }
}
