import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import TaskItem from "./TaskItem";

//! each lane is a full repeat of the task row so more lanes smoother scrolling sience jump will take longer i can explain in detail this on interview if needed how all this works
const defaultLanes = 8;

function TaskList({
  tasks,
  onToggleFiring,
  onTaskEdit,
  onTaskDelete,
  lanes = defaultLanes,
}) {
  const safeTasks = useMemo(() => (Array.isArray(tasks) ? tasks : []), [tasks]);
  const trackRef = useRef(null);
  const frameRef = useRef(null);
  const paused = useRef(false);
  const offset = useRef(0);
  const oneSetWidth = useRef(0);

  const scrollSpeed = 0.5;

  const [, forceUpdate] = useState(0);

  const laneCount = Math.max(2, Math.floor(Number(lanes)) || defaultLanes);

  /*
calculates the width of one full set of tasks (one lane) and stores it in
oneSetWidth ref so the animtion loop can use it to know when to jump back to the start
of the carusel and that way i create infinite scrolling ilusion without actually
having an infinite number of tasks rndered at the same time which would be bad for
performance and also allows me to have a smooth scroll without any jumps or stutters even when 
the task list changes or the window is resized
*/
  const recalcWidth = useCallback(() => {
    if (!trackRef.current) return;

    oneSetWidth.current = trackRef.current.scrollWidth / laneCount;
  }, [laneCount]);

  useEffect(() => {
    recalcWidth();
  }, [safeTasks, recalcWidth]);

  useEffect(() => {
    window.addEventListener("resize", recalcWidth);
    return () => window.removeEventListener("resize", recalcWidth);
  }, [recalcWidth]);

  useEffect(() => {
    if (safeTasks.length === 0) return;

    const tick = () => {
      if (!paused.current && oneSetWidth.current > 0) {
        offset.current -= scrollSpeed;
        if (Math.abs(offset.current) >= oneSetWidth.current) {
          offset.current += oneSetWidth.current;
        }
        forceUpdate((n) => n + 1);
      }
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [safeTasks]);

  if (safeTasks.length === 0) {
    return (
      <p className="tm-boardEmpty">
        no tasks match your filters try adjusting them or add a new task above
      </p>
    );
  }

  // creates an array  to map over when rendering lanes i could created [0,1,2] bellow but this is more flexible if i later want to add features like dynamic lane count or something
  const laneIndexes = Array.from({ length: laneCount }, (_, i) => i);

  return (
    <div
      className="tm-carousel"
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <div
        className="tm-carousel__track"
        ref={trackRef}
        style={{ transform: `translateX(${offset.current}px)` }}
      >
        {laneIndexes.map((i) => (
          <div className="tm-carousel__lane" key={i}>
            {safeTasks.map((task) => (
              <div className="tm-carousel__slot" key={`${task.id}`}>
                <TaskItem
                  task={task}
                  onToggleFiring={onToggleFiring}
                  onTaskEdit={onTaskEdit}
                  onTaskDelete={onTaskDelete}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskList;
