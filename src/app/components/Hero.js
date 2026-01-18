'use client';

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import shape from "../assets/cut rectangle.png";

const HeroSection = () => {
    useEffect(() => {
        import("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    const slides = [
        {
            id: 2,
            bgImage: "url('https://res.cloudinary.com/dawcadg7s/image/upload/v1768679390/qpcx9knhttfpn4nvjdqd.png')",
            subtitle: "PMAK: Redefining Performance Management",
            title: "Your Partner in Performance Contracting",
            text: "Our expert-led training and certification programs empower your workforce with the knowledge and skills to excel in performance contracting.",
            btnText: "Learn More",
            btnLink: "/about",
            alignment: "justify-content-center",
        },
        {
            id: 1,
            bgImage: "url('https://res.cloudinary.com/dawcadg7s/image/upload/v1768678963/bg9ta8xfev65fau7w2w7.jpg')",
            subtitle: "PMAK: Empowering Governance Through IT Solutions",
            title: "Revolutionizing Governance with IT",
            text: "At PMAK Kenya, we implement cutting-edge IT systems to optimize service delivery, transparency, and accountability for both public and private sectors.",
            btnText: "Learn More",
            btnLink: "/about",
            alignment: "justify-content-center",
        },
        {
            id: 3,
            bgImage: "url('https://res.cloudinary.com/dawcadg7s/image/upload/v1768679568/iordmyhltswfzjojckb5.png')",
            subtitle: "PMAK: Championing Sustainability",
            title: "Sustainability for a Greener Tomorrow",
            text: "Partner with PMAK Kenya to design and implement eco-friendly policies, climate change adaptation strategies, and sustainable management systems tailored to your organization’s needs.",
            btnText: "Contact Us",
            btnLink: "/contact",
            alignment: "justify-content-center",
        },
    ];

    return (
        <div
            id="heroCarousel"
            className="carousel slide carousel-fade"
            data-bs-ride="carousel"
        >
            <div className="carousel-inner">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`carousel-item ${index === 0 ? "active" : ""}`}
                        style={{
                            height: "78vh",
                            position: "relative",
                            background: slide.bgImage,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                    >
                        {/* Dark Overlay */}
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                backgroundColor: "rgba(0, 0, 0, 0.7)",
                                zIndex: 1,
                            }}
                        ></div>

                        {/* Content Caption */}
                        <div
                            className={`carousel-caption d-flex flex-column align-items-start ${slide.alignment} h-100`}
                            style={{
                                position: "relative",
                                zIndex: 2,
                                left: "3%",
                                right: "3%",
                                paddingTop: 0,
                                paddingBottom: 0,
                                textAlign: "start",
                            }}
                        >
                            <div className="container">
                                <div className="text-start text-white position-relative">
                                    {/* Decorative Shape */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: "-110px",
                                            left: "-60px",
                                            height: "calc(150% + 40px)",
                                            width: "auto",
                                            zIndex: -1
                                        }}
                                    >
                                        <Image
                                            src={shape}
                                            alt="Decorative shape"
                                            style={{
                                                height: "100%",
                                                width: "auto",
                                                objectFit: "contain"
                                            }}
                                        />
                                    </div>

                                    <h5 className="hero-subtitle text-uppercase fw-bold mb-3" style={{ letterSpacing: '2px' }}>
                                        {slide.subtitle}
                                    </h5>
                                    <h1 className="hero-title display-3 fw-bold mb-4">
                                        {slide.title}
                                    </h1>
                                    <p className="hero-text fs-5 mb-5" style={{ maxWidth: "600px" }}>
                                        {slide.text}
                                    </p>
                                    <Link
                                        href={slide.btnLink}
                                        className="btn btn-secondary py-3 px-5 rounded-pill d-block d-md-inline-block mx-auto mx-md-0 fw-bold"
                                    >
                                        {slide.btnText}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Carousel Indicators */}
            <div className="carousel-indicators">
                {slides.map((slide, index) => (
                    <button
                        key={index}
                        type="button"
                        data-bs-target="#heroCarousel"
                        data-bs-slide-to={index}
                        className={index === 0 ? "active" : ""}
                        aria-current={index === 0 ? "true" : "false"}
                        aria-label={`Slide ${index + 1}`}
                    ></button>
                ))}
            </div>
        </div>
    );
};

export default HeroSection;