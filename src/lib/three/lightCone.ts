import { Camera, Geometry, Mesh, Program, Renderer, Transform } from 'ogl';
import type { OGLRenderingContext } from 'ogl';

function createConeGeometry(gl: OGLRenderingContext, segments = 96) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const radius = 1.25;
  const top = 1.9;
  const bottom = -2.9;

  for (let index = 0; index < segments; index += 1) {
    const a0 = (index / segments) * Math.PI * 2;
    const a1 = ((index + 1) / segments) * Math.PI * 2;
    const x0 = Math.cos(a0) * radius;
    const z0 = Math.sin(a0) * radius;
    const x1 = Math.cos(a1) * radius;
    const z1 = Math.sin(a1) * radius;

    positions.push(0, top, 0, x0, bottom, z0, x1, bottom, z1);
    uvs.push(0.5, 1, index / segments, 0, (index + 1) / segments, 0);
  }

  return new Geometry(gl, {
    position: { size: 3, data: new Float32Array(positions) },
    uv: { size: 2, data: new Float32Array(uvs) }
  });
}

export function createLightCone(canvas: HTMLCanvasElement) {
  const renderer = new Renderer({
    canvas,
    alpha: true,
    antialias: true,
    dpr: Math.min(window.devicePixelRatio, 1.5)
  });
  const gl = renderer.gl;
  gl.clearColor(0, 0, 0, 0);

  const scene = new Transform();
  const camera = new Camera(gl, { fov: 38 });
  camera.position.set(0, 0.2, 6);

  const geometry = createConeGeometry(gl);
  const program = new Program(gl, {
    transparent: true,
    depthWrite: false,
    vertex: `
      attribute vec3 position;
      attribute vec2 uv;
      uniform mat4 modelViewMatrix;
      uniform mat4 projectionMatrix;
      varying vec2 vUv;
      varying vec3 vPosition;
      void main() {
        vUv = uv;
        vPosition = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragment: `
      precision highp float;
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vPosition;

      float band(float value, float size) {
        return smoothstep(size, 0.0, abs(value));
      }

      void main() {
        float radial = 1.0 - abs(vUv.x - 0.5) * 2.0;
        float heightFade = smoothstep(0.02, 0.86, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));
        float mist = band(sin((vPosition.y + uTime * 0.16) * 4.0), 0.74) * 0.05;
        float alpha = pow(radial, 2.2) * heightFade * 0.34 + mist;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: [0.925, 0.906, 0.863] }
    }
  });

  const mesh = new Mesh(gl, { geometry, program });
  mesh.rotation.z = -0.28;
  mesh.setParent(scene);

  let frame = 0;
  let running = true;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    renderer.setSize(width, height);
    camera.perspective({ aspect: width / height });
  };

  const render = (time: number) => {
    if (!running) return;
    program.uniforms.uTime.value = time / 1000;
    mesh.rotation.y += 0.05 / 60;
    renderer.render({ scene, camera });
    frame = window.requestAnimationFrame(render);
  };

  resize();
  window.addEventListener('resize', resize);
  frame = window.requestAnimationFrame(render);

  return () => {
    running = false;
    window.cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
  };
}
