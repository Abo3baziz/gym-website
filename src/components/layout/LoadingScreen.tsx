"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  BufferGeometry,
  Group,
  Material,
  Scene,
  Texture,
  WebGLRenderTarget,
  WebGLRenderer,
} from "three";

const MIN_DISPLAY_MS = 3000;
const EXIT_MS = 550;
const SAFETY_MS = 6000;
const ASSEMBLY_DURATION = 2.7;

let hasShownLoaderThisDocument = false;

type LoaderPhase = "visible" | "exiting" | "hidden";

type LoadingScreenProps = {
  label: string;
};

type LoaderSceneProps = {
  onReady: () => void;
};

function LoaderScene({ onReady }: LoaderSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);

  onReadyRef.current = onReady;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) {
      return;
    }

    let disposed = false;
    let frameId = 0;
    let renderer: WebGLRenderer | null = null;
    let scene: Scene | null = null;
    let environmentTarget: WebGLRenderTarget | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let motionQuery: MediaQueryList | null = null;
    let motionHandler: ((event: MediaQueryListEvent) => void) | null = null;

    const geometries: BufferGeometry[] = [];
    const materials: Material[] = [];
    const textures: Texture[] = [];

    const start = async () => {
      try {
        const THREE = await import("three");

        if (disposed) {
          return;
        }

        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;

        scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
        camera.position.set(0, 0.12, 5.1);
        camera.lookAt(0, 0, 0);

        const dumbbell = new THREE.Group();
        scene.add(dumbbell);

        const rubber = new THREE.MeshStandardMaterial({
          color: 0x15151a,
          metalness: 0.04,
          roughness: 0.72,
        });
        const rubberInner = new THREE.MeshStandardMaterial({
          color: 0x202027,
          metalness: 0.03,
          roughness: 0.78,
        });
        const steel = new THREE.MeshStandardMaterial({
          color: 0xc4c9d6,
          metalness: 0.98,
          roughness: 0.18,
        });
        const brushedSteel = new THREE.MeshStandardMaterial({
          color: 0x8f96a8,
          metalness: 0.92,
          roughness: 0.3,
        });
        const accent = new THREE.MeshStandardMaterial({
          color: 0x808cfd,
          metalness: 0.35,
          roughness: 0.28,
        });
        const socket = new THREE.MeshStandardMaterial({
          color: 0x0a0a0d,
          metalness: 0.75,
          roughness: 0.38,
        });

        const knurlCanvas = document.createElement("canvas");
        knurlCanvas.width = 512;
        knurlCanvas.height = 512;
        const knurlContext = knurlCanvas.getContext("2d");

        if (knurlContext) {
          knurlContext.fillStyle = "#7a7a7a";
          knurlContext.fillRect(0, 0, 512, 512);
          knurlContext.strokeStyle = "#ffffff";
          knurlContext.lineWidth = 4;

          for (let offset = -512; offset < 1024; offset += 24) {
            knurlContext.beginPath();
            knurlContext.moveTo(offset, 0);
            knurlContext.lineTo(offset + 512, 512);
            knurlContext.stroke();

            knurlContext.beginPath();
            knurlContext.moveTo(offset, 512);
            knurlContext.lineTo(offset + 512, 0);
            knurlContext.stroke();
          }
        }

        const knurlTexture = new THREE.CanvasTexture(knurlCanvas);
        knurlTexture.wrapS = THREE.RepeatWrapping;
        knurlTexture.wrapT = THREE.RepeatWrapping;
        knurlTexture.repeat.set(3, 7);
        knurlTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        textures.push(knurlTexture);

        const noiseCanvas = document.createElement("canvas");
        noiseCanvas.width = 128;
        noiseCanvas.height = 128;
        const noiseContext = noiseCanvas.getContext("2d");

        if (noiseContext) {
          const image = noiseContext.createImageData(128, 128);

          for (let index = 0; index < image.data.length; index += 4) {
            const value = 112 + Math.random() * 32;
            image.data[index] = value;
            image.data[index + 1] = value;
            image.data[index + 2] = value;
            image.data[index + 3] = 255;
          }

          noiseContext.putImageData(image, 0, 0);
        }

        const rubberTexture = new THREE.CanvasTexture(noiseCanvas);
        rubberTexture.wrapS = THREE.RepeatWrapping;
        rubberTexture.wrapT = THREE.RepeatWrapping;
        rubberTexture.repeat.set(4, 4);
        rubberTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        textures.push(rubberTexture);

        rubber.bumpMap = rubberTexture;
        rubber.bumpScale = 0.006;
        rubberInner.bumpMap = rubberTexture;
        rubberInner.bumpScale = 0.004;

        const grip = new THREE.MeshStandardMaterial({
          color: 0x2c303a,
          metalness: 0.72,
          roughness: 0.5,
          bumpMap: knurlTexture,
          bumpScale: 0.06,
        });

        materials.push(
          rubber,
          rubberInner,
          steel,
          brushedSteel,
          accent,
          socket,
          grip,
        );

        const addCylinder = (
          radius: number,
          depth: number,
          material: Material,
          x: number,
          segments = 64,
          parent: Group = dumbbell,
        ) => {
          const geometry = new THREE.CylinderGeometry(
            radius,
            radius,
            depth,
            segments,
            1,
            false,
          );
          geometries.push(geometry);

          const part = new THREE.Mesh(geometry, material);
          part.rotation.z = Math.PI / 2;
          part.position.x = x;
          parent.add(part);
          return part;
        };

        const addPlate = (
          radius: number,
          thickness: number,
          material: Material,
          x: number,
          parent: Group = dumbbell,
        ) => {
          const half = thickness / 2;
          const innerRadius = 0.115;
          const points = [
            new THREE.Vector2(innerRadius, half * 0.55),
            new THREE.Vector2(innerRadius + 0.045, half * 0.86),
            new THREE.Vector2(radius * 0.38, half * 0.98),
            new THREE.Vector2(radius * 0.74, half * 0.9),
            new THREE.Vector2(radius * 0.9, half * 0.65),
            new THREE.Vector2(radius * 0.98, half * 0.3),
            new THREE.Vector2(radius, half * 0.08),
            new THREE.Vector2(radius, -half * 0.08),
            new THREE.Vector2(radius * 0.98, -half * 0.3),
            new THREE.Vector2(radius * 0.9, -half * 0.65),
            new THREE.Vector2(radius * 0.74, -half * 0.9),
            new THREE.Vector2(radius * 0.38, -half * 0.98),
            new THREE.Vector2(innerRadius + 0.045, -half * 0.86),
            new THREE.Vector2(innerRadius, -half * 0.55),
            new THREE.Vector2(innerRadius, half * 0.55),
          ];
          const geometry = new THREE.LatheGeometry(points, 128);
          geometries.push(geometry);

          const plate = new THREE.Mesh(geometry, material);
          plate.rotation.z = Math.PI / 2;
          plate.position.x = x;
          parent.add(plate);
        };

        const core = new THREE.Group();
        const innerLeft = new THREE.Group();
        const innerRight = new THREE.Group();
        const outerLeft = new THREE.Group();
        const outerRight = new THREE.Group();
        const hubLeft = new THREE.Group();
        const hubRight = new THREE.Group();
        dumbbell.add(
          core,
          innerLeft,
          innerRight,
          outerLeft,
          outerRight,
          hubLeft,
          hubRight,
        );

        addCylinder(0.075, 2.72, steel, 0, 96, core);
        addCylinder(0.09, 1.42, grip, 0, 96, core);
        addCylinder(0.096, 0.028, brushedSteel, -0.72, 96, core);
        addCylinder(0.096, 0.028, brushedSteel, 0.72, 96, core);

        addCylinder(0.15, 0.09, brushedSteel, -1.04, 64, core);
        addCylinder(0.15, 0.09, brushedSteel, 1.04, 64, core);

        addPlate(0.46, 0.18, rubberInner, -1.24, innerLeft);
        addPlate(0.46, 0.18, rubberInner, 1.24, innerRight);
        addPlate(0.59, 0.28, rubber, -1.49, outerLeft);
        addPlate(0.59, 0.28, rubber, 1.49, outerRight);

        addCylinder(0.1, 0.18, steel, -1.64, 48, hubLeft);
        addCylinder(0.1, 0.18, steel, 1.64, 48, hubRight);
        addCylinder(0.14, 0.055, steel, -1.72, 48, hubLeft);
        addCylinder(0.14, 0.055, steel, 1.72, 48, hubRight);
        addCylinder(0.068, 0.02, socket, -1.751, 6, hubLeft);
        addCylinder(0.068, 0.02, socket, 1.751, 6, hubRight);

        const edgeRingGeometry = new THREE.TorusGeometry(
          0.586,
          0.012,
          12,
          128,
        );
        const faceRingGeometry = new THREE.TorusGeometry(
          0.36,
          0.012,
          12,
          128,
        );
        const collarRingGeometry = new THREE.TorusGeometry(
          0.155,
          0.008,
          8,
          64,
        );
        geometries.push(
          edgeRingGeometry,
          faceRingGeometry,
          collarRingGeometry,
        );

        for (const side of [-1, 1] as const) {
          const outerGroup = side < 0 ? outerLeft : outerRight;

          const edgeRing = new THREE.Mesh(edgeRingGeometry, accent);
          edgeRing.rotation.y = Math.PI / 2;
          edgeRing.position.x = side * 1.49;
          outerGroup.add(edgeRing);

          const faceRing = new THREE.Mesh(faceRingGeometry, accent);
          faceRing.rotation.y = Math.PI / 2;
          faceRing.position.x = side * 1.627;
          outerGroup.add(faceRing);

          const collarRing = new THREE.Mesh(collarRingGeometry, accent);
          collarRing.rotation.y = Math.PI / 2;
          collarRing.position.x = side * 1.04;
          core.add(collarRing);
        }

        const applyAssembly = (time: number) => {
          const ease = (start: number, end: number) => {
            const progress = Math.min(
              1,
              Math.max(0, (time - start) / (end - start)),
            );

            return 1 - Math.pow(1 - progress, 3);
          };

          const coreIn = ease(0, 0.4);
          core.position.x = (1 - coreIn) * -0.18;
          core.position.y = (1 - coreIn) * -0.08;
          core.scale.setScalar(0.94 + coreIn * 0.06);

          const innerIn = ease(0.3, 1.45);
          const innerOffset = (1 - innerIn) * 2.1;
          innerLeft.position.x = -innerOffset;
          innerRight.position.x = innerOffset;
          innerLeft.position.y = (1 - innerIn) * 0.04;
          innerRight.position.y = (1 - innerIn) * 0.04;

          const outerIn = ease(1.05, 2.15);
          const outerOffset = (1 - outerIn) * 2.7;
          outerLeft.position.x = -outerOffset;
          outerRight.position.x = outerOffset;
          outerLeft.position.y = (1 - outerIn) * 0.06;
          outerRight.position.y = (1 - outerIn) * 0.06;

          const hubIn = ease(1.95, 2.7);
          const hubOffset = (1 - hubIn) * 2.2;
          hubLeft.position.x = -hubOffset;
          hubRight.position.x = hubOffset;
          hubLeft.position.y = (1 - hubIn) * 0.04;
          hubRight.position.y = (1 - hubIn) * 0.04;

          const settle = ease(0, ASSEMBLY_DURATION);
          dumbbell.rotation.x = 0.18 - settle * 0.04;
          dumbbell.rotation.y = -0.7 + settle * 0.12;
          dumbbell.rotation.z = 0.13 - settle * 0.03;
          dumbbell.position.y = 0;
        };

        const { RoomEnvironment } = await import(
          "three/examples/jsm/environments/RoomEnvironment.js"
        );
        const environment = new RoomEnvironment();
        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        environmentTarget = pmremGenerator.fromScene(environment, 0.04);
        scene.environment = environmentTarget.texture;
        scene.environmentIntensity = 0.9;
        environment.dispose();
        pmremGenerator.dispose();

        scene.add(new THREE.HemisphereLight(0xf5f7ff, 0x30303a, 0.5));

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
        keyLight.position.set(3.5, 4.5, 5);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0x808cfd, 1.2);
        fillLight.position.set(-4, -1.5, 3);
        scene.add(fillLight);

        const rimLight = new THREE.PointLight(0xffffff, 4, 12);
        rimLight.position.set(0, 2.5, -4);
        scene.add(rimLight);

        const resize = () => {
          if (!renderer || !scene) {
            return;
          }

          const width = Math.max(container.clientWidth, 1);
          const height = Math.max(container.clientHeight, 1);

          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.render(scene, camera);
        };

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);

        let reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        applyAssembly(reducedMotion ? ASSEMBLY_DURATION : 0);
        resize();

        let elapsed = reducedMotion ? ASSEMBLY_DURATION : 0;
        let lastFrame = performance.now();

        const animate = () => {
          if (disposed || !renderer || !scene) {
            return;
          }

          frameId = window.requestAnimationFrame(animate);

          if (reducedMotion) {
            return;
          }

          const now = performance.now();
          elapsed += Math.min((now - lastFrame) / 1000, 0.1);
          lastFrame = now;

          applyAssembly(Math.min(elapsed, ASSEMBLY_DURATION));
          const idleTime = Math.max(0, elapsed - ASSEMBLY_DURATION);

          dumbbell.rotation.x += Math.sin(elapsed * 0.6) * 0.012;
          dumbbell.rotation.y += idleTime * 0.35;
          dumbbell.rotation.z += Math.sin(elapsed * 0.8) * 0.014;
          dumbbell.position.y = Math.sin(elapsed * 1.1) * 0.025;

          renderer.render(scene, camera);
        };

        motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        motionHandler = (event) => {
          reducedMotion = event.matches;

          if (reducedMotion) {
            window.cancelAnimationFrame(frameId);
            frameId = 0;
            elapsed = ASSEMBLY_DURATION;
            applyAssembly(ASSEMBLY_DURATION);
            if (renderer && scene) {
              renderer.render(scene, camera);
            }
          } else if (!frameId) {
            lastFrame = performance.now();
            animate();
          }
        };
        motionQuery.addEventListener("change", motionHandler);

        renderer.render(scene, camera);

        if (!reducedMotion) {
          animate();
        }

        onReadyRef.current();
      } catch {
        onReadyRef.current();
      }
    };

    start();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();

      if (motionQuery && motionHandler) {
        motionQuery.removeEventListener("change", motionHandler);
      }

      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      textures.forEach((texture) => texture.dispose());
      environmentTarget?.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="loading-screen-stage"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

