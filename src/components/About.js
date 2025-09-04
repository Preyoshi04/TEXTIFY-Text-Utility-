import React from "react";

export default function About(props) {
  return (
    <div
      className="container my-4"
      style={{
        backgroundColor: props.mode === "dark" ? "#06063B" : "#E8E8E8",
        color: props.mode === "dark" ? "white" : "black",
        padding: "20px",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <h1 className=" shadow p-3 mb-5 rounded m-3 text-center">
        ✨ Welcome to TEXTIFY ✨
      </h1>
      <p className=" fs-5">
        <h2><strong>🔹Features Available:<br/></strong></h2><br/>

        Dark & Light Mode - Switch seamlessly for better readability.<br/>
        Text Transformations - Convert your text to UPPERCASE or lowercase instantly.<br/>
        Clear Text - Remove all text with a single click.<br/>
        Text Summary - Get word count, character count, and estimated reading time.<br/>
        Live Preview - See your text updates in real time.<br/>
        Find & Replace - Replace any word (case-insensitive) throughout your text.<br/>
        Download - Download your text file as .txt or .pdf versions.<br/><br/>

        <strong>This tool is designed to boost your productivity, editing speed, and text analysis experience.</strong>
      </p>
      <p className=" shadow p-3 mb-5 rounded p-5 fs-4">
        Whether you are a student, developer, or content creator, Textify
        helps you save time and work more efficiently with your text.
      </p>
      <hr />
      <p
        className="text-center shadow p-3 mb-5 rounded"
        style={{
          backgroundColor: props.mode === "dark" ? "#1a1a1d" : "white",
          color: props.mode === "dark" ? "white" : "black",
          transition: "all 0.3s ease-in-out",
        }}
      >
        <strong>Current Mode:</strong>{" "}
        {props.mode === "dark" ? "Dark Mode 🌙" : "Light Mode ☀️"}
      </p>
    </div>
  );
}
