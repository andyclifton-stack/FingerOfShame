import { common } from "./common";
export default common +
  `
uniform float waveform[128];
uniform sampler2D history;
float loadSample(float x,float row){
 return (texture2D(history,vec2((x+.5)/128.,(row+.5)/8.)).r*255.-128.)/96.;
}
void main(){
 vec2 p=vUv;
 float at=clamp(p.x,0.,.99999)*127.;
 int i=int(floor(at));
 float edge=smoothstep(0.,.14,min(p.x,1.-p.x));
 float t=time*.48;
 float y=p.y-.567;
 float v=mix(waveform[i],waveform[i+1],fract(at));
 vec3 tint=mix(primary,secondary,.5+.5*cos(p.x*4.6+t*.45));
 vec3 c=bg*.48+tint*.093*flare(y,5.);
 vec2 grid=abs(fract(point()*10.+.5)-.5);
 c+=tint*.052*exp(-length(grid)*18.);
 // Afterimages are sampled from actual prior analysis frames (~320 ms).
 for(int j=0;j<8;j++){
   float age=float(j);
   float old=loadSample(at,age);
   float dy=y+.034*age+.034-old*edge*.4;
   float width=.0021+.45*fwidth(dy);
   c+=mix(secondary,primary,age/8.)*(.34-.036*age)*positive(energy*3.)*abs(old)*3.*
     (flare(dy,1./width)+.15*flare(dy,46.));
 }
 float d=y-v*edge*.4;
 float width=max(.00168,1.34/resolution.y)+.5*fwidth(d);
 float blaze=flare(d,.77/width);
 float spark=flare(p.x-fract(t*.69),24.);
 c+=tint*(blaze+flare(d,48.)*(.46+.38*bass)+flare(d,11.)*.13)*(.86+.23*energy);
 c+=highlight*sq(blaze)*(.82+.41*treble+.39*pulse);
 c+=highlight*spark*flare(d,32.)*(.5+mids+.36*pulse);
 c+=motes(point(),1.)*flare(y,3.)*1.6;
 gl_FragColor=vec4(finish(expose(c)),1.);
}
`;
