import React, { Component } from 'react';
import { Link } from 'react-router-dom'; 
import "../styles/Home.css"; // Исправленный путь к стилям

export default class Home extends Component {
  render() {
    return (
      <div className="home-container">
        <div>
          <Link to="/cat">
            <button>1 (SPOOKY)</button>
          </Link>
        </div>
        
        <div>
          <Link to="/about">
            <button>2 (Secret)</button>
          </Link>
        </div>
      </div>
    );
  }
}