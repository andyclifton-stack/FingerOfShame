import { common } from "./common";
export default common +
  `
uniform float spectrum[32],peaks[32];
// The upper lights decay independently of instantaneous band level.
float tower(float band){return .015+.435*pow(clamp(band,0.,1.),.76);}
void main(){
 vec2 p=vUv;
 float y=p.y-.408;
 float x=(p.x-.5)*1.103;
 float depth=max(0.,-y);
 float t=time*.45;
 float lanes=(x/(1.+depth*.42)+.5)*32.;
 float u=fract(lanes)-.5;
 int id=int(clamp(floor(lanes),0.,31.));
 float f=float(id)/31.;
 float height=tower(spectrum[id]);
 float peak=max(height,tower(peaks[id]))+.014;
 vec3 tint=mix(primary,secondary,f);
 float shine=.5+.5*sin(f*8.-t*1.72);
 vec3 c=bg*.49+tint*flare(y,7.)*.13;
 float inside=1.-step(16.,abs(lanes-16.));
 if(y<0.){
   c+=tint*.083*flare(abs(u)-.5,32.)*exp(-depth*6.);
   c+=secondary*.055*pow(.5+.5*cos(6./(.14+depth)),24.);
 }
 float h=abs(y)*(y<0.?1.31:1.);
 float glow=exp(-max(0.,h-height)*13.);
 float wall=1.-smoothstep(.379,.436,abs(u));
 float body=wall*fillEdge(h-height);
 float r=positive(h/height);
 float stripes=1.-.39*smoothstep(.43,.5,abs(fract(h*77.)-.5));
 vec3 glass=tint*(.24+.69*r+.18*shine);
 glass+=highlight*(flare(u+.28,29.)*.34+flare(u-.375,61.)*.67);
 glass+=tint*(.22*flare(u+.39,33.)+.36*flare(u-.16,7.));
 glass*=stripes;
 float cap=flare(h-height,480.)*wall;
 float marker=fillEdge(abs(h-peak)-.0022)*wall;
 vec3 bar=glass*body+highlight*(cap+marker*(.6+.26*treble))+
  tint*(glow*(.11+.26*spectrum[id])+.22*flare(h-height,34.));
 bar+=tint*(.046+.084*mids)*glow*(.5+.5*cos(u*PI*2.));
 c+=inside*bar*(y>=0.?1.:.51*exp(-depth*8.));
 c+=mix(primary,highlight,.67)*flare(y,338.)*(.7+pulse*.38);
 c+=motes(point(),1.)*.75;
 gl_FragColor=vec4(finish(expose(c)),1.);
}
`;
