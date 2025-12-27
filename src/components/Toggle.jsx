import useToggle from "../hooks/useToggle.jsx";



const Toggle = () => {
  const [isOn, toggle] = useToggle();

  return (
    <div style={{ marginTop: "20px" }}>
      <h2 style={{ color: isOn ? "green" : "red" }}>
        {isOn ? "ON" : "OFF"}
      </h2>

      <button
        onClick={toggle}
        style={{
          padding: "10px 20px",
          backgroundColor: isOn ? "green" : "red",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Toggle
      </button>
    </div>
  );
};

export default Toggle;
