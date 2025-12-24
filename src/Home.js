import React, { useState, useEffect,Suspense,lazy } from 'react';

import { Footer } from './Footer.js';
import {Squares} from './Squares.js';
import resume from './ankit-agade-fr.pdf';
// import { AppDev } from './AppDev.js';
// import { WebDev } from './WebDev.js';
const AppDev = lazy(() => import('./AppDev.js'));
const WebDev = lazy(() => import('./WebDev.js'));
const Figma = lazy(() => import('./Figma.js'));
export function Home() {
  const date = Date()
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  const [counttab, setCounttab] = useState(0);
  const [glowstar, setGlowstar] = useState(false);
  const [color1, setColor1] = useState('rgb(214, 214, 214)');
  const [color2, setColor2] = useState('rgb(214, 214, 214)');
  const [color3, setColor3] = useState('rgb(214, 214, 214)');

  const [color4, setColor4] = useState('rgb(214, 214, 214)');

  const glowStar = () => {
    const a = setTimeout(() => {
      setColor1('#F0DB4F');
      clearTimeout(a);
    }, 1);
    const b = setTimeout(() => {
      setColor2('#F0DB4F');
      clearTimeout(b);
    }, 1);
    const c = setTimeout(() => {
      setColor3('#F0DB4F');
      clearTimeout(c);
    }, 500);
    const d = setTimeout(() => {
      setColor4('#F0DB4F');
      clearTimeout(d);
    }, 1300);
  };

  return (
    <>
      <div className="main-container">
        <div className="navbar">
          <div className="logo">
            <i class="fa-brands fa-wolf-pack-battalion"></i>
          </div>
          <div className="nav-items-right">
            <ul>
              <li
                onClick={() =>
                  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
                }
              >
                Home
              </li>
              <li
                onClick={() => {
                  const element = document.getElementById('about');
                  element?.scrollIntoView({
                    behavior: 'smooth'
                  }); 
                }}
              >
                About
              </li>
              <li
                onClick={() => {
                  const element = document.getElementById('skills');
                  element?.scrollIntoView({
                    behavior: 'smooth'
                  }); 
                }}
              >
                Skills
              </li>
              <li
                onClick={() => {
                  const element = document.getElementById('portfolio');
                  element?.scrollIntoView({
                    behavior: 'smooth'
                  }); 
                }}
              >
                Portfolio
              </li>
            </ul>
          </div>
          <div></div>
        </div>
       

        <div className="intro-outer-container">
          <div className="intro-name">
            <h1>HI!</h1>
            <h1 className="typing">
              I'm <span>Ankit Agade</span>{' '}
            </h1>
            <h1>Full Stack App Developer</h1>
            <p>
              My aim is to create better interfaces and experiences, making web
              and mobile applications easier and more pleasant to use.{' '}
            </p>
            <div className="intro-name-img-web1">
              <a href="mailto:ankitagadeaa64@gmail.com" className="button">Contact me</a>
            </div>
          </div>
          <div className="intro-name-img">
          <img
              src="https://img.freepik.com/premium-photo/3d-illustration-businessman-with-laptop-businessman-working-office-cartoon-character-3d_153074-1726.jpg"
              alt=""
            />
            {/* <video loop autoPlay   src={video} muted></video> */}
             
          </div>
        </div>

        <div className="gmail-outer-container">
          <div className="gmail-inner-container">
            <div className="check-out">
              <h3>Check Out my</h3>
              <a href='https://www.linkedin.com/in/ankit-agade-8b7b8a206/'>
              <i class="fa-brands fa-linkedin"></i></a>
              <a>
              <i class="fa-brands fa-instagram"></i></a>
              <a href="https://github.com/agadeankit12-pixel">
                <i class="fa-brands fa-square-github"></i>
              </a>
            </div>
            <p className="line" >.</p>
            <div className="gmail">
              <h3>Contact me</h3>
              <div className="flex" id='about'>
                <i class="fa-regular fa-envelope"></i>
                <p>ankitagadeaa64@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        <div className="skill-outer-container" >
          <div  className="skill-img-container">
            <img
              src="https://img.freepik.com/premium-photo/simple-3d-character-illustrations-depicting-different-jobs-careers-clean-white-background_655090-260406.jpg"
              alt=""
            />
          </div>
          <div className="skill-info-container">
            <img
              id="rocket"
              src="https://www.svgrepo.com/show/530572/accelerate.svg"
              alt=""
            />
            <p>
              <strong>
                <span>ABOUT </span>ME
              </strong>
            </p>
            <h1>WHO I AM</h1>
            <p>
              Hello everyone, I am Ankit a{' '}
              <span>
                <strong>Software</strong>
              </span>{' '}
              
              <span>
                <strong>Engineer</strong>
              </span>{' '}
              who loves to create and beautify websites. I love making
              new websites which are easy to use and can be accessed by anyone.I
              take pride in providing exceptional customer service while
              delivering a product that exceeds client's expectations every
              single time.
            </p>
            <div className="intro-name-img-web" >
              <a href={resume} download={resume} target='_blank' className="button1">Download CV</a>
            </div>
          </div>
        </div>

        <div className="skill-outer-container5" id='skills'>
          <div className="skill-head-container">
            <h1>Skills</h1>
           
            <img src="https://www.svgrepo.com/show/530575/trophy.svg" alt="" />
          </div>
          
        </div>
        <p style={{textAlign:'center',backgroundColor:"#bbb5ff18",color:'gray',fontSize:'0.8rem'}}>Please select below technologies to see my Proficiency, Experience, Projects</p>
        <div class="flex-wrapper">
          <div class="single-chart">
            <svg viewBox="0 0 36 36" class="circular-chart orange">
              <path
                class="circle-bg"
                d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                class="circle"
                stroke-dasharray={`${count2},100`}
                d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              {count === 90 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count === 80 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count === 95 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count === 10 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count === 60 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count === 75 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}

              <text x="19" y="20.35" class="percentage">
                {`${count}%`}
              </text>
            </svg>
            <p>
              <strong>Proficiency</strong>
            </p>
          </div>

          <div class="single-chart">
            <svg viewBox="0 0 36 36" class="circular-chart green">
              <path
                class="circle-bg"
                d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                class="circle"
                stroke-dasharray={`${count2},100`}
                d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              {count2 === 4 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count2 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count2 === 2 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count2 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count2 === 3 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count2 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count2 === 1 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count2 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count2 === 5 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count2 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count2 === 0.5 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count2 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count2 === 0.2 ? (
                <path
                  class="circle"
                  stroke-dasharray={`${count2 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}

              <text x="19" y="20.35" class="percentage">
                {`${count2}+`}
              </text>
            </svg>
            <p>
              <strong>Experience</strong>
            </p>
          </div>

          <div class="single-chart">
            <svg viewBox="0 0 36 36" class="circular-chart blue">
              <path
                class="circle-bg"
                d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                class="circle text1"
                stroke-dasharray={`${count3},100`}
                d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              {count3 === 1 ? (
                <path
                  class="circle text1"
                  stroke-dasharray={`${count3 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count3 === 3 ? (
                <path
                  class="circle text1"
                  stroke-dasharray={`${count3 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count3 === 5 ? (
                <path
                  class="circle text1"
                  stroke-dasharray={`${count3 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count3 === 8 ? (
                <path
                  class="circle text1"
                  stroke-dasharray={`${count3 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count3 === 2 ? (
                <path
                  class="circle text1"
                  stroke-dasharray={`${count3 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              {count3 === 6 ? (
                <path
                  class="circle text1"
                  stroke-dasharray={`${count3 * 10},100`}
                  d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              ) : null}
              <text x="19" y="20.35" class="percentage">
                {`${count3}+`}
              </text>
            </svg>
            <p>
              <strong>Projects</strong>
            </p>
          </div>
        </div>
        <div className="skill-outer-container3">
          <div className="skill-outer-container2">
            <div
              onClick={() => [
                setCount(90),
                setCounttab(1),
                setCount2(3),
                setCount3(4),
              ]}
              style={{
                border: counttab === 1 ? '1px solid #ff9c9a' : 'none',
              }}
              className="skill-container"
            >
              <div>
                <i  class="fa-brands fa-react"></i>

                <p>React.js</p>
              </div>
            </div>

            <div
              onClick={() => [
                setCount(75),
                setCounttab(2),
                setCount2(1),
                setCount3(3),
              ]}
              style={{
                border: counttab === 2 ? '1px solid #ff9c9a' : 'none',
              }}
              className="skill-container"
            >
              <div>
                <i class="fa-brands fa-vuejs"></i>
                <p>Vue.js</p>
              </div>
            </div>
            <div
              className="skill-container"
              onClick={() => [
                setCount(95),
                setCounttab(3),
                setCount2(3),
                setCount3(6),
              ]}
              style={{
                border: counttab === 3 ? '1px solid #ff9c9a' : 'none',
              }}
            >
              <div>
                <i id="html" class="fa-brands fa-html5"></i>

                <p>Html</p>
              </div>
            </div>
            <div
              className="skill-container"
              onClick={() => [
                setCount(95),
                setCounttab(4),
                setCount2(3),
                setCount3(6),
              ]}
              style={{
                border: counttab === 4 ? '1px solid #ff9c9a' : 'none',
              }}
            >
              <div>
                <i id="css" class="fa-brands fa-css3-alt"></i>

                <p>CSS</p>
              </div>
            </div>
            <div
              className="skill-container"
              onClick={() => [
                setCount(80),
                setCounttab(5),
                setCount2(4),
                setCount3(4),
              ]}
              style={{
                border: counttab === 5 ? '1px solid #ff9c9a' : 'none',
              }}
            >
              <div>
                <i id="js" class="fa-brands fa-js"></i>

                <p>Javascript</p>
              </div>
            </div>
            <div
              className="skill-container"
              onClick={() => [
                setCount(90),
                setCounttab(6),
                setCount2(2),
                setCount3(1),
              ]}
              style={{
                border: counttab === 6 ? '1px solid #ff9c9a' : 'none',
              }}
            >
              <div>
                <img
                  id="python"
                  src="https://www.svgrepo.com/show/452091/python.svg"
                  alt=""
                />

                <p>Python</p>
              </div>
            </div>
            <div
              className="skill-container"
              onClick={() => [
                setCount(80),
                setCounttab(7),
                setCount2(3),
                setCount3(3),
              ]}
              style={{
                border: counttab === 7 ? '1px solid #ff9c9a' : 'none',
              }}
            >
              <div>
                <i id="sql" class="fa-solid fa-database"></i>

                <p>SQL</p>
              </div>
            </div>
            <div
              className="skill-container"
              onClick={() => [
                setCount(80),
                setCounttab(8),
                setCount2(3),
                setCount3(3),
              ]}
              style={{
                border: counttab === 8 ? '1px solid #ff9c9a' : 'none',
              }}
            >
              <div>
                <i id="node" class="fa-brands fa-node"></i>

                <p>Node.js</p>
              </div>
            </div>
            <div
              className="skill-container"
              onClick={() => [
                setCount(80),
                setCounttab(9),
                setCount2(3),
                setCount3(3),
              ]}
              style={{
                border: counttab === 9 ? '1px solid #ff9c9a' : 'none',
              }}
            >
              <div>
              <img
                  id="python"
                  src="https://www.svgrepo.com/show/330398/express.svg"
                  alt=""
                />

                <p>Express.js</p>
              </div>
            </div>
            <div
              className="skill-container"
              onClick={() => [
                setCount(90),
                setCounttab(10),
                setCount2(3),
                setCount3(1),
              ]}
              style={{
                border: counttab === 10 ? '1px solid #ff9c9a' : 'none',
              }}
            >
              <div>
                <img
                  id="mongo"
                  src="https://www.svgrepo.com/show/354090/mongodb.svg"
                  alt=""
                />

                <p id="mongop">MongoDB</p>
              </div>
            </div>
            <div
              className="skill-container"
              onClick={() => [
                setCount(60),
                setCounttab(11),
                setCount2(4),
                setCount3(2),
              ]}
              style={{
                border: counttab === 11 ? '1px solid #ff9c9a' : 'none',
              }}
            >
              <div>
                <i id="other" class="fa-regular fa-file-code"></i>

                <p>Others</p>
              </div>
            </div>
          </div>
        </div>

        <div className="experience-outer-container">
          <div className="experience-inner-container">
            <div className="experience">
              <h1>{date.split(' ')[3]-2022}+</h1>
              <p>Years Experience</p>
            </div>
            <div className="experience">
              <h1>8+</h1>
              <p>Projects</p>
            </div>
          </div>
        </div>
        <div className="education-button-outer-container">
          <div className="education-button-inner-container" id='portfolio'>
            {glowstar === true ? null : (
              <button
                className="education-button"
                onClick={() => [glowStar(), setGlowstar(!glowstar)]}
              >
                View Education Details
              </button>
            )}
          </div>
        </div>

        {glowstar === true ? (
          <>
            <div className="education-history-outer-container">
              <div className="education-history-inner-container"></div>
              <div className="education-history-line-container"></div>
              <div className="education-history-line-flag-container">
                <div>
                  <i style={{ color: color1 }} class="fa-solid fa-star"></i>
                </div>
                <div>
                  <i style={{ color: color2 }} class="fa-solid fa-star"></i>
                </div>
                <div>
                  <i style={{ color: color3 }} class="fa-solid fa-star"></i>
                </div>
                <div>
                  <i style={{ color: color4 }} class="fa-solid fa-star"></i>
                </div>
                <div>
                  <i class="fa-solid fa-ranking-star ranking-a"></i>
                </div>
              </div>

              <div className="education-details-container">
                <div className="education-details anim">
                  <p>Class X</p>
                  <p>
                    <span>Navbharat Vidyalaya Mul, Chandrapur, Maharashtra</span>
                  </p>
                  <p>March 17</p>
                  <p>89.80%</p>
                </div>
                <div className="education-details anim">
                  <p>Class XII</p>
                  <p>
                    <span>Navbharat Jr. College of Science, Mul, Chandrapur, Maharashtra</span>
                  </p>
                  <p>Feb 19</p>
                  <p>75.60%</p>
                </div>
                <div className="education-details anim">
                  <p>Graduation</p>
                  <p>
                    <span>
                      {' '}
                      Govt. College of Engineering Amravati,Maharashtra
                    </span>
                  </p>
                  <p>March 23</p>
                  <p>CGPA : 8.1/10</p>
                </div>
                <div className="education-details anim">
                  <p>Currently Working in</p>
                  <p>
                    <span>Blue Altair</span>{' '}
                  </p>
                  <p>Jan 2023</p>
                  <p>Software Engineer</p>
                </div>
              </div>
            </div>
            <div className="education-button-outer-container">
              <div className="education-button-inner-container">
                <button
                  className="education-button"
                  onClick={() => [
                    setGlowstar(!glowstar),
                    setColor1('rgb(214, 214, 214)'),
                    setColor2('rgb(214, 214, 214)'),
                    setColor3('rgb(214, 214, 214)'),
                    setColor4('rgb(214, 214, 214)'),
                  ]}
                >
                  Hide Education Details
                </button>
              </div>
            </div>
          </>
        ) : null}

        <div className="project-outer-container" >
          <div className="skill-head-container">
            <h1>Portfolio </h1>
            <img src="https://www.svgrepo.com/show/530589/company.svg" alt="" />
          </div>
        </div>
        <div className='button-con'>
          <a className='button-project' onClick={()=>setIndex(0)}>Web Projects</a>
          {/* <a className='button-project' onClick={()=>setIndex(1)}>App Projects</a> */}
          {/* <a className='button-project' onClick={()=>setIndex(2)}>Figma Designs</a> */}
        </div>
        
        {index === 0 ?<Suspense fallback={<p>Loading</p>}><WebDev/> </Suspense>:<Suspense fallback={<p>Loading</p>}><AppDev/> </Suspense>}
        {/* {countDev === true ?<WebDev/>:<AppDev/>} */}
        

        

        <div>
          <div></div>
        </div>
      </div>
      
      <Footer />

{/* \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\00 */}

      


    </>
  );
}
