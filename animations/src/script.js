import * as THREE from 'three'
import gsap from 'gsap'
import { OrbitControls } from 'three/examples/jsm/Addons.js'

console.log(OrbitControls)

//cursor
const cursor = {
    x: 0,
    y: 0
}
window.addEventListener('mousemove', (event) => {
    cursor.x = event.clientX / window.innerWidth - 0.5 // Normalize to -0.5 to 0.5
    cursor.y = -(event.clientY / window.innerHeight - 0.5) 
    

})


// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Object
//const geometry = new THREE.BoxGeometry(1, 1, 1, 5, 5, 5) // Create a box geometry with 1x1x1 size and 5 segments in each direction

const geometry = new THREE.BufferGeometry() // Create a BufferGeometry

const count = 5000
const positionsArray = new Float32Array(count * 3 * 3) // Create a Float32Array for positions (x, y, z)
for(let i = 0; i < count * 3 * 3; i++){
    positionsArray[i] = (Math.random() - 0.5) * 2 // Random values between -1 and 1

}

const positionAttribute = new THREE.BufferAttribute(positionsArray, 3) // Create a BufferAttribute with 3 components per vertex (x, y, z)
geometry.setAttribute('position', positionAttribute) // Set the position attribute on the geometry



const material = new THREE.MeshBasicMaterial({ 
    color: 0xff0000,
    wireframe: true // Set wireframe mode to true

 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// Sizes
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}
window.addEventListener('resize', () => 
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) 
    
})

window.addEventListener('dblclick', () => 
{
    const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement 
    if(!fullscreenElement)
    {
        if(canvas.requestFullscreen) // Check for standard fullscreen request
        {
            canvas.requestFullscreen()
        }
        else if(canvas.webkitRequestFullscreen) // Check for webkit fullscreen request (Safari)
        {
            canvas.webkitRequestFullscreen()
        }
        
       
    }
    else
    {
       if(document.exitFullscreen) // Check for standard exit fullscreen
       {
            document.exitFullscreen()
        }
        else if(document.webkitExitFullscreen) // Check for webkit exit fullscreen (Safari)
        {
            document.webkitExitFullscreen()
        }
       
    }
})

// Camera

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height,0.1, 200)
/*const aspectRatio = sizes.width / sizes.height
const camera = new THREE.OrthographicCamera(
    -1 * aspectRatio, // left
    1 * aspectRatio,  // right
    1,                // top
    -1,               // bottom
    0.1,              // near
    100                // far
)
//const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100) // Create an orthographic camera*/

camera.position.set(2, 2, 2) // Set the camera position
camera.lookAt(mesh.position) // Make the camera look at the mesh
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas) 
controls.enableDamping = true // Enable damping (inertia) for smoother controls



// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) // Set pixel ratio for high DPI displays

//time
//let time = Date.now() // Convert to seconds
// Clock
const clock = new THREE.Clock()

gsap.to(mesh.position, { // Using gsap to animate the mesh position
    duration: 1,
    delay: 1,
    x: 0,
    
})


//Animations
const tick = () =>
{
    //time
    /*const currentTime = Date.now()// Convert to seconds
    const deltaTime = (currentTime - time) / 1000 // Convert to seconds
    time = currentTime // Update time for the next frame
    console.log(deltaTime)
    console.log(currentTime)*/

    //clock
    const elapsedTime = clock.getElapsedTime() // Get the elapsed time in seconds
    console.log(elapsedTime)
    
    // Update objects
    //mesh.position.x = elapsedTime * 0.1 // Rotate the mesh around the x-axis
    //camera.rotation.x = elapsedTime // Rotate around the x-axis
    //camera.rotation.x = Math.sin(elapsedTime) // Move up and down
    //camera.position.y = Math.cos(elapsedTime) // Move left and right
    //camera.lookAt(mesh.position) // Make the camera look at the mesh

    //update camera
    /*camera.position.x = Math.sin(cursor.x * Math.PI * 2) * 3
    camera.position.z = Math.cos(cursor.x * Math.PI * 2) * 3
    camera.position.y = cursor.y * 5*/
    camera.lookAt(mesh.position) // Make the camera look at the mesh
    
    // Update controls
    controls.update() // Update the controls for damping effect
    
    // Render
    renderer.render(scene, camera)
    
    // Call tick again on the next frame

    window.requestAnimationFrame(tick)

}
tick()