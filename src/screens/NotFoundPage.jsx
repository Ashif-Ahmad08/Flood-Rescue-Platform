// Unknown routes return to the overview instead of rendering a blank screen.
import Link from "next/link";
import { useAppContext } from "../context/AppContext.jsx";

export default function NotFoundPage() {
  // Use shared translations so the fallback matches the selected interface language.
  const { copy } = useAppContext();
  return <section className="panel not-found"><h1>{copy.notFound}</h1><Link href="/dashboard">{copy.returnOverview}</Link></section>;
}
