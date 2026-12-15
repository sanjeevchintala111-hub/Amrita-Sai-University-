import { useEffect, useRef, useState } from 'react';
import { Compass, RotateCcw, Upload, Video, ZoomIn, ZoomOut } from 'lucide-react';
import {
  deleteMediaItem,
  extractMediaSrc,
  getCachedMediaItem,
  getMediaItem,
  saveMediaItem,
} from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';

const CAMPUS_3D_VIDEO_KEY = 'asist_campus_3d_video_v1';

/**
 * Interactive 3D Architectural Model of Amrita Sai's 10.39-Acre Paritala Campus.
 * Pure HTML5 Canvas 3D projection engine with drag-to-orbit, zoom, directional shading,
 * and clickable 3D campus buildings synced with parent selection state.
 */

const BUILDINGS_3D = [
  {
    id: 'academic-block',
    label: 'Main Academic Block',
    x: -10,
    z: -42,
    w: 96,
    h: 46,
    d: 44,
    roofColor: '#cc0000',
    wallLight: '#ffffff',
    wallDark: '#dcdcdc',
    accent: '#df6500',
    hasCourtyardTrim: true,
  },
  {
    id: 'idea-lab',
    label: 'AICTE IDEA Lab',
    x: -102,
    z: 22,
    w: 58,
    h: 34,
    d: 46,
    roofColor: '#df6500',
    wallLight: '#ffffff',
    wallDark: '#e2e2e2',
    accent: '#cc0000',
  },
  {
    id: 'computing-cluster',
    label: 'AI & Big Data Lab',
    x: 82,
    z: -16,
    w: 62,
    h: 42,
    d: 46,
    roofColor: '#1a1a1a',
    wallLight: '#ffffff',
    wallDark: '#d4d4d4',
    accent: '#df6500',
  },
  {
    id: 'central-library',
    label: 'Central Library',
    x: -14,
    z: 46,
    w: 66,
    h: 30,
    d: 42,
    roofColor: '#b30000',
    wallLight: '#ffffff',
    wallDark: '#dcdcdc',
    accent: '#df6500',
  },
  {
    id: 'vlsi-core',
    label: 'VLSI & Core Labs',
    x: -105,
    z: -56,
    w: 54,
    h: 36,
    d: 40,
    roofColor: '#000000',
    wallLight: '#ffffff',
    wallDark: '#d4d4d4',
    accent: '#cc0000',
  },
  {
    id: 'hostels-sports',
    label: 'Hostels & Sports',
    x: 84,
    z: 62,
    w: 64,
    h: 38,
    d: 44,
    roofColor: '#c45500',
    wallLight: '#ffffff',
    wallDark: '#dcdcdc',
    accent: '#000000',
  },
];

const TREES_3D = [
  [-58, 12], [-56, -24], [44, -22], [44, 24], [-145, 58], [-142, -18],
  [136, -54], [142, 18], [28, 86], [-62, 84], [12, -88], [-78, -88],
];

function rotatePoint(x, y, z, yaw, pitch) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = x * cy - z * sy;
  const z1 = x * sy + z * cy;

  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const y2 = y * cp - z1 * sp;
  const z2 = y * sp + z1 * cp;

  return { x: x1, y: y2, z: z2 };
}

function projectPoint(pt, cx, cy, scale, fov = 680) {
  const depth = fov + pt.z;
  const factor = (fov / Math.max(180, depth)) * scale;
  return {
    x: cx + pt.x * factor,
    y: cy - pt.y * factor,
    z: pt.z,
    factor,
  };
}

