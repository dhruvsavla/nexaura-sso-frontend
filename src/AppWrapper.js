import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser, clearUser } from "./redux/userSlice";
import axios from "axios";

function AppWrapper({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    // Check for token in URL hash (#token=...)
    const hash = window.location.hash;
    if (hash.startsWith("#token=")) {
      const token = hash.replace("#token=", "");
      console.log("Token found in URL:", token);

      // Exchange token with backend
      axios.post(
        "http://localhost:8081/exchange-token", // Inventory backend
        { token },
        { withCredentials: true }
      )
      .then(() => {
        // Update Redux state after successful exchange
        axios
          .get("http://localhost:8080/getClientInfo", { withCredentials: true })
          .then((res) => {
            dispatch(setUser(res.data));
          })
          .catch(() => {
            dispatch(clearUser());
          });
      })
      .catch((err) => {
        console.error("Token exchange failed:", err);
        dispatch(clearUser());
      });
    } else {
      // No token in URL — fetch current session info from SSO
      axios
        .get("http://localhost:8080/getClientInfo", { withCredentials: true })
        .then((res) => {
          if (res.data?.email) dispatch(setUser(res.data));
          else dispatch(clearUser());
        })
        .catch(() => dispatch(clearUser()));
    }
  }, [dispatch]);

  return <>{children}</>;
}

export default AppWrapper;
