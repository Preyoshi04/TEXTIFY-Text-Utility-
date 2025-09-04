import React from 'react';

export default function Alert(props) {

  const capitalize = (word) => {
    if (!word) return "";
    word = word.toLowerCase();
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

  return (
    <>
    <div className="container" style={{height:50}}>
      {props.alertmsg && (
        <div className="alert alert-success d-flex align-items-center" role="alert">
          <strong>{capitalize(props.alertmsg.type)}:</strong> {props.alertmsg.msg}
        </div>  
      )}
      </div>
    </>
  )
}
