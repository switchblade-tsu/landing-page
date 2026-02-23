export const vertexShader = `
    varying vec2 vUv;

    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

export const fragmentShader = `
    uniform float uProgress;
    uniform vec2 uResolution;
    uniform vec3 uColor;
    uniform float uSpread;
    varying vec2 vUv;

    float Hash( vec2 p ) {
        vec3 p2 = vec3(p.xy, 1.0);
        return fract(sin(dot(p2, vec3(37.1, 61.7, 12.4))) * 3758.5453123);
    }

    float noise( in vec2 p ) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(Hash(i), Hash(i + vec2(1.0, 0.0)), u.x),
                   mix(Hash(i + vec2(0.0, 1.0)), Hash(i + vec2(1.0, 1.0)), u.x), u.y);
    }


    float fbm(vec2 p) {
        float v = 0.0;
        v += noise(p*1.0) * 0.5;
        v += noise(p*2.0) * 0.25;
        v += noise(p*4.0) * 0.125;
        return v;
    }

    void main()
`;