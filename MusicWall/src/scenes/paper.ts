import { common } from "./common";
export default common +
  `
// Cut-paper mountains with scalloped ridges and stands of tiny firs.
// Different scroll speeds give each sheet its own depth.
float ridge(float x,float n,float t){
 return .18*sin(2.18*x+n*2.74+t*.44)+.077*cos(4.58*x+n*1.24)
   +.028*sin(x*10.5+n*5.+t*.22)+.022*noise(vec2(x*22.,n));
}
void main(){
 vec2 p=point();float t=time*.18;
 vec2 sun=p-vec2(.14*sin(t*.35),.44+.037*cos(t));
 float r=length(sun);
 float radius=.214+.029*bass+.012*pulse;
 vec3 c=mix(primary*.73,highlight,smoothstep(1.,1.98,1.95-p.y));
 c=mix(c,secondary,.4*flare(p.y-.28,4.));
 c+=highlight*.15*exp(-r*2.);
 c+=secondary*pow(.5+.5*cos(r*68.-t*1.5),7.)*exp(-r*2.)*(.22+treble*.19);
 c=mix(c,highlight*1.14,fillEdge(r-radius));
 // Tiny folded paper birds.
 for(int i=0;i<5;i++){
  float f=float(i);
  vec2 bird=p-vec2(.45+.135*f-.3*sin(t*.65),.48+.12*sin(f*1.6+t));
  float wing=abs(bird.x)*31.;
  float fly=bird.y-(.018+.011*sin(5.*t+f))*sqrt(wing);
  c=mix(c,bg,.64*fillEdge(max(abs(fly)-.004*(1.-wing),(wing-1.)*.012)));
 }
 for(int j=0;j<8;j++){
   float f=float(j);
   float x=p.x*(.74+.063*f)+t*(.132+.07*f);
   float edge=.255-.147*f+ridge(x,f,t)*(.85+.23*bass)+.028*mids*sin(x*6.+f+t);
   float d=p.y-edge;
   if(j>=3 && j<=6){
     float id=floor(x*27.);
     float seed=hash(vec2(id,f));
     float size=(.022+.085*seed)*smoothstep(.04,.18,abs(sin(x*1.4+f)));
     float local=abs(fract(x*27.)-.5);
     float branch=.78+.22*fract((d+.1)*64.);
     d-=size*max(0.,1.-local*2.36*branch);
   }
   float depth=f/7.;
   vec3 tint=mix(mix(secondary,highlight,.19),primary,smoothstep(0.,.49,depth));
   tint=mix(tint,bg,smoothstep(.28,1.12,depth));
   tint*=.72+.28*flare(d,8.)+.08*cos(p.x*3.+f);
   c*=1.-.36*flare(d-.02,22.);
   c=mix(c,tint,fillEdge(d));
   c+=highlight*flare(d,236.)*(.26+.15*treble+.12*pulse);
   c+=secondary*flare(d,26.)*.058;
 }
 c+=(hash(gl_FragCoord.xy)-.5)*.055;
 c+=motes(p,0.)*(.62+.55*treble);
 gl_FragColor=vec4(finish(c),1.);
}
`;
