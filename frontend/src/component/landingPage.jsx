import React from "react";
import Navbar from "./navbar.jsx";
import "../App.css";
import Button from '@mui/material/Button';


export default function LandingPage() {
    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="row">
                    <div className="col-2"></div>
                    <div className="col mt-5 text-center">
                        <div className="heroHeading">
                            <h1 className="fw-medium text-muted">
                                Readora — Where Ideas Find Readers
                            </h1>
                        </div>
                        <div className="heroContent">
                            <p className="fs-2 text-muted">
                                Where Ideas Are Read, Remembered, and Shared
                            </p>
                            <p className="fs-4 text-muted">
                                Discover meaningful stories, insightful articles, and fresh
                                perspectives from writers around the world. Readora is more than
                                a blog — it’s a place where words create impact.
                            </p>
                        </div>
                        <Button className="mt-3" variant="contained" href="/signin">Get Started</Button>
                    </div>
                    <div className="col-2"></div>
                </div>
                <div className="row mt-5">
                    <div className="col-2"></div>
                    <div className="col text-center">
                        <h2 style={{ textDecoration: "underline" }}>About</h2>
                        <p className="fs-4 text-muted">
                            Readora is a modern blogging platform built for readers and creators
                            alike. Whether you love exploring new ideas or sharing your own voice,
                            Readora gives you the space to read, write, and connect — without
                            distractions. No noise. No clutter. Just powerful content.
                        </p>
                    </div>
                    <div className="col-2"></div>
                </div>
                <div className="row mt-5">
                    <div className="col-2"></div>
                    <div className="col chooseSection">
                        <h2 className="text-muted">Why Choose Readora?</h2>
                        <h3 className="fw-normal">🧠 Thought-Driven Content</h3>
                        <p>Curated articles across technology, lifestyle, creativity, and personal growth — all written to inform, inspire, and spark conversation.</p>
                        <h3 className="fw-normal">⚡Smooth Reading Experience</h3>
                        <p>A clean, distraction-free interface designed to keep your focus where it belongs — on the words.</p>
                        <h3 className="fw-normal">🌍 Voices That Matter</h3>
                        <p>From beginners to seasoned writers, Readora welcomes every perspective and story.</p>
                        <h3 className="fw-normal">🔐 Secure & Reliable</h3>
                        <p>Your content is safe, your data is protected, and your voice remains yours.</p>
                    </div>
                    <div className="col">
                        <div className="writers">
                            <h2 className="text-muted">📝 For Writers</h2>
                            <p>Write freely. Publish instantly. Reach readers globally.</p>
                            <ul>
                                <li>Simple and intuitive editor</li>
                                <li>Publish posts in seconds</li>
                                <li>Manage, edit, and grow your content</li>
                                <li>Build your personal writing identity</li>
                            </ul>
                            <p>Your ideas deserve to be read.</p>
                        </div>
                        <div className="readers">
                            <h2 className="text-muted">👀 For Readers</h2>
                            <p>Find content that matters to you.</p>
                            <ul>
                                <li>Explore trending and latest posts</li>
                                <li>Read without ads or distractions</li>
                                <li>Save posts for later</li>
                                <li>Engage with writers through comments</li>
                            </ul>
                            <p>Every scroll brings a new idea.</p>
                        </div>
                    </div>
                    <div className="col-2"></div>
                </div>
                <div className="row mt-5">
                    <div className="col-2"></div>
                    <div className="col text-center">
                        <h2>🌈 Our Vision</h2>
                        <p>At Readora, we believe words can change perspectives.
                            Our mission is to empower writers and connect readers through meaningful content — one post at a time.</p>
                    </div>
                    <div className="col-2"></div>
                </div>
                <div className="row">
                    <div className="col-2"></div>
                    <div className="col"><hr></hr></div>
                    <div className="col-2"></div>
                </div>
            </div>
        </div>
    );
}