function buildBoxPolygons(box, isSelected, isHovered) {
  const hw = box.w / 2;
  const hd = box.d / 2;
  const x0 = box.x - hw;
  const x1 = box.x + hw;
  const z0 = box.z - hd;
  const z1 = box.z + hd;
  const y0 = 0;
  const y1 = box.h;

  const corners = [
    { x: x0, y: y0, z: z0 }, // 0 bottom-back-left
    { x: x1, y: y0, z: z0 }, // 1 bottom-back-right
    { x: x1, y: y0, z: z1 }, // 2 bottom-front-right
    { x: x0, y: y0, z: z1 }, // 3 bottom-front-left
    { x: x0, y: y1, z: z0 }, // 4 top-back-left
    { x: x1, y: y1, z: z0 }, // 5 top-back-right
    { x: x1, y: y1, z: z1 }, // 6 top-front-right
    { x: x0, y: y1, z: z1 }, // 7 top-front-left
  ];

  const roofColor = isSelected ? '#df6500' : isHovered ? '#cc0000' : box.roofColor;

  const faces = [
    { indices: [4, 5, 6, 7], color: roofColor, stroke: '#000000', isRoof: true },
    { indices: [3, 2, 6, 7], color: box.wallLight, stroke: '#999999' }, // front
    { indices: [1, 0, 4, 5], color: box.wallDark, stroke: '#999999' }, // back
    { indices: [0, 3, 7, 4], color: box.wallDark, stroke: '#999999' }, // left
    { indices: [2, 1, 5, 6], color: box.wallLight, stroke: '#999999' }, // right
  ];

  return { corners, faces };
}

