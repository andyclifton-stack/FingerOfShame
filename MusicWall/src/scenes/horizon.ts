import { common } from "./common";
export default common +
  `
void main(){
 vec2 p=point();p.y+=.05;
 float t=time*.44;
 float depth=max(.001,-p.y);
 vec2 uv=vec2(p.x*6./(.3+depth),9./(.15+depth)+t*2.);
 float waves=noise(uv)+.52*noise(uv*2.41-t)+.26*noise(uv*5.7);
 vec2 sky=p;
 if(p.y<0.){
   sky.y=depth+(waves-.9)*(.09+depth*.42);
   sky.x+=(waves-.9)*(.18+depth*.7+mids*.13);
 }
 float r=length(sky-vec2(0.,.24));
 float rad=.285+bass*.023+pulse*.008;
 float flare=exp(-r*2.);
 vec3 col=mix(bg,primary,exp(-max(0.,sky.y)*3.));
 col=mix(col,secondary,exp(-max(0.,sky.y)*8.)*.8+flare*.3);
 col+=secondary*flare*(.65+energy*.16);
 float band=smoothstep(-.1,.1,sin(sky.y*96.+t*.7)+sky.y*3.1);
 col=mix(col,mix(secondary,highlight,smoothstep(.0,.42,sky.y))*1.28,(1.-smoothstep(rad-.004,rad,r))*band);
 if(p.y>=0.){
   col+=motes(p*1.7,1.)*smoothstep(.1,.75,p.y);
   for(int i=0;i<4;i++){
     float f=float(i);
     float edge=(.16*abs(p.x)+.04)*(.67+.58*noise(vec2(p.x*4.+f*6.+t*.08,f))+.25*noise(vec2(p.x*14.,f)))-f*.058;
     col=mix(col,mix(primary,bg,.62+f*.12),1.-smoothstep(edge-.005,edge,p.y));
   }
 }else{
   col*=exp(-depth*2.)*(.42+.62*waves);
   col+=highlight*(.3+treble*.55)*smoothstep(1.17,1.56,waves)*exp(-abs(p.x)*2.);
   col+=bg;
 }
 col+=secondary*exp(-abs(p.y)*78.)*.38;
 col+=(hash(gl_FragCoord.xy)-.5)*.021;
 gl_FragColor=vec4(finish(col),1.);
}`;
