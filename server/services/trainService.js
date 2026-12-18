// Train Booking Provider abstraction
class TrainService {
  async search({ from, to, date, passengers = 1 }) {
    const irctcUrl = `https://www.irctc.co.in/nget/train-search`;
    const confirmTktUrl = `https://www.confirmtkt.com/rZone`;
    const makeMyTripUrl = `https://www.makemytrip.com/railways/`;

    return {
      success: true,
      isLiveProviderConnected: false,
      searchParams: { from, to, date, passengers },
      note: 'Live train availability requires official IRCTC / railway partner API integration. Direct links below:',
      providers: [
        { name: 'IRCTC Official', url: irctcUrl, type: 'Official Railway Portal', icon: '🚂' },
        { name: 'ConfirmTkt', url: confirmTktUrl, type: 'Live Status & Booking', icon: '🎫' },
        { name: 'MakeMyTrip Trains', url: makeMyTripUrl, type: 'Aggregator', icon: '🚆' },
      ],
    };
  }
}

module.exports = new TrainService();
