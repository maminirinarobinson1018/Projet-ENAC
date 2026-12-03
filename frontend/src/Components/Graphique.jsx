/** @format */

import React from "react";
import useFetch from "../hooks/useFetch";
import {
  Cell,
  Pie,
  PieChart,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartPie } from "lucide-react";

const Graphique = () => {
  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/graphique",
  );

  if (loading) {
    return <p>Chargement...</p>;
  }
  if (error) {
    return <p>{error.message}</p>;
  }

  const resultat = data?.resultat || [];

  const colors = [
    "#5B91A3",
    "#FF5722",
    "#396000",
    "#FBA17E",
    "#F4BE38",
    "#8E1523",
  ];

  console.log(data.resultat);

  return (
    <div className='shadow-lg shadow-gray-200 border border-gray-300 bg-white rounded px-2 py-5.5'>
      <div className='flex gap-2 justify-center items-center font-semibold'>
        <ChartPie />
        <h3 className='text-lg text-center'>Répartition par status</h3>
      </div>
      <ResponsiveContainer width='100%' height={300}>
        <PieChart>
          <Pie
            data={resultat}
            dataKey='total'
            nameKey='status'
            cx='50%'
            cy='50%'
            outerRadius={100}
            label
          >
            {resultat.map((result, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Graphique;
