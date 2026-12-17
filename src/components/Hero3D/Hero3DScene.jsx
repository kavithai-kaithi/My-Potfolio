import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, Code2, Globe, Cpu, FolderGit2, Feather, RotateCw, Pause, Play, Info } from 'lucide-react';
import './Hero3DScene.css';

export default function Hero3DScene() {
  const mountRef = useRef(null);
  const [activeNode, setActiveNode] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [webGLSupported, setWebGLSupported] = useState(true);
  const isPlayingRef = useRef(true);

  // Nodes metadata for 3D and overlay
  const nodesMeta = [
    {
      id: 'code',
      title: 'Code & Architecture',
      subtitle: 'Full-Stack Core',
      desc: 'Modular React components, typed APIs, clean separation of concerns, and robust error boundaries.',
      icon: Code2,
      color: '#36D9F5',
      distance: 3.4,
      speed: 0.007,
      angle: 0.2,
      yOffset: 0.4
    },
    {
      id: 'webdev',
      title: 'Web Experiences',
      subtitle: 'Responsive UI/UX',
      desc: '60fps fluid interactions, keyboard accessibility, semantic markup, and mobile-first responsive grids.',
      icon: Globe,
      color: '#5577FF',
      distance: 4.5,
      speed: 0.005,
      angle: 1.5,
      yOffset: -0.6
    },
    {
      id: 'ai-data',
      title: 'AI & Vector Data',
      subtitle: 'FastAPI + pgvector',
      desc: 'Google Gemini integration, semantic vector search, spatial Haversine queries, and automated document parsing.',
      icon: Cpu,
      color: '#9B6CFF',
      distance: 3.8,
      speed: 0.006,
      angle: 2.8,
      yOffset: 0.7
    },
    {
      id: 'projects',
      title: 'Practical Projects',
      subtitle: '7+ Applications',
      desc: 'Real solutions: AI College Finder, 3D Ocean Data Visualizer, Academic Resource Hub, and Bilingual EdTech.',
      icon: FolderGit2,
      color: '#10B981',
      distance: 5.2,
      speed: 0.004,
      angle: 4.1,
      yOffset: -0.3
    },
    {
      id: 'creativity',
      title: 'Creative Discipline',
      subtitle: 'Tamil Poetry & Words',
      desc: 'Synthesizing concise, resonant thought through Tamil verse—a poetic discipline directly shaping clean software craft.',
      icon: Feather,
      color: '#FF6FB5',
      distance: 4.8,
      speed: 0.0045,
      angle: 5.4,
      yOffset: 0.5
    }
  ];

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check WebGL support
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGLSupported(false);
        return;
      }
    } catch (e) {
      setWebGLSupported(false);
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2, 11);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Lighting System (Cyan, Electric Blue & Violet highlights)
    const ambientLight = new THREE.AmbientLight(0x0e1428, 2.5);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x36D9F5, 3.5, 20);
    cyanLight.position.set(5, 4, 4);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight(0x9B6CFF, 3.0, 20);
    violetLight.position.set(-5, -3, 3);
    scene.add(violetLight);

    const blueLight = new THREE.PointLight(0x5577FF, 2.0, 15);
    blueLight.position.set(0, 5, -3);
    scene.add(blueLight);

    // 3. Central Glowing Digital Core
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Inner glowing sphere
    const coreGeo = new THREE.SphereGeometry(1.3, 32, 32);
    const coreMat = new THREE.MeshPhongMaterial({
      color: 0x121d3a,
      emissive: 0x1b2850,
      specular: 0x36D9F5,
      shininess: 90,
      wireframe: false,
      transparent: true,
      opacity: 0.95
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Outer geometric wireframe cage (Icosahedron)
    const wireGeo = new THREE.IcosahedronGeometry(1.65, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x36D9F5,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // Secondary subtle violet wireframe
    const wireGeo2 = new THREE.IcosahedronGeometry(1.9, 1);
    const wireMat2 = new THREE.MeshBasicMaterial({
      color: 0x9B6CFF,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    const wireMesh2 = new THREE.Mesh(wireGeo2, wireMat2);
    coreGroup.add(wireMesh2);

    // 4. Orbital Rings (Torus rings inclined)
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x36D9F5,
      transparent: true,
      opacity: 0.18,
      wireframe: true
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.015, 12, 100), ringMat1);
    ring1.rotation.x = Math.PI / 2.8;
    ring1.rotation.y = 0.2;
    scene.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x9B6CFF,
      transparent: true,
      opacity: 0.16,
      wireframe: true
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.7, 0.015, 12, 100), ringMat2);
    ring2.rotation.x = Math.PI / 2.2;
    ring2.rotation.y = -0.3;
    scene.add(ring2);

    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0x5577FF,
      transparent: true,
      opacity: 0.12,
      wireframe: true
    });
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(5.4, 0.012, 12, 100), ringMat3);
    ring3.rotation.x = Math.PI / 3.4;
    ring3.rotation.z = 0.4;
    scene.add(ring3);

    // 5. Starfield / Ambient Floating Particle Cloud
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colorCyan = new THREE.Color(0x36D9F5);
    const colorViolet = new THREE.Color(0x9B6CFF);
    const colorBlue = new THREE.Color(0x5577FF);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.5 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);

      const chosenColor = i % 3 === 0 ? colorCyan : i % 3 === 1 ? colorViolet : colorBlue;
      particleColors[i * 3] = chosenColor.r;
      particleColors[i * 3 + 1] = chosenColor.g;
      particleColors[i * 3 + 2] = chosenColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 6. Orbiting Nodes (Interactive Spheres with Glowing Halos)
    const nodeMeshes = [];
    const raycastTargets = [];

    nodesMeta.forEach((meta) => {
      const nodeGroup = new THREE.Group();

      // Node sphere
      const sphereMat = new THREE.MeshPhongMaterial({
        color: meta.color,
        emissive: meta.color,
        emissiveIntensity: 0.45,
        shininess: 100
      });
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 20), sphereMat);
      sphere.userData = { metaId: meta.id };
      nodeGroup.add(sphere);
      raycastTargets.push(sphere);

      // Outer glowing halo
      const haloMat = new THREE.MeshBasicMaterial({
        color: meta.color,
        transparent: true,
        opacity: 0.35,
        wireframe: true
      });
      const halo = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 1), haloMat);
      nodeGroup.add(halo);

      scene.add(nodeGroup);

      nodeMeshes.push({
        group: nodeGroup,
        halo,
        meta,
        angle: meta.angle,
        speed: meta.speed,
        distance: meta.distance,
        yOffset: meta.yOffset
      });
    });

    // 7. Mouse Interaction & Raycasting
    let mouseX = 0;
    let mouseY = 0;
    let targetCameraX = 0;
    let targetCameraY = 2;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      mouseX = x;
      mouseY = y;
      targetCameraX = x * 1.5;
      targetCameraY = 2 + y * 1.2;
    };

    const handleClick = (event) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(x, y), camera);
      const intersects = raycaster.intersectObjects(raycastTargets);

      if (intersects.length > 0) {
        const hitId = intersects[0].object.userData.metaId;
        const matched = nodesMeta.find((n) => n.id === hitId);
        if (matched) {
          setActiveNode((prev) => (prev?.id === matched.id ? null : matched));
        }
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('click', handleClick);

    // 8. Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth camera parallax
      camera.position.x += (targetCameraX - camera.position.x) * 0.05;
      camera.position.y += (targetCameraY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      if (isPlayingRef.current) {
        // Rotate central core
        coreMesh.rotation.y += 0.005;
        wireMesh.rotation.y -= 0.006;
        wireMesh.rotation.x += 0.004;
        wireMesh2.rotation.y += 0.003;
        wireMesh2.rotation.z -= 0.003;

        // Subtle core breathing scale
        const scaleVal = 1 + Math.sin(elapsedTime * 1.8) * 0.04;
        coreGroup.scale.set(scaleVal, scaleVal, scaleVal);

        // Rotate ambient particles
        particleSystem.rotation.y += 0.0008;

        // Animate orbiting nodes
        nodeMeshes.forEach((item) => {
          item.angle += item.speed;
          const x = Math.cos(item.angle) * item.distance;
          const z = Math.sin(item.angle) * item.distance;
          const y = Math.sin(item.angle * 1.5) * 0.4 + item.yOffset;

          item.group.position.set(x, y, z);
          item.halo.rotation.x += 0.02;
          item.halo.rotation.y += 0.02;
        });
      }
      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('click', handleClick);
        if (renderer.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="hero-3d-wrapper">
      {/* 3D Canvas Mount */}
      {webGLSupported ? (
        <div ref={mountRef} className="hero-3d-canvas" title="Interactive 3D Universe: Click nodes to inspect" />
      ) : (
        /* Accessible Fallback when WebGL is unavailable */
        <div className="hero-3d-fallback">
          <div className="fallback-orb orb-center">
            <span className="orb-label">Ideas → Code → Impact</span>
          </div>
          <div className="fallback-ring ring-1" />
          <div className="fallback-ring ring-2" />
        </div>
      )}

      {/* Floating HUD Controls */}
      <div className="hero-3d-hud">
        <div className="hud-badge">
          <Sparkles size={13} className="text-cyan animate-spin-slow" />
          <span>Interactive 3D Workspace</span>
        </div>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="hud-control-btn"
          title={isPlaying ? 'Pause 3D rotation' : 'Resume 3D rotation'}
          aria-label={isPlaying ? 'Pause 3D rotation' : 'Resume 3D rotation'}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>

      {/* Interactive Node Quick Select Chips */}
      <div className="hero-3d-chips" role="group" aria-label="3D Concept Nodes">
        {nodesMeta.map((node) => {
          const Icon = node.icon;
          const isSelected = activeNode?.id === node.id;
          return (
            <button
              key={node.id}
              onClick={() => setActiveNode(isSelected ? null : node)}
              className={`node-chip ${isSelected ? 'active' : ''}`}
              style={{
                '--chip-color': node.color,
                borderColor: isSelected ? node.color : 'rgba(160, 180, 220, 0.18)'
              }}
            >
              <span className="chip-dot" style={{ backgroundColor: node.color }} />
              <Icon size={13} style={{ color: node.color }} />
              <span>{node.title.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Active Node Detail Drawer / Floating Inspector Card */}
      {activeNode && (
        <div className="active-node-card glass-card animate-fadeInUp">
          <div className="node-card-header">
            <div className="node-card-icon" style={{ backgroundColor: `${activeNode.color}22`, borderColor: activeNode.color }}>
              {React.createElement(activeNode.icon, { size: 18, color: activeNode.color })}
            </div>
            <div className="node-card-title-group">
              <span className="node-card-subtitle" style={{ color: activeNode.color }}>{activeNode.subtitle}</span>
              <h4 className="node-card-title">{activeNode.title}</h4>
            </div>
            <button
              onClick={() => setActiveNode(null)}
              className="node-card-close"
              aria-label="Close details"
            >
              ✕
            </button>
          </div>
          <p className="node-card-desc">{activeNode.desc}</p>
        </div>
      )}
    </div>
  );
}
