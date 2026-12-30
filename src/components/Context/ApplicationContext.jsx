
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import supabase from "../../supabase/supabaseClient";
import { useAuth } from "./AuthContext";

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const { session } = useAuth();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      if (!session) {
        setApplications([]);
        setLoading(false);
        return;
      }

      setLoading(true);

      const { data, error } = await supabase
        .from("applications")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching applications:", error.message);
      } else {
        setApplications(data);
      }

      setLoading(false);
    };

    fetchApplications();
  }, [session]);

  return (
    <ApplicationContext.Provider
      value={{ applications, setApplications, loading }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplications = () => useContext(ApplicationContext);

export default ApplicationContext;
