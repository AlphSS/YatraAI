class HotelService {
  async search({ destination, checkIn, checkOut, guests = 2, rooms = 1, budget }) {
    const bookingUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(destination)}`;
    const agodaUrl = `https://www.agoda.com/search?city=${encodeURIComponent(destination)}`;
    const tripAdvisorUrl = `https://www.tripadvisor.in/Hotels-g${encodeURIComponent(destination)}`;

    return {
      success: true,
      isLiveProviderConnected: false,
      searchParams: { destination, checkIn, checkOut, guests, rooms, budget },
      note: 'External booking architecture ready. To book directly, explore official hotel partners below:',
      providers: [
        { name: 'Booking.com', url: bookingUrl, icon: '🏨' },
        { name: 'Agoda', url: agodaUrl, icon: '🌟' },
        { name: 'TripAdvisor', url: tripAdvisorUrl, icon: '🧳' },
      ],
    };
  }
}

module.exports = new HotelService();
