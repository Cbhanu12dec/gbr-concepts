// Light moving behind slanted reeded glass. r: size, m: pointer, t: seconds, n: 1 on narrow screens.
export const vertex = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
export const fragment = `precision highp float;uniform vec2 r,m;uniform float t,n;
  float arc(vec2 p,float R,float w){float d=length(p*vec2(1.,1.75))-R;return exp(-d*d/w);}
  void main(){vec2 u=gl_FragCoord.xy/r;float A=r.x/r.y;vec2 p=vec2((u.x-.5)*A,u.y-.5);
  float s=(p.x-p.y*.4)*mix(15.,26.,n);float f=fract(s)-.5;            // slanted reeds, same lean as the logo
  vec2 q=p;q.x+=f*.17;q.y+=f*f*.10;                                     // each reed bends the light
  vec2 c=vec2(.42*A,-.05)+m*vec2(.12,.08);
  float a1=arc(q-c+vec2(.10*sin(t*.31),.05*cos(t*.27)),.72+.07*sin(t*.4),.016);
  float a2=arc(q-c+vec2(.14*cos(t*.23),.07*sin(t*.35)),1.02+.08*cos(t*.33),.010);
  float g=exp(-dot(q-c,q-c)*1.6);
  float right=mix(smoothstep(.28,.95,u.x),smoothstep(.75,.1,u.y)*.6,n);
  vec3 col=mix(vec3(.004,.10,.22),vec3(.008,.20,.42),u.x);
  col=mix(col,vec3(.016,.443,.867),clamp(g*.85*(.35+.65*right),0.,1.));
  col+=vec3(.03,.36,.70)*a1*(.22+.6*right)+vec3(.25,.5,.75)*a2*(.10+.42*right);
  col+=vec3(.5,.7,.95)*smoothstep(.40,.5,f)*(.03+.12*right);
  col*=1.-.20*smoothstep(-.32,-.5,f);
  col=min(col,mix(vec3(.05,.34,.66),vec3(.50,.76,1.),right*(1.-n)));
  gl_FragColor=vec4(col,1.);}`;
