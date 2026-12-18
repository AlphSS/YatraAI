const axios = require('axios');

// In-memory cache to avoid redundant network calls
const imageCache = new Map();

// Curated high-resolution fallback photos for top destinations and categories
const CATEGORY_FALLBACKS = {
  hotel: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
  ],
  restaurant: [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  ],
  attraction: [
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
  ],
  beach: [
    'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
  ],
  mountain: [
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  ],
  fort: [
    'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1585136917228-569d659d4c20?auto=format&fit=crop&w=800&q=80',
  ],
  temple: [
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1609137144822-44169720443e?auto=format&fit=crop&w=800&q=80',
  ],
};

const DESTINATION_THEMES = {
  goa: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
  jaipur: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
  delhi: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80',
  mumbai: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=800&q=80',
  kerala: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
  manali: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
  ladakh: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80',
  agra: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
  varanasi: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
  udaipur: 'https://images.unsplash.com/photo-1615836245337-f5b9b230dd6c?auto=format&fit=crop&w=800&q=80',
};

// Pick a fallback based on category or destination
const getFallbackImage = (placeName = '', destination = '', type = 'attraction') => {
  const lowerName = (placeName + ' ' + destination).toLowerCase();

  for (const [city, img] of Object.entries(DESTINATION_THEMES)) {
    if (lowerName.includes(city)) return img;
  }

  if (lowerName.includes('beach') || lowerName.includes('cove') || lowerName.includes('coast')) {
    return CATEGORY_FALLBACKS.beach[Math.floor(Math.random() * CATEGORY_FALLBACKS.beach.length)];
  }
  if (lowerName.includes('fort') || lowerName.includes('palace') || lowerName.includes('mahal') || lowerName.includes('castle')) {
    return CATEGORY_FALLBACKS.fort[Math.floor(Math.random() * CATEGORY_FALLBACKS.fort.length)];
  }
  if (lowerName.includes('temple') || lowerName.includes('mandir') || lowerName.includes('mosque') || lowerName.includes('church') || lowerName.includes('ashram')) {
    return CATEGORY_FALLBACKS.temple[Math.floor(Math.random() * CATEGORY_FALLBACKS.temple.length)];
  }
  if (lowerName.includes('peak') || lowerName.includes('hill') || lowerName.includes('mountain') || lowerName.includes('trek') || lowerName.includes('valley')) {
    return CATEGORY_FALLBACKS.mountain[Math.floor(Math.random() * CATEGORY_FALLBACKS.mountain.length)];
  }

  const catList = CATEGORY_FALLBACKS[type] || CATEGORY_FALLBACKS.attraction;
  return catList[Math.floor(Math.random() * catList.length)];
};

/**
 * Fetch authentic photo from Wikipedia/Wikimedia for a place or hotel
 */
const getOriginalPlaceImage = async (placeName, destination = '', type = 'attraction') => {
  if (!placeName) return getFallbackImage(placeName, destination, type);

  const cleanName = placeName.replace(/[\(\)\[\]]/g, '').trim();
  const cacheKey = `${cleanName.toLowerCase()}|${(destination || '').toLowerCase()}`;

  if (imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey);
  }

  // Potential queries in descending order of specificity
  const queries = [
    `${cleanName} ${destination}`.trim(),
    cleanName,
  ];

  for (const query of queries) {
    try {
      const sRes = await axios.get('https://en.wikipedia.org/w/api.php', {
        params: {
          action: 'query',
          list: 'search',
          srsearch: query,
          format: 'json',
          srlimit: 2,
        },
        headers: { 'User-Agent': 'YatraAITravelApp/1.0 (travel@yatra.ai)' },
        timeout: 2200,
      });

      const searchHits = sRes.data?.query?.search || [];
      for (const hit of searchHits) {
        const title = hit.title;
        // Avoid irrelevant articles like disambiguation pages
        if (title.toLowerCase().includes('disambiguation')) continue;

        const pRes = await axios.get('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title), {
          headers: { 'User-Agent': 'YatraAITravelApp/1.0 (travel@yatra.ai)' },
          timeout: 2200,
        });

        const imgUrl = pRes.data?.thumbnail?.source || pRes.data?.originalimage?.source;
        if (
          imgUrl &&
          !imgUrl.includes('film') &&
          !imgUrl.includes('Logo') &&
          !imgUrl.includes('Icon') &&
          !imgUrl.includes('Flag') &&
          !imgUrl.includes('Map')
        ) {
          // Found an authentic photo of the actual place
          imageCache.set(cacheKey, imgUrl);
          return imgUrl;
        }
      }
    } catch (err) {
      // Continue to next query or fallback
    }
  }

  // If Wikipedia search did not return a photo, use rich curated fallback
  const fallback = getFallbackImage(cleanName, destination, type);
  imageCache.set(cacheKey, fallback);
  return fallback;
};

/**
 * Enriches an entire itinerary with photos for activities, hotels, dining, and hidden gems
 */
const enrichItineraryWithImages = async (itinerary, destination = '') => {
  if (!itinerary) return itinerary;

  const tasks = [];

  // 1. Days and activities
  if (Array.isArray(itinerary.days)) {
    for (const day of itinerary.days) {
      // Activities
      ['morning', 'afternoon', 'evening', 'night'].forEach(slot => {
        if (Array.isArray(day[slot])) {
          day[slot].forEach(act => {
            if (act && act.place) {
              tasks.push(
                getOriginalPlaceImage(act.place, destination, 'attraction').then(img => {
                  act.photo = img;
                })
              );
            }
          });
        }
      });

      // Hotel
      if (day.hotel && day.hotel.name) {
        tasks.push(
          getOriginalPlaceImage(day.hotel.name, destination, 'hotel').then(img => {
            day.hotel.photo = img;
          })
        );
      }

      // Restaurants
      if (Array.isArray(day.restaurants)) {
        day.restaurants.forEach(rest => {
          if (rest && rest.name) {
            tasks.push(
              getOriginalPlaceImage(rest.name, destination, 'restaurant').then(img => {
                rest.photo = img;
              })
            );
          }
        });
      }
    }
  }

  // 2. Hidden Gems
  if (Array.isArray(itinerary.hiddenGems)) {
    itinerary.hiddenGems.forEach(gem => {
      if (gem && gem.name) {
        tasks.push(
          getOriginalPlaceImage(gem.name, destination, 'attraction').then(img => {
            gem.photo = img;
          })
        );
      }
    });
  }

  // Execute all in parallel with safety
  await Promise.allSettled(tasks);
  return itinerary;
};

/**
 * Enriches a list of nearby or explore places with real photos
 */
const enrichPlacesList = async (places = [], destination = '', type = 'attraction') => {
  if (!Array.isArray(places) || places.length === 0) return places;

  // Process top 15 in parallel for speed
  const tasks = places.slice(0, 15).map(async place => {
    if (!place.photo) {
      place.photo = await getOriginalPlaceImage(place.name, destination, type);
    }
    return place;
  });

  await Promise.allSettled(tasks);

  // For any remaining places beyond 15, provide fallback
  for (let i = 15; i < places.length; i++) {
    if (!places[i].photo) {
      places[i].photo = getFallbackImage(places[i].name, destination, type);
    }
  }

  return places;
};

module.exports = {
  getOriginalPlaceImage,
  enrichItineraryWithImages,
  enrichPlacesList,
  getFallbackImage,
};
