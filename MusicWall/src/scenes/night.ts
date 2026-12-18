import { common } from "./common";
export default common +
  `
// A rolling sea of illuminated survey points, rendered from back to front.
void main(){
 vec2 p=point();
 p.y-=.11;
 float t=time*.39;
 vec3 c=bg*.54+secondary*.083*flare(p.y-.17,3.);
 c+=primary*.18*flare(length(p-vec2(.27,.33)),1.55);
 c+=motes(p*1.4,1.)*smoothstep(-.1,.42,p.y);
 for(int i=0;i<46;i++){
   float z=float(i)/45.;
   float x=p.x/(.65+z*.6)+.26*t;
   float theta=2.62*x-4.*z+.42*cos(.83*t);
   float swell=.18*sin(theta)+.11*cos(4.1*x+5.*z-.8*t);
   float ripple=.045*sin(5.7*x+z*11.+t);
   float y=.22-z*z*.93+swell*(1.+.54*bass)+ripple*(1.+mids);
   float d=p.y-y;
   float gap=.022+.036*z;
   vec2 uv=vec2(fract(x/gap+.22*sin(z*4.))-.5,d/gap);
   float size=.078+.048*z+treble*.026;
   float bead=exp(-dot(uv,uv)/sq(size));
   float crest=positive(.45+swell*1.73);
   float flash=pow(.5+.5*sin(theta*1.8+z*11.-t*3.),10.);
   vec3 tint=mix(primary,secondary,crest);
   float fog=flare(d,62.)*.044+flare(d,390.)*.09;
   c*=1.-.61*fillEdge(d);
   c+=tint*(fog+bead*(.85+z*.56))*(.43+crest+energy*.32);
   c+=highlight*flash*(bead+.033*flare(d,54.))*(.54+treble*.92+pulse*.7);
 }
 gl_FragColor=vec4(finish(expose(c)),1.);
}
`;
