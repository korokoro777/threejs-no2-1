import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import GUI from 'https://cdn.jsdelivr.net/npm/lil-gui@0.18/+esm';
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xffffff,  0.1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true });
document.body.appendChild(renderer.domElement);
//gui
const gui = new GUI()
const options = {
    containerSpeed:0.01,
    textSpeed: 0.03,
    earthSpeed: 0.01,
    lightColor: '#ffffff',
};
gui.add(options, 'textSpeed', 0.01, 0.1, 0.01);
gui.add(options, 'earthSpeed', 0.01, 0.1, 0.01);
gui.addColor(options, 'lightColor').onChange(e => light.color.set(e));
//camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(2, 1, 3)
const controls = new OrbitControls(camera, renderer.domElement);

//ライト
const light = new THREE.DirectionalLight(0xFFFFFF, 1.0)
light.position.set(10, 2, 5)
scene.add(light);
const dLightHelper = new THREE.DirectionalLightHelper(light, 5);
scene.add(dLightHelper);
//ヘルパー
const axes = new THREE.AxisHelper(5);
scene.add(axes);
const gridHelper = new THREE.GridHelper();
gridHelper.position.y = -1;
scene.add( gridHelper );
//テクスチャ用の画像パス
const earth = 'Earth.png'
const star = 'stars.jpg'
//パノラマ
const cubeTextureLoader = new THREE.CubeTextureLoader();
scene.background = cubeTextureLoader.load([
    star,
    star,
    star,
    star,
    star,
    star
]);
//container
const container = new THREE.Group();
scene.add(container);
//text
const parentText = new THREE.Group();
const loader = new THREE.FontLoader();
loader.load('./helvetiker_regular.typeface.json', (font) => {
  const textGeometry = new THREE.TextGeometry('Three.js', {
    font: font,
    size: 0.5,
    height:0.1,
    bevelEnabled:true,
    bevelThickness:0.01,
    bevelSize:0.01,
    bevelSegments:1
  });
  const textMaterial = new THREE.MeshStandardMaterial({
   color:0xffffff,
  });
  const text = new THREE.Mesh(textGeometry, textMaterial);
  text.position.set(-1,0,1.1)
  parentText.add(text);
  container.add(parentText)
});
//earthのテクスチャ
const textureLoader = new THREE.TextureLoader();
const earthTexture = textureLoader.load(earth)
earthTexture.minFilter = THREE.LinearFilter;
earthTexture.maxFilter = THREE.LinearFilter;
//earth
const geometry = new THREE.SphereGeometry(1,50,50);
const material = new THREE.MeshBasicMaterial({
  map: earthTexture
});
const sphere = new THREE.Mesh(geometry, material);
container.add(sphere);

init();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", init);

function animate() {
parentText.rotateY(options.textSpeed);//guiで設定
sphere.rotateY(options.earthSpeed);//guiで設定
renderer.render(scene, camera);
}
function init() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  resizeRendererToDisplaySize(renderer);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}