function LoaderCopy({ label }: { label: string }) {
  return (
    <>
      <p className="font-logo text-[22px] font-bold leading-none text-ink">
        PrimalTraining
      </p>
      <div className="loading-screen-track" aria-hidden="true">
        <span className="loading-screen-bar" />
      </div>
      <p className="font-mono text-[11px] uppercase leading-none tracking-[0.22em] text-ink/55">
        {label}
      </p>
    </>
  );
}

export default function LoadingScreen({ label }: LoadingScreenProps) {
  const [phase, setPhase] = useState<LoaderPhase>(() =>
    hasShownLoaderThisDocument ? "hidden" : "visible",
  );
  const [sceneReady, setSceneReady] = useState(false);
  const [pageReady, setPageReady] = useState(false);
  const startedAtRef = useRef(0);

  useEffect(() => {
    if (hasShownLoaderThisDocument) {
      setPhase("hidden");
      return;
    }

    hasShownLoaderThisDocument = true;
  }, []);

  useEffect(() => {
    startedAtRef.current = performance.now();

    if (document.readyState === "complete") {
      setPageReady(true);
      return;
    }

    const handleLoad = () => setPageReady(true);
    window.addEventListener("load", handleLoad, { once: true });

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  useEffect(() => {
    if (!sceneReady || !pageReady) {
      return;
    }

    const remaining = Math.max(
      0,
      MIN_DISPLAY_MS - (performance.now() - startedAtRef.current),
    );
    const timer = window.setTimeout(() => setPhase("exiting"), remaining);

    return () => window.clearTimeout(timer);
  }, [pageReady, sceneReady]);

  useEffect(() => {
    if (phase !== "exiting") {
      return;
    }

    const timer = window.setTimeout(() => setPhase("hidden"), EXIT_MS);

    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPhase((current) => (current === "visible" ? "exiting" : current));
    }, SAFETY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase === "hidden") {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [phase]);

  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      data-phase={phase}
      className="loading-screen"
    >
      <div className="loading-screen-inner">
        <LoaderScene onReady={handleSceneReady} />
        <LoaderCopy label={label} />
      </div>
    </div>
  );
}
