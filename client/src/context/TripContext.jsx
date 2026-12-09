import React, { createContext, useContext, useState } from 'react';

const TripContext = createContext(null);

export const TripProvider = ({ children }) => {
  const [currentTrip, setCurrentTrip] = useState(null);
  const [generatedItinerary, setGeneratedItinerary] = useState(null);
  const [planningData, setPlanningData] = useState(null);

  const setTripPlanningData = (data) => {
    setPlanningData(data);
  };

  const clearTrip = () => {
    setCurrentTrip(null);
    setGeneratedItinerary(null);
    setPlanningData(null);
  };

  return (
    <TripContext.Provider value={{
      currentTrip,
      setCurrentTrip,
      generatedItinerary,
      setGeneratedItinerary,
      planningData,
      setTripPlanningData,
      clearTrip,
    }}>
      {children}
    </TripContext.Provider>
  );
};

export const useTrip = () => {
  const context = useContext(TripContext);
  if (!context) throw new Error('useTrip must be used within TripProvider');
  return context;
};

export default TripContext;
