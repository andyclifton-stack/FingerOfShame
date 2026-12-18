import { common } from "./common";
export default common +
  `
void main(){
 vec2 p=point(); p.y-=.08;
 p*=mix(1.58,1.,smoothstep(.4,1.1,resolution.x/resolution.y));
 float t=time*.37;
 float radius=.404+bass*.042+pulse*.014;
 float r=length(p), a=atan(p.y,p.x);
 float d=r-radius;
 vec3 c=bg;
 vec2 ray=p/max(r,.001);
 float rays=noise(ray*6.+d*2.+t)+.42*noise(ray*19.-t)+.24*noise(ray*90.+t*.22);
 vec3 light=mix(primary,secondary,.5+.5*sin(a*2.+t));
 float blaze=pow(max(0.,cos(a-.52-t*.42)),18.);
 c+=light*(.2+.56*rays+blaze)*exp(-abs(d)*(9.-rays*3.));
 c+=highlight*(.6+blaze+treble*.32)*exp(-abs(d)*124.);
 c+=motes(p*1.5,1.);
 vec2 q=rot(.21+.055*sin(t*.72))*p;
 float plane=length(vec2(q.x,q.y*5.8));
 float planeAngle=atan(q.y*5.8,q.x);
 float clouds=noise(vec2(plane*34.-t*.38,cos(planeAngle+t)*4.));
 float w=plane-radius-.104;
 vec3 ring=mix(secondary,primary,smoothstep(.0,.9,w));
 float lanes=pow(.5+.5*cos(plane*168.+sin(planeAngle*4.+t)+t*2.),4.);
 ring*=exp(-abs(w)*3.4)*(.2+clouds+lanes*.61+mids*.2)*smoothstep(-.05,.02,w);
 ring+=highlight*exp(-abs(w)*60.)*(.48+energy*.55);
 float mask=smoothstep(-.014,0.,d);
 c=mix(bg*.5+light*.12*exp(-abs(d)*14.),c,mask);
 c+=ring*(q.y<0.?1.:mask);
 c+=highlight*exp(-abs(d)*390.);
 gl_FragColor=vec4(finish(c),1.);
}`;
