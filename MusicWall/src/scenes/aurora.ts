import { common } from "./common";

// Draw translucent sheets parametrically. The spacing contracts at a twist,
// blending the fine filaments into a luminous edge at sub-pixel widths.
export default common +
  `
float thread(float phase){
 float width=fwidth(phase);
 return mix(pow(.5+.5*cos(phase),5.),.246,smoothstep(1.,5.,width));
}
vec3 veil(float x,float y,float a,float b,vec3 ink,float seed){
 float d=y-a, span=abs(b-a)+.015;
 float k=d*sign(b-a)/span;
 float inside=smoothstep(-.01,.012,k)*(1.-smoothstep(.93,1.02,k));
 float rim=abs(d);
 float phase=(k+.015*sin(13.*k+seed+x*5.-time*.5))*187.;
 float fibres=thread(phase)*.75+thread(phase*1.83+seed)*.45;
 float sheen=.44+.56*pow(.5+.5*cos(10.*k+x*4.+seed+time*.33),2.);
 float body=inside*(.17+.96*fibres)*sheen*(1.-.83*k);
 float light=.76+.24*sin(x*6.+seed-time*.55);
 float focus=.44+.55*exp(-span*3.);
 float line=exp(-rim*420.)+.46*exp(-rim*95.);
 vec3 col=ink*(body+exp(-rim*18.)*.29+exp(-rim*5.)*.18);
 col+=mix(ink,vec3(1.),.4)*line*light*focus;
 return col*(.78+focus*.58);
}
void main(){
 float t=time*.31;
 float x=(vUv.x-.5)*mix(2.,3.6,smoothstep(.5,1.65,resolution.x/resolution.y));
 float y=(vUv.y-.57)*2.;
 vec2 p=vec2(x,y);
 float bend=sin(2.62*x-.42+.56*sin(t))*(.31+.06*bass)+.104*sin(4.1*x+.7+t*.7)+.1*x;
 float ripple=.055*sin(x*5.-t*1.26)+.024*cos(8.*x+t)*mids;
 float a=bend+ripple;
 float b=.30*cos(2.85*x+t*.85)+.29*sin(x*1.64-.6)+.045*cos(5.*x+t)+.09;
 float c=.45*sin(2.08*x-.36+.68*cos(t*.9))-.13+.09*sin(4.5*x-t*.8);
 float h=.16*cos(3.4*x-.5+t*.73)+.18*sin(2.37*x+.95)-.04;
 float v=smoothstep(-1.45,1.22,x+.21*cos(t+y*4.));
 vec3 violet=mix(primary,secondary,smoothstep(.09,.6,v));
 vec3 tint=mix(violet,highlight,smoothstep(.58,.99,v));
 vec3 col=bg+(.14+.03*energy)*tint*exp(-abs(y-bend)*2.8);
 col+=veil(x,y,b+.17,a-.08,mix(primary,secondary,v),4.)*.48;
 col+=veil(x,y,c-.03,h+.06,mix(secondary,primary,.78*v),2.)*.8;
 col+=veil(x,y,h+.07,c+.11,tint,1.)*.5;
 col+=veil(x,y,a,b,tint,5.)*(1.19+.17*pulse);
 col+=veil(x,y,a+.032*sin(x*5.+t),c,mix(tint,secondary,.18),3.)*.64;
 col+=veil(x,y,c+.075*sin(4.*x+t),b-.25,tint,8.)*.34;
 // A drifting field of pinpoints follows the current, with a denser spray along the crest.
 vec2 uv=point();
 for(int j=0;j<3;j++){
   float f=float(j);
   vec2 cell=uv*(20.+f*26.)+vec2(-time*(.4+f*.35),sin(x*3.-t)*1.3+time*.17);
   vec2 id=floor(cell);
   float seed=hash(id);
   vec2 off=fract(cell)-.15-.7*vec2(hash(id+.5),hash(id+5.));
   float spread=exp(-abs(y-a)*5.);
   float star=exp(-dot(off,off)*(420.-f*144.));
   float strength=smoothstep(.91,.99,seed)*(.72+spread*2.4);
   col+=mix(tint,vec3(1.),.42)*star*strength*min(1.,particles*2.5)*(.6+treble+ .3*sin(seed*1500.+t*3.));
 }
 col+=motes(p,1.)*.4;
 col=1.-exp(-col*1.59);
 col=mix(vec3(dot(col,vec3(.22,.69,.09))),col,1.28);
 col+=(hash(gl_FragCoord.xy)-.5)*.019;
 gl_FragColor=vec4(finish(col),1.);
}`;
