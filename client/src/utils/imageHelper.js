// Curated high-resolution fallback photos for travel categories and Indian destinations
export const DESTINATION_HERO_IMAGES = {
  default: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1600&q=80',
  goa: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
  jaipur: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
  delhi: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
  mumbai: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80',
  kerala: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
  manali: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
  ladakh: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
  agra: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
  varanasi: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
  udaipur: 'https://images.unsplash.com/photo-1615836245337-f5b9b230dd6c?auto=format&fit=crop&w=1200&q=80',
  shimla: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=80',
  rishikesh: 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&w=1200&q=80',
  kashmir: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=80',
};

export const CATEGORY_PLACE_IMAGES = {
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
  fort: [
    'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1585136917228-569d659d4c20?auto=format&fit=crop&w=800&q=80',
  ],
  mountain: [
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
  ],
  temple: [
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1609137144822-44169720443e?auto=format&fit=crop&w=800&q=80',
  ],
};

/**
 * Returns a high-res travel image for any destination or location name
 */
export const getDestinationImage = (destination = '') => {
  if (!destination) return DESTINATION_HERO_IMAGES.default;
  const lower = destination.toLowerCase().trim();
  for (const [key, url] of Object.entries(DESTINATION_HERO_IMAGES)) {
    if (lower.includes(key)) return url;
  }
  return DESTINATION_HERO_IMAGES.default;
};

/**
 * Gets a contextual travel image for places, hotels, dining, and attractions
 */
export const getContextualPlaceImage = (name = '', destination = '', type = 'attraction') => {
  const combined = `${name} ${destination}`.toLowerCase();

  for (const [city, url] of Object.entries(DESTINATION_HERO_IMAGES)) {
    if (city !== 'default' && combined.includes(city)) {
      if (type === 'hotel') return CATEGORY_PLACE_IMAGES.hotel[0];
      if (type === 'restaurant') return CATEGORY_PLACE_IMAGES.restaurant[0];
      return url;
    }
  }

  if (combined.includes('beach') || combined.includes('cove') || combined.includes('coast')) {
    return CATEGORY_PLACE_IMAGES.beach[0];
  }
  if (combined.includes('fort') || combined.includes('palace') || combined.includes('mahal')) {
    return CATEGORY_PLACE_IMAGES.fort[0];
  }
  if (combined.includes('temple') || combined.includes('mandir') || combined.includes('church') || combined.includes('ashram')) {
    return CATEGORY_PLACE_IMAGES.temple[0];
  }
  if (combined.includes('hill') || combined.includes('peak') || combined.includes('valley') || combined.includes('mountain') || combined.includes('pass')) {
    return CATEGORY_PLACE_IMAGES.mountain[0];
  }

  const list = CATEGORY_PLACE_IMAGES[type] || CATEGORY_PLACE_IMAGES.attraction;
  return list[Math.floor(Math.random() * list.length)];
};
