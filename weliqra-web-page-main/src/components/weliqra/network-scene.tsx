import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
function Network(){
 const ref=useRef<THREE.Group>(null);
 const {points,lines}=useMemo(()=>{const points:number[]=[];const lines:number[]=[];const nodes:THREE.Vector3[]=[];for(let i=0;i<85;i++){const t=i*2.39996;const y=1-(i/84)*2;const r=Math.sqrt(1-y*y);nodes.push(new THREE.Vector3(Math.cos(t)*r*2.8,y*2.8,Math.sin(t)*r*2.8));}for(const n of nodes)points.push(n.x,n.y,n.z);nodes.forEach((a,i)=>nodes.slice(i+1).forEach(b=>{if(a.distanceTo(b)<1.18)lines.push(a.x,a.y,a.z,b.x,b.y,b.z);}));return{points:new Float32Array(points),lines:new Float32Array(lines)}},[]);
 const color=useMemo(()=>getComputedStyle(document.documentElement).getPropertyValue('--secondary').trim(),[]);
 const cream=useMemo(()=>{const c=document.createElement('canvas');c.width=1;c.height=1;const x=c.getContext('2d');if(!x)return '#E8D5B5';x.fillStyle=color;x.fillRect(0,0,1,1);const p=x.getImageData(0,0,1,1).data;return new THREE.Color((p[0] ?? 0)/255,(p[1] ?? 0)/255,(p[2] ?? 0)/255)},[color]);
 useFrame((state,delta)=>{if(ref.current){ref.current.rotation.y+=delta*.045;ref.current.rotation.x=THREE.MathUtils.lerp(ref.current.rotation.x,state.pointer.y*.09,.025);ref.current.position.x=THREE.MathUtils.lerp(ref.current.position.x,1.9+state.pointer.x*.12,.025);}});
 return <group ref={ref} position={[1.9,0,0]} rotation={[.2,0,.2]}><points><bufferGeometry><bufferAttribute attach="attributes-position" args={[points,3]}/></bufferGeometry><pointsMaterial color={cream} size={.045} transparent opacity={.65} sizeAttenuation/></points><lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[lines,3]}/></bufferGeometry><lineBasicMaterial color={cream} transparent opacity={.13}/></lineSegments></group>
}
export default function NetworkScene(){return <Canvas dpr={[1,1.5]} camera={{position:[0,0,8],fov:45}} gl={{alpha:true,antialias:true}}><Network/></Canvas>}
