import React from 'react'

const Footer = (props) => {

  return (
    <footer>
    <div className="container-fluid text-center" style={{
        backgroundColor: props.mode === "dark" ? "#1a1a1d" : "#F7F2ED",
        color: props.mode === "dark" ? "white" : "black",
        width : "100%",
    }}>
        <p className="mb-1">
          Simplify, format & analyze your text with ease.
        </p>
        <small>
          Made with ❤️ using React.js | © {new Date().getFullYear()} Textify
        </small>
    </div>
    </footer>
  )
}

export default Footer
