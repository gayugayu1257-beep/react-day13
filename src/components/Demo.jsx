import { useState } from "react";
import useFetch from "../hooks/useFetch";
import useInput from "../hooks/useInput";
import useDebounce from "../hooks/useDebounce";
import usePrevious from "../hooks/usePrevious";
import useHover from "../hooks/useHover";
import useTitle from "../hooks/useTitle";
import useTimeout from "../hooks/useTimeout";
import useClipboard from "../hooks/useClipboard";
import useMediaQuery from "../hooks/useMediaQuery";
import useOnlineStatus from "../hooks/useOnlineStatus";
import useGeolocation from "../hooks/useGeolocation";
import useTheme from "../hooks/useTheme";
import Toggle from "./Toggle";
const Demo = () => {
  // 4️⃣ useFetch
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");

  // 5️⃣ useInput
  const name = useInput("");

  // 6️⃣ useDebounce
  const [search, setSearch] = useState("");
  const debouncedValue = useDebounce(search, 500);

  // 7️⃣ usePrevious
  const prevSearch = usePrevious(search);

  // 8️⃣ useHover
  const [hovered, ref] = useHover();

  // 9️⃣ useTitle
  useTitle("Custom Hooks Page");

  // 🔟 useTimeout
  useTimeout(() => console.log("Hello after 3s"), 3000);

  // 1️⃣1️⃣ useClipboard
  const { copy } = useClipboard();

  // 1️⃣2️⃣ useMediaQuery
  const isMobile = useMediaQuery("(max-width: 768px)");

  // 1️⃣3️⃣ useOnlineStatus
  const isOnline = useOnlineStatus();

  // 1️⃣4️⃣ useGeolocation
  const { latitude, longitude } = useGeolocation();

  // 1️⃣5️⃣ useTheme
  const { theme, toggleTheme } = useTheme();

  return (
    <>

      

      <h2>useInput</h2>
      <input {...name} placeholder="Enter name" />

      <h2>useDebounce</h2>
      <input value={search} onChange={e => setSearch(e.target.value)} />
      <p>Debounced: {debouncedValue}</p>
      <p>Previous: {prevSearch}</p>

      <h2 ref={ref}>useHover: {hovered ? "Hovered" : "Not Hovered"}</h2>

      <h2>useClipboard</h2>
      <button onClick={() => copy("Copied Text")}>Copy</button>

      <h2>useMediaQuery</h2>
      <p>{isMobile ? "Mobile View" : "Desktop View"}</p>

      <h2>useOnlineStatus</h2>
      <p>{isOnline ? "Online" : "Offline"}</p>

      <h2>useGeolocation</h2>
      <p>{latitude}, {longitude}</p>

      <h2>useTheme</h2>
      <button onClick={toggleTheme}>Toggle Theme ({theme})</button>

      <h2>useFetch</h2>
      {loading && <p>Loading...</p>}
      {error && <p>Error</p>}
      {data && data.slice(0, 3).map(u => <p key={u.id}>{u.name}</p>)}
    </>
  );
};

export default Demo;
