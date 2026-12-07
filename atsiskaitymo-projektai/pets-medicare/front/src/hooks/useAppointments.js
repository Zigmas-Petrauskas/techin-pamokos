import { useEffect, useState } from "react";

import { getAppointments } from "../services/appointmentsService.js";

// Vizitų sąrašo ir filtrų valdymas
export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Paieškos ir rūšiavimo būsena
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("visitDate");
  const [sortOrder, setSortOrder] = useState("asc");

  // Vizitų sąrašo atnaujinimo būsena
  const [refreshKey, setRefreshKey] = useState(0);

  // Vizitų gavimas pasikeitus filtrams
  useEffect(() => {
    let isActive = true;

    const loadAppointments = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await getAppointments({
          search: search.trim(),
          sortBy,
          sortOrder,
        });

        if (isActive) {
          setAppointments(response.data);
        }
      } catch (error) {
        if (isActive) {
          setAppointments([]);
          setError(
            error.response?.data?.message || "Nepavyko gauti vizitų sąrašo.",
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    // Užklausą vykdome po trumpos paieškos pauzės
    const timeoutId = setTimeout(loadAppointments, 300);

    return () => {
      isActive = false;
      clearTimeout(timeoutId);
    };
  }, [search, sortBy, sortOrder, refreshKey]);

  // Atnaujiname vizitus po kūrimo, redagavimo ar trynimo
  const refreshAppointments = () => {
    setRefreshKey((previous) => previous + 1);
  };

  return {
    appointments,
    isLoading,
    error,
    search,
    setSearch,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    refreshAppointments,
  };
};
