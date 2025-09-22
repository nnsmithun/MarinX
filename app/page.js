import 'leaflet/dist/leaflet.css';
import Image from "next/image";
import Viz from "@/app/compo/Viz.js"
import MarineVizDashboard from "@/app/compo/generateMarineData.js";
import Nav from "@/app/compo/Nav.js";
import Landing from "@/app/compo/Landing.js";
import Explore from "@/app/compo/Explore.js";
import Exploretwo from "@/app/compo/Exploretwo.js";
import MarineTerminalDashboard from '@/app/compo/MarineTerminalDashboard.js';
export default function Home() {
  return (
    <div>
      <Landing />
   </div>
  );
}
