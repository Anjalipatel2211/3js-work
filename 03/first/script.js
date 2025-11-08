import * as THREE from 'three';

//canvas
const canvas = document.querySelector('canvas.webgl')


// Create a scene
const scene = new THREE.Scene()

// Create a Geometry (object shape)
const geometry = new THREE.BoxGeometry(1, 1, 1)
// Create a Material (object appearance)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 }) // Red color
// Create a Mesh (object with geometry and material)
const mesh = new THREE.Mesh(geometry, material)
// Add the mesh to the scene
scene.add(mesh)

//size
const sizes ={
    width: 800,
    height: 600
}

// Create a camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 3
scene.add(camera)

//Render
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)