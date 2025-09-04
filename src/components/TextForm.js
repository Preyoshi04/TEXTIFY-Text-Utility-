import React, { useState } from "react";
import jsPDF from "jspdf";

export default function TextForm(props) {
  const [text, setText] = useState("");
  const [findWord, setFindWord] = useState("");
  const [replaceWord, setReplaceWord] = useState("");

  // Convert text to Uppercase
  const handleUpperClick = () => {
    if (text.trim() === "") {
        props.showAlertMsg("No text available to change!", "warning");
        return;
    }
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlertMsg(" Converted to Uppercase!", "success");
  };

  // Convert text to Lowercase
  const handleLowerClick = () => {
     if (text.trim() === "") {
        props.showAlertMsg("No text available to change!", "warning");
        return;
     }
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlertMsg(" Converted to Lowercase!", "success");
  };

  // Clear text
  const handleClearText = () => {
     if (text.trim() === "") {
        props.showAlertMsg("No text available to change!", "warning");
        return;
     }
    setText("");
    setFindWord("");
    setReplaceWord("");
    props.showAlertMsg(" Text cleared!", "success");
  };

  // Find & Replace
  const handleReplace = () => {
    if (findWord.trim() === "") {
      props.showAlertMsg("Please enter a word to find!", "warning");
      return;
    }
        // Create case-insensitive regex for the word
    const regex = new RegExp(findWord, "gi");  

    // Replace all occurrences ignoring case
    let newText = text.replace(regex, replaceWord);
    setText(newText);
    props.showAlertMsg(` All occurrences of "${findWord}" replaced!`, "success");
  };

  // Downloading
    const handleDownloadTxt = () => {
    if (text.trim() === "") {
        props.showAlertMsg("No text available to download!", "warning");
        return;
    }

    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "myTextFile.txt";
    document.body.appendChild(element);
    element.click();
    };
    const handleDownloadPdf = () => {
    if (text.trim() === "") {
        props.showAlertMsg("No text available to download!", "warning");
        return;
    }

    const doc = new jsPDF();
    doc.text(text, 10, 10); // (text, x, y)
    doc.save("myTextFile.pdf");
    };

  // Handle typing in textarea
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      {/* Textarea Section */}
      <div
        className="container my-5 shadow p-3 mb-5 rounded"
        style={{
          backgroundColor: props.mode === "light" ? "#E8E8E8" : "",
          color: props.mode === "light" ? "black" : "white",
          borderRadius: 10,
        }}
      >
        <h1>{props.heading}</h1>
        <div className="m-3">
          <textarea
            className="form-control"
            value={text}
            id="myBox"
            rows="10"
            onChange={handleOnChange}
            style={{
              backgroundColor: props.mode === "light" ? "white" : "#030A29",
              color: props.mode === "light" ? "black" : "white",
            }}
          ></textarea>
        </div>

        {/* Buttons */}
        <button
          className="btn btn-outline-secondary m-2"
          onClick={handleUpperClick}
          style={{ color: props.mode === "light" ? "black" : "white" }}
        >
          Convert to Uppercase
        </button>
        <button
          className="btn btn-outline-secondary m-2"
          onClick={handleLowerClick}
          style={{ color: props.mode === "light" ? "black" : "white" }}
        >
          Convert to Lowercase
        </button>
        <button
          className="btn btn-outline-secondary m-2"
          onClick={handleClearText}
          style={{ color: props.mode === "light" ? "black" : "white" }}
        >
          Clear Text
        </button>
        <button
        className="btn btn-outline-secondary m-2"
        onClick={handleDownloadTxt}
        style={{ color: props.mode === "light" ? "black" : "white" }}
        >
        Download as TXT
        </button>

        <button
        className="btn btn-outline-secondary m-2"
        onClick={handleDownloadPdf}
        style={{ color: props.mode === "light" ? "black" : "white" }}
        >
        Download as PDF
        </button>

        {/* Find & Replace Section */}
        <div className="d-flex flex-wrap mt-3">
            <h3>Do you want to replace any word?</h3>
          <input
            type="text"
             className={`form-control m-1 ${
                props.mode === "light" ? "light-placeholder" : "dark-placeholder"
            }`}
            placeholder="Find word"
            value={findWord}
            onChange={(e) => setFindWord(e.target.value)}
            style={{
              backgroundColor: props.mode === "light" ? "white" : "#030A29",
              color: props.mode === "light" ? "black" : "white",
            }}
          />
          <input
            type="text"
             className={`form-control m-1 ${
                props.mode === "light" ? "light-placeholder" : "dark-placeholder"
            }`}
            placeholder="Replace with"
            value={replaceWord}
            onChange={(e) => setReplaceWord(e.target.value)}
            style={{
              backgroundColor: props.mode === "light" ? "white" : "#030A29",
              color: props.mode === "light" ? "black" : "white",
            }}
          />
          <button
            className="btn btn-outline-secondary m-1" style={{ color: props.mode === "light" ? "black" : "white" }}
            onClick={handleReplace}
          >
            Replace
          </button>
        </div>
      </div>

      {/* Summary Section */}
      <div
        className="container shadow p-3 mb-5 rounded"
        style={{
          color: props.mode === "light" ? "black" : "white",
          backgroundColor: props.mode === "light" ? "#E8E8E8" : "#030A29",
          borderRadius: 10,
        }}
      >
        <h2>Your Text Summary</h2>
        <p>
          {
            text.split(/\s+/).filter((value) => {
              return value.length !== 0;
            }).length
          }{" "}
          words and {text.length} characters
        </p>
        <p>
          {0.008 *
            text.split(/\s+/).filter((value) => {
              return value.length !== 0;
            }).length}{" "}
          Minutes read
        </p>
        <h3>Preview</h3>
        <p>
          {text.length > 0
            ? text
            : "Enter something in the textbox above to preview it!"}
        </p>
      </div>
    </>
  );
}
