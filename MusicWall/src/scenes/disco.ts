import { common } from "./common";
export default common +
  `
// Rotating mirror sphere over a perspective LED floor.
uniform float spectrum[32];
vec3 tile(vec2 uv,float t,float strength){
 vec2 cell=floor(uv);
 vec2 q=fract(uv)-.5;
 float seed=hash(cell);
 vec3 tint=mix(primary,secondary,.5+.5*sin(cell.x*.35+cell.y*.22+t*.75+seed*1.87));
 float band=spectrum[int(seed*31.99)];
 float l=.5+.5*cos(cell.x*.48+cell.y*.79-t*2.74);
 float shine=pow(l,4.)*(.47+band*.89)+.32*pulse*seed;
 float d=max(abs(q.x),abs(q.y));
 vec3 c=tint*(.123+shine+.16*seed);
 c+=highlight*.43*sq(shine)*smoothstep(-.6,.59,q.y+q.x);
 c+=highlight*flare(d-.41,47.)*(.18+treble*.19);
 return c*strength*(1.-smoothstep(.42,.5,d));
}
void main(){
 vec2 p=stagePoint();p.y-=.07;
 float t=time*.56;
 vec3 c=bg*.38;
 for(int i=0;i<6;i++){
   float f=float(i);
   float angle=(f-2.5)*.32+.34*sin(t*.84+f*1.72);
   vec2 beam=rot(angle)*(p-vec2((f-2.5)*.51,.95));
   float s=beam.x/max(.04,-beam.y);
   vec3 lamp=mix(primary,secondary,mod(f,2.));
   c+=lamp*(.23+.17*energy)*exp(-sq(s*6.))*exp(-abs(beam.y)*.7);
 }
 float y=-p.y-.49;
 if(y>0.){
   vec2 floorUV=vec2(p.x*4.,3.)/(.28+y)+vec2(0.,t*.85);
   c=mix(c,tile(floorUV,t,.81)+secondary*.13*exp(-y*6.),smoothstep(0.,.13,y));
 }
 float size=.436+.035*bass+.013*pulse;
 vec2 uv=p/size;
 float r=length(uv);
 float z=sqrt(max(.00001,1.-r*r));
 vec3 n=vec3(uv,z);
 vec2 angles=vec2(atan(uv.x,z)+t*.55,asin(clamp(uv.y,-1.,1.)));
 vec2 grid=angles*(48./(2.*PI));
 grid.x=mod(grid.x,48.);
 vec2 facet=(floor(grid)+.5)*(2.*PI/48.)-vec2(t*.55,0.);
 vec3 normal=vec3(sin(facet.x)*cos(facet.y),sin(facet.y),cos(facet.x)*cos(facet.y));
 vec3 ray=reflect(vec3(0.,0.,-1.),normal);
 float glint=pow(max(0.,dot(ray,normalize(vec3(-.6,.75,.36)))),11.)+
             pow(max(0.,dot(ray,normalize(vec3(.93,-.29,.45)))),15.);
 vec3 sphere=tile(grid,t,1.2)+highlight*(glint*1.65+pow(1.-z,3.)*.39);
 c+=secondary*.37*flare(r-1.,2.2)+primary*.36*flare(r-1.,6.);
 c+=motes(p*1.38,1.)*1.75;
 c=mix(c,sphere,fillEdge(r-1.));
 c+=highlight*flare(r-1.,120.)*.56;
 for(int i=0;i<4;i++){
   float f=float(i);
   vec2 d=p-size*vec2(sin(t+f*4.2)*.71,.66*cos(f*4.2+t*.71));
   float spark=flare(d.x,340.)*flare(d.y,19.)+flare(d.y,340.)*flare(d.x,19.);
   c+=highlight*(spark+exp(-length(d)*29.))*(.28+.72*treble)*sq(sin(t*2.+f));
 }
 gl_FragColor=vec4(finish(expose(c)),1.);
}
`;
