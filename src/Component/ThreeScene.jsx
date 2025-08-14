import { useEffect, useState } from "react";
import * as THREE from "three";
import "../Style/Contact.css"; // Custom CSS

const ThreeScene = () => {
  const [canvasSize] = useState({ width: 460, height: 360 }); // Default size

  useEffect(() => {
    // Make sure the container is available before proceeding
    const container = document.getElementById("threejs-container");
    if (!container) return; // Exit early if container is not available

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvasSize.width / canvasSize.height, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(canvasSize.width, canvasSize.height);
    container.appendChild(renderer.domElement); // Append renderer to the container

    // Create Lights
    const spotLight = new THREE.SpotLight(0xffffff);
    spotLight.position.set(100, 100, 100);
    spotLight.castShadow = true;
    scene.add(spotLight);

    // Material Function with new colors including #8750f7
    const Mat = () => {
      return new THREE.MeshPhongMaterial({
        color: new THREE.Color("#8750f7"), // Vibrant purple
        emissive: new THREE.Color("#8750f7"), // Bright purple glow
        specular: new THREE.Color("#8750f7"), // Purple specular shine
        shininess: 30,
        wireframe: true,
        transparent: true,
        opacity: 0.15,
      });
    };

    // Create Geometry (Sphere)
    const geometry = new THREE.SphereGeometry(50, 20, 20);
    const earth = new THREE.Mesh(geometry, Mat());
    scene.add(earth);

    // Camera position
    camera.position.z = 90;

    // Animation loop
    const render = () => {
      requestAnimationFrame(render);
      earth.rotation.x += 0.01;
      earth.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    render();

    // Cleanup function when component unmounts or canvas size changes
    return () => {
      if (container) {
        container.removeChild(renderer.domElement); // Clean up the renderer
      }
    };
  }, [canvasSize]); // Dependency array ensures it reruns if the canvas size changes

  return (
    <div>
      <div id="threejs-container" className="threejs-container"></div>
    </div>
  );
};

export default ThreeScene;
