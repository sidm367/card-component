import React from 'react';
import { useState } from "react";
import './styles.css';
import './index.css';


const plans = [
  { name: "Basic", key: "basic", price: 5 },
  { name: "Pro", key: "pro", price: 10 },
  { name: "Premium", key: "premium", price: 15 }
];

const dataConfig = [
  { key: "users", left: "5 Users", right: "100 Users", label: "Users" },
  { key: "gb", left: "20 GB", right: "200 GB", label: "GB" },
  { key: "projects", left: "1 Project", right: "50 Projects", label: "Projects" }
];

export default function Box() {
  // Consistently use activePlan (camelCase)
  const [activePlan, setActivePlan] = useState(null);

  return (
    <div className="plans">
      {plans.map((plan) => (
        <CardComponent
          key={plan.key}
          title={plan.name}
          price={plan.price}
          isActive={activePlan === plan.key}
          onhover={() => setActivePlan(plan.key)}
          onLeave={() => setActivePlan(null)}
        />
      ))}
      <div className="datas">
        {dataConfig.map((item) => (
          <DataBar
            key={item.key}
            label={item.label} // Pass label so switch logic works
            left={item.left}
            right={item.right}
            activePlan={activePlan}
          />
        ))}
      </div>
    </div>
  );
}

function CardComponent({ title, price, isActive, onhover, onLeave }) {
  return (
    <div 
      className={`plan ${isActive ? "active" : ""}`} // Fixed backticks
      onMouseEnter={onhover}
      onMouseLeave={onLeave}
    >
      <div className="title">{title}</div>
      <div className="price">${price} <span>Per Month</span></div>
      <hr style={{ width: "69px", border: "1px solid black" }} />
      <hr style={{ width: "59px", border: "1px solid black" }} />
    </div>
  );
}

// Fixed name to DataBar (match the JSX call)
function DataBar({ label, left, right, activePlan }) {
  const getScale = () => {
    switch (activePlan) { // Matches state name
      case "basic": return 0.05;
      case "pro":
        if (label === "Users") return 0.3;
        if (label === "GB") return 0.5;
        if (label === "Projects") return 0.5;
        return 0.3; // fallback for pro
      case "premium":
        return 1;
      default: return 0;
    }
  };

  return (
    <div className="data">
      <div className="text">
        <span className="left">{left}</span>
        <span className="right">{right}</span>
      </div>
      <div className="bar" style={{ background: '#eee', height: '10px', width: '100%' }}>
        <div 
          className="fill" 
          style={{ 
            height: '100%',
            background: 'blue',
            transform: `scaleX(${getScale()})`,
            transformOrigin: 'left',
            transition: 'transform 0.3s ease'
          }} 
        />
      </div>
    </div>
  );
}