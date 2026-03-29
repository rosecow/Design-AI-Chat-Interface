import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  return (
    <div className="font-sans antialiased">
      <RouterProvider router={router} />
    </div>
  );
}
