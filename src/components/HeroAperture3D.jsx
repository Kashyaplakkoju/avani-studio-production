import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowDown, Play, Sparkles, Sliders, RefreshCw, Eye, Camera, Layers, Type } from 'lucide-react';

export default function HeroAperture3D({ onOpenShowreel, theme = 'light' }) {
  const mountRef = useRef(null);
  
  // Interactive state
  const [modelType, setModelType] = useState('shutter'); // 'shutter' | 'spatial-core'
  const [apertureValue, setApertureValue] = useState(0.45); // 0 (closed) to 1 (fully open)
  const [fontStyle, setFontStyle] = useState('cinematic'); // 'cinematic' | 'modern' | 'spatial'
  
  // Three.js scene refs
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const bladesGroupRef = useRef([]);
  const masterGroupRef = useRef(null);
  const spatialCoreGroupRef = useRef(null);
  const lightsRef = useRef({ ambient: null, key: null, gold: null, fill: null });
  const particleMatRef = useRef(null);
  
  // Keep live references for animation loop and dynamic theme switching
  const modelTypeRef = useRef(modelType);
  const apertureValueRef = useRef(apertureValue);
  const themeRef = useRef(theme);

  useEffect(() => {
    modelTypeRef.current = modelType;
  }, [modelType]);

  useEffect(() => {
    apertureValueRef.current = apertureValue;
  }, [apertureValue]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Dynamic Theme Updates without tearing down WebGL Scene
  useEffect(() => {
    const isDark = theme === 'dark';

    if (sceneRef.current) {
      sceneRef.current.fog = new THREE.FogExp2(
        isDark ? 0x070709 : 0xffffff,
        isDark ? 0.035 : 0.012
      );
    }

    if (rendererRef.current) {
      rendererRef.current.toneMappingExposure = isDark ? 1.3 : 1.15;
    }

    const { ambient, key, gold, fill } = lightsRef.current;
    if (ambient) ambient.intensity = isDark ? 0.9 : 1.5;
    if (key) key.intensity = isDark ? 3.4 : 3.0;
    if (gold) gold.intensity = isDark ? 2.5 : 2.2;
    if (fill) fill.intensity = isDark ? 1.2 : 1.6;

    if (particleMatRef.current) {
      particleMatRef.current.opacity = isDark ? 0.75 : 0.4;
    }

    // Guarantee current active model visibility persists through theme transitions
    if (masterGroupRef.current) {
      masterGroupRef.current.visible = modelTypeRef.current === 'shutter';
    }
    if (spatialCoreGroupRef.current) {
      spatialCoreGroupRef.current.visible = modelTypeRef.current === 'spatial-core';
    }
  }, [theme]);

  // Handle Model Visibility Switching
  useEffect(() => {
    if (masterGroupRef.current) {
      masterGroupRef.current.visible = modelType === 'shutter';
    }
    if (spatialCoreGroupRef.current) {
      spatialCoreGroupRef.current.visible = modelType === 'spatial-core';
    }
  }, [modelType]);

  // Main Three.js Scene Setup (Mounts once)
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId;
    let isVisible = true;
    const isDark = themeRef.current === 'dark';

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    scene.fog = new THREE.FogExp2(
      isDark ? 0x070709 : 0xffffff,
      isDark ? 0.035 : 0.012
    );

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 18);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.3 : 1.15;
    renderer.setClearColor(0x000000, 0); // Transparent canvas
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // 2. Lighting Setup: Positioned at top-front of the model at 30° elevation above viewer POV
    const ambientLight = new THREE.AmbientLight(0xffeedd, isDark ? 0.9 : 1.5);
    scene.add(ambientLight);

    // Main Studio Key Light: 30° angle above viewer line of sight (camera at Z=18, Y=0)
    // tan(30°) = 0.57735 => Y = 18 * 0.57735 = 10.39, Z = 18
    const topFrontKeyLight = new THREE.DirectionalLight(0xfff7ed, isDark ? 3.4 : 3.0);
    topFrontKeyLight.position.set(0, 10.4, 18);
    scene.add(topFrontKeyLight);
    scene.add(topFrontKeyLight.target);
    topFrontKeyLight.target.position.set(0, 0, 0);

    // Warm Golden Specular Gleam Light: elevated front-top light for rich gold luster
    const goldSpecularLight = new THREE.DirectionalLight(0xf59e0b, isDark ? 2.5 : 2.2);
    goldSpecularLight.position.set(1.5, 10.4, 17.5);
    scene.add(goldSpecularLight);
    scene.add(goldSpecularLight.target);
    goldSpecularLight.target.position.set(0, 0, 0);

    // Direct Front Eye-Level Fill: from viewer POV (Z = 18, Y = 1.5) for crisp, even blade illumination
    const frontFillLight = new THREE.DirectionalLight(0xfffaed, isDark ? 1.2 : 1.6);
    frontFillLight.position.set(0, 1.5, 18);
    scene.add(frontFillLight);
    scene.add(frontFillLight.target);
    frontFillLight.target.position.set(0, 0, 0);

    // Subtle edge rim light for depth separation
    const edgeRimLight = new THREE.DirectionalLight(0xd97706, 1.2);
    edgeRimLight.position.set(0, -6, -4);
    scene.add(edgeRimLight);

    lightsRef.current = {
      ambient: ambientLight,
      key: topFrontKeyLight,
      gold: goldSpecularLight,
      fill: frontFillLight
    };

    // ==========================================
    // 3. MODEL 1: AUTHENTIC MECHANICAL CAMERA SHUTTER (ALL-GOLD)
    // ==========================================
    const shutterGroup = new THREE.Group();
    masterGroupRef.current = shutterGroup;
    shutterGroup.visible = modelTypeRef.current === 'shutter';
    scene.add(shutterGroup);

    // Solid 24K Gold PBR Material for the entire shutter assembly
    const goldChassisMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,          // Solid 24K Amber Gold
      emissive: 0xd97706,       // Golden subsurface glow
      emissiveIntensity: 0.16,
      metalness: 0.95,          // Pure metallic reflection
      roughness: 0.18,          // Polished luster
      side: THREE.DoubleSide
    });

    // 3A. Outer Knurled Cinema Lens Barrel (Solid Gold finish)
    const barrelGeo = new THREE.CylinderGeometry(5.2, 5.2, 1.2, 64, 1, true);
    const barrelMesh = new THREE.Mesh(barrelGeo, goldChassisMat);
    barrelMesh.rotation.x = Math.PI / 2;
    shutterGroup.add(barrelMesh);

    // Knurled 24K Gold grip ring on barrel
    const knurlGeo = new THREE.TorusGeometry(5.25, 0.12, 16, 96);
    const knurlMesh = new THREE.Mesh(knurlGeo, goldChassisMat);
    shutterGroup.add(knurlMesh);

    // Inner Beveled Aperture Ring (Solid Gold)
    const innerRingGeo = new THREE.RingGeometry(2.2, 4.9, 48);
    const innerRing = new THREE.Mesh(innerRingGeo, goldChassisMat);
    innerRing.position.z = -0.15;
    shutterGroup.add(innerRing);

    // 3B. UNIFIED SOLID GOLD BLADES (Precision Overlapping Aperture Shutter)
    const bladeCount = 10;
    const blades = [];

    // Curved Sickle Aperture Blade Shape
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.bezierCurveTo(1.2, 1.8, 2.8, 3.4, 4.6, 1.8);
    bladeShape.bezierCurveTo(3.6, 0.4, 2.2, -0.6, 0, 0);

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02
    });
    bladeGeo.center();

    // SINGLE SOLID METALLIC GOLD MATERIAL FOR ALL BLADES
    const goldBladeMaterial = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,          // Rich 24K Amber Gold
      emissive: 0xd97706,       // Warm golden subsurface glow
      emissiveIntensity: 0.18,
      metalness: 0.95,          // Pure metallic reflection
      roughness: 0.16,          // Lustrous polish
    });

    for (let i = 0; i < bladeCount; i++) {
      const bladePivot = new THREE.Group();
      const bladeMesh = new THREE.Mesh(bladeGeo, goldBladeMaterial);
      
      // Position blade offset from pivot pin
      bladeMesh.position.set(2.8, 0, i * 0.02);
      bladePivot.add(bladeMesh);

      // Radial distribution around lens perimeter
      const angle = (i / bladeCount) * Math.PI * 2;
      bladePivot.rotation.z = angle;
      bladePivot.position.set(0, 0, 0.1);

      shutterGroup.add(bladePivot);
      blades.push(bladePivot);
    }
    bladesGroupRef.current = blades;

    // 3C. Coated Optical Glass Lens Element Behind Shutter (With Anti-Reflective Tint)
    const glassGeo = new THREE.CylinderGeometry(2.8, 2.8, 0.3, 36);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      transmission: 0.94,
      opacity: 0.85,
      transparent: true,
      roughness: 0.04,
      ior: 1.52,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.rotation.x = Math.PI / 2;
    glassMesh.position.z = -0.6;
    shutterGroup.add(glassMesh);

    // Warm Sunburst Light Core in center of lens
    const sunCoreGeo = new THREE.SphereGeometry(0.85, 24, 24);
    const sunCoreMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.5,
      roughness: 0.1,
      metalness: 0.9
    });
    const sunCore = new THREE.Mesh(sunCoreGeo, sunCoreMat);
    sunCore.position.z = -0.7;
    shutterGroup.add(sunCore);

    // ==========================================
    // 4. MODEL 2: SPATIAL XR HOLOGRAPHIC CORE
    // ==========================================
    const spatialCoreGroup = new THREE.Group();
    spatialCoreGroupRef.current = spatialCoreGroup;
    spatialCoreGroup.visible = modelTypeRef.current === 'spatial-core';
    scene.add(spatialCoreGroup);

    // Central Floating Holographic Orb
    const holoOrbGeo = new THREE.IcosahedronGeometry(2.0, 3);
    const holoOrbMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 1.2,
      wireframe: true,
      roughness: 0.1
    });
    const holoOrb = new THREE.Mesh(holoOrbGeo, holoOrbMat);
    spatialCoreGroup.add(holoOrb);

    // Outer Orbiting Gyro Rings (All in Gold and Amber)
    const ringMat1 = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 });
    const gyroRing1 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.08, 16, 80), ringMat1);
    spatialCoreGroup.add(gyroRing1);

    const ringMat2 = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.9, roughness: 0.2 });
    const gyroRing2 = new THREE.Mesh(new THREE.TorusGeometry(4.0, 0.08, 16, 80), ringMat2);
    gyroRing2.rotation.x = Math.PI / 3;
    spatialCoreGroup.add(gyroRing2);

    const ringMat3 = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.95, roughness: 0.15 });
    const gyroRing3 = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.08, 16, 80), ringMat3);
    gyroRing3.rotation.y = Math.PI / 4;
    spatialCoreGroup.add(gyroRing3);

    // 5. Floating Ambient Gold Particles
    const particleCount = 180;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 36;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf59e0b,
      size: 0.18,
      transparent: true,
      opacity: isDark ? 0.75 : 0.4
    });
    particleMatRef.current = particleMat;
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 6. Mouse Tracking & Interactivity
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = x;
      mouse.targetY = y;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Click to focus pulse
    let pulse = 1.0;
    const handleClick = () => {
      pulse = 1.25;
    };
    container.addEventListener('click', handleClick);

    // 7. Visibility & Resize Observers
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isVisible = entry.isIntersecting;
      });
    }, { threshold: 0.1 });
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 8. Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      pulse += (1.0 - pulse) * 0.08;

      // Animate Shutter Model
      if (shutterGroup.visible) {
        shutterGroup.rotation.z = mouse.x * 0.4;
        shutterGroup.rotation.x = mouse.y * 0.35;
        shutterGroup.rotation.y = mouse.x * 0.45;
        shutterGroup.scale.set(pulse, pulse, pulse);

        // Smooth breathing aperture blades based on live apertureValueRef
        const autoCycle = (Math.sin(elapsedTime * 1.2) + 1) / 2;
        const currentAperture = apertureValueRef.current !== null ? apertureValueRef.current : autoCycle;

        blades.forEach((bladePivot) => {
          const targetRotation = THREE.MathUtils.lerp(0.08, 0.78, currentAperture);
          bladePivot.children[0].rotation.z = targetRotation;
        });

        // Rotate knurled rim
        knurlMesh.rotation.z = elapsedTime * 0.1;
      }

      // Animate Spatial XR Core
      if (spatialCoreGroup.visible) {
        holoOrb.rotation.y = elapsedTime * 0.4;
        holoOrb.rotation.x = elapsedTime * 0.2;
        gyroRing1.rotation.z = elapsedTime * 0.5;
        gyroRing2.rotation.y = -elapsedTime * 0.6;
        gyroRing3.rotation.x = elapsedTime * 0.35;
        spatialCoreGroup.rotation.y = mouse.x * 0.4;
        spatialCoreGroup.rotation.x = mouse.y * 0.3;
        spatialCoreGroup.scale.set(pulse, pulse, pulse);
      }

      // Swirl particles
      particleSystem.rotation.y = elapsedTime * 0.03;
      particleSystem.rotation.x = elapsedTime * 0.01;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('click', handleClick);
      observer.disconnect();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-between pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 md:px-12 overflow-hidden bg-gradient-to-b from-amber-50/70 via-white to-white dark:from-amber-950/20 dark:via-[#070709] dark:to-[#070709] transition-colors duration-500">
      
      {/* 3D WebGL Canvas Layer */}
      <div 
        ref={mountRef} 
        className="absolute inset-0 z-0 pointer-events-auto cursor-grab active:cursor-grabbing opacity-95 transition-opacity duration-700"
        title="Interactive 3D Viewport: Drag to tilt, click to focus pulse"
      />

      {/* Atmospheric Vignette Overlay */}
      <div className="absolute inset-0 z-1 pointer-events-none bg-gradient-to-t from-white/90 dark:from-[#070709] via-transparent to-transparent opacity-80" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-gradient-to-r from-transparent via-amber-500/15 dark:via-amber-500/10 to-transparent blur-3xl pointer-events-none animate-flare" />

      {/* Foreground Hero Content (AIDA: Attention) */}
      <div className="relative z-10 max-w-6xl mx-auto w-full text-center flex flex-col items-center justify-center my-auto pt-2 sm:pt-4">
        
        {/* Industry Position Pill */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white dark:bg-white/5 border border-amber-500/40 backdrop-blur-md mb-5 sm:mb-6 shadow-sm dark:shadow-lg shadow-amber-500/10 hover:border-amber-500 transition-colors">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 animate-spin shrink-0" style={{ animationDuration: '6s' }} />
          <span className="text-[10px] sm:text-xs uppercase tracking-widest font-mono text-zinc-800 dark:text-zinc-300 font-bold">
            Visual Production &bull; High-End VFX &bull; Real-Time XR
          </span>
        </div>

        {/* --- DYNAMIC HEADLINE WITH REFINED EDITORIAL TYPOGRAPHY & ZERO OVERLAP --- */}
        {fontStyle === 'cinematic' && (
          <h1 className="font-cinzel font-extrabold text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-[4.75rem] tracking-tight leading-[1.15] text-zinc-950 dark:text-white max-w-5xl mb-4 sm:mb-6 px-2 break-words">
            We Engineer <span className="font-playfair italic font-normal text-gradient-amber">Visual Spectacles</span> & Immersive Realities.
          </h1>
        )}

        {fontStyle === 'modern' && (
          <h1 className="font-outfit font-extrabold text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-[5rem] tracking-tight leading-[1.12] text-zinc-950 dark:text-white max-w-5xl mb-4 sm:mb-6 px-2 break-words">
            We Engineer <span className="text-gradient-amber">Visual Spectacles</span> & Immersive Realities.
          </h1>
        )}

        {fontStyle === 'spatial' && (
          <h1 className="font-space font-bold text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-[4.6rem] tracking-tight leading-[1.15] text-zinc-950 dark:text-white max-w-5xl mb-4 sm:mb-6 px-2 break-words">
            We Engineer <span className="font-syne font-extrabold text-gradient-amber">Visual Spectacles</span> & Immersive Realities.
          </h1>
        )}

        {/* Studio Subheading */}
        <p className="max-w-2xl text-xs sm:text-base md:text-xl text-zinc-700 dark:text-zinc-400 font-normal leading-relaxed mb-6 sm:mb-8 px-4">
          From 8K cinematic commercials and Hollywood-grade VFX to photorealistic 3D CGI and spatial computing—Avani transforms ambitious concepts into unforgettable cultural experiences.
        </p>

        {/* Hero CTA Cluster (Responsive Stack on Mobile) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 w-full max-w-sm sm:max-w-none mx-auto px-4">
          <button
            onClick={onOpenShowreel}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-black shadow-xl shadow-amber-500/25 hover:shadow-orange-500/40 hover:scale-[1.03] transition-all duration-300 cursor-pointer group"
          >
            <div className="w-6 h-6 rounded-full bg-black/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-3.5 h-3.5 fill-black text-black ml-0.5" />
            </div>
            <span>Experience Showreel</span>
          </button>

          <a
            href="#interactive-lab"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full font-semibold text-sm bg-white dark:bg-zinc-900/80 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-white/10 hover:border-amber-500/40 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] cursor-pointer shadow-sm"
          >
            <Sliders className="w-4 h-4 text-amber-500" />
            <span>Interactive Tech Lab</span>
          </a>
        </div>

        {/* Interactive Controls Pill: 3D Model & Typography Switcher */}
        <div className="glass-panel p-2.5 rounded-2xl flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto border border-zinc-200 dark:border-white/10 text-xs font-mono shadow-md">
          
          {/* 3D Model Switcher (Cinema Rig Removed) */}
          <div className="flex items-center gap-1.5">
            <span className="text-zinc-600 dark:text-zinc-400 uppercase tracking-wider text-[10px] font-bold hidden sm:inline">3D Engine:</span>
            {[
              { id: 'shutter', label: 'Iris Shutter', fullLabel: 'Gold Iris Shutter', icon: Camera },
              { id: 'spatial-core', label: 'Spatial XR', fullLabel: 'Spatial XR', icon: Layers }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setModelType(m.id)}
                className={`px-3 py-1 rounded-xl text-[10px] sm:text-[11px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  modelType === m.id
                    ? 'bg-amber-500 text-black shadow-sm font-bold'
                    : 'text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white bg-zinc-100 dark:bg-white/5'
                }`}
              >
                <m.icon className="w-3 h-3" />
                <span className="hidden sm:inline">{m.fullLabel}</span>
                <span className="sm:hidden">{m.label}</span>
              </button>
            ))}
          </div>

          <div className="w-px h-4 bg-zinc-300 dark:bg-white/10 hidden sm:block" />

          {/* Aperture Iris Slider (visible when shutter is selected) */}
          {modelType === 'shutter' && (
            <div className="flex items-center gap-2">
              <span className="text-zinc-600 dark:text-zinc-400 text-[10px] uppercase font-bold">Aperture:</span>
              <input
                type="range"
                min="0.1"
                max="0.9"
                step="0.05"
                value={apertureValue}
                onChange={(e) => setApertureValue(parseFloat(e.target.value))}
                className="w-20 accent-amber-500 cursor-pointer"
                title="Adjust Iris Opening"
              />
              <span className="text-[10px] text-amber-700 dark:text-amber-400 font-bold">
                f/{apertureValue < 0.3 ? '16' : apertureValue < 0.6 ? '4.0' : '1.4'}
              </span>
            </div>
          )}

          {/* Typography Style Switcher */}
          <div className="flex items-center gap-1">
            <span className="text-zinc-600 dark:text-zinc-400 uppercase tracking-wider text-[10px] font-bold hidden md:inline">Font:</span>
            {[
              { id: 'cinematic', label: 'Cinzel Serif' },
              { id: 'modern', label: 'Outfit Bold' },
              { id: 'spatial', label: 'Space Tech' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFontStyle(f.id)}
                className={`px-2.5 py-0.5 rounded-lg text-[10px] transition-colors cursor-pointer ${
                  fontStyle === f.id
                    ? 'bg-zinc-200 dark:bg-white/10 text-zinc-950 dark:text-amber-400 font-bold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* Hero Bottom Footprint Bar */}
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-8 border-t border-zinc-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-700 dark:text-zinc-400">
        <div className="flex items-center gap-6">
          <div>
            <span className="text-zinc-950 dark:text-white font-bold text-sm block font-sans">3 PRODUCTION HUBS</span>
            <span className="text-zinc-600 dark:text-zinc-500 font-medium">Mumbai (HQ) &bull; Vizag &bull; Dhanbad</span>
          </div>
          <div className="w-px h-8 bg-zinc-300 dark:bg-white/10 hidden sm:block"></div>
          <div>
            <span className="text-zinc-950 dark:text-white font-bold text-sm block font-sans">CINEMA MASTERING</span>
            <span className="text-zinc-600 dark:text-zinc-500 font-medium">8K RED/ARRI &bull; ACES Color</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-amber-500/10 text-amber-800 dark:text-amber-400 border border-amber-500/30 rounded-md font-bold">
            SPATIAL XR READY
          </span>
          <span className="px-3 py-1 bg-zinc-100 dark:bg-white/5 text-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-white/10 rounded-md font-semibold">
            7.1 ATMOS SOUND
          </span>
        </div>
      </div>

    </section>
  );
}
