/** @format */

import React from "react";
import useFetch from "../hooks/useFetch";

function Tester() {
  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/transmettre",
  );

  console.log(data);

  return <div></div>;
}

export default Tester;