export default function Campus3DCanvas({ selectedId, onSelectBuilding }) {
  const { isAdminEdit } = useCms();
  const canvasRef = useRef(null);
  const videoInputRef = useRef(null);
  const hitRegionsRef = useRef([]);
  const cameraRef = useRef({
    yaw: -0.58,
    pitch: 0.56,
    zoom: 1.04,
    autoRotate: true,
  });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, moved: false });
  const [hoveredId, setHoveredId] = useState(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [custom3dVideoUrl, setCustom3dVideoUrl] = useState('');
  const [videoResolved, setVideoResolved] = useState(true);
  const [videoSyncStatus, setVideoSyncStatus] = useState('');

  useEffect(() => {
    let active = true;
    const objectUrls = [];

    getCachedMediaItem(CAMPUS_3D_VIDEO_KEY).then((cached) => {
      if (!active || !cached) return;
      const { src, isObjectUrl } = extractMediaSrc(cached);
      if (src) {
        if (isObjectUrl) objectUrls.push(src);
        setCustom3dVideoUrl(src);
        setVideoResolved(true);
      }
    });

    getMediaItem(CAMPUS_3D_VIDEO_KEY)
      .then((stored) => {
        if (!active) return;
        if (stored) {
          const { src, isObjectUrl } = extractMediaSrc(stored);
          if (src) {
            if (isObjectUrl) objectUrls.push(src);
            setCustom3dVideoUrl(src);
          }
        }
      })
      .finally(() => {
        if (active) setVideoResolved(true);
      });

    return () => {
      active = false;
      objectUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const handle3dVideoUpload = async (file) => {
    if (!file || (!file.type.startsWith('video/') && !file.type.startsWith('image/'))) return;
    if (custom3dVideoUrl && custom3dVideoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(custom3dVideoUrl);
    }
    const url = URL.createObjectURL(file);
    setCustom3dVideoUrl(url);
    setVideoSyncStatus('Saving video...');
    const res = await saveMediaItem(CAMPUS_3D_VIDEO_KEY, file);
    setVideoSyncStatus(
      res?.connected
        ? 'Saved to database!'
        : 'Saved in browser (start backend to sync NeonDB)'
    );
    window.setTimeout(() => setVideoSyncStatus(''), 4000);
  };

  const handle3dVideoReset = () => {
    if (custom3dVideoUrl && custom3dVideoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(custom3dVideoUrl);
    }
    setCustom3dVideoUrl('');
    if (videoInputRef.current) videoInputRef.current.value = '';
    deleteMediaItem(CAMPUS_3D_VIDEO_KEY);
  };

  useEffect(() => {
    cameraRef.current.autoRotate = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    if (custom3dVideoUrl || !videoResolved) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let isVisible = true;
    const sizeRef = { width: Math.max(320, canvas.clientWidth || 640), height: Math.max(320, canvas.clientHeight || 430) };

    const updateCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(320, Math.round(canvas.clientWidth || sizeRef.width));
      const height = Math.max(320, Math.round(canvas.clientHeight || sizeRef.height));
      sizeRef.width = width;
      sizeRef.height = height;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }
    };

    updateCanvasSize();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateCanvasSize) : null;
    resizeObserver?.observe(canvas);

    const render = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = sizeRef;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (cameraRef.current.autoRotate && !dragRef.current.active) {
        cameraRef.current.yaw += 0.0022;
      }

      const { yaw, pitch, zoom } = cameraRef.current;
      const cx = width / 2;
      const cy = height * 0.56;
      const scale = Math.min(width, height) / 360 * zoom;

      // Clean #EEEEEE architectural canvas background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#f5f5f5');
      bgGrad.addColorStop(0.55, '#eeeeee');
      bgGrad.addColorStop(1, '#e4e4e4');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw 3D campus ground plinth (10.39-acre Paritala site)
      const groundPts = [
        { x: -175, y: 0, z: -120 },
        { x: 175, y: 0, z: -120 },
        { x: 175, y: 0, z: 120 },
        { x: -175, y: 0, z: 120 },
      ].map((p) => projectPoint(rotatePoint(p.x, p.y, p.z, yaw, pitch), cx, cy, scale));

      const plinthBottom = [
        { x: -175, y: -10, z: -120 },
        { x: 175, y: -10, z: -120 },
        { x: 175, y: -10, z: 120 },
        { x: -175, y: -10, z: 120 },
      ].map((p) => projectPoint(rotatePoint(p.x, p.y, p.z, yaw, pitch), cx, cy, scale));

      // Plinth sides
      const plinthSides = [
        [groundPts[3], groundPts[2], plinthBottom[2], plinthBottom[3]],
        [groundPts[2], groundPts[1], plinthBottom[1], plinthBottom[2]],
        [groundPts[1], groundPts[0], plinthBottom[0], plinthBottom[1]],
        [groundPts[0], groundPts[3], plinthBottom[3], plinthBottom[0]],
      ];
      plinthSides.forEach((side) => {
        ctx.beginPath();
        ctx.moveTo(side[0].x, side[0].y);
        side.slice(1).forEach((pt) => ctx.lineTo(pt.x, pt.y));
        ctx.closePath();
        ctx.fillStyle = '#c4c4c4';
        ctx.fill();
      });

      // Campus base ground
      ctx.beginPath();
      ctx.moveTo(groundPts[0].x, groundPts[0].y);
      groundPts.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.fillStyle = '#e5e5e5';
      ctx.fill();
      ctx.strokeStyle = '#999999';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Subtle architectural grid lines & NH-65 road spine
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = -140; gx <= 140; gx += 35) {
        const a = projectPoint(rotatePoint(gx, 0.2, -120, yaw, pitch), cx, cy, scale);
        const b = projectPoint(rotatePoint(gx, 0.2, 120, yaw, pitch), cx, cy, scale);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      for (let gz = -90; gz <= 90; gz += 30) {
        const a = projectPoint(rotatePoint(-175, 0.2, gz, yaw, pitch), cx, cy, scale);
        const b = projectPoint(rotatePoint(175, 0.2, gz, yaw, pitch), cx, cy, scale);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Central Campus Walkway Cross
      const pathA = [
        { x: -165, y: 0.4, z: -8 },
        { x: 165, y: 0.4, z: -8 },
        { x: 165, y: 0.4, z: 8 },
        { x: -165, y: 0.4, z: 8 },
      ].map((p) => projectPoint(rotatePoint(p.x, p.y, p.z, yaw, pitch), cx, cy, scale));
      ctx.beginPath();
      ctx.moveTo(pathA[0].x, pathA[0].y);
      pathA.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.fillStyle = '#f1f5f9';
      ctx.fill();

      const pathB = [
        { x: -10, y: 0.4, z: -115 },
        { x: 10, y: 0.4, z: -115 },
        { x: 10, y: 0.4, z: 115 },
        { x: -10, y: 0.4, z: 115 },
      ].map((p) => projectPoint(rotatePoint(p.x, p.y, p.z, yaw, pitch), cx, cy, scale));
      ctx.beginPath();
      ctx.moveTo(pathB[0].x, pathB[0].y);
      pathB.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.fillStyle = '#f1f5f9';
      ctx.fill();

      // Collect drawable 3D primitives (trees + building faces) for painter's Z-sorting
      const drawables = [];

      TREES_3D.forEach(([tx, tz]) => {
        const base = projectPoint(rotatePoint(tx, 0, tz, yaw, pitch), cx, cy, scale);
        const crown = projectPoint(rotatePoint(tx, 14, tz, yaw, pitch), cx, cy, scale);
        drawables.push({
          type: 'tree',
          depth: base.z,
          base,
          crown,
        });
      });

      const buildingCenters = [];

      BUILDINGS_3D.forEach((b) => {
        const isSelected = b.id === selectedId;
        const isHovered = b.id === hoveredId;
        const { corners, faces } = buildBoxPolygons(b, isSelected, isHovered);
        const projected = corners.map((c) =>
          projectPoint(rotatePoint(c.x, c.y, c.z, yaw, pitch), cx, cy, scale)
        );

        const roofCenter = projectPoint(
          rotatePoint(b.x, b.h + 8, b.z, yaw, pitch),
          cx,
          cy,
          scale
        );
        buildingCenters.push({
          id: b.id,
          label: b.label,
          x: roofCenter.x,
          y: roofCenter.y,
          z: roofCenter.z,
          isSelected,
          isHovered,
          accent: b.accent,
        });

        faces.forEach((face) => {
          const pts = face.indices.map((i) => projected[i]);
          // Back-face culling in screen space
          const cross =
            (pts[1].x - pts[0].x) * (pts[2].y - pts[0].y) -
            (pts[1].y - pts[0].y) * (pts[2].x - pts[0].x);
          if (cross < 0 && !face.isRoof) return;

          const avgZ = pts.reduce((sum, p) => sum + p.z, 0) / pts.length;
          drawables.push({
            type: 'face',
            buildingId: b.id,
            depth: avgZ,
            pts,
            color: face.color,
            stroke: isSelected ? '#df6500' : isHovered ? '#cc0000' : face.stroke,
            lineWidth: isSelected ? 2 : 1,
            isRoof: Boolean(face.isRoof),
            accent: b.accent,
            isSelected,
          });
        });
      });

      // Sort back-to-front (largest z first)
      drawables.sort((a, b) => b.depth - a.depth);

      const newHits = [];

      drawables.forEach((item) => {
        if (item.type === 'tree') {
          const r = Math.max(4.5, 7 * item.crown.factor);
          ctx.beginPath();
          ctx.moveTo(item.base.x, item.base.y);
          ctx.lineTo(item.crown.x, item.crown.y);
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(item.crown.x, item.crown.y, r, 0, Math.PI * 2);
          ctx.fillStyle = '#404040';
          ctx.fill();
          ctx.strokeStyle = '#1a1a1a';
          ctx.lineWidth = 0.8;
          ctx.stroke();
          return;
        }

        ctx.beginPath();
        ctx.moveTo(item.pts[0].x, item.pts[0].y);
        item.pts.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();
        ctx.strokeStyle = item.stroke;
        ctx.lineWidth = item.lineWidth;
        ctx.stroke();

        // Architectural window bands on building walls
        if (!item.isRoof) {
          const topMidL = {
            x: item.pts[3].x * 0.72 + item.pts[0].x * 0.28,
            y: item.pts[3].y * 0.72 + item.pts[0].y * 0.28,
          };
          const topMidR = {
            x: item.pts[2].x * 0.72 + item.pts[1].x * 0.28,
            y: item.pts[2].y * 0.72 + item.pts[1].y * 0.28,
          };
          ctx.beginPath();
          ctx.moveTo(topMidL.x, topMidL.y);
          ctx.lineTo(topMidR.x, topMidR.y);
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        newHits.push({
          id: item.buildingId,
          pts: item.pts,
        });
      });

      hitRegionsRef.current = newHits;

      // Draw crisp interactive 3D pins above buildings
      buildingCenters
        .sort((a, b) => b.z - a.z)
        .forEach((pin) => {
          ctx.save();
          ctx.font = pin.isSelected || pin.isHovered ? '700 11px Inter, sans-serif' : '600 10.5px Inter, sans-serif';
          const textWidth = ctx.measureText(pin.label).width;
          const padX = 8;
          const boxW = textWidth + padX * 2;
          const boxH = 22;
          const px = Math.round(pin.x - boxW / 2);
          const py = Math.round(pin.y - 26);

          // Stem line
          ctx.beginPath();
          ctx.moveTo(pin.x, pin.y + 4);
          ctx.lineTo(pin.x, py + boxH);
          ctx.strokeStyle = pin.isSelected ? '#df6500' : '#000000';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Tag pill
          ctx.fillStyle = pin.isSelected ? '#cc0000' : pin.isHovered ? '#000000' : 'rgba(255,255,255,0.96)';
          ctx.strokeStyle = pin.isSelected ? '#df6500' : '#000000';
          ctx.lineWidth = pin.isSelected ? 1.5 : 1;
          ctx.fillRect(px, py, boxW, boxH);
          ctx.strokeRect(px, py, boxW, boxH);

          ctx.fillStyle = pin.isSelected || pin.isHovered ? '#ffffff' : '#000000';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(pin.label, pin.x, py + boxH / 2 + 0.5);
          ctx.restore();
        });

      rafId = window.requestAnimationFrame(render);
    };

    const startRender = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const intObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) startRender();
            },
            { threshold: 0.01 }
          )
        : null;
    intObserver?.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) startRender();
    };
    document.addEventListener('visibilitychange', onVisibility);

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      resizeObserver?.disconnect();
      intObserver?.disconnect();
    };
  }, [selectedId, hoveredId, custom3dVideoUrl, videoResolved]);

  const pointInPoly = (x, y, pts) => {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x;
      const yi = pts[i].y;
      const xj = pts[j].x;
      const yj = pts[j].y;
      const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi || 0.0001) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  };

  const hitTestBuilding = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const regions = hitRegionsRef.current;
    for (let i = regions.length - 1; i >= 0; i -= 1) {
      if (pointInPoly(x, y, regions[i].pts)) {
        return regions[i].id;
      }
    }
    return null;
  };

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY, moved: false };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragRef.current.moved = true;
      cameraRef.current.yaw += dx * 0.008;
      cameraRef.current.pitch = Math.max(0.24, Math.min(1.05, cameraRef.current.pitch + dy * 0.006));
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      return;
    }
    const hit = hitTestBuilding(e.clientX, e.clientY);
    setHoveredId(hit);
  };

  const handlePointerUp = (e) => {
    const wasClick = !dragRef.current.moved;
    dragRef.current.active = false;
    if (wasClick) {
      const hit = hitTestBuilding(e.clientX, e.clientY);
      if (hit && onSelectBuilding) {
        onSelectBuilding(hit);
      }
    }
  };

  const resetView = () => {
    cameraRef.current.yaw = -0.58;
    cameraRef.current.pitch = 0.56;
    cameraRef.current.zoom = 1.04;
    setAutoSpin(true);
  };

  return (
    <div className="relative w-full h-[430px] max-[900px]:h-[340px] border border-[#cccccc] bg-[#eeeeee] overflow-hidden shadow-[0_18px_42px_rgba(0,0,0,0.09)] select-none">
      {isAdminEdit && (
        <input
          ref={videoInputRef}
          type="file"
          accept="video/*"
          className="hidden"
          aria-label="Upload custom 3D campus video"
          onChange={(e) => {
            handle3dVideoUpload(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      )}

      {custom3dVideoUrl ? (
        <video
          src={custom3dVideoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover block bg-black pointer-events-none"
        />
      ) : !videoResolved ? (
        <div className="w-full h-full bg-black flex flex-col items-center justify-center gap-2 text-white">
          <div className="w-8 h-8 border-2 border-white/30 border-t-[#df6500] rounded-full animate-spin" />
          <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-white/80">
            Loading 3D Campus Video...
          </span>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          className={`w-full h-full block ${hoveredId ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            dragRef.current.active = false;
            setHoveredId(null);
          }}
          aria-label="Interactive 3D architectural model of Amrita Sai campus"
        />
      )}

      {/* Top-left architectural legend badge */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-xs border border-[#cccccc] px-3 py-2 shadow-xs">
        <p className="m-0 text-[10px] font-bold tracking-[0.14em] uppercase text-[#cc0000]">
          {custom3dVideoUrl ? '3D Campus Video Tour' : 'Interactive 3D Campus Model'}
        </p>
        <p className="m-0 mt-0.5 text-[11.5px] font-semibold text-black">
          {custom3dVideoUrl
            ? 'Custom 3D campus walkthrough video'
            : 'Drag to orbit • Click any building to inspect'}
        </p>
      </div>

      {/* Top-right Admin 3D Video Replace / Reset Controls */}
      {isAdminEdit && (
        <div className="image-slot absolute top-3.5 right-3.5 z-[25] flex flex-col items-end gap-1.5">
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => videoInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/90 border border-white/70 text-white text-[11.5px] font-bold shadow-md hover:bg-[#cc0000]"
            >
              <Video size={13} />
              <Upload size={12} />
              <span>{custom3dVideoUrl ? 'Replace 3D Video' : 'Upload 3D Video'}</span>
            </button>
            {custom3dVideoUrl && (
              <button
                type="button"
                onClick={handle3dVideoReset}
                title="Restore interactive 3D campus model"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-black/90 border border-white/70 text-white text-[11.5px] font-bold shadow-md hover:bg-[#df6500]"
              >
                <RotateCcw size={12} />
                <span>Reset 3D</span>
              </button>
            )}
          </div>
          {videoSyncStatus && (
            <span className="px-2.5 py-1 bg-black/90 text-white text-[10.5px] font-semibold border border-white/40">
              {videoSyncStatus}
            </span>
          )}
        </div>
      )}

      {/* Bottom-right 3D camera controls (shown for interactive 3D model) */}
      {!custom3dVideoUrl && (
        <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border text-[11px] font-bold transition-colors ${autoSpin
              ? 'bg-[#cc0000] border-[#cc0000] text-white'
              : 'bg-white/95 border-[#cccccc] text-black hover:bg-[#eeeeee]'
              }`}
            title="Toggle gentle 3D orbit"
          >
            <Compass size={12} />
            <span>{autoSpin ? 'Auto Orbit' : 'Paused'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              cameraRef.current.zoom = Math.min(1.42, cameraRef.current.zoom + 0.12);
            }}
            className="w-8 h-8 inline-flex items-center justify-center bg-white/95 border border-[#cccccc] text-black hover:bg-[#eeeeee]"
            aria-label="Zoom in 3D campus"
            title="Zoom in"
          >
            <ZoomIn size={13} />
          </button>
          <button
            type="button"
            onClick={() => {
              cameraRef.current.zoom = Math.max(0.75, cameraRef.current.zoom - 0.12);
            }}
            className="w-8 h-8 inline-flex items-center justify-center bg-white/95 border border-[#cccccc] text-black hover:bg-[#eeeeee]"
            aria-label="Zoom out 3D campus"
            title="Zoom out"
          >
            <ZoomOut size={13} />
          </button>
          <button
            type="button"
            onClick={resetView}
            className="w-8 h-8 inline-flex items-center justify-center bg-white/95 border border-[#cccccc] text-black hover:bg-[#eeeeee]"
            aria-label="Reset 3D camera view"
            title="Reset camera"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      )}
    </div>
  );
}
