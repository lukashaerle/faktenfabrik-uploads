export function buildCityFns(THREE, scene){
// ---------- helpers
let seed=7;function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
const S=44, R=6, ROADW=10, LANE=2.3, STOP=7.6, SP=5.7;
const lam=(c)=>new THREE.MeshLambertMaterial({color:c});

// ---------- ground & roads
function buildGround(ox,oz,size){
  const g=new THREE.Mesh(new THREE.PlaneGeometry(size,size),lam('#8fbf5a'));
  g.rotation.x=-Math.PI/2;g.position.set(ox,-0.05,oz);g.receiveShadow=true;scene.add(g);
}

const asphalt=lam('#55595f');
const sidewalkMat=lam('#c9c3b6');
const dashMat=new THREE.MeshBasicMaterial({color:'#f2f2f2'});
const stopMat=new THREE.MeshBasicMaterial({color:'#ffffff'});

function buildCity(ox,oz,r,withOuter){
  const span=(2*r)*S, ext=withOuter? span+2*S : span+S*0.9;
  // roads
  for(let k=-r;k<=r;k++){
    const a=new THREE.Mesh(new THREE.BoxGeometry(ext,0.1,ROADW),asphalt);a.position.set(ox,0.01,oz+k*S);a.receiveShadow=true;scene.add(a);
    const b=new THREE.Mesh(new THREE.BoxGeometry(ROADW,0.1,ext),asphalt);b.position.set(ox+k*S,0.012,oz);b.receiveShadow=true;scene.add(b);
  }
  // dashes (instanced)
  const dashG=new THREE.BoxGeometry(2.2,0.05,0.25);
  const dashes=[];
  for(let k=-r;k<=r;k++){
    for(let x=-ext/2;x<ext/2;x+=5){
      const cx=Math.round(x/S)*S; if(Math.abs(x-cx)<ROADW/2+1)continue;
      dashes.push([ox+x,oz+k*S,0]);dashes.push([ox+k*S,oz+x,1]);
    }
  }
  const dm=new THREE.InstancedMesh(dashG,dashMat,dashes.length);const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
  dashes.forEach((d,i)=>{e.set(0,d[2]?Math.PI/2:0,0);q.setFromEuler(e);m.compose(new THREE.Vector3(d[0],0.08,d[1]),q,new THREE.Vector3(1,1,1));dm.setMatrixAt(i,m)});scene.add(dm);
  // stop lines
  const stopG=new THREE.BoxGeometry(LANE*2-0.4,0.05,0.5);const stops=[];
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
    const cx=ox+i*S,cz=oz+j*S;
    stops.push([cx+LANE,cz+ROADW/2+0.6,0],[cx-LANE,cz-ROADW/2-0.6,0],[cx-ROADW/2-0.6,cz+LANE,1],[cx+ROADW/2+0.6,cz-LANE,1]);
  }
  const sm=new THREE.InstancedMesh(stopG,stopMat,stops.length);
  stops.forEach((d,i)=>{e.set(0,d[2]?Math.PI/2:0,0);q.setFromEuler(e);m.compose(new THREE.Vector3(d[0],0.08,d[1]),q,new THREE.Vector3(0.5,1,1));sm.setMatrixAt(i,m)});scene.add(sm);
  // blocks: sidewalks + houses + trees
  const blocks=[];
  for(let i=-r;i<r;i++)for(let j=-r;j<r;j++)blocks.push([ox+(i+0.5)*S,oz+(j+0.5)*S]);
  if(withOuter){ // outer ring of blocks
    for(let i=-r-1;i<=r;i++)for(let j=-r-1;j<=r;j++){ if(i>=-r&&i<r&&j>=-r&&j<r)continue; blocks.push([ox+(i+0.5)*S,oz+(j+0.5)*S]); }
  }
  const BS=S-ROADW;
  const swG=new THREE.BoxGeometry(BS,0.35,BS);
  const sw=new THREE.InstancedMesh(swG,sidewalkMat,blocks.length);sw.receiveShadow=true;
  blocks.forEach((b,i)=>{m.makeTranslation(b[0],0.17,b[1]);sw.setMatrixAt(i,m)});scene.add(sw);
  const grassG=new THREE.BoxGeometry(BS-21,0.4,BS-21);
  const gr=new THREE.InstancedMesh(grassG,lam('#7fb24e'),blocks.length);gr.receiveShadow=true;
  blocks.forEach((b,i)=>{m.makeTranslation(b[0],0.2,b[1]);gr.setMatrixAt(i,m)});scene.add(gr);
  const houses=[],trees=[];
  for(const b of blocks){
    for(let side=0;side<4;side++){
      const n=4, w=(BS-2)/n;
      for(let h=0;h<n;h++){
        const t=-BS/2+1+w*(h+0.5);
        const depth=8, off=BS/2-1.2-depth/2;
        let x,z,rot; if(side==0){x=t;z=off;rot=0}else if(side==1){x=t;z=-off;rot=Math.PI}else if(side==2){x=off;z=t;rot=Math.PI/2}else{x=-off;z=t;rot=-Math.PI/2}
        // skip corners overlap: shrink corner houses
        const corner=(h==0||h==n-1)&&(side>=2);
        if(corner) continue;
        const hh=6+Math.floor(rnd()*3)*2.6;
        houses.push({x:b[0]+x,z:b[1]+z,rot,w:w-0.15,d:depth,h:hh,c:rnd()});
      }
    }
    for(let k=0;k<3;k++)trees.push([b[0]+(rnd()-0.5)*9,b[1]+(rnd()-0.5)*9,0.8+rnd()*0.6]);
  }
  // facade texture
  const tc=document.createElement('canvas');tc.width=256;tc.height=256;const tx=tc.getContext('2d');
  tx.fillStyle='#ffffff';tx.fillRect(0,0,256,256);
  for(let fy=0;fy<3;fy++)for(let fx=0;fx<2;fx++){tx.fillStyle='#4a5866';tx.fillRect(40+fx*110,30+fy*80,62,46);tx.fillStyle='#e9e4da';tx.fillRect(38+fx*110,74+fy*80,66,6);}
  const tex=new THREE.CanvasTexture(tc);tex.colorSpace=THREE.SRGBColorSpace;
  const facade=new THREE.MeshLambertMaterial({map:tex});
  const hg=new THREE.BoxGeometry(1,1,1);hg.translate(0,0.5,0);
  const hm=new THREE.InstancedMesh(hg,facade,houses.length);hm.castShadow=true;hm.receiveShadow=true;
  const pal=['#efe3c8','#e8d2b0','#f3ede1','#d9c6a5','#e6b99a','#cfd8c8','#f0d9a8','#d8b3a0'];
  const roofPal=['#9b4a3a','#7a3b2f','#5f5a58','#a85a3c','#6b4a3a'];
  const roofG=new THREE.CylinderGeometry(0.5,0.5,1,3,1);roofG.rotateZ(Math.PI/2);roofG.rotateX(Math.PI/6);roofG.translate(0,0.25,0);
  const rm=new THREE.InstancedMesh(roofG,lam('#ffffff'),houses.length);rm.castShadow=true;
  const col=new THREE.Color();
  houses.forEach((h,i)=>{
    e.set(0,h.rot,0);q.setFromEuler(e);
    m.compose(new THREE.Vector3(h.x,0.35,h.z),q,new THREE.Vector3(h.w,h.h,h.d));hm.setMatrixAt(i,m);
    hm.setColorAt(i,col.set(pal[Math.floor(h.c*pal.length)]));
    m.compose(new THREE.Vector3(h.x,0.35+h.h,h.z),q,new THREE.Vector3(h.w+0.3,4.2,h.d*1.18));rm.setMatrixAt(i,m);
    rm.setColorAt(i,col.set(roofPal[Math.floor(rnd()*roofPal.length)]));
  });
  scene.add(hm);scene.add(rm);
  const tg=new THREE.IcosahedronGeometry(2.4,0);const trk=new THREE.CylinderGeometry(0.3,0.35,2.4,5);
  const tm=new THREE.InstancedMesh(tg,lam('#4f9a3a'),trees.length);tm.castShadow=true;
  const km=new THREE.InstancedMesh(trk,lam('#7a5233'),trees.length);
  trees.forEach((t,i)=>{m.compose(new THREE.Vector3(t[0],3.6*t[2]+0.4,t[1]),new THREE.Quaternion(),new THREE.Vector3(t[2],t[2]*1.1,t[2]));tm.setMatrixAt(i,m);m.compose(new THREE.Vector3(t[0],1.4*t[2]+0.4,t[1]),new THREE.Quaternion(),new THREE.Vector3(t[2],t[2],t[2]));km.setMatrixAt(i,m)});
  scene.add(tm);scene.add(km);
}



return {S,R,ROADW,LANE,lam,rnd,buildGround,buildCity};
}
