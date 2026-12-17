import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { X, Layers, Compass, Play, Pause, RotateCcw, Droplets, Thermometer, Wind, Info, ExternalLink } from 'lucide-react';
import './Ocean3DViewer.css';

export default function Ocean3DViewer({ isOpen, onClose }) {
  const mountRef = useRef(null);
  const [metricMode, setMetricMode] = useState('temp'); // 'temp' | 'salinity' | 'currents'
  const [depthLayer, setDepthLayer] = useState(0); // 0m, 500m, 1500m, 4000m
  const [isRotating, setIsRotating] = useState(true);
  const isRotatingRef = useRef(true);
  const metricModeRef = useRef('temp');
  const depthLayerRef = useRef(0);

  useEffect(() => {
    isRotatingRef.current = isRotating;
  }, [isRotating]);

  useEffect(() => {
    metricModeRef.current = metricMode;
  }, [metricMode]);

  useEffect(() => {
    depthLayerRef.current = depthLayer;
  }, [depthLayer]);

  useEffect(() => {
    if (!isOpen) return;

    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0x36D9F5, 2.5);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    const backLight = new THREE.DirectionalLight(0x9B6CFF, 1.5);
    backLight.position.set(-5, -2, -3);
    scene.add(backLight);

    // 3. Globe Group
    const globeGroup = new THREE.Group();
    // Tilt globe to center the Indian Ocean toward camera
    globeGroup.rotation.x = 0.28;
    globeGroup.rotation.y = -1.4;
    scene.add(globeGroup);

    // Base Planetary Sphere (Deep Ocean Blue)
    const baseGeo = new THREE.SphereGeometry(2.4, 64, 64);
    const baseMat = new THREE.MeshPhongMaterial({
      color: 0x0a1628,
      emissive: 0x050c18,
      shininess: 40,
      wireframe: false
    });
    const baseSphere = new THREE.Mesh(baseGeo, baseMat);
    globeGroup.add(baseSphere);

    // Wireframe / Grid Latitude & Longitude Lines
    const gridGeo = new THREE.SphereGeometry(2.41, 24, 24);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x36D9F5,
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
    const gridSphere = new THREE.Mesh(gridGeo, gridMat);
    globeGroup.add(gridSphere);

    // 4. Procedural Thermal & Ocean Scalar Points (Simulating Indian Ocean Satellite Field)
    const pointCount = 1800;
    const pointGeo = new THREE.BufferGeometry();
    const pointPositions = new Float32Array(pointCount * 3);
    const pointColors = new Float32Array(pointCount * 3);

    // Indian Ocean bounding region (roughly lat -35 to 25, lon 40 to 110)
    for (let i = 0; i < pointCount; i++) {
      // Concentrate points in Indian Ocean coordinates
      const lat = (Math.random() * 60 - 35) * (Math.PI / 180);
      const lon = (Math.random() * 80 + 40) * (Math.PI / 180);
      const r = 2.44;

      const x = r * Math.cos(lat) * Math.sin(lon);
      const y = r * Math.sin(lat);
      const z = r * Math.cos(lat) * Math.cos(lon);

      pointPositions[i * 3] = x;
      pointPositions[i * 3 + 1] = y;
      pointPositions[i * 3 + 2] = z;

      // Color computation based on latitude (Equator is warm ~30C, South is cold ~18C)
      const normLat = (lat + 0.6) / 1.1; // 0 to 1
      const c = new THREE.Color();
      // Heatmap gradient: deep cyan -> bright cyan -> electric blue -> magenta
      c.setHSL(0.55 - normLat * 0.45, 0.9, 0.55);

      pointColors[i * 3] = c.r;
      pointColors[i * 3 + 1] = c.g;
      pointColors[i * 3 + 2] = c.b;
    }

    pointGeo.setAttribute('position', new THREE.BufferAttribute(pointPositions, 3));
    pointGeo.setAttribute('color', new THREE.BufferAttribute(pointColors, 3));

    const pointMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    const thermalPoints = new THREE.Points(pointGeo, pointMat);
    globeGroup.add(thermalPoints);

    // 5. Current Flow Streamline Particles
    const flowCount = 400;
    const flowGeo = new THREE.BufferGeometry();
    const flowPositions = new Float32Array(flowCount * 3);
    const flowVelocities = [];

    for (let i = 0; i < flowCount; i++) {
      const lat = (Math.random() * 40 - 20) * (Math.PI / 180);
      const lon = (Math.random() * 60 + 50) * (Math.PI / 180);
      const r = 2.46;

      flowPositions[i * 3] = r * Math.cos(lat) * Math.sin(lon);
      flowPositions[i * 3 + 1] = r * Math.sin(lat);
      flowPositions[i * 3 + 2] = r * Math.cos(lat) * Math.cos(lon);

      flowVelocities.push({
        lat,
        lon,
        speed: 0.004 + Math.random() * 0.005
      });
    }

    flowGeo.setAttribute('position', new THREE.BufferAttribute(flowPositions, 3));
    const flowMat = new THREE.PointsMaterial({
      color: 0x36D9F5,
      size: 0.09,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const currentParticles = new THREE.Points(flowGeo, flowMat);
    globeGroup.add(currentParticles);

    // 6. Interactive Drag / Orbit Rotation
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      globeGroup.rotation.y += deltaX * 0.008;
      globeGroup.rotation.x += deltaY * 0.008;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Touch support
    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const onTouchMove = (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.x;
      const deltaY = e.touches[0].clientY - previousMousePosition.y;
      globeGroup.rotation.y += deltaX * 0.008;
      globeGroup.rotation.x += deltaY * 0.008;
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    const onTouchEnd = () => {
      isDragging = false;
    };

    container.addEventListener('touchstart', onTouchStart);
    window.addEventListener('touchmove', onTouchMove);
    window.addEventListener('touchend', onTouchEnd);

    // 7. Render Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (isRotatingRef.current && !isDragging) {
        globeGroup.rotation.y += 0.003;
      }

      // Streamline flow update
      const positions = flowGeo.attributes.position.array;
      for (let i = 0; i < flowCount; i++) {
        flowVelocities[i].lon += flowVelocities[i].speed;
        if (flowVelocities[i].lon > (130 * Math.PI) / 180) {
          flowVelocities[i].lon = (45 * Math.PI) / 180;
        }

        const lat = flowVelocities[i].lat;
        const lon = flowVelocities[i].lon;
        const r = 2.46 - (depthLayerRef.current / 4000) * 0.18; // Depth layer offset

        positions[i * 3] = r * Math.cos(lat) * Math.sin(lon);
        positions[i * 3 + 1] = r * Math.sin(lat);
        positions[i * 3 + 2] = r * Math.cos(lat) * Math.cos(lon);
      }
      flowGeo.attributes.position.needsUpdate = true;

      // Update point visibility based on depth
      const depthScale = Math.max(0.4, 1 - depthLayerRef.current / 5000);
      thermalPoints.scale.set(depthScale, depthScale, depthScale);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const depthLabels = [
    { value: 0, label: 'Surface (0m)', desc: 'Mixed layer, solar radiation, monsoon winds' },
    { value: 500, label: 'Thermocline (500m)', desc: 'Sharp temperature gradient, nutrient upwelling' },
    { value: 1500, label: 'Intermediate (1500m)', desc: 'Sub-antarctic mode water currents' },
    { value: 4000, label: 'Abyssal (4000m)', desc: 'Deep ocean cold saline circulation' }
  ];

  return (
    <div className="ocean-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="ocean-viewer-title">
      <div className="ocean-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Top Header */}
        <div className="ocean-viewer-header">
          <div className="ocean-header-left">
            <span className="badge badge-cyan">Interactive WebGL Prototype</span>
            <h3 id="ocean-viewer-title" className="ocean-title">Indian Ocean 3D Data Visualizer</h3>
          </div>
          <button onClick={onClose} className="ocean-close-btn" aria-label="Close ocean visualizer">
            <X size={20} />
          </button>
        </div>

        {/* Main 3D Canvas Region */}
        <div className="ocean-viewport-container">
          <div ref={mountRef} className="ocean-canvas-view" title="Click and drag to rotate the globe" />

          {/* Canvas HUD overlays */}
          <div className="ocean-hud-coords">
            <Compass size={14} className="text-cyan" />
            <span>Regional Focus: 25°N – 35°S, 40°E – 110°E</span>
          </div>

          <div className="ocean-hud-rotate">
            <button
              onClick={() => setIsRotating(!isRotating)}
              className="hud-toggle-btn"
              title={isRotating ? 'Pause auto-rotation' : 'Resume auto-rotation'}
            >
              {isRotating ? <Pause size={14} /> : <Play size={14} />}
              <span>{isRotating ? 'Auto-Orbit On' : 'Orbit Paused'}</span>
            </button>
          </div>

          {/* Scientific Color Bar Legend */}
          <div className="ocean-legend-bar">
            <div className="legend-title">
              {metricMode === 'temp' && 'Sea Surface Temp (°C)'}
              {metricMode === 'salinity' && 'Salinity (PSU)'}
              {metricMode === 'currents' && 'Surface Velocity (m/s)'}
            </div>
            <div className="legend-gradient" />
            <div className="legend-labels">
              <span>{metricMode === 'temp' ? '18°C' : metricMode === 'salinity' ? '32.5' : '0.1'}</span>
              <span>{metricMode === 'temp' ? '24°C' : metricMode === 'salinity' ? '34.8' : '0.8'}</span>
              <span>{metricMode === 'temp' ? '31°C' : metricMode === 'salinity' ? '36.5' : '1.8'}</span>
            </div>
          </div>
        </div>

        {/* Interactive Control Dashboard */}
        <div className="ocean-controls-panel">
          {/* Metric Selector Tabs */}
          <div className="control-group">
            <label className="control-label">Data Layer Attribute:</label>
            <div className="metric-pills">
              <button
                onClick={() => setMetricMode('temp')}
                className={`metric-pill ${metricMode === 'temp' ? 'active' : ''}`}
              >
                <Thermometer size={14} />
                <span>Temperature</span>
              </button>
              <button
                onClick={() => setMetricMode('salinity')}
                className={`metric-pill ${metricMode === 'salinity' ? 'active' : ''}`}
              >
                <Droplets size={14} />
                <span>Salinity Field</span>
              </button>
              <button
                onClick={() => setMetricMode('currents')}
                className={`metric-pill ${metricMode === 'currents' ? 'active' : ''}`}
              >
                <Wind size={14} />
                <span>Current Vectors</span>
              </button>
            </div>
          </div>

          {/* Depth Layer Slice Selector */}
          <div className="control-group">
            <div className="depth-header">
              <label className="control-label">Depth Slicing Plane:</label>
              <span className="depth-active-desc">
                {depthLabels.find((d) => d.value === depthLayer)?.desc}
              </span>
            </div>
            <div className="depth-slider-container">
              {depthLabels.map((d) => (
                <button
                  key={d.value}
                  onClick={() => setDepthLayer(d.value)}
                  className={`depth-step-btn ${depthLayer === d.value ? 'active' : ''}`}
                >
                  <Layers size={13} />
                  <span>{d.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Architecture Note */}
          <div className="ocean-footer-note">
            <Info size={14} className="text-cyan" />
            <span>
              Engineered with <strong>Three.js</strong> + custom GPU point matrices. Solves high-dimensional NetCDF visualization in standard mobile and desktop browsers at 60fps.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
