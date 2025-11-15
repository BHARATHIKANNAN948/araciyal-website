import React, { useEffect, useRef } from "react";
import "./index.css";

function BreakingNewsScroll({ list, onItemClick }) {
  const scrollRef = useRef();

  useEffect(() => {
    const container = scrollRef.current;
    let animationFrameId;
    let scrollSpeed = 1;

    const scroll = () => {
      if (
        container.scrollWidth - container.scrollLeft <=
        container.clientWidth
      ) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft += scrollSpeed;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="breaking-news-container">
      <div className="breaking-news-label">
        <span>⚡ Breaking News</span>
      </div>
      <div className="breaking-news-text" ref={scrollRef}>
        <ul className="breaking-news-scroll-list">
          {list
            .filter((value) => value.publish_status === 1)
            .map((value, index) => (
              <li key={index} onClick={() => onItemClick(value)}>
                ⚡ {value.title}
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

export default BreakingNewsScroll;
