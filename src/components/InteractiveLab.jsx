import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Sliders, Eye, Box, Sun, Moon, Sparkles, RefreshCw, Layers, Check } from 'lucide-react';

export default function InteractiveLab() {
  const [activeTab, setActiveTab] = useState('grading'); // 'grading' | '3d-viewer'

  // --- STATE FOR BEFORE/AFTER SLIDER ---
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleSliderMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  // --- STATE FOR 3D INSPECTOR (THREE.JS) ---
  const threeMountRef = useRef(null);
  const [shadingMode, setShadingMode] = useState('pbr'); // 'pbr' | 'wireframe' | 'clay'
  const [lightingPreset, setLightingPreset] = useState('gold'); // 'gold' | 'neon' | 'noir'
  const [autoRotate, setAutoRotate] = useState(true);

  // References to manipulate 3D scene dynamically
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const modelGroupRef = useRef(null);
  const lightsRef = useRef({ main: null, rim: null, ambient: null });

  useEffect(() => {
    if (activeTab !== '3d-viewer') return;

    const mount = threeMountRef.current;
    if (!mount) return;

    let animId;
    const width = mount.clientWidth;
    const height = mount.clientHeight || 450;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 9);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    mount.appendChild(renderer.domElement);

    // 2. Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const mainLight = new THREE.DirectionalLight(0xf59e0b, 3);
    mainLight.position.set(5, 8, 5);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0xea580c, 2.5);
    rimLight.position.set(-6, -4, -4);
    scene.add(rimLight);

    lightsRef.current = { main: mainLight, rim: rimLight, ambient };

    // 3. Construct Procedural 3D Cinema Camera Model Rig
    const modelGroup = new THREE.Group();
    modelGroupRef.current = modelGroup;
    scene.add(modelGroup);

    // Camera Main Body Block
    const bodyGeo = new THREE.BoxGeometry(2.4, 2.0, 3.2);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1f1f23,
      metalness: 0.85,
      roughness: 0.25,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    modelGroup.add(bodyMesh);

    // Front Cinema Lens Barrel (Anamorphic prime)
    const lensGeo = new THREE.CylinderGeometry(0.85, 0.95, 2.2, 32);
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x121215,
      metalness: 0.9,
      roughness: 0.15,
    });
    const lensMesh = new THREE.Mesh(lensGeo, lensMat);
    lensMesh.rotation.x = Math.PI / 2;
    lensMesh.position.set(0, 0, 2.2);
    modelGroup.add(lensMesh);

    // Lens Golden Aperture Ring
    const ringGeo = new THREE.TorusGeometry(0.96, 0.05, 16, 32);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.95,
      roughness: 0.1,
      emissive: 0xd97706,
      emissiveIntensity: 0.6,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 0, 2.5);
    modelGroup.add(ringMesh);

    // Top Director's Monitor Screen
    const monitorGeo = new THREE.BoxGeometry(1.6, 1.1, 0.15);
    const monitorMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      metalness: 0.8,
      roughness: 0.2,
    });
    const monitorMesh = new THREE.Mesh(monitorGeo, monitorMat);
    monitorMesh.position.set(0, 1.8, 0.2);
    monitorMesh.rotation.x = -0.3;
    modelGroup.add(monitorMesh);

    // Glowing Monitor Screen Display
    const screenGeo = new THREE.PlaneGeometry(1.4, 0.9);
    const screenMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.8, 0.28);
    screenMesh.rotation.x = -0.3;
    modelGroup.add(screenMesh);

    // Side Battery & Port Pack
    const battGeo = new THREE.BoxGeometry(1.4, 1.6, 0.9);
    const battMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      metalness: 0.7,
      roughness: 0.4,
    });
    const battMesh = new THREE.Mesh(battGeo, battMat);
    battMesh.position.set(0, -0.1, -1.8);
    modelGroup.add(battMesh);

    // 4. Interactive Mouse Orbit Controls
    let isMouseDown = false;
    let prevMouse = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isMouseDown = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isMouseDown || !modelGroup) return;
      const deltaX = e.clientX - prevMouse.x;
      const deltaY = e.clientY - prevMouse.y;

      modelGroup.rotation.y += deltaX * 0.01;
      modelGroup.rotation.x += deltaY * 0.01;

      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isMouseDown = false;
    };

    mount.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // 5. Render Loop
    let clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (autoRotate && !isMouseDown && modelGroup) {
        modelGroup.rotation.y += delta * 0.4;
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight || 450;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      mount.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('resize', handleResize);

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [activeTab]);

  // Handle Shading Mode Change
  useEffect(() => {
    if (!modelGroupRef.current) return;
    modelGroupRef.current.traverse((child) => {
      if (child.isMesh && child.material) {
        if (shadingMode === 'wireframe') {
          child.material.wireframe = true;
        } else if (shadingMode === 'clay') {
          child.material.wireframe = false;
          child.material.color = new THREE.Color(0xd4d4d8);
          child.material.roughness = 0.9;
          child.material.metalness = 0.1;
        } else {
          // PBR
          child.material.wireframe = false;
          child.material.color = new THREE.Color(0x18181b);
          child.material.roughness = 0.25;
          child.material.metalness = 0.85;
        }
        child.material.needsUpdate = true;
      }
    });
  }, [shadingMode]);

  // Handle Lighting Preset Change
  useEffect(() => {
    const { main, rim, ambient } = lightsRef.current;
    if (!main || !rim || !ambient) return;

    if (lightingPreset === 'gold') {
      main.color.setHex(0xf59e0b);
      rim.color.setHex(0xea580c);
      ambient.color.setHex(0xffeedd);
    } else if (lightingPreset === 'neon') {
      main.color.setHex(0x06b6d4); // Cyan
      rim.color.setHex(0xd946ef); // Fuchsia
      ambient.color.setHex(0x1e1b4b);
    } else {
      // Noir
      main.color.setHex(0xffffff);
      rim.color.setHex(0x52525b);
      ambient.color.setHex(0x18181b);
    }
  }, [lightingPreset]);

  return (
    <section id="interactive-lab" className="relative py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-white dark:bg-[#09090e] border-t border-zinc-200 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-widest mb-3 font-bold shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Experience Lab</span>
            </div>
            <h2 className="font-syne font-bold text-3xl sm:text-5xl md:text-6xl text-zinc-950 dark:text-white tracking-tight">
              Test Our Precision <span className="text-gradient-amber">In Real Time</span>
            </h2>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-zinc-100 dark:bg-black/60 border border-zinc-200 dark:border-white/10 self-start md:self-end shadow-sm">
            <button
              onClick={() => setActiveTab('grading')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === 'grading'
                  ? 'bg-amber-500 text-black shadow-md font-bold'
                  : 'text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Color Grading & VFX</span>
              <span className="sm:hidden">Color Grade</span>
            </button>
            <button
              onClick={() => setActiveTab('3d-viewer')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === '3d-viewer'
                  ? 'bg-amber-500 text-black shadow-md font-bold'
                  : 'text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              <Box className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Real-Time 3D Inspector</span>
              <span className="sm:hidden">3D Inspector</span>
            </button>
          </div>
        </div>

        {/* --- TAB 1: BEFORE / AFTER COLOR GRADING SLIDER --- */}
        {activeTab === 'grading' && (
          <div className="bg-[#f8f9fc] dark:bg-[#101016]/90 rounded-3xl p-4 sm:p-6 md:p-8 border border-zinc-200 dark:border-white/10 relative overflow-hidden shadow-xl shadow-zinc-200/50 dark:shadow-black/70">
            <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-center">
              
              {/* Left: The Visual Comparison Viewport */}
              <div 
                ref={containerRef}
                className="w-full lg:w-3/4 aspect-[16/9] sm:aspect-[21/9] rounded-2xl relative overflow-hidden select-none cursor-ew-resize border border-zinc-300 dark:border-white/10 shadow-2xl bg-black min-h-[220px] touch-none"
                onMouseDown={() => setIsDragging(true)}
                onMouseUp={() => setIsDragging(false)}
                onMouseLeave={() => setIsDragging(false)}
                onMouseMove={(e) => isDragging && handleSliderMove(e.clientX)}
                onClick={(e) => handleSliderMove(e.clientX)}
                onTouchMove={handleTouchMove}
              >
                {/* 1. Underlying Layer: Theatrical Master Grade (After) */}
                <div className="absolute inset-0 bg-black">
                  <img 
                    src="/grading/graded-master.jpg" 
                    alt="Avani ACES Theatrical Master Grade" 
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  {/* Subtle cinema HUD header */}
                  <div className="absolute top-3 right-3 z-10 px-2.5 py-1 bg-black/80 backdrop-blur-md rounded-md text-[9px] sm:text-[10px] font-mono text-amber-400 border border-amber-500/30 font-bold">
                    ACES DCI-P3 MASTER
                  </div>
                </div>

                {/* 2. Top Layer: RAW Log Camera Sensor (Before) Clipped Dynamically */}
                <div 
                  className="absolute inset-0 overflow-hidden bg-black border-r border-amber-400/80"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img 
                    src="/grading/raw-log.jpg" 
                    alt="ARRI Log-C RAW Sensor Capture" 
                    className="h-full object-cover select-none pointer-events-none max-w-none"
                    style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
                  />
                  {/* Subtle sensor HUD header */}
                  <div className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-black/80 backdrop-blur-md rounded-md text-[9px] sm:text-[10px] font-mono text-zinc-300 border border-white/20 font-bold">
                    ARRI LOG-C FLAT SENSOR
                  </div>
                </div>

                {/* 3. Draggable Divider Handle */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 via-white to-orange-500 cursor-ew-resize z-20 shadow-2xl"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-black border-2 border-amber-400 flex items-center justify-center shadow-xl shadow-black/80">
                    <Sliders className="w-4 h-4 text-amber-400 rotate-90" />
                  </div>
                </div>

                {/* Floating Tags */}
                <div className="absolute bottom-3 left-3 z-10 px-2.5 py-1 bg-black/85 backdrop-blur-md rounded-md text-[9px] sm:text-[10px] font-mono text-amber-400 border border-amber-500/30 font-bold">
                  BEFORE: RAW LOG-C
                </div>
                <div className="absolute bottom-3 right-3 z-10 px-2.5 py-1 bg-black/85 backdrop-blur-md rounded-md text-[9px] sm:text-[10px] font-mono text-zinc-200 border border-white/20 font-bold">
                  AFTER: ACES MASTER
                </div>
              </div>

              {/* Right: Technical Pipeline Details */}
              <div className="w-full lg:w-1/4 space-y-6">
                <div>
                  <h3 className="font-syne font-bold text-xl text-zinc-950 dark:text-white mb-2">
                    Color Science & Grading
                  </h3>
                  <p className="text-xs text-zinc-700 dark:text-zinc-400 leading-relaxed font-normal">
                    RAW footage captures sensor latitude; our colorists shape emotion. Drag the slider to experience the contrast between flat camera output and a theatre-ready cinematic master.
                  </p>
                </div>

                {/* Quick Presets */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-mono text-zinc-600 dark:text-zinc-400 block font-semibold">
                    Quick Comparisons:
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSliderPosition(100)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer font-medium transition-colors ${
                        sliderPosition === 100 
                          ? 'bg-amber-500 text-black border-amber-500 font-bold' 
                          : 'bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-300 border-zinc-300 dark:border-white/10'
                      }`}
                    >
                      100% RAW
                    </button>
                    <button
                      onClick={() => setSliderPosition(50)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer font-bold transition-colors ${
                        sliderPosition === 50 
                          ? 'bg-amber-500 text-black border-amber-500 font-bold' 
                          : 'bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-300 border-zinc-300 dark:border-white/10'
                      }`}
                    >
                      50/50 Split
                    </button>
                    <button
                      onClick={() => setSliderPosition(0)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer font-medium transition-colors ${
                        sliderPosition === 0 
                          ? 'bg-amber-500 text-black border-amber-500 font-bold' 
                          : 'bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-300 border-zinc-300 dark:border-white/10'
                      }`}
                    >
                      100% Graded
                    </button>
                  </div>
                </div>

                {/* Specs Box */}
                <div className="p-4 rounded-xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 space-y-2 text-xs font-mono shadow-sm">
                  <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                    <span>Color Space:</span>
                    <span className="text-zinc-950 dark:text-white font-bold">ACES 1.3 cc</span>
                  </div>
                  <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                    <span>Dynamic Range:</span>
                    <span className="text-amber-700 dark:text-amber-400 font-bold">16.5 Stops</span>
                  </div>
                  <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                    <span>Delivery Gamut:</span>
                    <span className="text-zinc-950 dark:text-white font-bold">DCI-P3 / HDR10</span>
                  </div>
                  <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                    <span>Grain Profile:</span>
                    <span className="text-zinc-800 dark:text-zinc-300 font-medium">Kodak 5219 500T</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* --- TAB 2: REAL-TIME 3D MODEL INSPECTOR (THREE.JS) --- */}
        {activeTab === '3d-viewer' && (
          <div className="bg-[#f8f9fc] dark:bg-[#101016]/90 rounded-3xl p-4 sm:p-6 md:p-8 border border-zinc-200 dark:border-white/10 relative overflow-hidden shadow-xl shadow-zinc-200/50 dark:shadow-black/70">
            <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-center">
              
              {/* Left: Interactive 3D WebGL Viewport */}
              <div 
                ref={threeMountRef}
                className="w-full lg:w-3/4 aspect-[16/9] sm:aspect-[21/9] rounded-2xl relative overflow-hidden bg-gradient-to-b from-[#181820] to-[#09090d] border border-zinc-300 dark:border-white/10 shadow-2xl cursor-grab active:cursor-grabbing min-h-[220px] touch-none"
              >
                <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[9px] sm:text-[11px] font-mono text-zinc-300">
                  <Box className="w-3 h-3 text-amber-400 shrink-0" />
                  <span>Cinema Rig &bull; Drag Orbit</span>
                </div>

                <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[9px] sm:text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>WebGL 60 FPS</span>
                </div>
              </div>

              {/* Right: 3D Controls Panel */}
              <div className="w-full lg:w-1/4 space-y-6">
                <div>
                  <h3 className="font-syne font-bold text-xl text-zinc-950 dark:text-white mb-2">
                    Real-Time 3D Inspector
                  </h3>
                  <p className="text-xs text-zinc-700 dark:text-zinc-400 leading-relaxed font-normal">
                    Test our browser-based 3D engine. Switch shading topologies and lighting setups in real time to evaluate asset density and surface shaders.
                  </p>
                </div>

                {/* Shading Mode */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-mono text-zinc-600 dark:text-zinc-400 block font-semibold">
                    Surface Shading Topology:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'pbr', label: 'PBR Shaded' },
                      { id: 'wireframe', label: 'Wireframe' },
                      { id: 'clay', label: 'Clay Model' }
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setShadingMode(mode.id)}
                        className={`py-2 px-2 rounded-lg text-xs font-mono transition-all text-center cursor-pointer ${
                          shadingMode === mode.id
                            ? 'bg-amber-500 text-black font-bold shadow-sm'
                            : 'bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-400 border border-zinc-200 dark:border-white/5 font-medium'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Studio Lighting Environment */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-mono text-zinc-600 dark:text-zinc-400 block font-semibold">
                    Lighting Environment:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'gold', label: 'Studio Gold', icon: Sun },
                      { id: 'neon', label: 'Cyber Neon', icon: Sparkles },
                      { id: 'noir', label: 'Film Noir', icon: Moon }
                    ].map((light) => (
                      <button
                        key={light.id}
                        onClick={() => setLightingPreset(light.id)}
                        className={`py-2 px-2 rounded-lg text-xs font-mono transition-all flex flex-col items-center gap-1 cursor-pointer ${
                          lightingPreset === light.id
                            ? 'bg-amber-500 text-black font-bold shadow-sm'
                            : 'bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-400 border border-zinc-200 dark:border-white/5 font-medium'
                        }`}
                      >
                        <light.icon className="w-3.5 h-3.5" />
                        <span>{light.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Auto Rotate Toggle */}
                <div className="pt-2">
                  <button
                    onClick={() => setAutoRotate(!autoRotate)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-xs font-mono text-zinc-800 dark:text-zinc-300 transition-colors cursor-pointer shadow-sm font-semibold"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-amber-600 dark:text-amber-400 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }} />
                    <span>Auto-Rotation: {autoRotate ? 'ON' : 'PAUSED'}</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
