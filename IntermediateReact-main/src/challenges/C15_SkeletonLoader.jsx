import { useEffect, useRef, useState } from "react";
import Skeleton from "../ui/Skeleton";

export default function C15_SkeletonLoader() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const timerRef = useRef(null);

  const load = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setLoading(true);
    setData(null);
    timerRef.current = setTimeout(() => {
      setData({ title: "Loaded Content", body: "This is the loaded content." });
      setLoading(false);
    }, 800);
  };

  useEffect(() => {
    load();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div>
      <button className="btn" onClick={load}>Reload</button>
      {loading && <Skeleton lines={4} />}
      {!loading && data && (
        <div>
          <h4>{data.title}</h4>
          <p>{data.body}</p>
        </div>
      )}
    </div>
  );
}
