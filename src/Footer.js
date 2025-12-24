import React from 'react';
import './style.css';
import { Home } from './Home.js';
export function Footer() {
  const date = Date()
  return (
    <>
      <div className='Footer-main-container'>
        <div className='Footer-outer-container'>
          <div className='Footer-main-logo-container'>
          <i class="fa-brands fa-wolf-pack-battalion"></i>

          </div>
          <div className='Footer-main-logo-container2'>

          <a href='https://in.linkedin.com/in/ankit-agade?trk=people-guest_people_search-card'>
              <i class="fa-brands fa-linkedin"></i></a>
              <a>
              <i class="fa-brands fa-instagram"></i></a>
              <a href="https://github.com/amu0701">
                <i class="fa-brands fa-square-github"></i>
              </a>

          </div>
          <div className='Footer-main-logo-container3'>
          <i class="fa-solid fa-heart"></i>
          <p>Created by Ankit Agade © {date.split(' ')[3]} </p>

          </div>

        </div>

      </div>
    </>
  );
}