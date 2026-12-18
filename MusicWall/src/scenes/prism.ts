import { common } from "./common";
export default common +
  `
// A rosette of cut crystals. Fold the angular domain for each crown and
// split each kite into independently lit triangular facets.
void main(){
 vec2 p=stagePoint()*1.28;
 float r=length(p), a=atan(p.y,p.x+.000001);
 float t=time*.24;
 vec3 c=bg*.54+primary*exp(-r*2.2)*.36;
 c+=secondary*pow(abs(sin(9.*a+t)),12.)*exp(-r*2.65)*.24;
 for(int j=0;j<6;j++){
   float f=float(j);
   float count=12.;
   float u=a+t*.43+f*.257+sin(t*.86+f*.66)*(.118+.056*mids);
   float cell=2.*PI/count;
   float angle=mod(u+cell*.5,cell)-cell*.5;
   float id=u-angle;
   vec2 q=r*vec2(cos(angle),sin(angle));
   float extent=(.98-.145*f)*(1.+.091*bass+.045*pulse);
   q/=extent;
   float x=q.x, y=abs(q.y);
   float tip=x+y*1.43-1.;
   float side=y-x*.31;
   float d=max(tip,side);
   float edge=flare(d,110.);
   float facet=step(.66,x+y*.4);
   float along=positive(y*5.);
   float h=.5+.5*cos(2.*id+1.13*f-t+facet*1.6+sign(q.y)*.77);
   float lamp=.5+.5*sin(3.*id+sign(q.y)*1.55+f*1.21+t*2.+facet*2.);
   float cut=positive(.25+.64*lamp+.7*along-.64*facet);
   vec3 gem=mix(primary,secondary,h)*(.13+cut*1.14)*(.41+x*.53);
   gem+=highlight*pow(lamp,6.)*(.31+.41*treble)*(.5+along);
   gem+=highlight*(flare(q.y,148.)*.4+flare(x+y*.4-.66,175.)*.24)*(.21+lamp);
   c*=1.-.74*flare(d,19.);
   c=mix(c,gem,fillEdge(d));
   c+=mix(secondary,highlight,lamp)*edge*(.42+treble*.32);
   c+=highlight*flare(length(q-vec2(1.,0.)),27.)*pow(lamp,4.)*(1.+pulse);
 }
 c+=highlight*exp(-r*15.)*(1.+pulse*.38);
 c+=motes(p,1.)*smoothstep(.48,.91,r);
 gl_FragColor=vec4(finish(expose(c)),1.);
}
`;
