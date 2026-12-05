"""Independent native GLES2 render of captured scene. Not a WebGL/browser test."""
import ctypes as C, ctypes.util, json, os, subprocess, sys
from pathlib import Path
from PIL import Image
os.environ.setdefault('EGL_PLATFORM','surfaceless')
base=Path(__file__).resolve().parent
w,h=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (820,560)
s=json.loads(subprocess.check_output(['node',str(base/'capture-scene-v21.cjs'),str(w),str(h),'0',*sys.argv[4:]]))
e=C.CDLL(ctypes.util.find_library('EGL'));g=None
e.eglGetProcAddress.restype=C.c_void_p;e.eglGetProcAddress.argtypes=[C.c_char_p]
P=C.c_void_p;I=C.c_int;U=C.c_uint;F=C.c_float;B=C.c_ubyte

def fn(lib,name,restype,*args):
 if lib is None:
  address=e.eglGetProcAddress(name.encode());assert address,name;return C.CFUNCTYPE(restype,*args)(address)
 f=getattr(lib,name);f.restype=restype;f.argtypes=args;return f

def ints(*values):return (I*len(values))(*values)
def floats(values):return (F*len(values))(*values)
getdisplay=fn(e,'eglGetDisplay',P,P);initialize=fn(e,'eglInitialize',U,P,C.POINTER(I),C.POINTER(I));bind=fn(e,'eglBindAPI',U,U);choose=fn(e,'eglChooseConfig',U,P,C.POINTER(I),C.POINTER(P),I,C.POINTER(I));surface=fn(e,'eglCreatePbufferSurface',P,P,P,C.POINTER(I));context=fn(e,'eglCreateContext',P,P,P,P,C.POINTER(I));current=fn(e,'eglMakeCurrent',U,P,P,P,P);terminate=fn(e,'eglTerminate',U,P)
d=getdisplay(None);a=I();b=I();assert initialize(d,C.byref(a),C.byref(b)),'EGL initialization failed';assert bind(0x30A0),'EGL GLES bind failed'
cfg=P();n=I();assert choose(d,ints(0x3033,1,0x3040,4,0x3024,8,0x3023,8,0x3022,8,0x3025,24,0x3038),C.byref(cfg),1,C.byref(n)) and n.value,'EGL no config';surf=surface(d,cfg,ints(0x3057,w,0x3056,h,0x3038));ctx=context(d,cfg,None,ints(0x3098,2,0x3038));assert surf and ctx and current(d,surf,surf,ctx),'EGL context failed'
getstr=fn(g,'glGetString',C.c_char_p,U);print('Native EGL/GLES renderer:',getstr(0x1F01).decode());print('Version:',getstr(0x1F02).decode())
create_shader=fn(g,'glCreateShader',U,U);src=fn(g,'glShaderSource',None,U,I,C.POINTER(C.c_char_p),C.POINTER(I));compile_shader=fn(g,'glCompileShader',None,U);get_shader=fn(g,'glGetShaderiv',None,U,U,C.POINTER(I));shaderlog=fn(g,'glGetShaderInfoLog',None,U,I,C.POINTER(I),C.c_char_p)
create_program=fn(g,'glCreateProgram',U);attach=fn(g,'glAttachShader',None,U,U);link=fn(g,'glLinkProgram',None,U);get_program=fn(g,'glGetProgramiv',None,U,U,C.POINTER(I));programlog=fn(g,'glGetProgramInfoLog',None,U,I,C.POINTER(I),C.c_char_p);use=fn(g,'glUseProgram',None,U)
program=create_program()
for t,source in s['shaders'].items():
 sh=create_shader(int(t));data=C.c_char_p(source.encode());src(sh,1,C.byref(data),None);compile_shader(sh);ok=I();get_shader(sh,0x8B81,C.byref(ok));log=C.create_string_buffer(4096);shaderlog(sh,len(log),None,log);assert ok.value,log.value.decode();attach(program,sh)
link(program);ok=I();get_program(program,0x8B82,C.byref(ok));log=C.create_string_buffer(4096);programlog(program,len(log),None,log);assert ok.value,log.value.decode();use(program);print('PASS exact scene GLSL shaders compiled and linked in native GLES2')
gen=fn(g,'glGenBuffers',None,I,C.POINTER(U));bindbuffer=fn(g,'glBindBuffer',None,U,U);data=fn(g,'glBufferData',None,U,C.c_ssize_t,P,U);attrib=fn(g,'glGetAttribLocation',I,U,C.c_char_p);uniform=fn(g,'glGetUniformLocation',I,U,C.c_char_p);enable_attr=fn(g,'glEnableVertexAttribArray',None,U);pointer=fn(g,'glVertexAttribPointer',None,U,I,U,B,I,P);mat=fn(g,'glUniformMatrix4fv',None,I,I,B,C.POINTER(F));vec=fn(g,'glUniform3fv',None,I,I,C.POINTER(F));scalar=fn(g,'glUniform1f',None,I,F);draw=fn(g,'glDrawArrays',None,U,I,I)
viewport=fn(g,'glViewport',None,I,I,I,I);clear_color=fn(g,'glClearColor',None,F,F,F,F);clear=fn(g,'glClear',None,U);enable=fn(g,'glEnable',None,U);blend=fn(g,'glBlendFunc',None,U,U);depthmask=fn(g,'glDepthMask',None,B);read=fn(g,'glReadPixels',None,I,I,I,I,U,U,P);error=fn(g,'glGetError',U);finish=fn(g,'glFinish',None)
buffers=(U*len(s['buffers']))();gen(len(buffers),buffers)
for i,values in enumerate(s['buffers']):
 arr=floats(values);bindbuffer(0x8892,buffers[i]);data(0x8892,C.sizeof(arr),C.cast(arr,P),0x88E4)
pa=attrib(program,b'p');na=attrib(program,b'n');assert pa>=0 and na>=0
u={k:uniform(program,k.encode()) for k in ['vp','pos','scale','color','material','tilt']};assert all(x>=0 for x in u.values());viewport(0,0,w,h);enable(0x0B71);enable(0x0BE2);blend(0x0302,0x0303);clear_color(*s['clear']);clear(0x4000|0x0100)
for o in s['draws']:
 depthmask(int(o['depthMask']));bindbuffer(0x8892,buffers[o['buffer']]);enable_attr(pa);enable_attr(na);pointer(pa,3,0x1406,0,24,P(0));pointer(na,3,0x1406,0,24,P(12));mat(u['vp'],1,0,floats(o['vp']))
 for k in ['pos','scale','color']:vec(u[k],1,floats(o[k]))
 scalar(u['material'],o['material']);scalar(u['tilt'],o['tilt']);draw(4,o['start'],o['count'])
finish();assert error()==0,'GLES draw error';pixels=(B*(w*h*4))();read(0,0,w,h,0x1908,0x1401,pixels);assert error()==0,'GLES read error';im=Image.frombytes('RGBA',(w,h),bytes(pixels)).transpose(Image.Transpose.FLIP_TOP_BOTTOM).convert('RGB');colors=im.getcolors(w*h);assert len(colors)>100,'blank frame';im.save(sys.argv[1]);print(f'PASS native draw: {len(s["draws"])} objects, {len(colors)} distinct colors, {w}x{h} pixels');terminate(d)
