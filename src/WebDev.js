import React from 'react';
import './style.css';
import { Home } from './Home.js';
import data from './Data.js';
export default function WebDev() {
    const date = Date()
    return (
        <>

            <div className="projects-outer-container">
                <div className="projects-inner-container">
                    {data.map((val) => {
                        return (
                            <>
                                <div className="projects-container">
                                    <img src={val.img} alt="" />
                                    <div className="logo-like">
                                        <div className="tech">
                                            <i class={val.tech.first}></i>
                                            <i class={val.tech.second}></i>
                                            <i class={val.tech.third}></i>
                                            <i>
                                                <img id="techmongo" src={val.tech.forth} alt="" />
                                            </i>
                                        </div>
                                    </div>
                                    <div className="info-tech">
                                        <p>
                                            <strong>
                                                Name : <span>{val.name}</span>{' '}
                                            </strong>{' '}
                                        </p>
                                        <p id="discription">Discription: {val.discription}</p>
                                        <div className="tech-button">
                                            <a href={val.link}>
                                                <img
                                                    src="https://www.svgrepo.com/show/530578/upload.svg"
                                                    alt=""
                                                />
                                            </a>
                                            <a href={val.linkGit}>
                                                <i class="fa-brands fa-github"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </>
                        );
                    })}
                </div>
            </div>




        </>
    );
}