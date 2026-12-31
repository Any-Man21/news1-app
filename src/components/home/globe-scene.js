import {
  AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, Color, Group, Line, LineBasicMaterial, Mesh,
  MeshBasicMaterial, PerspectiveCamera, Points, Quaternion, RingGeometry, Scene, ShaderMaterial, SphereGeometry,
  CircleGeometry, Vector3, WebGLRenderer,
} from "three";
import gsap from "gsap";
import DOTS from "@/data/globe-dots.json";

const RAD = Math.PI / 180;
const HOME = { lat: 23.81, lon: 90.41 }; // the newsroom, Dhaka

const place = (lat, lon, r = 1) => {
  const phi = (90 - lat) * RAD;
  const theta = (lon + 180) * RAD;
  return new Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
};

/** Direction of the sun right now, so the lit side of the globe is the real one. */
function sunDirection() {
  const now = new Date();
  const day = (now - Date.UTC(now.getUTCFullYear(), 0, 0)) / 86_400_000;
  const hours = now.getUTCHours() + now.getUTCMinutes() / 60;
  return place(-23.44 * Math.cos(((2 * Math.PI) / 365) * (day + 10)), -15 * (hours - 12));
}

export function createGlobe(canvas, places, { onSelect, reduceMotion }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 10);
  camera.position.z = 4.15;
  const globe = new Group();
  scene.add(globe);

  const disposables = [];
  const keep = (thing) => (disposables.push(thing), thing);
  const add = (Type, geometry, material, parent = globe) => {
    const mesh = new Type(keep(geometry), keep(material));
    parent.add(mesh);
    return mesh;
  };

  add(Mesh, new SphereGeometry(0.985, 48, 32), new MeshBasicMaterial({ color: "#14181d" }));

  // Thin rim of atmosphere
  add(Mesh, new SphereGeometry(1.09, 48, 32), new ShaderMaterial({
    side: BackSide, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: "varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: "varying vec3 n; void main(){ float a = smoothstep(0., .42, -n.z) * (1. - smoothstep(.0, 1., -n.z)); gl_FragColor = vec4(.45,.55,.68, a * .5); }",
  }), scene);

  // Land
  const positions = new Float32Array((DOTS.length / 2) * 3);
  for (let i = 0; i < DOTS.length; i += 2) place(DOTS[i] / 10, DOTS[i + 1] / 10).toArray(positions, (i / 2) * 3);
  const landGeometry = new BufferGeometry();
  landGeometry.setAttribute("position", new BufferAttribute(positions, 3));
  const land = new ShaderMaterial({
    transparent: true,
    uniforms: { sun: { value: sunDirection() }, size: { value: 4 }, grow: { value: reduceMotion ? 1 : 0 } },
    vertexShader: `uniform vec3 sun; uniform float size; uniform float grow; varying float light; varying float facing;
      void main(){ vec3 p = normalize(position); light = smoothstep(-.12, .3, dot(p, sun));
        facing = normalize(normalMatrix * p).z;
        vec4 mv = modelViewMatrix * vec4(position * mix(.6, 1., grow), 1.);
        gl_PointSize = size * grow * (3.4 / -mv.z); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying float light; varying float facing;
      void main(){ float d = length(gl_PointCoord - .5); if (d > .5 || facing < 0.) discard;
        vec3 c = mix(vec3(.30,.34,.40), vec3(.96,.93,.86), light);
        gl_FragColor = vec4(c, (1. - smoothstep(.36,.5,d)) * mix(.35, 1., smoothstep(0., .5, facing))); }`,
  });
  add(Points, landGeometry, land);

  // Story markers
  const red = new Color("#ff4a3a");
  const forward = new Vector3(0, 0, 1);
  const markers = places.map((p) => {
    const at = place(p.lat, p.lon, 1.012);
    const facing = new Quaternion().setFromUnitVectors(forward, at.clone().normalize());
    const dot = add(Mesh, new CircleGeometry(0.02, 24), new MeshBasicMaterial({ color: red }));
    const ring = add(Mesh, new RingGeometry(0.028, 0.034, 40), new MeshBasicMaterial({ color: red, transparent: true, opacity: 0 }));
    [dot, ring].forEach((m) => { m.position.copy(at); m.quaternion.copy(facing); });
    return { at, dot, ring };
  });

  // Line from the newsroom to the chosen story
  const STEPS = 64;
  const arcGeometry = new BufferGeometry();
  arcGeometry.setAttribute("position", new BufferAttribute(new Float32Array((STEPS + 1) * 3), 3));
  const arc = add(Line, arcGeometry, new LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.75 }));
  arc.frustumCulled = false;

  let active = 0;
  const spin = { x: 0.35, y: -(HOME.lon + 90) * RAD - 0.8 };
  let needsDraw = true;

  function drawArc(target) {
    const a = place(HOME.lat, HOME.lon, 1.012);
    const b = place(target.lat, target.lon, 1.012);
    const distance = a.distanceTo(b);
    arc.visible = distance > 0.02;
    if (!arc.visible) return;
    // Follow the great circle, lifted in the middle so the line clears the surface but stays in frame.
    const from = a.clone().normalize();
    const angle = from.angleTo(b);
    const side = b.clone().normalize().addScaledVector(from, -Math.cos(angle)).normalize();
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      const radius = 1.012 + Math.min(0.12, distance * 0.12) * Math.sin(Math.PI * t);
      from.clone().multiplyScalar(Math.cos(angle * t)).addScaledVector(side, Math.sin(angle * t)).multiplyScalar(radius).toArray(arcGeometry.attributes.position.array, i * 3);
    }
    arcGeometry.attributes.position.needsUpdate = true;
    const draw = { n: reduceMotion ? STEPS + 1 : 0 };
    arcGeometry.setDrawRange(0, draw.n);
    if (!reduceMotion) gsap.to(draw, { n: STEPS + 1, duration: 1.1, delay: 0.25, ease: "power2.inOut", onUpdate: () => arcGeometry.setDrawRange(0, Math.round(draw.n)) });
  }

  function select(index) {
    active = index;
    const target = places[index];
    let y = -(target.lon + 90) * RAD;
    y += Math.round((spin.y - y) / (2 * Math.PI)) * 2 * Math.PI; // shortest way round
    markers.forEach((m, i) => {
      m.dot.scale.setScalar(i === index ? 1.5 : 1);
      m.ring.material.opacity = i === index ? 1 : 0;
      m.ring.scale.setScalar(1.6);
    });
    drawArc(target);
    gsap.killTweensOf(spin);
    gsap.to(spin, { x: target.lat * RAD * 0.75, y, duration: reduceMotion ? 0 : 1.3, ease: "power3.inOut" });
    needsDraw = true;
  }

  // ---- Input: drag to turn, tap a marker to open it ----
  let drag = null;
  const down = (e) => { drag = { x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY }; gsap.killTweensOf(spin); };
  const move = (e) => {
    if (!drag) return;
    spin.y += (e.clientX - drag.x) * 0.006;
    spin.x = Math.max(-1.1, Math.min(1.1, spin.x + (e.clientY - drag.y) * 0.004));
    drag.x = e.clientX;
    drag.y = e.clientY;
    needsDraw = true;
  };
  const up = (e) => {
    if (!drag) return;
    const moved = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY);
    drag = null;
    if (moved > 8 || e.type !== "pointerup") return;
    const box = canvas.getBoundingClientRect();
    let best = { distance: 30, index: -1 };
    markers.forEach((m, index) => {
      const p = m.at.clone().applyMatrix4(globe.matrixWorld);
      if (p.z < 0.15) return;
      p.project(camera);
      const distance = Math.hypot(((p.x + 1) / 2) * box.width + box.left - e.clientX, ((1 - p.y) / 2) * box.height + box.top - e.clientY);
      if (distance < best.distance) best = { distance, index };
    });
    if (best.index >= 0) onSelect(best.index);
  };
  canvas.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);

  // ---- Drawing: only while the globe is on screen ----
  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    land.uniforms.size.value = Math.max(2.4, h / 125) * renderer.getPixelRatio();
    needsDraw = true;
  });
  resize.observe(canvas);

  let frame = 0;
  const render = (time) => {
    frame = requestAnimationFrame(render);
    if (reduceMotion && !needsDraw) return;
    needsDraw = false;
    globe.rotation.set(spin.x, spin.y, 0);
    if (!reduceMotion) {
      const pulse = (time % 2200) / 2200;
      markers[active].ring.scale.setScalar(1 + pulse * 2.2);
      markers[active].ring.material.opacity = 1 - pulse;
    }
    renderer.render(scene, camera);
  };
  let grown = reduceMotion;
  const visible = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (!entry.isIntersecting) return;
    land.uniforms.sun.value = sunDirection();
    if (!grown) {
      grown = true;
      gsap.to(land.uniforms.grow, { value: 1, duration: 1.6, ease: "power3.out" });
    }
    needsDraw = true;
    frame = requestAnimationFrame(render);
  });
  visible.observe(canvas);

  return {
    select,
    destroy() {
      cancelAnimationFrame(frame);
      visible.disconnect();
      resize.disconnect();
      gsap.killTweensOf(spin);
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
