/** @format */

import React from "react";
import { useState } from "react";

function usePost(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const postData = async (body) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      const resultat = await response.json();

      if (!response.ok) {
        throw new Error(resultat.message);
        console.log(resultat.message);
        return;
      }

      setData(resultat);

      return resultat;
    } catch (error) {
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };
  return { postData, data, loading, error };
}

export default usePost;
