import React from 'react';
const Bubble = ({ size, left, duration, delay }) => (
  <div className="bubble" style={{ width: size, height: size, left, animationDuration: duration, animationDelay: delay }} />
);
export default Bubble;