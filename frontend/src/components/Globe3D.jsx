import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// A few "cities" as lat/long
const CITIES = [
  [19.076, 72.877],
  [40.7128, -74.006],
  [51.5072, -0.1276],
  [35.6762, 139.6503],
  [-33.8688, 151.209],
  [-23.5505, -46.633],
  [1.3521, 103.8198],
  [55.7558, 37.6173],
  [37.7749, -122.4194],
  [25.276, 55.296],
];

function latLonToVec3(lat, lon, r = 1.02) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(r * Math.sin(phi) * Math.cos(theta));
  const z = r * Math.sin(phi) * Math.sin(theta);
  const y = r * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export default function Globe3D({ height = "100%" }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth;
    const h = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0, 3.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const p1 = new THREE.PointLight(0xf5c518, 1.4);
    p1.position.set(5, 5, 5);
    scene.add(p1);

    // Globe group (so we can rotate all children)
    const globe = new THREE.Group();
    scene.add(globe);

    // Solid dark core
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(1, 64, 64),
      new THREE.MeshBasicMaterial({ color: 0x0a0a0a })
    );
    globe.add(core);

    // Yellow wireframe overlay
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(1.001, 36, 24),
      new THREE.MeshBasicMaterial({
        color: 0xf5c518,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );
    globe.add(wire);

    // Rings (equator + tilted rings)
    const ringGeom = new THREE.TorusGeometry(1.35, 0.003, 8, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xf5c518, transparent: true, opacity: 0.45 });
    const ring1 = new THREE.Mesh(ringGeom, ringMat);
    const ring2 = new THREE.Mesh(ringGeom, ringMat.clone());
    ring2.rotation.x = Math.PI / 3;
    ring2.material.opacity = 0.25;
    const ring3 = new THREE.Mesh(ringGeom, ringMat.clone());
    ring3.rotation.z = Math.PI / 4;
    ring3.material.opacity = 0.2;
    scene.add(ring1, ring2, ring3);

    // City dots + halos
    const cityDots = [];
    const halos = [];
    CITIES.forEach((c, i) => {
      const p = latLonToVec3(c[0], c[1], 1.02);
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xf5c518 })
      );
      dot.position.copy(p);
      globe.add(dot);
      cityDots.push(dot);

      // Halo ring
      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.03, 0.045, 32),
        new THREE.MeshBasicMaterial({
          color: 0xf5c518,
          transparent: true,
          opacity: 0.6,
          side: THREE.DoubleSide,
        })
      );
      halo.position.copy(p);
      halo.lookAt(new THREE.Vector3(0, 0, 0));
      halo.userData.delay = i * 0.35;
      globe.add(halo);
      halos.push(halo);
    });

    // Arcs between select cities
    for (let i = 0; i < CITIES.length - 1; i++) {
      const a = latLonToVec3(CITIES[i][0], CITIES[i][1], 1.02);
      const b = latLonToVec3(CITIES[(i + 3) % CITIES.length][0], CITIES[(i + 3) % CITIES.length][1], 1.02);
      const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5).normalize().multiplyScalar(1.55);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const pts = curve.getPoints(48);
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      const m = new THREE.LineBasicMaterial({ color: 0xf5c518, transparent: true, opacity: 0.55 });
      globe.add(new THREE.Line(g, m));
    }

    // Star field
    const starGeo = new THREE.BufferGeometry();
    const starCount = 400;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 6 + Math.random() * 8;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
      starPos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      starPos[i * 3 + 2] = r * Math.cos(p);
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.02, transparent: true, opacity: 0.5, sizeAttenuation: true })
    );
    scene.add(stars);

    // Mouse parallax
    let mx = 0,
      my = 0,
      tx = 0,
      ty = 0;
    const onMove = (e) => {
      const rect = mount.getBoundingClientRect();
      mx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      my = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };
    window.addEventListener("mousemove", onMove);

    // Resize
    const onResize = () => {
      const nw = mount.clientWidth;
      const nh = mount.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    // Animation loop
    const clock = new THREE.Clock();
    let raf;
    const animate = () => {
      const dt = clock.getDelta();
      const t = clock.getElapsedTime();
      globe.rotation.y += dt * 0.18;
      tx += (mx - tx) * 0.08;
      ty += (my - ty) * 0.08;
      scene.rotation.y = tx;
      scene.rotation.x = ty;

      // Pulse halos
      halos.forEach((h) => {
        const d = h.userData.delay;
        const phase = ((t + d) % 2.6) / 2.6;
        const s = 1 + phase * 2.5;
        h.scale.set(s, s, s);
        h.material.opacity = 0.6 * (1 - phase);
      });

      // Rotate rings slowly
      ring2.rotation.z += dt * 0.05;
      ring3.rotation.y += dt * 0.03;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material.dispose();
        }
      });
    };
  }, []);

  return (
    <div ref={mountRef} style={{ width: "100%", height }} className="relative">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(245,197,24,0.18), transparent 55%)",
        }}
      />
    </div>
  );
}
