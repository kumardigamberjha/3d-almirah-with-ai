(function (global) {
  'use strict';

  const INCH = 0.0254; // 1 inch in meters

  const SIZES = {
    compact: { id: 'compact', name: 'Compact 72"', H: 72, W: 32, D: 18, dimsText: '72" H × 32" W × 18" D', basePrice: 15800, weightKg: 54 },
    standard: { id: 'standard', name: 'Standard 78"', H: 78, W: 36, D: 19, dimsText: '78" H × 36" W × 19" D', basePrice: 18500, weightKg: 64 },
    grand: { id: 'grand', name: 'Grand King 78"', H: 78, W: 42, D: 21, dimsText: '78" H × 42" W × 21" D', basePrice: 22900, weightKg: 76 }
  };

  const DOOR_FINISHES = {
    maroon: { id: 'maroon', name: 'Royal Maroon', hex: '#522429', preview: 'linear-gradient(135deg,#662d33,#3e1a1e)', wood: false, priceDelta: 0 },
    walnut: { id: 'walnut', name: 'Walnut Brown', hex: '#5b3826', preview: 'linear-gradient(135deg,#734a34,#442a1c)', wood: false, priceDelta: 400 },
    navy: { id: 'navy', name: 'Midnight Navy', hex: '#1e324d', preview: 'linear-gradient(135deg,#2a4363,#152336)', wood: false, priceDelta: 400 },
    emerald: { id: 'emerald', name: 'Emerald Sage', hex: '#234a3f', preview: 'linear-gradient(135deg,#305c50,#183029)', wood: false, priceDelta: 600 },
    charcoal: { id: 'charcoal', name: 'Matte Graphite', hex: '#2e343d', preview: 'linear-gradient(135deg,#3a414c,#1e2229)', wood: false, priceDelta: 500 },
    teak: { id: 'teak', name: 'Teak Woodgrain', hex: '#7c4d2b', preview: 'repeating-linear-gradient(90deg,#8b5732 0 4px,#6b3f20 4px 8px)', wood: true, priceDelta: 1400 }
  };

  const BODY_COLORS = {
    grey: { id: 'grey', name: 'Pearl Grey', hex: '#bcc2c9', interiorHex: '#c8ced5' },
    ivory: { id: 'ivory', name: 'Warm Ivory', hex: '#ded7c8', interiorHex: '#e7e1d4' },
    champagne: { id: 'champagne', name: 'Champagne Mist', hex: '#cbc1af', interiorHex: '#d7cebe' },
    slate: { id: 'slate', name: 'Steel Slate', hex: '#4b5563', interiorHex: '#636e7e' }
  };

  const MATERIALS = {
    powder: { id: 'powder', name: 'Powder-Coated Matte', desc: 'Scratch-resistant textured steel', roughness: 0.56, metalness: 0.25, priceDelta: 0 },
    satin: { id: 'satin', name: 'Satin Gloss Enamel', desc: 'Smooth easy-wipe sheen', roughness: 0.30, metalness: 0.32, priceDelta: 700 },
    brushed: { id: 'brushed', name: 'Brushed Metallic', desc: 'Architectural steel grain', roughness: 0.36, metalness: 0.68, priceDelta: 1200 }
  };

  const MIRROR_OPTIONS = {
    wavy: { id: 'wavy', name: 'Wavy Designer', desc: 'Scalloped full-length glass', priceDelta: 0 },
    rect: { id: 'rect', name: 'Classic Rectangle', desc: 'Full-length beveled glass', priceDelta: 0 },
    none: { id: 'none', name: 'Solid Steel', desc: 'Full metal door, no mirror', priceDelta: -900 }
  };

  const PARTS_CATALOG = [
    {
      id: 'cabinet_body',
      name: 'CRCA Steel Cabinet Shell',
      subtitle: 'Cold-Rolled Steel Unibody',
      material: '20/22 Gauge Cold-Rolled Steel',
      capacity: 'Welded unibody frame, zero rattling',
      desc: 'Precision-folded anti-rust powder-coated CRCA steel body with rolled front flange frame and upper/lower partition decks.',
      camera: { pos: [1.35, 1.15, 2.25], target: [0, 0.98, 0] },
      requires: { doorOpen: 0 },
      explode: [0, 0, -0.22]
    },
    {
      id: 'left_door',
      name: 'Left Steel Door & Utility Racks',
      subtitle: 'Interior Utility Pockets & Hooks',
      material: 'Reinforced Double-Fold Steel',
      capacity: '2 inner racks + 2 top hooks',
      desc: 'Soundless hinged steel door featuring two welded interior utility pockets for daily essentials and twin hanging hooks.',
      camera: { pos: [-1.15, 1.05, 1.95], target: [-0.28, 1.0, 0.25] },
      requires: { doorOpen: 0.92 },
      explode: [-0.36, 0, 0.28]
    },
    {
      id: 'mirror',
      name: 'Wavy Designer Dressing Mirror',
      subtitle: 'Full-Length Scalloped Mirror',
      material: '4mm Distortion-Free Silvered Glass',
      capacity: '4 chrome safety stud mounts',
      desc: 'Full-length dressing mirror with signature scalloped right edge, mounted securely on the left door with 4 stainless studs.',
      camera: { pos: [-0.45, 1.18, 1.55], target: [-0.22, 1.15, 0.24] },
      requires: { doorOpen: 0 },
      explode: [-0.46, 0, 0.48]
    },
    {
      id: 'right_door',
      name: 'Right Steel Access Door',
      subtitle: 'Powder-Coated Steel Door',
      material: 'Powder-Coated CRCA Steel',
      capacity: '3 concealed silent hinges',
      desc: 'Primary right access door engineered with silent hinge pivots and reinforced inner channels housing the 3-way lock rods.',
      camera: { pos: [0.95, 1.08, 1.85], target: [0.22, 1.0, 0.15] },
      requires: { doorOpen: 0.2 },
      explode: [0.36, 0, 0.28]
    },
    {
      id: 'lock_mechanism',
      name: '3-Way Heavy-Duty Locking System',
      subtitle: '3-Point Shoot-Bolt & Lever Handle',
      material: 'Hardened Steel Rods + Chrome Handle',
      capacity: 'Top, Center & Bottom 3-point lock',
      desc: 'Ergonomic chrome lever handle coupled with a central lock box and dual vertical shoot-bolt steel rods locking into top & bottom frames.',
      camera: { pos: [0.35, 1.02, 1.15], target: [0.36, 1.0, 0.35] },
      requires: { doorOpen: 0.88 },
      explode: [0.46, 0, 0.44]
    },
    {
      id: 'locker',
      name: 'Built-In Security Safe Locker',
      subtitle: 'Independent Inner Vault Chamber',
      material: 'Heavy-Gauge Reinforced Steel',
      capacity: 'Independent key / digital lock',
      desc: 'Dedicated inner safe compartment with thick-walled steel casing and independent lockable door for jewellery, cash, and documents.',
      camera: { pos: [-0.35, 1.24, 1.18], target: [-0.21, 1.19, 0.08] },
      requires: { doorOpen: 1.0, lockerOpen: 0.95 },
      explode: [-0.14, 0.12, 0.34]
    },
    {
      id: 'drawer',
      name: 'Lockable Pull-Out Utility Drawer',
      subtitle: 'Smooth-Glide Lockable Drawer',
      material: 'CRCA Steel + Smooth Slide Channels',
      capacity: 'Up to 15 kg load, separate lock',
      desc: 'Full-extension smooth-gliding utility drawer below the hanging bay with recessed pull grip and dedicated cylinder lock.',
      camera: { pos: [0.36, 1.18, 1.22], target: [0.20, 1.15, 0.16] },
      requires: { doorOpen: 1.0, drawerOpen: 0.92 },
      explode: [0.16, 0.04, 0.44]
    },
    {
      id: 'hanging_bay',
      name: 'Stainless Steel Hanging Wardrobe',
      subtitle: 'Chrome Coat & Garment Rod Bay',
      material: 'Chromed SS 202 Hanging Rod',
      capacity: 'Up to 18 hangers (25 kg)',
      desc: 'Tall unobstructed top-right wardrobe bay equipped with a thick chrome-plated steel rod for shirts, coats, dresses, and sarees.',
      camera: { pos: [0.32, 1.56, 1.38], target: [0.20, 1.52, 0.0] },
      requires: { doorOpen: 1.0 },
      explode: [0.15, 0.18, 0.18]
    },
    {
      id: 'upper_shelves',
      name: 'Upper Compact Linen Shelves',
      subtitle: 'Dual Upper Linen Cubbies',
      material: 'Folded Steel Decking',
      capacity: '25 kg per shelf',
      desc: 'Dual upper-left compartments ideal for neatly stacked linens, bedsheets, towels, and seasonal folded garments.',
      camera: { pos: [-0.34, 1.58, 1.32], target: [-0.20, 1.56, 0.0] },
      requires: { doorOpen: 1.0 },
      explode: [-0.15, 0.22, 0.16]
    },
    {
      id: 'lower_shelves',
      name: 'Adjustable Full-Width Steel Shelves',
      subtitle: '3 Adjustable Tiers + Slotted Rails',
      material: 'Rib-Reinforced Steel + Slotted Rails',
      capacity: '40 kg per full-width shelf',
      desc: 'Wide lower shelves mounted on vertical perforated steel adjustment rails—reposition shelf heights in seconds without tools.',
      camera: { pos: [0.12, 0.65, 1.48], target: [0, 0.58, 0.0] },
      requires: { doorOpen: 1.0 },
      explode: [0, -0.05, 0.26]
    },
    {
      id: 'legs',
      name: 'Elevated Skid Plinth Legs',
      subtitle: 'Anti-Moisture Elevated Skid Legs',
      material: 'Fluted Channel Steel + Nylon Pads',
      capacity: '5.5" floor clearance for cleaning',
      desc: 'Fluted steel box-channel skid legs raising the cabinet 5.5 inches off the floor to prevent dampness and allow easy sweeping.',
      camera: { pos: [0.92, 0.24, 1.25], target: [0, 0.12, 0] },
      requires: { doorOpen: 0 },
      explode: [0, -0.22, 0]
    }
  ];

  // Procedural textures (zero external asset dependency)
  function createPowderBumpTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(128, 128);
    for (let i = 0; i < imgData.data.length; i += 4) {
      const v = 115 + Math.floor(Math.random() * 28);
      imgData.data[i] = v;
      imgData.data[i + 1] = v;
      imgData.data[i + 2] = v;
      imgData.data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 8);
    return tex;
  }

  function createBrushedTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const lum = 108 + Math.floor(Math.random() * 38);
      ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
      ctx.fillRect(0, y, 256, 1);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 6);
    return tex;
  }

  function createWoodGrainTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#7e4d2a';
    ctx.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 160; i++) {
      const x = Math.random() * 256;
      const w = 1 + Math.random() * 3.5;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(48, 25, 11, 0.24)' : 'rgba(165, 110, 62, 0.16)';
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + (Math.random() - 0.5) * 14, 170, x + (Math.random() - 0.5) * 14, 340, x, 512);
      ctx.lineTo(x + w, 512);
      ctx.lineTo(x + w, 0);
      ctx.closePath();
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createStudioEnvironment(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x1f2532);

    const addPanel = (w, h, color, intensity, pos, lookAt) => {
      const geo = new THREE.PlaneGeometry(w, h);
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
      envScene.add(mesh);
    };

    addPanel(10, 6, 0xffffff, 2.2, [0, 6, 4], [0, 1, 0]);
    addPanel(6, 8, 0xe8f1ff, 1.8, [-6, 2.5, 4], [0, 1, 0]);
    addPanel(6, 8, 0xfff0dd, 1.6, [6, 2.5, 3], [0, 1, 0]);
    addPanel(8, 5, 0x8fb8ff, 1.0, [0, 2, -6], [0, 1, 0]);

    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  class AlmirahScene {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.cb = callbacks || {};

      this.config = {
        size: 'standard',
        doorFinish: 'maroon',
        bodyColor: 'grey',
        material: 'powder',
        mirror: 'wavy',
        showItems: true,
        ledStrip: false,
        extraShelf: false,
        digitalLocker: false
      };

      this.animState = {
        doorTarget: 0,
        doorCurrent: 0,
        lockerTarget: 0,
        lockerCurrent: 0,
        drawerTarget: 0,
        drawerCurrent: 0,
        lockTarget: 1, // 1 = locked, 0 = unlocked
        lockCurrent: 1,
        shelfTarget: 0, // -1 low, 0 mid, +1 high
        shelfCurrent: 0,
        explodeTarget: 0,
        explodeCurrent: 0,
        autoRotate: false
      };

      this.selectedPartId = null;
      this.hoveredPartId = null;
      this.partGroups = {};
      this.partAnchors = {};
      this.partBasePos = {};
      this.assemblyState = {
        activeStep: 0, // 0 = normal view, 1..6 = IKEA assembly steps
        partSlideCurrent: {},
        partSlideTarget: {},
        ghostedParts: new Set()
      };
      this.meshToPart = new Map();
      this.clock = new THREE.Clock();
      this.cameraAnim = null;
      this.demoTimers = [];

      this._initThree();
      this._initTextures();
      this.rebuildAlmirah();
      this._bindEvents();
      this._animate();
    }

    _initThree() {
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.08;
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      this.scene = new THREE.Scene();
      this.scene.environment = createStudioEnvironment(this.renderer);

      this.camera = new THREE.PerspectiveCamera(38, 1, 0.08, 30);
      this.camera.position.set(1.48, 1.15, 3.35);

      this.controls = new THREE.OrbitControls(this.camera, this.canvas);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.065;
      this.controls.target.set(0, 0.96, 0);
      this.controls.minDistance = 0.85;
      this.controls.maxDistance = 5.5;
      this.controls.maxPolarAngle = Math.PI * 0.495;
      this.controls.autoRotateSpeed = 1.4;

      // Studio Lighting
      const hemi = new THREE.HemisphereLight(0xf6f9ff, 0x262a35, 0.65);
      this.scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.35);
      keyLight.position.set(2.4, 3.8, 3.2);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 10;
      const d = 1.6;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d + 0.6;
      keyLight.shadow.camera.bottom = -d + 0.6;
      keyLight.shadow.bias = -0.0005;
      this.scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xd9e8ff, 0.65);
      fillLight.position.set(-2.5, 2.0, 2.2);
      this.scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0xffffff, 0.55);
      rimLight.position.set(0.2, 2.8, -3.0);
      this.scene.add(rimLight);

      // Interior cabinet bounce light (lights up inside shelves when open)
      this.interiorLight = new THREE.PointLight(0xfff3e0, 0.45, 2.2);
      this.interiorLight.position.set(0, 1.55, 0.45);
      this.scene.add(this.interiorLight);

      // Studio Floor Shadow Receiver + subtle turntable ring
      const floorGeo = new THREE.CircleGeometry(2.6, 64);
      const floorMat = new THREE.ShadowMaterial({ opacity: 0.42 });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      this.scene.add(floor);

      const ringGeo = new THREE.RingGeometry(0.76, 0.775, 72);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xe09f3e, transparent: true, opacity: 0.22, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.002;
      this.scene.add(ring);

      this.rootGroup = new THREE.Group();
      this.scene.add(this.rootGroup);

      this.raycaster = new THREE.Raycaster();
      this.pointer = new THREE.Vector2();
      this._resize();
    }

    _initTextures() {
      this.powderBump = createPowderBumpTexture();
      this.brushedMap = createBrushedTexture();
      this.woodTex = createWoodGrainTexture();

      this.matChrome = new THREE.MeshStandardMaterial({
        color: 0xe8edf3,
        metalness: 0.92,
        roughness: 0.14
      });

      this.matDarkMetal = new THREE.MeshStandardMaterial({
        color: 0x262b33,
        metalness: 0.6,
        roughness: 0.4
      });

      this.matMirror = new THREE.MeshStandardMaterial({
        color: 0xeaf1f7,
        metalness: 0.98,
        roughness: 0.04,
        envMapIntensity: 1.5
      });

      this.matStud = new THREE.MeshStandardMaterial({
        color: 0xf6f7f9,
        metalness: 0.35,
        roughness: 0.2
      });

      this.matOrangeTag = new THREE.MeshStandardMaterial({
        color: 0xd9532f,
        roughness: 0.45,
        metalness: 0.1
      });
    }

    _makeDoorMaterial() {
      const fin = DOOR_FINISHES[this.config.doorFinish];
      const matDef = MATERIALS[this.config.material];
      const col = fin.wood ? new THREE.Color(0xffffff) : new THREE.Color(fin.hex).convertSRGBToLinear();
      const params = {
        color: col,
        roughness: matDef.roughness,
        metalness: matDef.metalness,
        envMapIntensity: 0.45,
        bumpMap: this.config.material === 'brushed' ? this.brushedMap : this.powderBump,
        bumpScale: this.config.material === 'satin' ? 0.0005 : 0.0014
      };
      if (fin.wood) {
        params.map = this.woodTex;
        params.roughness = 0.44;
        params.metalness = 0.15;
      }
      return new THREE.MeshStandardMaterial(params);
    }

    _makeBodyMaterial(isInterior) {
      const body = BODY_COLORS[this.config.bodyColor];
      const matDef = MATERIALS[this.config.material];
      return new THREE.MeshStandardMaterial({
        color: new THREE.Color(isInterior ? body.interiorHex : body.hex).convertSRGBToLinear(),
        roughness: Math.min(0.68, matDef.roughness + 0.05),
        metalness: matDef.metalness * 0.75,
        envMapIntensity: 0.42,
        bumpMap: this.powderBump,
        bumpScale: 0.0012
      });
    }

    _registerPart(partId, group, anchorVec3, explodeVec3) {
      this.partGroups[partId] = group;
      this.partAnchors[partId] = anchorVec3;
      this.partBasePos[partId] = group.position.clone();
      group.userData.partId = partId;
      group.userData.explodeVec = new THREE.Vector3(explodeVec3[0], explodeVec3[1], explodeVec3[2]);

      group.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
          // Clone material per-mesh if needed for isolated emissive highlight
          if (obj.material && !obj.userData.sharedMat) {
            obj.material = obj.material.clone();
            obj.userData.baseEmissive = obj.material.emissive ? obj.material.emissive.clone() : new THREE.Color(0x000000);
            obj.userData.origTransparent = obj.material.transparent;
            obj.userData.origOpacity = obj.material.opacity;
          }
          this.meshToPart.set(obj, partId);
        }
      });
    }

    _clearGroup(group) {
      while (group.children.length) {
        const c = group.children.pop();
        c.traverse((n) => {
          if (n.geometry) n.geometry.dispose();
        });
      }
    }

    rebuildAlmirah() {
      this._clearGroup(this.rootGroup);
      this.partGroups = {};
      this.partAnchors = {};
      this.partBasePos = {};
      this.meshToPart.clear();

      const sz = SIZES[this.config.size];
      const W = sz.W * INCH;
      const H = sz.H * INCH;
      const D = sz.D * INCH;
      const legH = 5.5 * INCH;
      const cabH = H - legH;
      const wall = 0.75 * INCH;
      const frameW = 1.05 * INCH;

      this.dims = { W, H, D, legH, cabH, wall, frameW };

      const matBody = this._makeBodyMaterial(false);
      const matInterior = this._makeBodyMaterial(true);
      const matDoor = this._makeDoorMaterial();

      const addBox = (parent, w, h, d, x, y, z, mat) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        mesh.position.set(x, y, z);
        parent.add(mesh);
        return mesh;
      };

      // 1. PLINTH SKID LEGS (`legs`)
      const legsGroup = new THREE.Group();
      const legInsetX = 1.6 * INCH;
      const legWidth = 3.2 * INCH;
      const legDepth = D - 2.2 * INCH;
      [-1, 1].forEach((side) => {
        const lx = side * (W / 2 - legInsetX - legWidth / 2);
        // Main skid block
        addBox(legsGroup, legWidth, legH - 0.008, legDepth, lx, legH / 2 + 0.004, -0.3 * INCH, matBody);
        // 3 front vertical ribs matching reference image
        for (let r = -1; r <= 1; r++) {
          addBox(legsGroup, 0.55 * INCH, legH - 0.012, 0.35 * INCH, lx + r * 0.9 * INCH, legH / 2 + 0.004, legDepth / 2 - 0.25 * INCH, matBody);
        }
        // Nylon leveling feet front & back
        [-1, 1].forEach((zSide) => {
          const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.01, 16), this.matDarkMetal);
          pad.position.set(lx, 0.005, zSide * (legDepth / 2 - 0.03) - 0.3 * INCH);
          legsGroup.add(pad);
        });
      });
      this.rootGroup.add(legsGroup);
      this._registerPart('legs', legsGroup, new THREE.Vector3(W * 0.36, legH * 0.6, D * 0.4), PARTS_CATALOG.find(p => p.id === 'legs').explode);

      // 2. CABINET BODY (`cabinet_body`)
      const bodyGroup = new THREE.Group();
      const cabCenterY = legH + cabH / 2;
      // Left, Right, Top, Bottom, Back panels
      addBox(bodyGroup, wall, cabH, D, -W / 2 + wall / 2, cabCenterY, 0, matBody);
      addBox(bodyGroup, wall, cabH, D, W / 2 - wall / 2, cabCenterY, 0, matBody);
      addBox(bodyGroup, W, wall, D, 0, H - wall / 2, 0, matBody);
      addBox(bodyGroup, W, wall, D, 0, legH + wall / 2, 0, matBody);
      addBox(bodyGroup, W - wall * 2, cabH - wall * 2, 0.45 * INCH, 0, cabCenterY, -D / 2 + 0.225 * INCH, matInterior);

      // Front rolled frame flange
      const frontZ = D / 2 - 0.3 * INCH;
      addBox(bodyGroup, frameW, cabH, 0.6 * INCH, -W / 2 + frameW / 2, cabCenterY, frontZ, matBody);
      addBox(bodyGroup, frameW, cabH, 0.6 * INCH, W / 2 - frameW / 2, cabCenterY, frontZ, matBody);
      addBox(bodyGroup, W, frameW, 0.6 * INCH, 0, H - frameW / 2, frontZ, matBody);
      addBox(bodyGroup, W, frameW, 0.6 * INCH, 0, legH + frameW / 2, frontZ, matBody);

      // Mid-level full-width divider deck (52% up interior)
      const innerW = W - wall * 2;
      const innerH = cabH - wall * 2;
      const innerD = D - 1.2 * INCH;
      const midY = legH + wall + innerH * 0.51;
      addBox(bodyGroup, innerW, 0.65 * INCH, innerD, 0, midY, -0.2 * INCH, matInterior);

      // Upper vertical center partition (slightly left of center: 46% / 54% split like photo)
      const upperH = (H - wall) - (midY + 0.32 * INCH);
      const splitX = -innerW * 0.04;
      addBox(bodyGroup, 0.65 * INCH, upperH, innerD, splitX, midY + 0.32 * INCH + upperH / 2, -0.2 * INCH, matInterior);

      // Optional Interior Motion LED Strip
      if (this.config.ledStrip) {
        const ledMat = new THREE.MeshBasicMaterial({ color: 0xffe4b5 });
        const ledBar = new THREE.Mesh(new THREE.BoxGeometry(innerW * 0.86, 0.012, 0.018), ledMat);
        ledBar.position.set(0, H - wall - 0.012, D / 2 - 0.05);
        bodyGroup.add(ledBar);
      }

      // Optional Rear Wall-Anchor Bracket (for Installation Step 5)
      this.wallBracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.04), this.matChrome);
      this.wallBracket.position.set(0, H - 0.012, -D / 2 - 0.015);
      bodyGroup.add(this.wallBracket);

      this.rootGroup.add(bodyGroup);
      this._registerPart('cabinet_body', bodyGroup, new THREE.Vector3(-W / 2, cabCenterY + 0.2, 0), PARTS_CATALOG.find(p => p.id === 'cabinet_body').explode);

      // Bay dimensions
      const leftBayLeft = -W / 2 + wall;
      const leftBayRight = splitX - 0.325 * INCH;
      const leftBayW = leftBayRight - leftBayLeft;
      const leftBayCX = (leftBayLeft + leftBayRight) / 2;

      const rightBayLeft = splitX + 0.325 * INCH;
      const rightBayRight = W / 2 - wall;
      const rightBayW = rightBayRight - rightBayLeft;
      const rightBayCX = (rightBayLeft + rightBayRight) / 2;

      // 3. BUILT-IN LOCKER / TIJORI (`locker`) - Bottom of Top Left Bay
      const lockerGroup = new THREE.Group();
      const lockerH = 10.6 * INCH;
      const lockerY = midY + 0.325 * INCH + lockerH / 2;
      const lockerD = innerD - 0.5 * INCH;
      const lockerZ = -0.25 * INCH;
      // Locker top, right, back, bottom reinforcement
      addBox(lockerGroup, leftBayW, 0.65 * INCH, lockerD, leftBayCX, lockerY + lockerH / 2 - 0.32 * INCH, lockerZ, matInterior);
      addBox(lockerGroup, 0.5 * INCH, lockerH, lockerD, leftBayLeft + 0.25 * INCH, lockerY, lockerZ, matInterior);
      addBox(lockerGroup, 0.5 * INCH, lockerH, lockerD, leftBayRight - 0.25 * INCH, lockerY, lockerZ, matInterior);

      // Hinged Locker Door
      this.lockerDoorPivot = new THREE.Group();
      this.lockerDoorPivot.position.set(leftBayLeft + 0.25 * INCH, lockerY, lockerZ + lockerD / 2 - 0.01);
      const lDoorW = leftBayW - 0.5 * INCH;
      const lDoorH = lockerH - 0.7 * INCH;
      const lDoorMesh = addBox(this.lockerDoorPivot, lDoorW, lDoorH, 0.55 * INCH, lDoorW / 2, 0, 0, matInterior);
      lDoorMesh.castShadow = true;

      if (this.config.digitalLocker) {
        // Digital keypad upgrade
        const padBox = addBox(this.lockerDoorPivot, 0.095, 0.068, 0.018, lDoorW * 0.58, 0, 0.016, this.matDarkMetal);
        padBox.castShadow = false;
        const ledDot = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.014, 0.004), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        ledDot.position.set(lDoorW * 0.58, 0.016, 0.026);
        this.lockerDoorPivot.add(ledDot);
      } else {
        // Chrome oval escutcheon + T-handle + key (matching 71TOty1EBUL)
        const oval = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.008, 20), this.matChrome);
        oval.rotation.x = Math.PI / 2;
        oval.scale.set(1.2, 1, 0.75);
        oval.position.set(lDoorW * 0.42, 0, 0.011);
        this.lockerDoorPivot.add(oval);

        const tHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.016, 16), this.matChrome);
        tHandle.rotation.x = Math.PI / 2;
        tHandle.position.set(lDoorW * 0.68, 0, 0.013);
        this.lockerDoorPivot.add(tHandle);

        const keyStem = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.042, 0.005), this.matChrome);
        keyStem.position.set(lDoorW * 0.68, -0.02, 0.024);
        this.lockerDoorPivot.add(keyStem);
      }
      lockerGroup.add(this.lockerDoorPivot);
      this.rootGroup.add(lockerGroup);
      this._registerPart('locker', lockerGroup, new THREE.Vector3(leftBayCX, lockerY, lockerZ + lockerD / 2), PARTS_CATALOG.find(p => p.id === 'locker').explode);

      // 4. UPPER COMPACT SHELVES (`upper_shelves`) - Above Locker in Top Left Bay
      const upShelfGroup = new THREE.Group();
      const upAreaBottom = lockerY + lockerH / 2;
      const upAreaTop = H - wall;
      const upShelfY = upAreaBottom + (upAreaTop - upAreaBottom) * 0.46;
      addBox(upShelfGroup, leftBayW, 0.55 * INCH, innerD, leftBayCX, upShelfY, -0.2 * INCH, matInterior);
      // Thin top rod matching reference
      const topLeftRod = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, leftBayW - 0.02, 12), this.matChrome);
      topLeftRod.rotation.z = Math.PI / 2;
      topLeftRod.position.set(leftBayCX, upAreaTop - 0.045, 0.02);
      upShelfGroup.add(topLeftRod);

      if (this.config.showItems) {
        this._addFoldedClothStack(upShelfGroup, leftBayCX, upShelfY + 0.01, 0.02, [0x4c287a, 0x137a63, 0x1e5aa8, 0xc22b38], leftBayW * 0.65);
        this._addFoldedClothStack(upShelfGroup, leftBayCX, upAreaBottom + 0.01, 0.02, [0xdca2a8, 0xf2d9d0], leftBayW * 0.62);
      }
      this.rootGroup.add(upShelfGroup);
      this._registerPart('upper_shelves', upShelfGroup, new THREE.Vector3(leftBayCX, upShelfY + 0.12, 0.05), PARTS_CATALOG.find(p => p.id === 'upper_shelves').explode);

      // 5. LOCKABLE PULL-OUT DRAWER (`drawer`) - Bottom of Top Right Bay
      const drawerOuterGroup = new THREE.Group();
      const drawerH = 6.8 * INCH;
      const drawerY = midY + 0.325 * INCH + drawerH / 2;
      const drawerD = innerD - 0.8 * INCH;

      // Top cover shelf above drawer
      addBox(drawerOuterGroup, rightBayW, 0.55 * INCH, innerD, rightBayCX, drawerY + drawerH / 2 + 0.35 * INCH, -0.2 * INCH, matInterior);
      // Side slide rails
      addBox(drawerOuterGroup, 0.3 * INCH, 0.7 * INCH, drawerD, rightBayLeft + 0.2 * INCH, drawerY, -0.2 * INCH, this.matDarkMetal);
      addBox(drawerOuterGroup, 0.3 * INCH, 0.7 * INCH, drawerD, rightBayRight - 0.2 * INCH, drawerY, -0.2 * INCH, this.matDarkMetal);

      this.drawerSlideGroup = new THREE.Group();
      const dw = rightBayW - 0.7 * INCH;
      // Drawer box sides/bottom/front
      addBox(this.drawerSlideGroup, dw, 0.4 * INCH, drawerD, rightBayCX, drawerY - drawerH / 2 + 0.25 * INCH, -0.2 * INCH, matInterior);
      addBox(this.drawerSlideGroup, 0.35 * INCH, drawerH - 0.4 * INCH, drawerD, rightBayLeft + 0.55 * INCH, drawerY, -0.2 * INCH, matInterior);
      addBox(this.drawerSlideGroup, 0.35 * INCH, drawerH - 0.4 * INCH, drawerD, rightBayRight - 0.55 * INCH, drawerY, -0.2 * INCH, matInterior);
      addBox(this.drawerSlideGroup, dw, drawerH - 0.4 * INCH, 0.35 * INCH, rightBayCX, drawerY, -0.2 * INCH - drawerD / 2, matInterior);
      // Drawer front face
      const dfZ = -0.2 * INCH + drawerD / 2;
      addBox(this.drawerSlideGroup, rightBayW - 0.3 * INCH, drawerH - 0.2 * INCH, 0.55 * INCH, rightBayCX, drawerY, dfZ, matInterior);
      // Recessed pull handle
      addBox(this.drawerSlideGroup, 0.11, 0.044, 0.012, rightBayCX + 0.02, drawerY, dfZ + 0.008, this.matChrome);
      addBox(this.drawerSlideGroup, 0.088, 0.026, 0.014, rightBayCX + 0.02, drawerY, dfZ + 0.009, this.matDarkMetal);
      // Round key lock cylinder on left of drawer
      const dLock = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.012, 16), this.matChrome);
      dLock.rotation.x = Math.PI / 2;
      dLock.position.set(rightBayLeft + 0.045, drawerY - 0.015, dfZ + 0.009);
      this.drawerSlideGroup.add(dLock);

      drawerOuterGroup.add(this.drawerSlideGroup);
      this.rootGroup.add(drawerOuterGroup);
      this._registerPart('drawer', drawerOuterGroup, new THREE.Vector3(rightBayCX, drawerY, dfZ + 0.06), PARTS_CATALOG.find(p => p.id === 'drawer').explode);

      // 6. HANGING WARDROBE BAY (`hanging_bay`) - Above Drawer in Top Right Bay
      const hangGroup = new THREE.Group();
      const rodY = upAreaTop - 0.065;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, rightBayW - 0.015, 20), this.matChrome);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(rightBayCX, rodY, 0.01);
      hangGroup.add(rod);

      // Rod mounting flanges
      [-1, 1].forEach((s) => {
        const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 16), this.matChrome);
        fl.rotation.z = Math.PI / 2;
        fl.position.set(rightBayCX + s * (rightBayW / 2 - 0.01), rodY, 0.01);
        hangGroup.add(fl);
      });

      if (this.config.showItems) {
        this._addHangingGarments(hangGroup, rightBayCX, rodY, rightBayW, rodY - (drawerY + drawerH / 2 + 0.03));
      }
      this.rootGroup.add(hangGroup);
      this._registerPart('hanging_bay', hangGroup, new THREE.Vector3(rightBayCX, rodY - 0.14, 0.02), PARTS_CATALOG.find(p => p.id === 'hanging_bay').explode);

      // 7. ADJUSTABLE LOWER SHELVES (`lower_shelves`)
      const lowShelfGroup = new THREE.Group();
      const lowFloorY = legH + wall;
      const lowCeilY = midY - 0.325 * INCH;
      const lowSpan = lowCeilY - lowFloorY;

      // 4 Vertical Perforated Adjustment Rails
      const railXs = [-W / 2 + wall + 0.015, W / 2 - wall - 0.015];
      const railZs = [-D / 2 + 0.06, D / 2 - 0.11];
      railXs.forEach((rx) => {
        railZs.forEach((rz) => {
          addBox(lowShelfGroup, 0.012, lowSpan - 0.04, 0.022, rx, lowFloorY + lowSpan / 2, rz, matInterior);
          // Perforated hole markers
          for (let hy = lowFloorY + 0.08; hy < lowCeilY - 0.06; hy += 0.038) {
            const slot = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.01, 0.008), this.matDarkMetal);
            slot.position.set(rx, hy, rz);
            lowShelfGroup.add(slot);
          }
        });
      });

      this.movableShelves = [];
      const shelfCount = this.config.extraShelf ? 3 : 2;
      for (let i = 1; i <= shelfCount; i++) {
        const baseY = lowFloorY + (lowSpan * i) / (shelfCount + 1);
        const shelfMesh = addBox(lowShelfGroup, innerW - 0.025, 0.65 * INCH, innerD - 0.02, 0, baseY, -0.15 * INCH, matInterior);
        shelfMesh.userData.baseY = baseY;
        shelfMesh.userData.isMiddleAdjustable = (i === 1);
        this.movableShelves.push(shelfMesh);
      }

      if (this.config.showItems) {
        // Floor folded festive red garment + middle folded garments matching reference
        this._addFoldedClothStack(lowShelfGroup, 0.02, lowFloorY + 0.008, 0.02, [0x0f8a96, 0xb81d2a], 0.24);
        if (this.movableShelves[0]) {
          this._addFoldedClothStack(lowShelfGroup, 0.18, this.movableShelves[0].userData.baseY + 0.01, 0.02, [0xd4b672, 0x9e1c4b, 0xf2eef0], 0.22);
        }
        if (this.movableShelves[1]) {
          this._addFoldedClothStack(lowShelfGroup, -0.20, this.movableShelves[1].userData.baseY + 0.01, 0.02, [0x464a52], 0.22);
          this._addFoldedClothStack(lowShelfGroup, 0.18, this.movableShelves[1].userData.baseY + 0.01, 0.02, [0xe6a117, 0x10a5c9], 0.22);
        }
      }

      this.rootGroup.add(lowShelfGroup);
      this._registerPart('lower_shelves', lowShelfGroup, new THREE.Vector3(0, lowFloorY + lowSpan * 0.55, 0.06), PARTS_CATALOG.find(p => p.id === 'lower_shelves').explode);

      // 8. LEFT DOOR (`left_door`) & MIRROR (`mirror`)
      const doorW = (W - frameW * 2 - 0.18 * INCH) / 2;
      const doorH = cabH - frameW * 2 - 0.15 * INCH;
      const doorT = 0.85 * INCH;
      const doorY = cabCenterY;
      const doorZ = D / 2 - doorT / 2 - 0.12 * INCH;

      this.leftDoorPivot = new THREE.Group();
      this.leftDoorPivot.position.set(-W / 2 + frameW + 0.05 * INCH, doorY, doorZ);

      const leftDoorGroup = new THREE.Group();
      addBox(leftDoorGroup, doorW, doorH, doorT, doorW / 2, 0, 0, matDoor);
      // 3 Steel Hinges
      [-0.38, 0, 0.38].forEach((hyFactor) => {
        const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.055, 12), this.matChrome);
        hinge.position.set(0.002, doorH * hyFactor, 0.012);
        leftDoorGroup.add(hinge);
      });

      // Interior Left Door Utility Pockets & Hooks (matching 71TOty1EBUL)
      [-0.08, -0.34].forEach((pocketYFactor) => {
        const rackW = doorW * 0.56;
        const rackX = doorW * 0.52;
        const rackY = doorH * pocketYFactor;
        const rackZ = -doorT / 2 - 0.028;
        addBox(leftDoorGroup, rackW, 0.006, 0.052, rackX, rackY, rackZ, matDoor);
        addBox(leftDoorGroup, rackW, 0.05, 0.006, rackX, rackY + 0.025, rackZ - 0.023, matDoor);
        addBox(leftDoorGroup, 0.006, 0.05, 0.052, rackX - rackW / 2, rackY + 0.025, rackZ, matDoor);
        addBox(leftDoorGroup, 0.006, 0.05, 0.052, rackX + rackW / 2, rackY + 0.025, rackZ, matDoor);
      });
      // Top hooks inside left door
      [-0.04, 0.04].forEach((hx) => {
        const hook = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0035, 8, 16, Math.PI * 1.2), this.matChrome);
        hook.position.set(doorW * 0.5 + hx, doorH * 0.38, -doorT / 2 - 0.012);
        hook.rotation.y = Math.PI / 2;
        leftDoorGroup.add(hook);
      });

      this.leftDoorPivot.add(leftDoorGroup);
      this.rootGroup.add(this.leftDoorPivot);
      this._registerPart('left_door', leftDoorGroup, new THREE.Vector3(doorW * 0.45, 0, -0.02), PARTS_CATALOG.find(p => p.id === 'left_door').explode);

      // Mirror (`mirror`) attached to leftDoorPivot so it swings with the left door!
      const mirrorGroup = new THREE.Group();
      if (this.config.mirror !== 'none') {
        const mw = doorW * 0.68;
        const mh = doorH * 0.69;
        const mCenterX = doorW * 0.46;
        const mCenterY = doorH * 0.11;
        const mShape = this._createMirrorShape(mw, mh, this.config.mirror === 'wavy');
        const mGeo = new THREE.ExtrudeGeometry(mShape, {
          depth: 0.006,
          bevelEnabled: true,
          bevelThickness: 0.002,
          bevelSize: 0.002,
          bevelSegments: 2
        });
        const mMesh = new THREE.Mesh(mGeo, this.matMirror);
        mMesh.position.set(mCenterX, mCenterY, doorT / 2 + 0.001);
        mirrorGroup.add(mMesh);

        // 4 Chrome/White Decorative Corner Studs
        const studCoords = [
          [mCenterX - mw * 0.34, mCenterY + mh * 0.45],
          [mCenterX + mw * 0.25, mCenterY + mh * 0.45],
          [mCenterX - mw * 0.34, mCenterY - mh * 0.45],
          [mCenterX + mw * 0.25, mCenterY - mh * 0.45]
        ];
        studCoords.forEach(([sx, sy]) => {
          const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.008, 16), this.matStud);
          stud.rotation.x = Math.PI / 2;
          stud.position.set(sx, sy, doorT / 2 + 0.009);
          mirrorGroup.add(stud);
        });
      }
      this.leftDoorPivot.add(mirrorGroup);
      this._registerPart('mirror', mirrorGroup, new THREE.Vector3(doorW * 0.46, doorH * 0.12, doorT / 2 + 0.02), PARTS_CATALOG.find(p => p.id === 'mirror').explode);

      // 9. RIGHT DOOR (`right_door`) & 3-WAY LOCK (`lock_mechanism`)
      this.rightDoorPivot = new THREE.Group();
      this.rightDoorPivot.position.set(W / 2 - frameW - 0.05 * INCH, doorY, doorZ);

      const rightDoorGroup = new THREE.Group();
      addBox(rightDoorGroup, doorW, doorH, doorT, -doorW / 2, 0, 0, matDoor);
      [-0.38, 0, 0.38].forEach((hyFactor) => {
        const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.055, 12), this.matChrome);
        hinge.position.set(-0.002, doorH * hyFactor, 0.012);
        rightDoorGroup.add(hinge);
      });
      this.rightDoorPivot.add(rightDoorGroup);
      this.rootGroup.add(this.rightDoorPivot);
      this._registerPart('right_door', rightDoorGroup, new THREE.Vector3(-doorW * 0.45, 0, 0.02), PARTS_CATALOG.find(p => p.id === 'right_door').explode);

      // 3-Way Lock & Chrome Handle (`lock_mechanism`) attached to rightDoorPivot
      const lockGroup = new THREE.Group();
      const lockX = -doorW + 0.055;
      const lockY = 0.02;

      // Exterior curved chrome lever handle
      this.handlePivot = new THREE.Group();
      this.handlePivot.position.set(lockX, lockY + 0.045, doorT / 2 + 0.006);
      const hBase = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.016, 20), this.matChrome);
      hBase.rotation.x = Math.PI / 2;
      this.handlePivot.add(hBase);

      const hNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.032, 16), this.matChrome);
      hNeck.rotation.x = Math.PI / 2;
      hNeck.position.set(0, 0, 0.018);
      this.handlePivot.add(hNeck);

      const hLever = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.018, 0.014), this.matChrome);
      hLever.position.set(0.042, 0, 0.034);
      this.handlePivot.add(hLever);
      lockGroup.add(this.handlePivot);

      // Keyhole escutcheon + hanging keys + orange fob
      const keyPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.008, 20), this.matChrome);
      keyPlate.rotation.x = Math.PI / 2;
      keyPlate.position.set(lockX, lockY - 0.032, doorT / 2 + 0.004);
      lockGroup.add(keyPlate);

      this.keyPivot = new THREE.Group();
      this.keyPivot.position.set(lockX, lockY - 0.032, doorT / 2 + 0.014);
      const fob = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.004, 16), this.matOrangeTag);
      fob.rotation.x = Math.PI / 2;
      fob.position.set(0, 0.018, 0.004);
      this.keyPivot.add(fob);
      const keyRing = new THREE.Mesh(new THREE.TorusGeometry(0.01, 0.002, 8, 18), this.matChrome);
      keyRing.position.set(0, -0.014, 0.004);
      this.keyPivot.add(keyRing);
      const keyBlade = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.055, 0.004), this.matChrome);
      keyBlade.position.set(0, -0.046, 0.004);
      this.keyPivot.add(keyBlade);
      lockGroup.add(this.keyPivot);

      // Interior Central Lock Housing Box (matching 71TOty1EBUL)
      addBox(lockGroup, 0.068, 0.16, 0.028, lockX + 0.01, lockY, -doorT / 2 - 0.014, this.matChrome);

      // Interior Upper & Lower Shoot-Bolt Vertical Rods
      const rodTopLen = doorH / 2 - lockY - 0.08;
      this.topLockRod = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, rodTopLen, 12), this.matChrome);
      this.topLockRod.position.set(lockX + 0.01, lockY + 0.08 + rodTopLen / 2, -doorT / 2 - 0.012);
      lockGroup.add(this.topLockRod);

      const rodBotLen = doorH / 2 + lockY - 0.08;
      this.botLockRod = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, rodBotLen, 12), this.matChrome);
      this.botLockRod.position.set(lockX + 0.01, lockY - 0.08 - rodBotLen / 2, -doorT / 2 - 0.012);
      lockGroup.add(this.botLockRod);

      this.topRodBaseY = this.topLockRod.position.y;
      this.botRodBaseY = this.botLockRod.position.y;

      this.rightDoorPivot.add(lockGroup);
      this._registerPart('lock_mechanism', lockGroup, new THREE.Vector3(lockX, lockY, 0.03), PARTS_CATALOG.find(p => p.id === 'lock_mechanism').explode);

      // Re-apply active selection highlight if rebuilding
      if (this.selectedPartId) {
        this._applyPartHighlight(this.selectedPartId);
      }
      if (this.assemblyState.activeStep > 0) {
        this.setAssemblyStep(this.assemblyState.activeStep, false);
      }
      this._applyAnimationTransforms(0);
    }

    setAssemblyStep(stepNum, animateEntry = true) {
      const STEP_MAP = {
        1: { parts: ['legs'], entryOffset: [0, 0.28, 0], cam: [[1.1, 0.42, 1.75], [0, 0.18, 0]], doors: 0, highlight: 'legs' },
        2: { parts: ['cabinet_body'], entryOffset: [0, 0.42, 0], cam: [[1.65, 1.25, 3.35], [0, 0.96, 0]], doors: 0, highlight: 'cabinet_body' },
        3: { parts: ['locker', 'drawer', 'upper_shelves', 'hanging_bay'], entryOffset: [0, 0, 0.52], cam: [[0.22, 1.38, 2.2], [0, 1.36, 0]], doors: 0, highlight: 'locker' },
        4: { parts: ['lower_shelves'], entryOffset: [0, 0, 0.48], cam: [[0.18, 0.72, 2.1], [0, 0.58, 0]], doors: 0, highlight: 'lower_shelves' },
        5: { parts: ['left_door', 'right_door', 'mirror'], entryOffset: [0, 0, 0.45], cam: [[1.35, 1.12, 3.15], [0, 0.96, 0]], doors: 0.25, highlight: 'mirror' },
        6: { parts: ['lock_mechanism'], entryOffset: [0.18, 0, 0.24], cam: [[0.52, 1.06, 1.55], [0.18, 1.02, 0.22]], doors: 0.75, highlight: 'lock_mechanism' }
      };

      this.assemblyState.activeStep = stepNum;
      if (stepNum <= 0) {
        this.exitAssemblyMode();
        return;
      }

      // Map each partId to its step index
      const partStepIndex = {};
      Object.entries(STEP_MAP).forEach(([sIdx, def]) => {
        def.parts.forEach((pid) => { partStepIndex[pid] = Number(sIdx); });
      });

      this.assemblyState.ghostedParts.clear();
      Object.keys(this.partGroups).forEach((pid) => {
        const pStep = partStepIndex[pid] || 2;
        if (pStep > stepNum) {
          this.assemblyState.ghostedParts.add(pid);
          this.assemblyState.partSlideCurrent[pid] = new THREE.Vector3(0, 0, 0);
          this.assemblyState.partSlideTarget[pid] = new THREE.Vector3(0, 0, 0);
        } else if (pStep === stepNum) {
          const off = STEP_MAP[stepNum].entryOffset;
          this.assemblyState.partSlideCurrent[pid] = animateEntry ? new THREE.Vector3(off[0], off[1], off[2]) : new THREE.Vector3(0, 0, 0);
          this.assemblyState.partSlideTarget[pid] = new THREE.Vector3(0, 0, 0);
        } else {
          this.assemblyState.partSlideCurrent[pid] = new THREE.Vector3(0, 0, 0);
          this.assemblyState.partSlideTarget[pid] = new THREE.Vector3(0, 0, 0);
        }
      });

      this._applyAssemblyGhosting();
      const cur = STEP_MAP[stepNum];
      if (cur) {
        this.setExplode(0);
        this.setDoors(cur.doors);
        if (stepNum === 6 && animateEntry) {
          this.setLock(0);
          setTimeout(() => { if (this.assemblyState.activeStep === 6) this.setLock(1); }, 900);
        }
        this.highlightPart(cur.highlight, { applyState: false, focusCamera: false });
        this.flyCameraTo(cur.cam[0], cur.cam[1]);
      }
    }

    exitAssemblyMode() {
      this.assemblyState.activeStep = 0;
      this.assemblyState.ghostedParts.clear();
      Object.keys(this.partGroups).forEach((pid) => {
        this.assemblyState.partSlideCurrent[pid] = new THREE.Vector3(0, 0, 0);
        this.assemblyState.partSlideTarget[pid] = new THREE.Vector3(0, 0, 0);
      });
      this._applyAssemblyGhosting();
    }

    _applyAssemblyGhosting() {
      Object.entries(this.partGroups).forEach(([pid, grp]) => {
        const isGhost = this.assemblyState.ghostedParts.has(pid);
        grp.visible = !isGhost;
        grp.traverse((obj) => {
          if (obj.isMesh && obj.material) {
            obj.material.transparent = Boolean(obj.userData.origTransparent);
            obj.material.opacity = obj.userData.origOpacity !== undefined ? obj.userData.origOpacity : 1;
            obj.material.depthWrite = true;
            obj.castShadow = !isGhost;
          }
        });
      });
    }

    _createMirrorShape(w, h, isWavy) {
      const s = new THREE.Shape();
      const hw = w / 2;
      const hh = h / 2;
      const r = 0.025;

      // Start bottom-left, go clockwise
      s.moveTo(-hw + r, -hh);
      s.lineTo(hw - r * 1.4, -hh);
      s.quadraticCurveTo(hw, -hh, hw, -hh + r);

      if (isWavy) {
        const steps = 42;
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          const y = -hh + r + t * (h - r * 2);
          const wave = Math.sin(t * Math.PI * 7.5) * 0.016;
          s.lineTo(hw + wave, y);
        }
      } else {
        s.lineTo(hw, hh - r);
      }

      s.quadraticCurveTo(hw, hh, hw - r * 1.4, hh);
      s.lineTo(-hw + r, hh);
      s.quadraticCurveTo(-hw, hh, -hw, hh - r);
      s.lineTo(-hw, -hh + r);
      s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
      return s;
    }

    _addFoldedClothStack(parent, x, baseY, z, colors, width) {
      let y = baseY;
      colors.forEach((hex, idx) => {
        const h = 0.022;
        const w = width * (0.96 - idx * 0.03);
        const d = 0.22;
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          new THREE.MeshStandardMaterial({ color: new THREE.Color(hex).convertSRGBToLinear(), roughness: 0.85, metalness: 0.02 })
        );
        mesh.position.set(x, y + h / 2, z);
        parent.add(mesh);
        y += h;
      });
    }

    _addHangingGarments(parent, cx, rodY, bayW, maxDrop) {
      const garments = [
        { xOff: -bayW * 0.30, color: 0xef3e5b, w: 0.06, h: Math.min(0.46, maxDrop * 0.78) },
        { xOff: -bayW * 0.13, color: 0x3b597d, w: 0.05, h: Math.min(0.42, maxDrop * 0.72) },
        { xOff: bayW * 0.06, color: 0xd4d8de, w: 0.055, h: Math.min(0.48, maxDrop * 0.84) },
        { xOff: bayW * 0.25, color: 0x8f98a6, w: 0.06, h: Math.min(0.48, maxDrop * 0.84) }
      ];
      garments.forEach((g) => {
        // Wire hanger triangle
        const hanger = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.045, 3), this.matChrome);
        hanger.rotation.y = Math.PI / 2;
        hanger.position.set(cx + g.xOff, rodY - 0.035, 0.01);
        parent.add(hanger);

        // Garment silhouette
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(g.w, g.h, 0.23),
          new THREE.MeshStandardMaterial({ color: new THREE.Color(g.color).convertSRGBToLinear(), roughness: 0.82, metalness: 0.04 })
        );
        body.position.set(cx + g.xOff, rodY - 0.055 - g.h / 2, 0.01);
        parent.add(body);
      });
    }

    // Public configuration & animation APIs
    updateConfig(partial) {
      Object.assign(this.config, partial);
      this.rebuildAlmirah();
      if (this.cb.onConfigChange) this.cb.onConfigChange(this.getConfigSummary());
    }

    getConfigSummary() {
      const sz = SIZES[this.config.size];
      const df = DOOR_FINISHES[this.config.doorFinish];
      const bc = BODY_COLORS[this.config.bodyColor];
      const mt = MATERIALS[this.config.material];
      const mr = MIRROR_OPTIONS[this.config.mirror];

      let price = sz.basePrice + df.priceDelta + mt.priceDelta + mr.priceDelta;
      if (this.config.ledStrip) price += 950;
      if (this.config.extraShelf) price += 1100;
      if (this.config.digitalLocker) price += 2400;

      return {
        sizeName: sz.name,
        dimsText: sz.dimsText,
        weightKg: sz.weightKg,
        doorFinishName: df.name,
        bodyColorName: bc.name,
        materialName: mt.name,
        mirrorName: mr.name,
        addons: [
          this.config.ledStrip ? 'Motion LED Strip' : null,
          this.config.extraShelf ? 'Extra 4th Shelf' : null,
          this.config.digitalLocker ? 'Digital Keypad Locker' : null
        ].filter(Boolean),
        price
      };
    }

    setDoors(openRatio) {
      const clamped = Math.max(0, Math.min(1, openRatio));
      this.animState.doorTarget = clamped;
      if (clamped < 0.7) {
        // Retract interior locker & drawer automatically so they never clip closed doors
        this.animState.lockerTarget = 0;
        this.animState.drawerTarget = 0;
      }
      if (this.cb.onAnimStateChange) this.cb.onAnimStateChange(this.animState);
    }

    setLocker(openRatio) {
      if (openRatio > 0.1 && this.animState.doorTarget < 0.75) this.animState.doorTarget = 0.95;
      this.animState.lockerTarget = Math.max(0, Math.min(1, openRatio));
      if (this.cb.onAnimStateChange) this.cb.onAnimStateChange(this.animState);
    }

    setDrawer(openRatio) {
      if (openRatio > 0.1 && this.animState.doorTarget < 0.75) this.animState.doorTarget = 0.95;
      this.animState.drawerTarget = Math.max(0, Math.min(1, openRatio));
      if (this.cb.onAnimStateChange) this.cb.onAnimStateChange(this.animState);
    }

    setLock(lockedRatio) {
      this.animState.lockTarget = Math.max(0, Math.min(1, lockedRatio));
      if (this.cb.onAnimStateChange) this.cb.onAnimStateChange(this.animState);
    }

    setShelfLevel(level) {
      if (this.animState.doorTarget < 0.75) this.animState.doorTarget = 0.95;
      this.animState.shelfTarget = Math.max(-1, Math.min(1, level));
    }

    setExplode(ratio) {
      this.animState.explodeTarget = Math.max(0, Math.min(1, ratio));
    }

    setAutoRotate(enabled) {
      this.animState.autoRotate = !!enabled;
      this.controls.autoRotate = !!enabled;
    }

    setCameraPreset(presetName) {
      const presets = {
        front: { pos: [0, 1.02, 3.55], target: [0, 0.96, 0] },
        threeQuarter: { pos: [1.48, 1.15, 3.35], target: [0, 0.96, 0] },
        interior: { pos: [0.05, 1.08, 3.10], target: [0, 1.0, 0] },
        side: { pos: [3.2, 1.02, 0.05], target: [0, 0.96, 0] },
        back: { pos: [0.15, 1.08, -3.45], target: [0, 0.96, 0] },
        exploded: { pos: [1.75, 1.24, 3.95], target: [0, 0.98, 0] },
        reset: { pos: [1.48, 1.15, 3.35], target: [0, 0.96, 0] }
      };
      const p = presets[presetName] || presets.threeQuarter;
      if (presetName === 'interior') this.setDoors(0.95);
      this.flyCameraTo(p.pos, p.target);
    }

    flyCameraTo(posArr, targetArr) {
      this.cameraAnim = {
        startPos: this.camera.position.clone(),
        endPos: new THREE.Vector3(posArr[0], posArr[1], posArr[2]),
        startTarget: this.controls.target.clone(),
        endTarget: new THREE.Vector3(targetArr[0], targetArr[1], targetArr[2]),
        t: 0,
        duration: 0.75
      };
    }

    highlightPart(partId, opts = {}) {
      this.selectedPartId = partId;
      this._applyPartHighlight(partId);

      const part = PARTS_CATALOG.find(p => p.id === partId);
      if (part) {
        if (opts.applyState !== false && part.requires) {
          if (typeof part.requires.doorOpen === 'number') this.setDoors(part.requires.doorOpen);
          if (typeof part.requires.lockerOpen === 'number') this.setLocker(part.requires.lockerOpen);
          if (typeof part.requires.drawerOpen === 'number') this.setDrawer(part.requires.drawerOpen);
        }
        if (opts.focusCamera !== false) {
          this.flyCameraTo(part.camera.pos, part.camera.target);
        }
      }
      if (this.cb.onPartSelect) this.cb.onPartSelect(part || null);
    }

    clearHighlight() {
      this.selectedPartId = null;
      this._applyPartHighlight(null);
      if (this.cb.onPartSelect) this.cb.onPartSelect(null);
    }

    _applyPartHighlight(activeId) {
      Object.entries(this.partGroups).forEach(([id, grp]) => {
        const isTarget = id === activeId;
        grp.traverse((obj) => {
          if (obj.isMesh && obj.material && obj.material.emissive) {
            if (isTarget) {
              obj.material.emissive.setHex(0x8a5410);
              obj.material.emissiveIntensity = 0.9;
            } else if (obj.userData.baseEmissive) {
              obj.material.emissive.copy(obj.userData.baseEmissive);
              obj.material.emissiveIntensity = 1;
            }
          }
        });
      });
    }

    playChoreographedDemo(onStepText) {
      if (this.demoTimers.length) {
        this.demoTimers.forEach((id) => clearTimeout(id));
        this.demoTimers = [];
      }
      this.setAutoRotate(false);
      this.setExplode(0);

      const steps = [
        { delay: 0, fn: () => { this.setDoors(0); this.setLocker(0); this.setDrawer(0); this.setLock(0); this.flyCameraTo([0.45, 1.05, 1.35], [0.22, 1.02, 0.2]); onStepText && onStepText('Step 1/5: 3-Way Lever Handle unlocking...'); } },
        { delay: 1600, fn: () => { this.setDoors(0.95); this.flyCameraTo([0.1, 1.1, 2.2], [0, 1.04, 0]); onStepText && onStepText('Step 2/5: Soundless double doors swinging open 105°...'); } },
        { delay: 3400, fn: () => { this.highlightPart('locker', { focusCamera: true }); onStepText && onStepText('Step 3/5: Opening built-in Security Safe Locker...'); } },
        { delay: 5600, fn: () => { this.setLocker(0); this.highlightPart('drawer', { focusCamera: true }); onStepText && onStepText('Step 4/5: Smooth telescopic drawer gliding out...'); } },
        { delay: 7800, fn: () => { this.setDrawer(0); this.highlightPart('lower_shelves', { focusCamera: true }); this.setShelfLevel(1); onStepText && onStepText('Step 5/5: Adjusting lower steel shelf along perforated rails...'); } },
        { delay: 10200, fn: () => { this.setShelfLevel(0); this.clearHighlight(); this.flyCameraTo([1.25, 1.18, 2.55], [0, 0.98, 0]); onStepText && onStepText('Full mechanism demo complete!'); } }
      ];

      steps.forEach((s) => {
        this.demoTimers.push(setTimeout(s.fn, s.delay));
      });
    }

    getCalloutScreenPosition() {
      if (!this.selectedPartId || !this.partGroups[this.selectedPartId]) return null;
      const grp = this.partGroups[this.selectedPartId];
      const localPt = this.partAnchors[this.selectedPartId];
      if (!localPt) return null;
      const worldPt = localPt.clone();
      grp.localToWorld(worldPt);
      const projected = worldPt.project(this.camera);
      if (projected.z > 1) return null;
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: (projected.x * 0.5 + 0.5) * rect.width,
        y: (-projected.y * 0.5 + 0.5) * rect.height
      };
    }

    _bindEvents() {
      let downPos = { x: 0, y: 0 };
      this.canvas.addEventListener('pointerdown', (e) => {
        downPos = { x: e.clientX, y: e.clientY };
        this.cameraAnim = null; // user grabbed camera
      });

      this.canvas.addEventListener('pointerup', (e) => {
        const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
        if (dist > 6) return; // drag orbit, not click
        const rect = this.canvas.getBoundingClientRect();
        this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hits = this.raycaster.intersectObjects(this.rootGroup.children, true);
        if (hits.length > 0) {
          const hitMesh = hits[0].object;
          const partId = this.meshToPart.get(hitMesh);
          if (partId) {
            this.highlightPart(partId, { applyState: false, focusCamera: true });
            return;
          }
        }
        this.clearHighlight();
      });

      window.addEventListener('resize', () => this._resize());
      if (window.ResizeObserver) {
        new ResizeObserver(() => this._resize()).observe(this.canvas.parentElement);
      }
    }

    _resize() {
      const parent = this.canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth || 800;
      const h = parent.clientHeight || 600;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    }

    _applyAnimationTransforms(dt) {
      const lerp = (a, b, k) => a + (b - a) * Math.min(1, k * dt);
      const s = this.animState;

      s.lockerCurrent = lerp(s.lockerCurrent, s.lockerTarget, 11.5);
      s.drawerCurrent = lerp(s.drawerCurrent, s.drawerTarget, 11.5);
      const interiorOpen = (s.lockerCurrent > 0.08 || s.drawerCurrent > 0.08);
      const safeDoorTarget = interiorOpen ? Math.max(0.75, s.doorTarget) : s.doorTarget;
      s.doorCurrent = lerp(s.doorCurrent, safeDoorTarget, 6.5);
      s.lockCurrent = lerp(s.lockCurrent, s.lockTarget, 9.0);
      s.shelfCurrent = lerp(s.shelfCurrent, s.shelfTarget, 6.0);
      s.explodeCurrent = lerp(s.explodeCurrent, s.explodeTarget, 6.0);

      // Door swings (~104 degrees max)
      if (this.leftDoorPivot && this.rightDoorPivot) {
        const angle = s.doorCurrent * (Math.PI * 0.58);
        this.leftDoorPivot.rotation.y = -angle;
        this.rightDoorPivot.rotation.y = angle;
      }

      // Locker swings (~100 degrees max)
      if (this.lockerDoorPivot) {
        this.lockerDoorPivot.rotation.y = -s.lockerCurrent * (Math.PI * 0.55);
      }

      // Drawer slides forward (+Z up to 0.28m)
      if (this.drawerSlideGroup) {
        this.drawerSlideGroup.position.z = s.drawerCurrent * 0.27;
      }

      // 3-Way Lock handle, key, & top/bottom vertical rods
      if (this.handlePivot) {
        this.handlePivot.rotation.z = (1 - s.lockCurrent) * -0.58;
      }
      if (this.keyPivot) {
        this.keyPivot.rotation.z = (1 - s.lockCurrent) * 1.4;
      }
      if (this.topLockRod && this.botLockRod) {
        const shoot = s.lockCurrent * 0.028;
        this.topLockRod.position.y = this.topRodBaseY + shoot;
        this.botLockRod.position.y = this.botRodBaseY - shoot;
      }

      // Adjustable shelf height demo
      if (this.movableShelves) {
        this.movableShelves.forEach((sh) => {
          if (sh.userData.isMiddleAdjustable) {
            sh.position.y = sh.userData.baseY + s.shelfCurrent * 0.095;
          }
        });
      }

      // Exploded view displacement + IKEA assembly slide-in animation
      Object.entries(this.partGroups).forEach(([id, grp]) => {
        const base = this.partBasePos[id];
        const dir = grp.userData.explodeVec;
        let slide = this.assemblyState.partSlideCurrent[id];
        const slideTarget = this.assemblyState.partSlideTarget[id];
        if (slide && slideTarget) {
          slide.lerp(slideTarget, Math.min(1, 3.2 * dt));
        }
        const sx = slide ? slide.x : 0;
        const sy = slide ? slide.y : 0;
        const sz = slide ? slide.z : 0;
        if (base && dir) {
          grp.position.set(
            base.x + dir.x * s.explodeCurrent + sx,
            base.y + dir.y * s.explodeCurrent + sy,
            base.z + dir.z * s.explodeCurrent + sz
          );
        }
      });

      // Pulsing emissive glow on highlighted component
      if (this.selectedPartId && this.partGroups[this.selectedPartId]) {
        const pulse = 0.65 + 0.35 * Math.sin(this.clock.elapsedTime * 4.5);
        this.partGroups[this.selectedPartId].traverse((obj) => {
          if (obj.isMesh && obj.material && obj.material.emissive) {
            obj.material.emissiveIntensity = pulse;
          }
        });
      }

      // Interior light brightens smoothly as doors open
      this.interiorLight.intensity = 0.15 + s.doorCurrent * 0.65;
    }

    _animate() {
      requestAnimationFrame(() => this._animate());
      const dt = Math.min(this.clock.getDelta(), 0.05);

      if (this.cameraAnim) {
        this.cameraAnim.t += dt / this.cameraAnim.duration;
        const t = Math.min(1, this.cameraAnim.t);
        const ease = 1 - Math.pow(1 - t, 3);
        this.camera.position.lerpVectors(this.cameraAnim.startPos, this.cameraAnim.endPos, ease);
        this.controls.target.lerpVectors(this.cameraAnim.startTarget, this.cameraAnim.endTarget, ease);
        if (t >= 1) this.cameraAnim = null;
      }

      this._applyAnimationTransforms(dt);
      this.controls.update();
      this.renderer.render(this.scene, this.camera);

      if (this.cb.onFrame) this.cb.onFrame();
    }
  }

  global.AlmirahStudioData = {
    SIZES,
    DOOR_FINISHES,
    BODY_COLORS,
    MATERIALS,
    MIRROR_OPTIONS,
    PARTS_CATALOG
  };
  global.AlmirahScene = AlmirahScene;
})(window);
