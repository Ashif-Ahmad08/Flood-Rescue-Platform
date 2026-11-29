import { redirect } from "next/navigation";

export default function HomePage() {
  // Start visitors at the sign-in flow before exposing the workspace routes.
  redirect("/login");
}
