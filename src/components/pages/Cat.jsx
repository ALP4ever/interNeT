import React, { Component } from "react";

export default class Cat extends Component {
  render() {
    return (
      <div>
        <img 
          src="https://cataas.com/cat" 
          alt="Cat" 
          style={{ maxWidth: "400px" }}
        />
      </div>
    );
  }
}
