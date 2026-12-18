import { common } from "./common";
export default common +
  `
// A miniature orrery. Project inclined circular orbits; the sign of the
// rotated depth determines which arcs and pearl moons pass behind the sun.
void main(){
 vec2 p=stagePoint()*1.09;
 float t=time*.28,r=length(p);
 vec3 c=bg*.56+primary*.15*exp(-r*1.58);
 c+=motes(p*1.46,1.)*1.48;
 for(int pass=0;pass<2;pass++){
   for(int j=0;j<7;j++){
     float f=float(j);
     float scale=(.326+.12*f)*(1.+.063*bass);
     float tilt=.27+.23*sq(cos(f*1.6+t*.37));
     float a=.36+f*2.39996+t*.19+.066*sin(t+f)*mids;
     vec2 q=rot(a)*p;
     vec2 plane=vec2(q.x,q.y/tilt);
     float arc=length(plane)-scale;
     float angle=atan(plane.y,plane.x+.00001);
     float theta=f*2.72+t*(1.94-f*.17);
     float z=sin(theta);
     vec2 center=scale*vec2(cos(theta),z*tilt);
     vec3 tint=mix(primary,secondary,.5+.5*cos(f*2.13+t*.25));
     float tail=exp(-mod(theta-angle,2.*PI)*1.72);
     if((q.y<0.)==(pass==1)){
       float light=.29+.26*sq(cos(angle*2.+a))+tail*.97;
       float width=max(.0024,fwidth(arc)*.65);
       c+=tint*(flare(arc,.91/width)+.1*flare(arc,47.))*light;
       c+=highlight*flare(arc,1.75/width)*tail;
     }
     if((z<0.)!=(pass==1))continue;
     float size=(.058+.058*sq(sin(f*1.83)))*(1.-.3*z+.17*bass+.11*pulse);
     vec2 uv=rot(-a)*(q-center)/size;
     float d=length(uv);
     vec3 n=normalize(vec3(uv,sqrt(max(.0001,1.-d*d))));
     float sun=max(0.,dot(n,normalize(vec3(-rot(-a)*center,.23))));
     float rim=pow(1.-n.z,2.);
     float glint=pow(positive(dot(n,normalize(vec3(-.5,.58,1.)))),42.);
     vec3 ball=tint*(.16+.78*sun)+highlight*(rim*.47+glint*(1.+treble)+.34*sq(sun));
     c+=tint*.19*flare(d-1.,1.32);
     c=mix(c,ball,fillEdge(d-1.));
   }
   if(pass==0){
     float core=.164+bass*.032+pulse*.016;
     float haze=flare(r-core,6.);
     float rays=.5+.5*sin(atan(p.y,p.x+.0001)*23.+t*3.);
     c+=primary*haze*(.58+rays*.19)+secondary*flare(r-core,20.);
     c=mix(c,mix(highlight,secondary,.66*sq(min(1.,r/core))),fillEdge(r-core));
     c+=highlight*(flare(r-core,127.)+haze*.28);
   }
 }
 gl_FragColor=vec4(finish(expose(c)),1.);
}
`;
