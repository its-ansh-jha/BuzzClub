import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const CITY_POINTS = [
  [19.076, 72.877],   // Mumbai
  [40.7128, -74.006], // NYC
  [51.5072, -0.1276], // London
  [35.6762, 139.6503],// Tokyo
  [-33.8688, 151.209],// Sydney
  [-23.5505, -46.633],// Sao Paulo
  [1.3521, 103.8198], // Singapore
  [25.276, 55.296],   // Dubai
  [37.7749, -122.4194],// SF
];

function latLonToVec3(lat, lon, r) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(r * Math.sin(phi) * Math.cos(theta)),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

export default function Globe3D({ height = "100%" }) {
  const mountRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isMobile = window.innerWidth < 768;
    const w = mount.clientWidth;
    const h = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(0, 0.3, 3.6);

    const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    // Lighting — cinematic yellow + white rim
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(4, 3, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0xf5c518, 2.2, 12);
    rim.position.set(-3, 1, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0xffffff, 0.6, 10);
    fill.position.set(3, -2, 2);
    scene.add(fill);

    // Root group we rotate
    const root = new THREE.Group();
    scene.add(root);

    // Star field
    const starGeo = new THREE.BufferGeometry();
    const starCount = isMobile ? 240 : 500;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 8 + Math.random() * 10;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
      starPos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      starPos[i * 3 + 2] = r * Math.cos(p);
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    scene.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({
          color: 0xffffff,
          size: 0.025,
          transparent: true,
          opacity: 0.55,
          sizeAttenuation: true,
        })
      )
    );

    // Load the Earth GLB
    const loader = new GLTFLoader();
    let earthObj = null;
    let earthRadius = 1;
    loader.load(
      "/models/earth.glb",
      (gltf) => {
        earthObj = gltf.scene;
        // Auto-fit to unit sphere ~radius 1.15
        const box = new THREE.Box3().setFromObject(earthObj);
        const size = new THREE.Vector3();
        box.getSize(size);
        const max = Math.max(size.x, size.y, size.z);
        const scale = 2.3 / max;
        earthObj.scale.setScalar(scale);
        earthObj.position.set(0, 0, 0);
        earthRadius = 1.15;
        // Center it
        const box2 = new THREE.Box3().setFromObject(earthObj);
        const center = new THREE.Vector3();
        box2.getCenter(center);
        earthObj.position.sub(center);

        // Enhance material
        earthObj.traverse((obj) => {
          if (obj.isMesh && obj.material) {
            obj.material.needsUpdate = true;
            if (obj.material.roughness !== undefined) obj.material.roughness = 0.75;
            if (obj.material.metalness !== undefined) obj.material.metalness = 0.1;
          }
        });

        root.add(earthObj);

        // Add glowing atmosphere
        const atmoGeo = new THREE.SphereGeometry(earthRadius * 1.08, 48, 48);
        const atmoMat = new THREE.ShaderMaterial({
          uniforms: {
            glowColor: { value: new THREE.Color(0xf5c518) },
          },
          vertexShader: `
            varying vec3 vNormal;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            uniform vec3 glowColor;
            varying vec3 vNormal;
            void main() {
              float intensity = pow(0.65 - dot(vNormal, vec3(0,0,1.0)), 2.0);
              gl_FragColor = vec4(glowColor, 1.0) * intensity;
            }
          `,
          side: THREE.BackSide,
          blending: THREE.AdditiveBlending,
          transparent: true,
        });
        root.add(new THREE.Mesh(atmoGeo, atmoMat));

        // City markers + halos
        CITY_POINTS.forEach((c, i) => {
          const p = latLonToVec3(c[0], c[1], earthRadius * 1.005);
          const dot = new THREE.Mesh(
            new THREE.SphereGeometry(0.022, 12, 12),
            new THREE.MeshBasicMaterial({ color: 0xf5c518 })
          );
          dot.position.copy(p);
          root.add(dot);

          const halo = new THREE.Mesh(
            new THREE.RingGeometry(0.035, 0.052, 32),
            new THREE.MeshBasicMaterial({
              color: 0xf5c518,
              transparent: true,
              opacity: 0.7,
              side: THREE.DoubleSide,
            })
          );
          halo.position.copy(p);
          halo.lookAt(new THREE.Vector3(0, 0, 0));
          halo.userData.delay = i * 0.35;
          halo.userData.isHalo = true;
          root.add(halo);
        });

        setReady(true);
      },
      undefined,
      (err) => {
        console.warn("Globe model failed to load", err);
        setReady(true);
      }
    );

    // Mouse parallax
    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e) => {
      const rect = mount.getBoundingClientRect();
      mx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
      my = ((e.clientY - rect.top) / rect.height - 0.5) * 0.3;
    };
    if (!isMobile) window.addEventListener("mousemove", onMove);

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
    const halos = [];
    const collectHalos = () => {
      root.traverse((o) => {
        if (o.userData && o.userData.isHalo) halos.push(o);
      });
    };
    setTimeout(collectHalos, 1200);

    const animate = () => {
      const dt = clock.getDelta();
      const t = clock.getElapsedTime();
      root.rotation.y += dt * 0.14;

      tx += (mx - tx) * 0.06;
      ty += (my - ty) * 0.06;
      scene.rotation.y = tx;
      scene.rotation.x = ty;

      // Pulse halos
      halos.forEach((h) => {
        const d = h.userData.delay || 0;
        const phase = ((t + d) % 2.8) / 2.8;
        const s = 1 + phase * 2.6;
        h.scale.set(s, s, s);
        if (h.material) h.material.opacity = 0.7 * (1 - phase);
      });

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      if (!isMobile) window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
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
      {/* soft ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,200,61,0.18), transparent 55%)",
        }}
      />
      {!ready && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className="w-40 h-40 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,200,61,0.35), transparent 70%)",
              animation: "floaty 3s ease-in-out infinite",
            }}
          />
        </div>
      )}
    </div>
  );
}
