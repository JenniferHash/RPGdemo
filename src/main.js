import * as THREE from 'three';

// Scene, camera, renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Add basic lighting
const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 10, 5);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
scene.add(directionalLight);

// Create a simple ground plane
const groundGeometry = new THREE.PlaneGeometry(20, 20);
const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Create a simple character (cube for now)
const characterGeometry = new THREE.BoxGeometry(1, 2, 1);
const characterMaterial = new THREE.MeshLambertMaterial({ color: 0x0077ff });
const character = new THREE.Mesh(characterGeometry, characterMaterial);
character.position.y = 1;
character.castShadow = true;
scene.add(character);

// Add two additional boxes with different colors
const box1Geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
const box1Material = new THREE.MeshLambertMaterial({ color: 0xff4444 });
const box1 = new THREE.Mesh(box1Geometry, box1Material);
box1.position.set(-5, 0.75, -3);
box1.castShadow = true;
scene.add(box1);

const box2Geometry = new THREE.BoxGeometry(1.2, 1.8, 1.2);
const box2Material = new THREE.MeshLambertMaterial({ color: 0x44ff44 });
const box2 = new THREE.Mesh(box2Geometry, box2Material);
box2.position.set(4, 0.9, 2);
box2.castShadow = true;
scene.add(box2);

// Set camera position
camera.position.set(0, 5, 10);
camera.lookAt(0, 0, 0);

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Basic movement controls
const keys = {};
window.addEventListener('keydown', (event) => {
    keys[event.code] = true;
});

window.addEventListener('keyup', (event) => {
    keys[event.code] = false;
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Simple character movement
    const speed = 0.1;
    if (keys['KeyW'] || keys['ArrowUp']) character.position.z -= speed;
    if (keys['KeyS'] || keys['ArrowDown']) character.position.z += speed;
    if (keys['KeyA'] || keys['ArrowLeft']) character.position.x -= speed;
    if (keys['KeyD'] || keys['ArrowRight']) character.position.x += speed;
    
    // Keep character on the ground
    character.position.y = 1;
    
    // Update camera to follow character
    camera.position.x = character.position.x;
    camera.position.z = character.position.z + 10;
    camera.lookAt(character.position);
    
    renderer.render(scene, camera);
}

animate();