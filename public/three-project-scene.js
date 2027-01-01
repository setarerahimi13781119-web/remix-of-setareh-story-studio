import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const mounted = new Map();

function createGeometry(shape) {
  if (shape === "crystal") return new THREE.OctahedronGeometry(1.08, 1);
  if (shape === "ring") return new THREE.TorusGeometry(0.78, 0.16, 24, 88);
  if (shape === "ribbon") return new THREE.TorusKnotGeometry(0.72, 0.18, 168, 24, 2, 5);
  if (shape === "petal") {
    const geometry = new THREE.SphereGeometry(0.92, 48, 32);
    geometry.scale(0.62, 1.34, 0.34);
    return geometry;
  }
  if (shape === "silk") {
    const geometry = new THREE.SphereGeometry(0.92, 48, 32);
    geometry.scale(1.12, 0.5, 0.2);
    return geometry;
  }
  if (shape === "orb") return new THREE.IcosahedronGeometry(0.96, 3);
  if (shape === "vessel") {
    const profile = [
      new THREE.Vector2(0, -1.05),
      new THREE.Vector2(0.38, -0.98),
      new THREE.Vector2(0.58, -0.48),
      new THREE.Vector2(0.48, 0.2),
      new THREE.Vector2(0.24, 0.9),
      new THREE.Vector2(0.28, 1.05),
    ];
    return new THREE.LatheGeometry(profile, 56);
  }
  if (shape === "shell") {
    const geometry = new THREE.DodecahedronGeometry(0.96, 1);
    geometry.scale(0.86, 1.2, 0.78);
    return geometry;
  }
  if (shape === "coffee") return new THREE.CylinderGeometry(0.46, 0.72, 1.12, 48, 1, true);
  if (shape === "cup") return new THREE.CylinderGeometry(0.56, 0.68, 1.02, 48, 1, false);
  const geometry = new THREE.SphereGeometry(0.9, 48, 36);
  geometry.scale(0.82, 1.12, 0.72);
  return geometry;
}

function mount(canvas) {
  if (mounted.has(canvas) || !canvas.isConnected) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    canvas.dataset.failed = "true";
    return;
  }

  const scriptEl = document.querySelector('script[data-portfolio-three="true"]');
  const pixelCap = Number(scriptEl?.dataset.threePixelRatio || 1.5) || 1.5;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelCap));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
  camera.position.set(0, 0, 6.4);

  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(3, 4, 5);
  const fill = new THREE.PointLight(canvas.dataset.threeColor || "#8ebd9f", 18, 12);
  fill.position.set(-3, -1, 3);
  const rim = new THREE.DirectionalLight(0xffe6ef, 1.4);
  rim.position.set(-2, 3, -4);
  scene.add(key, fill, rim, new THREE.AmbientLight(0xffffff, 0.62));

  const group = new THREE.Group();
  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(canvas.dataset.threeColor || "#8ebd9f"),
    metalness: 0.16,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    transmission: 0.12,
    thickness: 0.8,
    transparent: true,
    opacity: 0.62,
  });
  const shape = canvas.dataset.threeShape || "sculpture";
  const mesh = new THREE.Mesh(createGeometry(shape), material);
  if (shape === "silk") mesh.rotation.z = -0.34;
  group.add(mesh);
  if (shape === "cup" || shape === "coffee") {
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(shape === "cup" ? 0.55 : 0.47, 0.055, 12, 56),
      material,
    );
    rim.position.y = shape === "cup" ? 0.5 : 0.55;
    group.add(rim);
  }
  if (shape === "cup") {
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.075, 12, 48), material);
    handle.position.set(0.56, 0, 0);
    group.add(handle);
  }
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(1.24, 0.012, 8, 96),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.36 }),
  );
  halo.rotation.x = 0.8;
  halo.rotation.y = -0.35;
  group.add(halo);
  group.position.set(0.85, 0.62, 0);
  group.scale.setScalar(0.72);
  scene.add(group);

  let visible = false;
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible && !frame) frame = requestAnimationFrame(tick);
      if (!visible && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    },
    { threshold: 0.08 },
  );
  intersectionObserver.observe(canvas);

  const onPointerMove = (event) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    pointerY = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  const tick = (time) => {
    frame = 0;
    if (!visible || document.hidden || !canvas.isConnected) return;
    const t = time * 0.001;
    group.position.y = 0.62 + Math.sin(t * 0.8) * 0.11;
    group.rotation.y += (pointerX * 0.42 - group.rotation.y) * 0.025 + 0.002;
    group.rotation.x += (pointerY * 0.28 - group.rotation.x) * 0.025;
    halo.rotation.z = Math.sin(t * 0.32) * 0.16;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(tick);
  };

  const onVisibility = () => {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (!document.hidden && visible && !frame) {
      frame = requestAnimationFrame(tick);
    }
  };
  document.addEventListener("visibilitychange", onVisibility);
  canvas.dataset.ready = "true";

  mounted.set(canvas, () => {
    if (frame) cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("visibilitychange", onVisibility);
    group.traverse((object) => {
      if (object instanceof THREE.Mesh) object.geometry.dispose();
    });
    material.dispose();
    halo.material.dispose();
    renderer.dispose();
    delete canvas.dataset.ready;
  });
}

function reconcile() {
  document.querySelectorAll("canvas[data-three-project]").forEach(mount);
  for (const [canvas, dispose] of mounted) {
    if (!canvas.isConnected) {
      dispose();
      mounted.delete(canvas);
    }
  }
}

const observer = new MutationObserver(reconcile);
observer.observe(document.documentElement, { childList: true, subtree: true });
reconcile();
