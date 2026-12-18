import { common } from "./common";
export default common +
  `
// Advect a thin film through a chain of eddies, then use its surface slope
// to reflect two elongated lights. The narrow contour bands are interference.
void main(){
 vec2 p=point()*1.16;
 float t=time*.26;
 vec2 q=rot(.48*sin(.61*t))*p;
 q+=.075*bass*vec2(sin(q.y*3.+t),cos(q.x*2.5-t));
 float gain=.66;
 for(int i=0;i<5;i++){
   float k=float(i);
   q+=gain*sin(q.yx*(1.55+.51*k)+vec2(t*.82,-t*.55)+k*2.2);
   q=rot(.76)*q;
   gain*=.625;
 }
 float h=sin(q.x*2.13-t*.45)+.61*cos(q.y*2.5+t*.6)+.18*sin(q.x*4.5+q.y*3.2+t);
 float s=h+.18*mids*cos(4.*q.x+t)+.033*pulse;
 vec2 slope=vec2(dFdx(s),dFdy(s))/max(.0001,fwidth(p.y));
 vec3 n=normalize(vec3(-slope*.21,1.));
 vec3 ray=reflect(vec3(0.,0.,-1.),n);
 float film=.5+.5*cos(4.*s+q.y-t*.24);
 vec3 tint=mix(primary,secondary,film);
 tint=mix(tint,highlight,.21*sq(1.-film));
 float shade=.16+.84*sq(.5+.5*dot(n,normalize(vec3(-.53,.84,.31))));
 vec3 c=bg+tint*shade*(.28+.68*film);
 c*=.23+.77*smoothstep(-1.5,.8,h);
 float vein=abs(sin(6.7*s+t*.13));
 float threads=pow(.5+.5*cos(s*142.+q.x*12.),6.)*(1.-smoothstep(.02,.06,fwidth(s)));
 c+=mix(tint,highlight,.17)*(.42*flare(vein,7.)+.12*threads)*shade;
 float softbox=flare(ray.y+.32*ray.x-.4,16.)*smoothstep(-.36,.65,ray.x);
 float rim=sq(1.-n.z);
 c+=highlight*(softbox*(.61+treble*.45)+rim*.38);
 c+=secondary*(.14+pulse*.18)*flare(s-.58,8.);
 c+=motes(p+.11*q,2.)*(.4+rim);
 gl_FragColor=vec4(finish(expose(c)),1.);
}
`;
