import { useEffect, useRef } from 'react';


export default function useAutoSave(fn, deps) {
const timer = useRef(null);
useEffect(() => {
clearTimeout(timer.current);
timer.current = setTimeout(() => fn(), 5000);
return () => clearTimeout(timer.current);
// eslint-disable-next-line react-hooks/exhaustive-deps
}, deps);
}