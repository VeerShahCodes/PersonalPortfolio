import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { cssVar } from '../lib/theme';
import { prefersReducedMotion } from '../lib/util';

/**
 * Two meshing spur gears drawn like a CAD viewport: shaded bodies with crisp
 * accent-coloured edges. Drag to orbit; it eases back to a slow idle spin.
 * Colours come from the theme, so they follow palette and light/dark changes.
 */

const MODULE = 0.2;

function gearShape(teeth: number, bore: 'hex' | 'round', lightening: number) {
  const r = (MODULE * teeth) / 2;
  const ro = r + MODULE;
  const rr = r - 1.25 * MODULE;
  const p = (Math.PI * 2) / teeth;
  const hb = p * 0.3;
  const ht = p * 0.16;
  const shape = new THREE.Shape();
  const pt = (rad: number, a: number) => new THREE.Vector2(Math.cos(a) * rad, Math.sin(a) * rad);

  for (let i = 0; i < teeth; i++) {
    const c = i * p;
    const pts = [pt(rr, c - p / 2), pt(rr, c - hb), pt(ro, c - ht), pt(ro, c + ht), pt(rr, c + hb)];
    pts.forEach((v, j) => (i === 0 && j === 0 ? shape.moveTo(v.x, v.y) : shape.lineTo(v.x, v.y)));
  }
  shape.closePath();

  // Bore: hex (like an FRC 1/2" hex shaft) or round.
  const bh = new THREE.Path();
  const br = Math.max(0.18, r * 0.16);
  if (bore === 'hex') {
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      i === 0 ? bh.moveTo(Math.cos(a) * br, Math.sin(a) * br) : bh.lineTo(Math.cos(a) * br, Math.sin(a) * br);
    }
  } else {
    bh.absarc(0, 0, br, 0, Math.PI * 2, true);
  }
  shape.holes.push(bh);

  // Lightening pockets.
  for (let i = 0; i < lightening; i++) {
    const a = (i / lightening) * Math.PI * 2;
    const rad = (rr + br) / 2;
    const h = new THREE.Path();
    h.absarc(Math.cos(a) * rad, Math.sin(a) * rad, (rr - br) * 0.3, 0, Math.PI * 2, true);
    shape.holes.push(h);
  }
  return { shape, r };
}

function makeGear(teeth: number, bore: 'hex' | 'round', lightening: number, depth: number) {
  const { shape, r } = gearShape(teeth, bore, lightening);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 1,
    curveSegments: 24,
  });
  geo.translate(0, 0, -depth / 2);
  const body = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.35, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const edges = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.9 });
  const mesh = new THREE.Mesh(geo, body);
  const lines = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edges);
  const g = new THREE.Group();
  g.add(mesh, lines);
  return { group: g, r, teeth, body, edges };
}

export default function HeroGears() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current!;
    const reduced = prefersReducedMotion();

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 11);

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 1);
    rim.position.set(-6, -3, -4);
    scene.add(rim);

    const big = makeGear(20, 'hex', 5, 0.5);
    const small = makeGear(12, 'hex', 0, 0.5);
    const center = big.r + small.r;
    big.group.position.x = -center * 0.38;
    small.group.position.x = center * 0.62;
    small.group.position.z = 0.02;

    const assembly = new THREE.Group();
    assembly.add(big.group, small.group);
    // Shaft through the big gear, for some depth.
    const shaftGeo = new THREE.CylinderGeometry(0.16, 0.16, 2.2, 6);
    shaftGeo.rotateX(Math.PI / 2);
    const shaftMat = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.8 });
    const shaft = new THREE.Mesh(shaftGeo, shaftMat);
    shaft.position.copy(big.group.position);
    const shaft2 = shaft.clone();
    shaft2.position.copy(small.group.position);
    assembly.add(shaft, shaft2);
    scene.add(assembly);

    const applyColors = () => {
      const accent = new THREE.Color(cssVar('--accent') || '#ff6a2b');
      const accent2 = new THREE.Color(cssVar('--accent2') || '#5b9bff');
      const surface = new THREE.Color(cssVar('--surface2') || '#1b1e25');
      big.body.color.copy(surface);
      small.body.color.copy(surface);
      big.edges.color.copy(accent);
      small.edges.color.copy(accent2);
      shaftMat.color.copy(surface).lerp(new THREE.Color('#888'), 0.4);
    };
    applyColors();
    const themeObserver = new MutationObserver(applyColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      // Pull back on narrow viewports so the gears always fit.
      camera.position.z = camera.aspect < 1 ? 14 / Math.max(camera.aspect, 0.55) : 14;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    // Orbit state: idle tilt + user drag with inertia that eases back.
    const base = { x: -0.42, y: 0.5 };
    const rot = { x: base.x, y: base.y };
    const vel = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };
    let dragging = false;
    let last = { x: 0, y: 0 };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      last = { x: e.clientX, y: e.clientY };
      host.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!dragging) return;
      vel.y = (e.clientX - last.x) * 0.006;
      vel.x = (e.clientY - last.y) * 0.006;
      rot.y += vel.y;
      rot.x += vel.x;
      last = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => (dragging = false);
    host.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);

    const clock = new THREE.Clock();
    let angle = 0;
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!reduced) angle += dt * 0.35;

      big.group.rotation.z = angle;
      // Gear ratio + half-tooth phase so the teeth interlock.
      small.group.rotation.z = Math.PI - angle * (big.teeth / small.teeth) + Math.PI / small.teeth;

      if (!dragging) {
        vel.x *= 0.92;
        vel.y *= 0.92;
        rot.x += vel.x;
        rot.y += vel.y;
        const tx = base.x + pointer.y * 0.12;
        const ty = base.y + pointer.x * 0.2;
        rot.x += (tx - rot.x) * 0.025;
        rot.y += (ty - rot.y) * 0.025;
      }
      assembly.rotation.x = rot.x;
      assembly.rotation.y = rot.y;
      assembly.position.y = reduced ? 0 : Math.sin(clock.elapsedTime * 0.8) * 0.08;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      host.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | undefined;
        mat?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="hero-canvas" aria-label="Interactive 3D gears — drag to orbit" role="img" />;
}
