import { useEffect, useRef, useState } from "react";
import { useTranslation } from "../hooks/useTranslation.js";
import {
  MAX_ZOOM,
  MIN_ZOOM,
  clampOffset,
  getCrop,
  getScale,
} from "../utils/photo.js";

const KEY_STEP = 10; // déplacement au clavier, en px du cadre

// Cadre carré pour placer la photo de profil :
// - glisser (doigt ou souris) pour la déplacer
// - pincer à deux doigts, ou le curseur « Zoom », pour l'agrandir
// - au clavier : flèches pour déplacer, + et - pour zoomer
// onChange(crop, isDefault) reçoit le carré à découper (pixels de l'image d'origine),
// et isDefault = true tant que la photo n'a été ni déplacée ni zoomée.
export default function PhotoCropper({ src, onChange }) {
  const { t } = useTranslation();
  const frameRef = useRef(null);
  const [image, setImage] = useState(null); // { width, height, frame }
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  // Doigts (ou souris) posés sur le cadre : id -> { x, y }
  const pointers = useRef(new Map());
  const pinch = useRef(null); // { distance, zoom } au début d'un pincement

  // On garde la dernière version de onChange sans relancer l'effet à chaque rendu
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  // À chaque déplacement ou zoom, on donne le nouveau carré au formulaire
  useEffect(() => {
    if (!image) {
      return;
    }
    const isDefault = zoom === MIN_ZOOM && offset.x === 0 && offset.y === 0;
    onChangeRef.current(getCrop(image, image.frame, zoom, offset), isDefault);
  }, [image, zoom, offset]);

  // Déplace la photo, sans jamais laisser de vide dans le cadre
  function move(dx, dy) {
    setOffset((current) =>
      clampOffset(
        { x: current.x + dx, y: current.y + dy },
        image,
        image.frame,
        zoom,
      ),
    );
  }

  // Change le zoom en gardant le même point de la photo au centre du cadre
  function applyZoom(value) {
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
    setOffset((current) =>
      clampOffset(
        { x: (current.x * next) / zoom, y: (current.y * next) / zoom },
        image,
        image.frame,
        next,
      ),
    );
    setZoom(next);
  }

  function distance() {
    const [a, b] = [...pointers.current.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function handlePointerDown(event) {
    if (!image) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    if (pointers.current.size === 2) {
      pinch.current = { distance: distance(), zoom };
    }
  }

  function handlePointerMove(event) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    pointers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    if (pointers.current.size === 1) {
      move(event.clientX - previous.x, event.clientY - previous.y);
    } else if (pointers.current.size === 2 && pinch.current) {
      applyZoom((pinch.current.zoom * distance()) / pinch.current.distance);
    }
  }

  function handlePointerUp(event) {
    pointers.current.delete(event.pointerId);
    pinch.current = null;
  }

  function handleKeyDown(event) {
    const moves = {
      ArrowLeft: [-KEY_STEP, 0],
      ArrowRight: [KEY_STEP, 0],
      ArrowUp: [0, -KEY_STEP],
      ArrowDown: [0, KEY_STEP],
    };
    if (moves[event.key]) {
      event.preventDefault();
      move(...moves[event.key]);
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      applyZoom(zoom + 0.1);
    } else if (event.key === "-") {
      event.preventDefault();
      applyZoom(zoom - 0.1);
    }
  }

  const scale = image ? getScale(image, image.frame, zoom) : 0;

  return (
    <div className="photo-cropper">
      <div
        ref={frameRef}
        className="photo-crop-frame"
        tabIndex={0}
        role="group"
        aria-label={t("profileModal.cropAria")}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        <img
          src={src}
          alt={t("profileModal.preview")}
          draggable={false}
          onLoad={(event) =>
            setImage({
              width: event.currentTarget.naturalWidth,
              height: event.currentTarget.naturalHeight,
              frame: frameRef.current.clientWidth,
            })
          }
          style={
            image
              ? {
                  width: image.width * scale,
                  height: image.height * scale,
                  transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px)`,
                }
              : { visibility: "hidden" }
          }
        />
      </div>

      <label className="photo-zoom">
        <span>{t("profileModal.zoom")}</span>
        <input
          type="range"
          min={MIN_ZOOM}
          max={MAX_ZOOM}
          step="0.01"
          value={zoom}
          disabled={!image}
          onChange={(event) => applyZoom(Number(event.target.value))}
        />
      </label>
      <p className="photo-crop-hint">{t("profileModal.cropHint")}</p>
    </div>
  );
}
