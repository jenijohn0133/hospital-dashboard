import React from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", sosCount: 5, responseTime: 12 },
  { day: "Tue", sosCount: 8, responseTime: 10 },
  { day: "Wed", sosCount: 3, responseTime: 15 },
  { day: "Thu", sosCount: 6, responseTime: 11 },
  { day: "Fri", sosCount: 9, responseTime: 9 },
  { day: "Sat", sosCount: 4, responseTime: 13 },
  { day: "Sun", sosCount: 7, responseTime: 10 },
];

export default function Analytics() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>📊 Hospital Analytics</h2>
      <p>Overview of SOS responses this week</p>

      <div style={{ width: "100%", height: 300, marginTop: 20 }}>
        <h3>SOS Count per Day</h3>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sosCount" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ width: "100%", height: 300, marginTop: 40 }}>
        <h3>Average Response Time (mins)</h3>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="responseTime" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
