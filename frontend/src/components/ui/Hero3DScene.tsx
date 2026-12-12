import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Premium physically-lit Three.js WebGL background for the Hero section:
 * glossy iridescent 3D TorusKnot sculpture + dual orbital rings + 200 particles
 * with dynamic colored point lights and mouse-reactive parallax.
 */
export default function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 7;

    // Studio 3-point lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x6366f1, 18, 20);
    keyLight.position.set(3.5, 3, 4);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x06b6d4, 16, 20);
    fillLight.position.set(-3.5, -2.5, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xa855f7, 12, 20);
    rimLight.position.set(0, 4, -3);
    scene.add(rimLight);

    const group = new THREE.Group();
    const updateGroupOffset = () => {
      group.position.x = window.innerWidth >= 1024 ? 1.65 : 0;
    };
    updateGroupOffset();
    scene.add(group);

    // Glossy iridescent 3D TorusKnot sculpture
    const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.34, 140, 24);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x6366f1,
      metalness: 0.25,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 1.0,
      iridescenceIOR: 1.35,
      transparent: true,
      opacity: 0.26,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // Subtle outer wireframe cage around the sculpture
    const cageGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    group.add(cageMesh);

    // Dual 3D orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.45, 0.015, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.75, 0.012, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.22,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 3.2;
    ring2.rotation.z = Math.PI / 5;
    group.add(ring2);

    // 200 glowing 3D particles
    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.6 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.048,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    // Sync opacity with light/dark theme
    const syncTheme = () => {
      const isDark = document.documentElement.classList.contains("dark");
      knotMat.opacity = isDark ? 0.34 : 0.2;
      cageMat.opacity = isDark ? 0.16 : 0.1;
      ringMat1.opacity = isDark ? 0.35 : 0.22;
      ringMat2.opacity = isDark ? 0.28 : 0.16;
      particleMat.opacity = isDark ? 0.65 : 0.42;
    };
    syncTheme();
    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Mouse parallax
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX = nx * 0.5;
      targetY = ny * 0.35;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateGroupOffset();
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReduced) {
        knotMesh.rotation.y = elapsed * 0.24;
        knotMesh.rotation.x = elapsed * 0.15;
        knotMesh.position.y = Math.sin(elapsed * 1.1) * 0.12;

        cageMesh.rotation.y = -elapsed * 0.12;
        cageMesh.rotation.z = elapsed * 0.08;

        ring1.rotation.z = elapsed * 0.25;
        ring2.rotation.z = -elapsed * 0.18;

        particles.rotation.y = elapsed * 0.05;
        particles.rotation.x = -elapsed * 0.03;

        group.rotation.y += (targetX - group.rotation.y) * 0.045;
        group.rotation.x += (targetY - group.rotation.x) * 0.045;
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      knotGeo.dispose();
      knotMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
