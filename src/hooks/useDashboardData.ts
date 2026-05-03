import { useState, useEffect, useCallback } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateLineData = () =>
  MONTHS.map((name) => ({ name, visitors: rand(200, 800), sales: rand(50, 400) }));

const generateBarData = () =>
  DAYS.map((name) => ({ name, value: rand(30, 100) }));

const generatePieData = () => [
  { name: "Direct", value: rand(20, 50) },
  { name: "Social", value: rand(15, 40) },
  { name: "Search", value: rand(25, 60) },
  { name: "Email", value: rand(10, 30) },
  { name: "Referral", value: rand(5, 25) },
];

export const useDashboardData = () => {
  const [lineData, setLineData] = useState(generateLineData);
  const [barData, setBarData] = useState(generateBarData);
  const [pieData, setPieData] = useState(generatePieData);
  const [stats, setStats] = useState({
    users: rand(1200, 3500),
    revenue: rand(8000, 25000),
    orders: rand(150, 600),
    rating: rand(40, 50),
  });

  const refresh = useCallback(() => {
    setLineData(generateLineData());
    setBarData(generateBarData());
    setPieData(generatePieData());
    setStats({
      users: rand(1200, 3500),
      revenue: rand(8000, 25000),
      orders: rand(150, 600),
      rating: rand(40, 50),
    });
  }, []);

  // Auto-refresh every 5 seconds
  useEffect(() => {
    const id = setInterval(refresh, 5000);
    return () => clearInterval(id);
  }, [refresh]);

  return { lineData, barData, pieData, stats, refresh };
};
