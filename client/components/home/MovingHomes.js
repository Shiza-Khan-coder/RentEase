"use client";

import { useEffect, useState } from "react";

const homes = [
  {
    image:
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=900&q=90",
    label: "Blue Kitchen",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=90",
    label: "Golden Lounge",
  },
  {
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=90",
    label: "Sage Bedroom",
  },
  {
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=90",
    label: "Colorful Bath",
  },
  {
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=90",
    label: "Coral Interior",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=90",
    label: "Modern Villa",
  },
  {
    image:
      "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=900&q=90",
    label: "Emerald Room",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=90",
    label: "Warm Dining",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600494603989-9650cf6ddd3d?auto=format&fit=crop&w=900&q=90",
    label: "Pink Bedroom",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=90",
    label: "Statement Living",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=90",
    label: "Blue Lounge",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=90",
    label: "Green Villa",
  },

  {
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=90",
    label: "Bold Furniture",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=90",
    label: "Creative Space",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=90",
    label: "Luxury Kitchen",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=90",
    label: "Designer Home",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=90",
    label: "Creative Space",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=90",
    label: "Soft Beige Room",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=90",
    label: "Sunny Lounge",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=90",
    label: "Garden House",
  },
  {
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=90",
    label: "Purple Accent",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=90",
    label: "Elegant Sofa",
  },
  {
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=90",
    label: "Fresh Green Room",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600494603989-9650cf6ddd3d?auto=format&fit=crop&w=900&q=90",
    label: "Blush Bedroom",
  },
];

const diagonalOne = homes.slice(0, 12);
const diagonalTwo = homes.slice(12, 24);

function Picture({ item }) {
  return (
    <div className="moving-home-picture">
      <img src={item.image} alt={item.label} />
      <span>{item.label}</span>
    </div>
  );
}

export default function MovingHomes() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % homes.length);
    }, 2600);

    return () => clearInterval(timer);
  }, []);

  const current = homes[active];

  return (
    <section className="moving-homes-section">
      <div className="moving-homes-inner">

        <div className="moving-homes-heading">
          <p>EXPLORE THE POSSIBILITIES</p>
          <h2>
            Every home has
            <br />
            <span>its own feeling.</span>
          </h2>
        </div>

        <div className="moving-cute-sparkle sparkle-one">✦</div>
        <div className="moving-cute-sparkle sparkle-two">✦</div>
        <div className="moving-cute-sparkle sparkle-three">✦</div>

        <div className="moving-cute-dot dot-one"></div>
        <div className="moving-cute-dot dot-two"></div>

        <div className="moving-homes-cross">

          <div className="home-diagonal home-diagonal-one">
            <div className="home-track home-track-one">
              {diagonalOne.map((item, index) => (
                <Picture key={`one-${index}`} item={item} />
              ))}
            </div>
          </div>

          <div className="home-diagonal home-diagonal-two">
            <div className="home-track home-track-two">
              {diagonalTwo.map((item, index) => (
                <Picture key={`two-${index}`} item={item} />
              ))}
            </div>
          </div>

          <div className="moving-homes-center">
            <div className="center-image-wrap">
              <img
                key={current.image}
                src={current.image}
                alt={current.label}
                className="center-home-image"
              />

              <div className="center-home-info">
                <span>RENT EASE</span>
                <strong>{current.label}</strong>
              </div>
            </div>
          </div>

        </div>

        <div className="moving-homes-bottom">
          <span>FIND</span>
          <i>✦</i>
          <span>RENT</span>
          <i>✦</i>
          <span>LIVE</span>
        </div>

      </div>
    </section>
  );
}