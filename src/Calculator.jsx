import React from "react";
import { useState } from "react";

function Calculator() {
  const [value, setValue] = useState("");

  const styles = {
    container: {
      width: "250px",
      margin: "50px auto",
      padding: "20px",
      border: "2px solid #333",
      borderRadius: "10px",
      textAlign: "center",
      backgroundColor: "#f5f5f5",
    },
    display: {
      width: "100%",
      height: "40px",
      fontSize: "20px",
      marginBottom: "15px",
      textAlign: "right",
      paddingRight: "10px",
    },
    buttons: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "10px",
    },
    button: {
      height: "40px",
      fontSize: "18px",
      cursor: "pointer",
    },
  };

  const handleClick = (btn) => {
    if (btn === "C") {
      setValue("");
    } else if (btn === "=") {
      try {
        setValue(eval(value).toString());
      } catch {
        setValue("Error");
      }
    } else {
      setValue(value + btn);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Calculator</h2>
      <input style={styles.display} value={value} readOnly />

      <div style={styles.buttons}>
        {[
          "7",
          "8",
          "9",
          "/",
          "4",
          "5",
          "6",
          "*",
          "1",
          "2",
          "3",
          "-",
          "0",
          ".",
          "=",
          "+",
          "C",
        ].map((btn) => (
          <button
            key={btn}
            style={styles.button}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
