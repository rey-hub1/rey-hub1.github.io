export const canEditPortfolio =
  import.meta.env.DEV && ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);

export async function readPortfolio(collection) {
  try {
    const response = await fetch(`/portfolio-content/${collection}.json`, {
      cache: "no-cache",
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return { data: await response.json(), error: null };
  } catch (error) {
    return { data: null, error };
  }
}

export async function editPortfolio(collection, mutation, images = []) {
  const body = new FormData();
  body.set("mutation", JSON.stringify(mutation));
  images.forEach((image) => body.append("images", image));

  try {
    const response = await fetch(`/api/portfolio-content/${collection}`, {
      method: "POST",
      headers: { "X-Portfolio-Edit": "1" },
      body,
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.message || `Gagal menyimpan konten lokal (HTTP ${response.status}).`);
    }
    return { error: null };
  } catch (error) {
    return { error };
  }
}
