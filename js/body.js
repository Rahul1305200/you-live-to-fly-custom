/* Geometry solver: all morphs use authored MakeHuman CC0 displacements. */
(function(root){'use strict';
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
root.createYLFBody=function(female,male,meta){
 const count=meta.count,targets={};for(const [name,values] of Object.entries(meta.targets)){let dense=new Float32Array(count*3);for(let i=0;i<values.length;i+=4){let j=values[i]*3;dense[j]=values[i+1]/100000;dense[j+1]=values[i+2]/100000;dense[j+2]=values[i+3]/100000;}targets[name]=dense;}
 for(const direction of ['incr','decr']){const a=targets['upperarm-length-'+direction],b=targets['lowerarm-length-'+direction];targets['sleeve-length-'+direction]=Float32Array.from(a,(v,i)=>v+b[i]);}
 const definitions={shoulder:'shoulder-dist',sleeve:'sleeve-length',neck:'neck-circ',chest:'bust-circ',underbust:'underbust-circ',waist:'waist-circ',hip:'hips-circ',bicep:'upperarm-circ',wrist:'wrist-circ',thigh:'thigh-circ',knee:'knee-circ',calf:'calf-circ',ankle:'ankle-circ'};
 const blend=(a,b,t)=>a*(1-t)+b*t;
 function ring(key,positions){return (meta.rings[key]||[]).map(([a,b,t])=>[0,1,2].map(k=>blend(positions[a*3+k],positions[b*3+k],t)));}
 function measure(key,p,delta=null,c=0){let sum=0,px=0,py=0,pz=0,first=true;const r=meta.rings[key];for(let i=0;i<r.length;i++){const a=r[i][0]*3,b=r[i][1]*3,t=r[i][2],u=1-t;let x=p[a]*u+p[b]*t,y=p[a+1]*u+p[b+1]*t,z=p[a+2]*u+p[b+2]*t;if(delta){x+=(delta[a]*u+delta[b]*t)*c;y+=(delta[a+1]*u+delta[b+1]*t)*c;z+=(delta[a+2]*u+delta[b+2]*t)*c;}if(!first)sum+=Math.hypot(x-px,y-py,z-pz);first=false;px=x;py=y;pz=z;}return sum*100;}
 function add(p,t,c){if(!c||!t)return;for(let i=0;i<p.length;i++)p[i]+=t[i]*c;}
 function solve(data){const sex=data.fit==='men'?1:data.fit==='unisex'?.5:0;let p=Float32Array.from(female,(v,i)=>blend(v,male[i],sex));const stature=clamp(Number.isFinite(data.height)?data.height:170,120,220)/100;let minY=Infinity,maxY=-Infinity;for(let i=1;i<p.length;i+=3){minY=Math.min(minY,p[i]);maxY=Math.max(maxY,p[i]);}const scale=stature/(maxY-minY);
 let mass=({slim:-.7,athletic:-.1,average:0,curvy:.35,full:.8})[data.build]||0;
 if(Number.isFinite(data.weight)&&data.weight>0){const bmi=data.weight/(stature*stature);mass=clamp(mass+clamp((bmi-23)/18,-.45,.55),-1,1);}
 for(let [s,w] of [['female',1-sex],['male',sex]]){add(p,targets[s+(mass<0?'-slim':'-full')],Math.abs(mass)*w);if(data.build==='athletic')add(p,targets[s+'-athletic'],.75*w);}
 const values={...data};if(!Number.isFinite(values.waist)&&Number.isFinite(values.tWaist))values.waist=values.tWaist;if(!Number.isFinite(values.hip)&&Number.isFinite(values.lowhip))values.hip=values.lowhip;
 const coefficients={},keys=Object.keys(definitions).filter(k=>Number.isFinite(values[k])&&(k!=='underbust'||data.fit!=='men'));
 // Re-solve coupled circumferences. Each search is bounded to the authored target envelope.
 for(let pass=0;pass<5;pass++)for(const key of keys){let old=coefficients[key];if(old)add(p,targets[old.name],-old.c);let base=measure(key,p),desired=values[key]/scale,dir=desired>=base?'incr':'decr',name=definitions[key]+'-'+dir,t=targets[name];let lo=0,hi=1;
 for(let i=0;i<13;i++){let mid=(lo+hi)/2,value=measure(key,p,t,mid);if((value<desired)===(dir==='incr'))lo=mid;else hi=mid;}
 let c=(lo+hi)/2;coefficients[key]={name,c};add(p,t,c);}
 const metrics={};for(let key of Object.keys(definitions))metrics[key]=measure(key,p)*scale;
 // Linear blend rotations around authored skeleton pivots; weights are descendant-bone memberships.
 const joints=meta.joints.female.map((p,j)=>p.map((v,k)=>blend(v,meta.joints.male[j][k],sex)));
 const angle=data.posture==='forward'?.07:data.posture==='upright'?-.035:0;
 function rotate(v,pivot,axis,a){let [x,y,z]=v.map((n,k)=>n-pivot[k]),c=Math.cos(a),s=Math.sin(a);return axis==='x'?[x+pivot[0],y*c-z*s+pivot[1],y*s+z*c+pivot[2]]:[x*c+z*s+pivot[0],y+pivot[1],-x*s+z*c+pivot[2]];}
 for(let i=0;i<count;i++){let v=Array.from(p.slice(i*3,i*3+3));for(let j=1;j<=2;j++){const w=meta.skin[j][i]/255,a=(data.posture==='forward'?.10:data.posture==='upright'?-.035:0)*(j===1?1:-1);if(w&&a){let r=rotate(v,joints[j],'y',a);v=v.map((x,k)=>blend(x,r[k],w));}}let w=meta.skin[0][i]/255;if(w&&angle){let r=rotate(v,joints[0],'x',angle);v=v.map((x,k)=>blend(x,r[k],w));}for(let k=0;k<3;k++)p[i*3+k]=v[k]*scale;}
 minY=Infinity;maxY=-Infinity;for(let i=1;i<p.length;i+=3){minY=Math.min(minY,p[i]);maxY=Math.max(maxY,p[i]);}for(let i=1;i<p.length;i+=3)p[i]-=minY;
 let limited=keys.filter(k=>Math.abs(metrics[k]-values[k])>.8);if(data.height&&Math.abs(data.height-stature*100)>.1)limited.push('height');
 return {positions:p,height:maxY-minY,metrics,limited,coefficients,ring:key=>ring(key,p)};
 }
 return {solve,ring,measure,definitions};
};
})(globalThis);
