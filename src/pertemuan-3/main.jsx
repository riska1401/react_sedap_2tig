import { createRoot } from "react-dom/client";
import TailwindCSS from "./TailwindCSS";
import Container2 from "./Container2";
import "./tailwind.css";
import UserForm from "./UserForm";
import HitungGajiForm from "./HitungGajiForm";

createRoot(document.getElementById("root")).render(
  <div>
    <Container2>
      <TailwindCSS />
      <UserForm/>
      <HitungGajiForm/>
    </Container2>
  </div>,
);

