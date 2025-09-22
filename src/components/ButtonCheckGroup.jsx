import { useEffect, useRef } from "react";
import $ from "jquery";
import "../assets/css/ButtonCheckGroup.css";

function BoomButton({ groupUrl }) {
  const containerRef = useRef(null);

  useEffect(() => {
    $.fn.boom = function (e) {
      const colors = ["#ffb3f6", "#7aa0ff", "#333"];
      const shapes = [
        '<polygon class="star" points="21,0,28.05,11.29,40.97,14.51,32.41,24.71,33.34,37.99,21,33,8.66,37.99,9.59,24.71,1.03,14.51,13.95,11.29"></polygon>',
        '<polygon class="other-star" points="18,0,22.24,13.75,36,18,22.24,22.24,18,36,13.75,22.24,0,18,13.75,13.75"></polygon>',
        '<polygon class="diamond" points="18,0,27.19,8.81,36,18,27.19,27.19,18,36,8.81,27.19,0,18,8.81,8.81"></polygon>',
      ];

      const btn = $(this);
      const group = [];
      const num = Math.floor(Math.random() * 50) + 30;

      for (let i = 0; i < num; i++) {
        const randBG = Math.floor(Math.random() * colors.length);
        const getShape = Math.floor(Math.random() * shapes.length);
        const scale = Math.floor(Math.random() * 5) + 4;
        const x = Math.floor(Math.random() * 250) - 100;
        const y = Math.floor(Math.random() * 250) - 100;
        const sec = Math.floor(Math.random() * 1700) + 1000;

        const shape = $(`<svg class="shape">${shapes[getShape]}</svg>`);
        shape.css({
          top: e.pageY - btn.offset().top + 20,
          left: e.pageX - btn.offset().left + 40,
          transform: `scale(0.${scale})`,
          transition: `${sec}ms`,
          fill: colors[randBG],
        });

        btn.siblings(".btn-particles").append(shape);
        group.push({ shape, x, y });
      }

      for (const { shape, x, y } of group) {
        shape.css({
          left: x + 50,
          top: y + 15,
          transform: "scale(0)",
        });
      }

      setTimeout(() => {
        for (const { shape } of group) {
          shape.remove();
        }
      }, 2000);
    };
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    const btn = $(e.currentTarget);
    btn.boom(e);

    // ⏱️ Delay mở tab mới
    setTimeout(() => {
      window.open(groupUrl, "_blank");
    }, 1000); // delay 700ms để hiệu ứng có thời gian hiển thị
  };

  return (
    <div className="btn-contain" ref={containerRef}>
      <button className="btn text-sm font-semibold" onClick={handleClick}>
        Xem Group
      </button>
      <div className="btn-particles"></div>
    </div>
  );
}

export default BoomButton;
