
import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function criarCena(container) {

    /* ===== CENA ===== */

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
        -2, 2, 2, -2, 0.1, 50
    );

    camera.position.set(0, 0.7, 9);
    camera.lookAt(0, 0.7, 0);

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    /* ===== ILUMINAÇÃO ===== */

    scene.add(
        new THREE.HemisphereLight(
            0xfff5ee, 0x51443e, 1.8
        )
    );

    function luz(cor, intensidade, x, y, z) {

        const light = new THREE.DirectionalLight(
            cor, intensidade
        );

        light.position.set(x, y, z);
        scene.add(light);
    }

    luz(0xfff4eb, 2.2, 3, 5, 6);
    luz(0xff873c, 2.0, -4, 3, -3);
    luz(0xffffff, 0.65, -3, 1, 4);

    /* ===== MATERIAIS ===== */

    function material(cor, roughness = 0.75) {

        return new THREE.MeshStandardMaterial({
            color: cor,
            roughness
        });
    }

    const pele = material(0xd5a184, 0.9);
    const cabelo = material(0x302019, 0.65);
    const cabeloClaro = material(0x493226, 0.7);
    const moletom = material(0x242429, 0.95);
    const acabamento = material(0x36353b, 0.9);
    const laranja = material(0xf97316, 0.8);

    const prata = new THREE.MeshStandardMaterial({
        color: 0xd9c6b3,
        metalness: 0.75,
        roughness: 0.3
    });

    /* ===== FUNÇÕES AUXILIARES ===== */

    function adicionar(
        grupo, geometria, mat,
        x = 0, y = 0, z = 0
    ) {

        const objeto = new THREE.Mesh(
            geometria, mat
        );

        objeto.position.set(x, y, z);
        grupo.add(objeto);

        return objeto;
    }

    function potencia(v, p) {

        return Math.sign(v) *
            Math.pow(Math.abs(v), p);
    }

    /* Formas arredondadas com superfície curva */

    function forma(
        grupo, mat,
        x, y, z,
        largura, altura, profundidade,
        curva = 0.8
    ) {

        const geo = new THREE.SphereGeometry(
            1, 64, 48
        );

        const pos = geo.attributes.position;

        for (let i = 0; i < pos.count; i++) {

            pos.setXYZ(
                i,
                potencia(pos.getX(i), curva) * largura,
                potencia(pos.getY(i), curva) * altura,
                potencia(pos.getZ(i), curva) * profundidade
            );
        }

        pos.needsUpdate = true;

        geo.computeVertexNormals();
        geo.computeBoundingSphere();

        return adicionar(
            grupo, geo, mat, x, y, z
        );
    }

    /* ===== MECHAS E CURVAS ===== */

    function mecha(
        grupo, pontos, rx, rz,
        mat, taper = true
    ) {

        const caminho = new THREE.CatmullRomCurve3(
            pontos.map(
                p => new THREE.Vector3(...p)
            )
        );

        const vertices = [];
        const indices = [];

        const steps = 48;
        const sides = 16;

        for (let i = 0; i <= steps; i++) {

            const t = i / steps;

            const centro = caminho.getPoint(t);

            const tangente = caminho
                .getTangent(t)
                .normalize();

            const u = new THREE.Vector3()
                .crossVectors(
                    tangente,
                    new THREE.Vector3(0, 0, 1)
                );

            if (u.lengthSq() < 0.0001) {
                u.set(1, 0, 0);
            }

            u.normalize();

            const v = new THREE.Vector3()
                .crossVectors(u, tangente)
                .normalize();

            const escala = taper
                ? 0.04 + 0.96 * Math.pow(
                    Math.sin(
                        Math.PI * (0.13 + 0.87 * t)
                    ),
                    0.45
                )
                : 1;

            for (let j = 0; j <= sides; j++) {

                const a =
                    j / sides * Math.PI * 2;

                const p = centro.clone()
                    .addScaledVector(
                        u, Math.cos(a) * rx * escala
                    )
                    .addScaledVector(
                        v, Math.sin(a) * rz * escala
                    );

                vertices.push(p.x, p.y, p.z);

                if (i < steps && j < sides) {

                    const k =
                        i * (sides + 1) + j;

                    indices.push(
                        k, k + 1, k + sides + 1,
                        k + 1, k + sides + 2,
                        k + sides + 1
                    );
                }
            }
        }

        const geo = new THREE.BufferGeometry();

        geo.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(
                vertices, 3
            )
        );

        geo.setIndex(indices);
        geo.computeVertexNormals();

        const m = mat.clone();
        m.side = THREE.DoubleSide;

        return adicionar(grupo, geo, m);
    }

    /* ===== AVATAR ===== */

    const avatar = new THREE.Group();

    scene.add(avatar);

    const corpo = new THREE.Group();
    avatar.add(corpo);

    /* ===== CORPO ===== */

    forma(
        corpo, moletom,
        0, -0.48, 0,
        0.91, 1.18, 0.44, 0.65
    );

    // Ombros

    forma(
        corpo, moletom,
        0, 0.27, -0.04,
        1.03, 0.37, 0.46, 0.82
    );

    // Pescoço

    adicionar(
        corpo,
        new THREE.CylinderGeometry(
            0.23, 0.28, 0.43, 40
        ),
        pele,
        0, 0.76, 0
    );

    /* ===== GOLA DO MOLETOM ===== */

    const gola = adicionar(
        corpo,
        new THREE.TorusGeometry(
            0.35, 0.12, 24, 64
        ),
        acabamento,
        0, 0.56, 0
    );

    gola.rotation.x = Math.PI / 2;
    gola.scale.set(1.35, 1, 0.85);

    /* ===== BRAÇOS ===== */

    const bracos = [];

    for (const lado of [-1, 1]) {

        const braco = new THREE.Group();

        braco.position.set(
            lado * 0.82, 0.27, 0
        );

        braco.rotation.z = lado * 0.30;

        corpo.add(braco);

        forma(
            braco, moletom,
            0, -0.7, 0,
            0.30, 0.90, 0.34, 0.84
        );

        forma(
            braco, acabamento,
            0, -1.43, 0,
            0.27, 0.17, 0.29, 0.7
        );

        forma(
            braco, pele,
            0, -1.66, 0.015,
            0.22, 0.27, 0.23
        );

        bracos.push(braco);

        /* Cordões do moletom */

        mecha(
            corpo,
            [
                [lado * 0.17, 0.56, 0.42],
                [lado * 0.19, 0.26, 0.49],
                [lado * 0.18, -0.22, 0.49]
            ],
            0.018,
            0.018,
            laranja,
            false
        );
    }

    /* ===== CABEÇA ===== */

    const pivot = new THREE.Group();

    pivot.position.y = 0.86;

    avatar.add(pivot);

    const cabeca = new THREE.Group();

    cabeca.position.y = 0.65;

    pivot.add(cabeca);

    const A = 0.65;
    const B = 0.73;
    const C = 0.53;
    const P = 0.72;

    forma(
        cabeca, pele,
        0, 0, 0,
        A, B, C, P
    );

    /* ===== ORELHAS E BRINCOS ===== */

    for (const lado of [-1, 1]) {

        forma(
            cabeca, pele,
            lado * 0.63, -0.06, -0.015,
            0.13, 0.19, 0.12
        );

        adicionar(
            cabeca,
            new THREE.TorusGeometry(
                0.064, 0.012, 12, 32
            ),
            prata,
            lado * 0.68, -0.23, 0.065
        );
    }

    /* ===== ROSTO ESTILO CARTOON ===== */

    const canvas = document.createElement("canvas");

    canvas.width = 1024;
    canvas.height = 1024;

    const ctx = canvas.getContext("2d");

    for (const lado of [-1, 1]) {

        const x = 512 + lado * 230;
        const y = 420;

        /* Blush suave */

        const blush = ctx.createRadialGradient(
            x, y + 165, 8,
            x, y + 165, 112
        );

        blush.addColorStop(
            0, "rgba(196,85,83,0.38)"
        );

        blush.addColorStop(
            1, "rgba(196,85,83,0)"
        );

        ctx.fillStyle = blush;

        ctx.fillRect(
            x - 112,
            y + 53,
            224,
            224
        );

        ctx.save();

        ctx.translate(x, y);
        ctx.scale(lado, 1);

        /* Olhos fechados */

        ctx.fillStyle = "#2b1717";

        ctx.beginPath();

        ctx.moveTo(-112, 20);

        ctx.bezierCurveTo(
            -55, -48,
            40, -58,
            108, 18
        );

        ctx.bezierCurveTo(
            42, -3,
            -42, -3,
            -112, 20
        );

        ctx.fill();

        /* Cílios delicados */

        ctx.beginPath();

        ctx.moveTo(58, -16);

        ctx.quadraticCurveTo(
            92, -31, 112, -65
        );

        ctx.quadraticCurveTo(
            104, -22, 77, -5
        );

        ctx.fill();

        /* Bochechas */

        ctx.strokeStyle =
            "rgba(160,72,67,0.35)";

        ctx.lineWidth = 8;
        ctx.lineCap = "round";

        for (let j = -1; j <= 1; j++) {

            ctx.beginPath();

            ctx.moveTo(
                j * 32 - 8, 168
            );

            ctx.lineTo(
                j * 32 + 6, 143
            );

            ctx.stroke();
        }

        ctx.restore();
    }

    /* Sorriso pequeno */

    ctx.strokeStyle = "#915651";
    ctx.lineWidth = 12;
    ctx.lineCap = "round";

    ctx.beginPath();

    ctx.moveTo(455, 755);

    ctx.quadraticCurveTo(
        512, 797, 569, 755
    );

    ctx.stroke();

    /* ===== TEXTURA FACIAL ===== */

    const textura = new THREE.CanvasTexture(
        canvas
    );

    textura.colorSpace =
        THREE.SRGBColorSpace;

    const faceGeo = new THREE.PlaneGeometry(
        1.06, 1.08, 64, 64
    );

    const facePos =
        faceGeo.attributes.position;

    const exp = 2 / P;

    for (let i = 0; i < facePos.count; i++) {

        const x = facePos.getX(i);
        const y = facePos.getY(i) - 0.045;

        const restante = Math.max(
            0,
            1 -
            Math.pow(Math.abs(x / A), exp) -
            Math.pow(Math.abs(y / B), exp)
        );

        const z = C *
            Math.pow(restante, 1 / exp) +
            0.008;

        facePos.setXYZ(i, x, y, z);
    }

    facePos.needsUpdate = true;

    faceGeo.computeVertexNormals();
    faceGeo.computeBoundingSphere();

    const faceMat =
        new THREE.MeshBasicMaterial({
            map: textura,
            transparent: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -1
        });

    const face = adicionar(
        cabeca, faceGeo, faceMat
    );

    face.renderOrder = 3;

    /* Nariz delicado */

    forma(
        cabeca, pele,
        0, -0.12, 0.53,
        0.044, 0.058, 0.038, 0.95
    );

    /* ===== BASE DO CABELO ===== */

    const verticesCabelo = [];
    const indicesCabelo = [];

    const rows = 48;
    const cols = 96;

    for (let i = 0; i <= rows; i++) {

        for (let j = 0; j <= cols; j++) {

            const phi =
                j / cols * Math.PI * 2;

            const frente = Math.max(
                0, Math.cos(phi)
            );

            const limite =
                2.25 -
                1.12 * Math.pow(frente, 2.3);

            const theta =
                0.002 +
                limite * i / rows;

            verticesCabelo.push(

                potencia(
                    Math.sin(theta) * Math.sin(phi),
                    P
                ) * 0.71,

                potencia(
                    Math.cos(theta), P
                ) * 0.79 + 0.025,

                potencia(
                    Math.sin(theta) * Math.cos(phi),
                    P
                ) * 0.59 - 0.015
            );

            if (i < rows && j < cols) {

                const k = i * (cols + 1) + j;

                indicesCabelo.push(
                    k, k + cols + 1, k + 1,
                    k + 1,
                    k + cols + 1,
                    k + cols + 2
                );
            }
        }
    }

    const cabeloGeo = new THREE.BufferGeometry();

    cabeloGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
            verticesCabelo, 3
        )
    );

    cabeloGeo.setIndex(indicesCabelo);
    cabeloGeo.computeVertexNormals();

    const cabeloBase = cabelo.clone();

    cabeloBase.side = THREE.DoubleSide;

    adicionar(
        cabeca, cabeloGeo, cabeloBase
    );

    /* Volume traseiro */

    forma(
        cabeca, cabelo,
        0, -0.53, -0.36,
        0.72, 1.22, 0.35, 0.88
    );

    /* ===== CABELO LONGO ONDULADO ===== */

    for (const lado of [-1, 1]) {

        /* Mechas divididas ao meio */

        mecha(
            cabeca,
            [
                [lado * 0.025, 0.76, 0.14],
                [lado * 0.25, 0.72, 0.43],
                [lado * 0.48, 0.51, 0.51],
                [lado * 0.61, 0.18, 0.41],
                [lado * 0.65, -0.22, 0.29]
            ],
            0.16, 0.11, cabelo
        );

        /* Mechas longas */

        for (let j = 0; j < 5; j++) {

            const offset = j * 0.07;

            mecha(
                cabeca,
                [
                    [
                        lado * (0.17 + offset),
                        0.73 - j * 0.04,
                        0.22 - j * 0.07
                    ],
                    [
                        lado * (0.53 + offset * 0.4),
                        0.49,
                        0.34 - j * 0.09
                    ],
                    [
                        lado * (0.67 + offset * 0.3),
                        0.04,
                        0.30 - j * 0.10
                    ],
                    [
                        lado * (0.59 + offset * 0.3),
                        -0.46,
                        0.36 - j * 0.09
                    ],
                    [
                        lado * (0.72 + offset * 0.3),
                        -0.98,
                        0.43 - j * 0.08
                    ],
                    [
                        lado * (0.59 + offset * 0.2),
                        -1.58 + j * 0.035,
                        0.46 - j * 0.08
                    ]
                ],
                0.12,
                0.12,
                cabelo
            );
        }

        /* Detalhes finos do cabelo */

        for (let j = 0; j < 4; j++) {

            const d = j * 0.035;

            mecha(
                cabeca,
                [
                    [
                        lado * (0.10 + d),
                        0.75,
                        0.28
                    ],
                    [
                        lado * (0.34 + d),
                        0.68,
                        0.49
                    ],
                    [
                        lado * (0.50 + d),
                        0.45,
                        0.56
                    ],
                    [
                        lado * (0.60 + d),
                        0.08,
                        0.46
                    ],
                    [
                        lado * (0.63 + d),
                        -0.18,
                        0.40
                    ]
                ],
                0.013,
                0.011,
                cabeloClaro
            );

            mecha(
                cabeca,
                [
                    [
                        lado * (0.60 + d),
                        -0.15,
                        0.42
                    ],
                    [
                        lado * (0.57 + d),
                        -0.51,
                        0.47
                    ],
                    [
                        lado * (0.66 + d),
                        -0.97,
                        0.53
                    ],
                    [
                        lado * (0.57 + d),
                        -1.43,
                        0.52
                    ]
                ],
                0.012,
                0.010,
                cabeloClaro
            );
        }
    }

    /* ===== MOVIMENTO DO MOUSE ===== */

    const mouse = {
        x: 0,
        y: 0
    };

    window.addEventListener(
        "pointermove",
        evento => {

            mouse.x =
                evento.clientX /
                window.innerWidth * 2 - 1;

            mouse.y =
                1 - evento.clientY /
                window.innerHeight * 2;
        }
    );

    document.addEventListener(
        "pointerleave",
        () => {

            mouse.x = 0;
            mouse.y = 0;
        }
    );

    const reduzirMovimento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* ===== ENQUADRAMENTO AUTOMÁTICO ===== */

    function resize() {

        const w = container.clientWidth;
        const h = container.clientHeight;

        if (!w || !h) return;

        const aspect = w / h;

        const vertical = Math.max(
            3.9,
            2.7 / aspect
        );

        camera.left =
            -vertical * aspect / 2;

        camera.right =
            vertical * aspect / 2;

        camera.top =
            vertical / 2;

        camera.bottom =
            -vertical / 2;

        camera.position.set(0, 0.65, 9);

        camera.lookAt(0, 0.65, 0);

        camera.updateProjectionMatrix();

        renderer.setSize(w, h);
    }

    new ResizeObserver(resize)
        .observe(container);

    resize();

    /* ===== EXIBIÇÃO ===== */

    Object.assign(
        renderer.domElement.style,
        {
            position: "absolute",
            inset: "0",
            display: "block",
            zIndex: "3"
        }
    );

    renderer.domElement.setAttribute(
        "role", "img"
    );

    renderer.domElement.setAttribute(
        "aria-label",
        "Avatar cartoon com cabelo longo ondulado, olhos fechados e moletom preto"
    );

    container.querySelectorAll(
        ".avatar-placeholder, img"
    ).forEach(el => {
        el.hidden = true;
    });

    container.appendChild(
        renderer.domElement
    );

    /* ===== ANIMAÇÕES ===== */

    const clock = new THREE.Clock();

    let visivel = true;

    new IntersectionObserver(
        entradas => {

            visivel =
                entradas[0].isIntersecting;
        }
    ).observe(container);

    function animar() {

        requestAnimationFrame(animar);

        if (!visivel) return;

        const tempo =
            clock.getElapsedTime();

        const reduzir =
            reduzirMovimento.matches;

        /* Movimento suave da cabeça */

        pivot.rotation.y =
            THREE.MathUtils.lerp(
                pivot.rotation.y,
                reduzir ? 0 : mouse.x * 0.23,
                0.055
            );

        pivot.rotation.x =
            THREE.MathUtils.lerp(
                pivot.rotation.x,
                reduzir ? 0 : -mouse.y * 0.08,
                0.055
            );

        pivot.rotation.z =
            THREE.MathUtils.lerp(
                pivot.rotation.z,
                reduzir ? 0 : -mouse.x * 0.04,
                0.05
            );

        /* Respiração */

        avatar.position.y = reduzir
            ? 0
            : Math.sin(tempo * 1.4) * 0.018;

        corpo.scale.y = reduzir
            ? 1
            : 1 + Math.sin(tempo * 1.4) * 0.008;

        /* Movimento dos braços */

        bracos.forEach((braco, i) => {

            const lado = i === 0 ? -1 : 1;

            braco.rotation.z = lado * (
                0.30 +
                (
                    reduzir
                        ? 0
                        : Math.sin(tempo * 1.4) * 0.012
                )
            );
        });

        /* Câmera acompanha suavemente a rolagem */

        const scroll = Math.min(
            window.scrollY /
            Math.max(window.innerHeight, 1),
            1
        );

        camera.position.x =
            THREE.MathUtils.lerp(
                camera.position.x,
                reduzir ? 0 : scroll * 0.25,
                0.04
            );

        camera.lookAt(0, 0.65, 0);

        renderer.render(scene, camera);
    }

    animar();
}