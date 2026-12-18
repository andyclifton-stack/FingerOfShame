import { common } from "./common";
export default common +
  `
// Receding portals. Compute the distance to each bevel in its own depth plane.
void main(){
 vec2 p=point();p.y-=.09;
 float t=time*(1.-reduced*.95);
 p*=1./max(.64,min(1.,resolution.x/resolution.y));
 p-=vec2(.16*sin(.37*t),.1*cos(.33*t));
 float r=length(p);
 vec3 c=bg*.54+secondary*.22*exp(-r*3.);
 for(int j=0;j<17;j++){
   float z=fract((float(j)+t*1.23)/17.);
   float size=.055*exp(z*3.95);
   float turn=(.6+.24*mids)*sin(3.9*z-.48*t)+.16*z;
   vec2 q=rot(turn)*p;
   vec2 u=abs(q);
   float face=max(max(u.x,u.y),.707107*(u.x+u.y));
   float d=face-size*(1.+bass*.042+pulse*.022);
   float lane=abs(min(u.x,u.y)-max(u.x,u.y)*.414);
   float w=.002+size*.009;
   float f=.5+.5*sin(z*11.2-t*.45+q.x*.94);
   vec3 neon=mix(primary,secondary,f);
   float accent=pow(.5+.5*cos(z*19.-t*2.7),6.);
   float gain=smoothstep(0.,.17,z)*(.25+.6*z+accent*(.42+treble*.5));
   float rim=flare(d,1./w);
   float shell=fillEdge(abs(d-w*3.)-w*4.);
   c*=1.-.7*shell;
   c+=gain*(neon*(rim*1.65+.32*flare(d,.147/w)+.42*flare(d-7.*w,1.55/w))+
    highlight*(.53*rim*rim+.93*flare(lane,.4/w)*flare(d,.2/w)));
   c+=neon*flare(lane,.62/w)*fillEdge(abs(d)-size*.104)*gain*.27;
 }
 c+=motes(rot(t*.08)*p,1.)*.8;
 c+=highlight*(.2+.22*pulse)*exp(-r*16.);
 gl_FragColor=vec4(finish(expose(c)),1.);
}
`;
