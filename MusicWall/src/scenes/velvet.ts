import { common } from "./common";
export default common +
  `
// Bias-cut velvet. Each sweep has its own curved cross-section, deep pile,
// grazing highlights, cast shadow and a fine gold selvedge.
void main(){
 vec2 p=point();p.y-=.12;
 vec2 uv=rot(-.50)*p;
 float t=time*.33;
 vec3 c=bg*.65;
 float grain=hash(floor(gl_FragCoord.xy));
 for(int i=0;i<7;i++){
   float f=float(i)-3.;
   float x=uv.x-.31*t+f*.6;
   float fold=sin(1.71*x+.9*sin(.87*t))+.31*cos(x*3.31+f-.67*t);
   float edge=f*.354+fold*(.24+bass*.054)+.09*sin(uv.x*2.1+f*.4+t);
   float width=.34+.118*sin(x*1.9+f*.87)+.045*mids;
   float v=(uv.y-edge)/width;
   float d=abs(v)-1.;
   float mask=fillEdge(d);
   float u=v+.12*sin(1.9*x+v*3.+t);
   float nap=positive(.5+.5*cos(u*4.6+x*.97+.45*sin(t)));
   float shimmer=pow(nap,4.)*(.6+.4*cos(x*2.+v));
   float ribs=pow(.5+.5*cos(u*204.+x*13.),3.)*(1.-smoothstep(1.,4.,fwidth(u)*204.));
   vec3 dye=mix(primary,secondary,.23+.62*nap);
   float light=(.085+.32*nap+.6*shimmer)*(.68+.33*sin(x*2.7+.31*t)+.1*energy);
   vec3 fabric=dye*light*(.8+.24*grain+.19*ribs)+highlight*pow(shimmer,3.)*.23;
   float seam=flare(v+.956,135.)+.42*flare(v+.917,174.);
   fabric+=highlight*seam*(.45+.34*treble+.3*pulse);
   fabric+=secondary*flare(d,16.)*.23;
   c*=1.-.78*flare(d,4.);
   c=mix(c,fabric,mask);
 }
 c+=motes(uv,1.)*.87;
 gl_FragColor=vec4(finish(expose(c)),1.);
}
`;
