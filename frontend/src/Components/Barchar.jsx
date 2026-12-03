/** @format */

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import useFetch from "../hooks/useFetch";
import { ChartLine } from "lucide-react";

function Barchar() {
  const { data, loading, error } = useFetch(
    "http://localhost:8000/api/demandeParDepartement",
  );

  console.log(data.resultat);

  return (
    <div className='shadow-lg shadow-gray-200 border border-gray-300 bg-white rounded px-2 pt-4'>
      <div className='flex gap-2 font-semibold justify-center items-center text-lg'>
        <ChartLine />
        <h3>Demandes par départements</h3>
      </div>
      <div className='my-10'>
        <ResponsiveContainer width='100%' height={250}>
          <BarChart data={data.resultat}>
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis
              dataKey='nom_departements'
              interval={0}
              angle={-25}
              textAnchor='end'
              height={80}
              tick={{ fontSize: 11 }}
            />
            <YAxis />
            <Tooltip />
            <Bar dataKey='totalDemande' fill='#3b82f6' />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Barchar;
