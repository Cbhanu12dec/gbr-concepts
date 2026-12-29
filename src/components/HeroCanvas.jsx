import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../motion.js';
import { fragment, vertex } from './heroShader.js';

// Without WebGL the canvas stays hidden and the CSS gradient behind it shows.
export default function HeroCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) {
      canvas.style.display = 'none';
      return;
    }

    const program = gl.createProgram();
    [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = 'none';
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const [uSize, uPointer, uTime, uNarrow] = ['r', 'm', 't', 'n'].map((k) => gl.getUniformLocation(program, k));
    const still = prefersReducedMotion(),
      target = [0, 0],
      pointer = [0, 0];
    let visible = true,
      frame = 0;

    const draw = (ms) => {
      frame = 0;
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(canvas.clientWidth * d),
        h = Math.round(canvas.clientHeight * d);
      if (w && h) {
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        pointer[0] += (target[0] - pointer[0]) * 0.04;
        pointer[1] += (target[1] - pointer[1]) * 0.04;
        gl.uniform2f(uSize, w, h);
        gl.uniform2f(uPointer, pointer[0], pointer[1]);
        gl.uniform1f(uTime, ms / 1000);
        gl.uniform1f(uNarrow, canvas.clientWidth < 900 ? 1 : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (visible && !still) kick();
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (e) => {
      target[0] = (e.clientX / window.innerWidth) * 2 - 1;
      target[1] = 1 - (e.clientY / window.innerHeight) * 2;
    };

    // Pauses while the hero is off screen
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    const size = new ResizeObserver(kick);
    seen.observe(canvas);
    size.observe(canvas);
    window.addEventListener('pointermove', move, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      size.disconnect();
      window.removeEventListener('pointermove', move);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas id="gl" ref={ref} aria-hidden="true" />;
}
