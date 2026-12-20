import { useEffect, useRef, useState } from 'react';

export default function OsWindow({
  id,
  title,
  tag,
  initialPos,
  width,
  zIndex,
  focused,
  gold = false,
  onFocus,
  onClose,
  children,
}) {
  const [pos, setPos] = useState(initialPos);
  const dragRef = useRef(null);

  useEffect(() => {
    function handleMove(e) {
      if (!dragRef.current) return;
      const { sx, sy, ox, oy } = dragRef.current;
      const nx = Math.max(0, Math.min(window.innerWidth - 260, ox + (e.clientX - sx)));
      const ny = Math.max(0, Math.min(window.innerHeight - 160, oy + (e.clientY - sy)));
      setPos({ left: nx, top: ny });
    }
    function handleUp() {
      dragRef.current = null;
    }
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  function startDrag(e) {
    if (window.innerWidth <= 900 || e.target.closest('button')) return;
    onFocus();
    dragRef.current = { sx: e.clientX, sy: e.clientY, ox: pos.left, oy: pos.top };
    e.preventDefault();
  }

  return (
    <section
      id={id}
      className={`os-window${focused ? ' is-focused' : ''}${gold ? ' is-gold' : ''}`}
      style={{ top: pos.top, left: pos.left, width, zIndex }}
      onMouseDown={onFocus}
    >
      <div className="win-bar" onMouseDown={startDrag}>
        <span className="win-title">
          {title} {tag ? <span className="win-tag">{tag}</span> : null}
        </span>
        <div className="win-controls">
          <button
            className="win-ctl"
            type="button"
            aria-label={`Minimize ${title}`}
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          >
            _
          </button>
          <button
            className="win-ctl win-ctl--close"
            type="button"
            aria-label={`Close ${title}`}
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          >
            x
          </button>
        </div>
      </div>
      <div className="win-body">{children}</div>
    </section>
  );
}
