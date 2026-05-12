"use client";

import ReactLenis from "lenis/react";
import gsap from "gsap";
import Link from "next/link";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  useEffect(() => {
    const scrollTriggerSettings = {
      trigger: ".main",
      start: "top 25%",
      toggleActions: "play none none reverse",
    };

    const leftXValues = [-800, -900, -400];
    const rightXValues = [800, 900, 400];

    const leftRotationValues = [-30, -20, -35];
    const rightRotationValues = [30, 20, 35];

    const yValues = [100, -150, -400];

    gsap.utils.toArray(".row").forEach((row: any, index) => {
      const cardLeft = row.querySelector(".card-left");
      const cardRight = row.querySelector(".card-right");

      ScrollTrigger.create({
        trigger: ".main",
        start: "top center",
        end: "150% bottom",
        scrub: true,

        onUpdate: (self) => {
          const progress = self.progress;

          gsap.set(cardLeft, {
            x: progress * leftXValues[index],
            y: progress * yValues[index],
            rotate: progress * leftRotationValues[index],
          });

          gsap.set(cardRight, {
            x: progress * rightXValues[index],
            y: progress * yValues[index],
            rotate: progress * rightRotationValues[index],
          });
        },
      });
    });

    gsap.to(".logo", {
      scale: 1,
      duration: 0.5,
      ease: "power1.out",
      scrollTrigger: scrollTriggerSettings,
    });

    gsap.to(".line p", {
      y: 0,
      stagger: 0.2,
      duration: 0.5,
      ease: "power1.out",
      scrollTrigger: scrollTriggerSettings,
    });

    gsap.to("button", {
      y: 0,
      opacity: 1,
      delay: 0.5,
      duration: 0.5,
      ease: "power1.out",
      scrollTrigger: scrollTriggerSettings,
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const generateRows = () => {
    const rows = [];

    for (let i = 1; i <= 3; i++) {
      rows.push(
        <div className="row" key={i}>
          <div className="card card-left">
            <img
              src={`/img-${2 * i - 1}.jpg`}
              alt=""
              width={300}
              height={400}
            />
          </div>

          <div className="card card-right">
            <img
              src={`/img-${2 * i}.jpg`}
              alt=""
              width={300}
              height={400}
            />
          </div>
        </div>
      );
    }

    return rows;
  };

  return (
    <ReactLenis root>
      <section className="hero">
        <div className="img">
          <img src="/hero.jpg" alt="" />
        </div>
      </section>

      <section className="main">
        <div className="main-content">
          <div className="logo">
            <img src="/hero.jpg" alt="" />
          </div>

          <div className="copy">
            <div className="line">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </div>

            <div className="line">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </div>

            <div className="line">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </div>
          </div>

          <div className="btn">
            <button>Get Started</button>
          </div>
        </div>

        {generateRows()}
      </section>

      <section className="footer">
        <Link href="/">Link in description</Link>
      </section>
    </ReactLenis>
  );
}