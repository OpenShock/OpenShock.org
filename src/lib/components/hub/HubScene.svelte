<script lang="ts">
  import { T, useTask, useThrelte } from '@threlte/core';
  import { ContactShadows, OrbitControls, useGltf } from '@threlte/extras';
  import { untrack } from 'svelte';
  import { cubicInOut } from 'svelte/easing';
  import { Tween } from 'svelte/motion';
  import { MediaQuery } from 'svelte/reactivity';
  import {
    type Material,
    type Mesh,
    type Object3D,
    PMREMGenerator,
    Spherical,
    Vector3,
  } from 'three';
  import type { OrbitControls as ThreeOrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
  import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
  import { applyPrintTexture } from './printTexture';

  interface Props {
    url: string;
    /** Lift the lid (and E-Stop button) off so only the bottom shell and board remain. */
    open?: boolean;
    onloaded?: () => void;
  }

  let { url, open = false, onloaded }: Props = $props();

  const { renderer, scene, invalidate } = useThrelte();

  // Studio-style reflections without loading an HDR file (keeps the CSP untouched).
  const pmrem = new PMREMGenerator(renderer);
  const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.45;
  $effect(() => () => {
    scene.environment = null;
    envMap.dispose();
    pmrem.dispose();
  });

  // The model URL is fixed for the lifetime of the viewer.
  const gltf = useGltf(untrack(() => url));

  const reducedMotion = new MediaQuery('prefers-reduced-motion: reduce');

  const LIFT = 0.32;
  const lift = new Tween(0, {
    duration: () => (reducedMotion.current ? 0 : 750),
    easing: cubicInOut,
  });
  $effect(() => {
    lift.target = open ? 1 : 0;
  });

  // Pause auto-rotation while the user drags, resume after a few idle seconds.
  const RESUME_AFTER_MS = 4000;
  let rotationPaused = $state(false);
  const autoRotate = $derived(!rotationPaused && !reducedMotion.current);
  let resumeTimer: ReturnType<typeof setTimeout> | undefined;
  function pauseRotation() {
    clearTimeout(resumeTimer);
    rotationPaused = true;
  }
  function scheduleResume() {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => (rotationPaused = false), RESUME_AFTER_MS);
  }
  $effect(() => () => clearTimeout(resumeTimer));

  // While auto-rotating, ease the camera back to its starting height and distance,
  // so it rejoins the original orbit instead of spinning wherever the user left it.
  const CAMERA_POSITION: [number, number, number] = [1.45, 1.0, 1.55];
  const TARGET: [number, number, number] = [0, 0.16, 0];
  const home = new Spherical().setFromVector3(
    new Vector3(...CAMERA_POSITION).sub(new Vector3(...TARGET))
  );
  let controls = $state<ThreeOrbitControls>();
  const offset = new Vector3();
  const current = new Spherical();
  useTask(
    (delta) => {
      if (!autoRotate || !controls) return;
      const camera = controls.object;
      offset.copy(camera.position).sub(controls.target);
      current.setFromVector3(offset);
      const dPhi = home.phi - current.phi;
      const dRadius = home.radius - current.radius;
      if (Math.abs(dPhi) < 1e-4 && Math.abs(dRadius) < 1e-4) return;
      const k = 1 - Math.exp(-delta * 1.5); // frame-rate independent ease-out
      current.phi += dPhi * k;
      current.radius += dRadius * k;
      camera.position.copy(controls.target).add(offset.setFromSpherical(current));
      invalidate();
    },
    { autoInvalidate: false }
  );

  const PRINTED_MATERIALS = new Set(['web_case', 'web_estop', 'web_logo']);

  type Fading = { object: Object3D; baseY: number; materials: Material[] };
  let fading: Fading[] = [];

  $effect(() => {
    const model = $gltf;
    if (!model) return;

    fading = ['HubLid', 'HubButton'].flatMap((name) => {
      const object = model.nodes[name] as Object3D | undefined;
      if (!object) return [];
      const materials: Material[] = [];
      // Clone the lid's materials so fading it doesn't fade the bottom shell, which shares them.
      object.traverse((child) => {
        const mesh = child as Mesh;
        if (!mesh.isMesh) return;
        const cloned = Array.isArray(mesh.material)
          ? mesh.material.map((m) => m.clone())
          : mesh.material.clone();
        mesh.material = cloned;
        materials.push(...(Array.isArray(cloned) ? cloned : [cloned]));
      });
      return [{ object, baseY: object.position.y, materials }];
    });

    // 3D-print surface on the printed parts (after the lid clones above, which don't keep the patch).
    model.scene.traverse((child) => {
      const mesh = child as Mesh;
      if (!mesh.isMesh) return;
      for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
        if (PRINTED_MATERIALS.has(material.name)) applyPrintTexture(material);
      }
    });

    // Untracked: a new callback must not re-run this setup (it would clone the materials again).
    untrack(() => onloaded?.());
  });

  $effect(() => {
    const t = lift.current;
    for (const { object, baseY, materials } of fading) {
      object.position.y = baseY + t * LIFT;
      object.visible = t < 0.995;
      for (const material of materials) {
        const transparent = t > 0.001;
        if (material.transparent !== transparent) {
          material.transparent = transparent;
          // Opaque programs force alpha to 1, so switching needs a recompile to actually fade.
          material.needsUpdate = true;
        }
        material.opacity = 1 - t;
        material.depthWrite = t < 0.5;
      }
    }
    invalidate();
  });
</script>

<T.PerspectiveCamera makeDefault position={CAMERA_POSITION} fov={30}>
  <OrbitControls
    bind:ref={controls}
    target={TARGET}
    enableDamping
    enablePan={false}
    enableZoom={false}
    minPolarAngle={0.35}
    maxPolarAngle={1.4}
    {autoRotate}
    autoRotateSpeed={0.9}
    onstart={pauseRotation}
    onend={scheduleResume}
  />
</T.PerspectiveCamera>

<T.AmbientLight intensity={0.25} />
<T.DirectionalLight position={[2, 3, 2.5]} intensity={1.6} />
<!-- brand-coloured rim lights -->
<T.PointLight position={[-1.4, 0.25, -1.2]} intensity={5} distance={5} color="#e14a6d" />
<T.PointLight position={[1.4, 0.2, -1.4]} intensity={3} distance={5} color="#6735a5" />

{#if $gltf}
  <T is={$gltf.scene} />
{/if}

<ContactShadows position.y={0} scale={2.4} blur={2.6} far={0.8} opacity={0.7} resolution={512} />
