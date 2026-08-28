export async function getTouristPlaces(city) {
  // 1. پیدا کردن مختصات شهر با Nominatim
  const geoUrl =
    `https://nominatim.openstreetmap.org/search` +
    `?format=json` +
    `&q=${encodeURIComponent(city)}` +
    `&limit=1`;

  const geoResponse = await fetch(geoUrl);

  if (!geoResponse.ok) {
    throw new Error("Nominatim error");
  }

  const locations = await geoResponse.json();

  if (locations.length === 0) {
    throw new Error("City not found");
  }

  const lat = locations[0].lat;
  const lon = locations[0].lon;

  console.log("City:", city);
  console.log("Coordinates:", lat, lon);

  // 2. پیدا کردن مکان‌های نزدیک با عکس از Wikimedia
  const wikiUrl =
    `https://en.wikipedia.org/w/api.php` +
    `?action=query` +
    `&generator=geosearch` +
    `&prop=coordinates|pageimages` +
    `&ggscoord=${lat}|${lon}` +
    `&ggsradius=10000` +
    `&ggslimit=20` +
    `&piprop=thumbnail|name` +
    `&pithumbsize=500` +
    `&format=json` +
    `&origin=*`;

  const wikiResponse = await fetch(wikiUrl);

  if (!wikiResponse.ok) {
    throw new Error("Wikimedia error");
  }

  const wikiData = await wikiResponse.json();

  const pages = Object.values(wikiData.query?.pages || {});

  // 3. تبدیل نتیجه به خروجی ساده
  const places = pages.map((page) => ({
    name: page.title,
    image: page.thumbnail?.source || null,
    lat: page.coordinates?.[0]?.lat || null,
    lon: page.coordinates?.[0]?.lon || null,
  }));

  console.log("Tourist Places:", places);

  return places;
}

