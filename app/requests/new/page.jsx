// The server supplies the compact state list; the form loads districts on demand.
import NewRequestPage from "../../../src/screens/NewRequestPage.jsx";
import { getStateOptions } from "../../../src/data/indiaLocations.js";

export default function NewRequestRoute() {
  return <NewRequestPage states={getStateOptions()} />;
}
