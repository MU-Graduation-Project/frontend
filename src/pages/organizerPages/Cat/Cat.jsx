import defaultCat from "../../../Images/Cats/Property 1=Default.png";
import lookRight from "../../../Images/Cats/Property 1=Look right.png";
import lookLeft from "../../../Images/Cats/Property 1=Look left.png";
import wink from "../../../Images/Cats/Property 1=Wink.png";
import variant5 from "../../../Images/Cats/Property 1=Variant5 (2).png";
import variant6 from "../../../Images/Cats/Property 1=Variant6.png";
import { useEffect, useState } from "react";

const expressions = [defaultCat, lookRight, lookLeft, defaultCat, wink];

function Cati() {
  const [current, setCurrent] = useState(0);
  const [next, setNext] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const timers = [];
    let finishTimers = [];

    expressions.forEach((_, index) => {
      if (index === 0) return;

      timers.push(
        setTimeout(() => {
          setNext(index);
          setTransitioning(true);

          const finish = setTimeout(() => {
            setCurrent(index);
            setTransitioning(false);
          }, 850);

          finishTimers.push(finish);
        }, index * 1100)
      );
    });

    return () => {
      timers.forEach(clearTimeout);
      finishTimers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="relative w-64 h-64">
      {/* Old Expression */}
      <img
        src={expressions[current]}
        alt="CATI"
        className={`absolute inset-0 w-full h-full object-contain
          cat-layer ${transitioning ? "cat-out" : ""}`}
      />

      {/* New Expression */}
      <img
        src={expressions[next]}
        alt=""
        className={`absolute inset-0 w-full h-full object-contain
          cat-layer ${transitioning ? "cat-in" : "cat-hidden"}`}
      />
    </div>
  );
}

export default Cati;