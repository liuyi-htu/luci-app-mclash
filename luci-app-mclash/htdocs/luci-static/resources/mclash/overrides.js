// Generated from shared Mclash Dart code; rebuild with build-overrides.sh.
// SPDX-License-Identifier: GPL-3.0-only
'use strict';
'require baseclass';
'require mclash.i18n as i18n';
(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.vN(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.c(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.nc(b)
return new s(c,this)}:function(){if(s===null)s=A.nc(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.nc(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
no(a,b,c,d){return{i:a,p:b,e:c,x:d}},
kh(a){var s,r,q,p,o,n=a[v.dispatchPropertyName]
if(n==null)if($.nk==null){A.uY()
n=a[v.dispatchPropertyName]}if(n!=null){s=n.p
if(!1===s)return n.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return n.i
if(n.e===r)throw A.a(A.oh("Return interceptor for "+A.n(s(a,n))))}q=a.constructor
if(q==null)p=null
else{o=$.iH
if(o==null)o=$.iH=v.getIsolateTag("_$dart_js")
p=q[o]}if(p!=null)return p
p=A.v7(a)
if(p!=null)return p
if(typeof a=="function")return B.d5
s=Object.getPrototypeOf(a)
if(s==null)return B.aC
if(s===Object.prototype)return B.aC
if(typeof q=="function"){o=$.iH
if(o==null)o=$.iH=v.getIsolateTag("_$dart_js")
Object.defineProperty(q,o,{value:B.a2,enumerable:false,writable:true,configurable:true})
return B.a2}return B.a2},
o1(a,b){if(a<0||a>4294967295)throw A.a(A.ak(a,0,4294967295,"length",null))
return J.r_(new Array(a),b)},
hJ(a,b){if(a<0)throw A.a(A.a6("Length must be a non-negative integer: "+a))
return A.c(new Array(a),b.i("R<0>"))},
mx(a,b){if(a<0)throw A.a(A.a6("Length must be a non-negative integer: "+a))
return A.c(new Array(a),b.i("R<0>"))},
r_(a,b){var s=A.c(a,b.i("R<0>"))
s.$flags=1
return s},
r0(a,b){var s=t.J
return J.nL(s.a(a),s.a(b))},
o2(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
o3(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.o2(r))break;++b}return b},
o4(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.b(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.o2(q))break}return b},
bq(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dJ.prototype
return J.eZ.prototype}if(typeof a=="string")return J.bw.prototype
if(a==null)return J.dK.prototype
if(typeof a=="boolean")return J.eY.prototype
if(Array.isArray(a))return J.R.prototype
if(typeof a!="object"){if(typeof a=="function")return J.by.prototype
if(typeof a=="symbol")return J.cZ.prototype
if(typeof a=="bigint")return J.cY.prototype
return a}if(a instanceof A.u)return a
return J.kh(a)},
C(a){if(typeof a=="string")return J.bw.prototype
if(a==null)return a
if(Array.isArray(a))return J.R.prototype
if(typeof a!="object"){if(typeof a=="function")return J.by.prototype
if(typeof a=="symbol")return J.cZ.prototype
if(typeof a=="bigint")return J.cY.prototype
return a}if(a instanceof A.u)return a
return J.kh(a)},
a0(a){if(a==null)return a
if(Array.isArray(a))return J.R.prototype
if(typeof a!="object"){if(typeof a=="function")return J.by.prototype
if(typeof a=="symbol")return J.cZ.prototype
if(typeof a=="bigint")return J.cY.prototype
return a}if(a instanceof A.u)return a
return J.kh(a)},
uK(a){if(typeof a=="number")return J.cX.prototype
if(typeof a=="string")return J.bw.prototype
if(a==null)return a
if(!(a instanceof A.u))return J.cl.prototype
return a},
bN(a){if(typeof a=="string")return J.bw.prototype
if(a==null)return a
if(!(a instanceof A.u))return J.cl.prototype
return a},
uL(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.by.prototype
if(typeof a=="symbol")return J.cZ.prototype
if(typeof a=="bigint")return J.cY.prototype
return a}if(a instanceof A.u)return a
return J.kh(a)},
j(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bq(a).a9(a,b)},
f(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.v3(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.C(a).h(a,b)},
J(a,b,c){return J.a0(a).j(a,b,c)},
M(a,b){return J.a0(a).q(a,b)},
dt(a,b){return J.a0(a).R(a,b)},
mv(a,b){return J.bN(a).ca(a,b)},
qz(a,b,c){return J.bN(a).cb(a,b,c)},
b8(a,b){return J.a0(a).N(a,b)},
qA(a){return J.uL(a).eh(a)},
nL(a,b){return J.uK(a).aw(a,b)},
a1(a,b){return J.C(a).p(a,b)},
du(a,b){return J.a0(a).V(a,b)},
qB(a,b){return J.bN(a).aC(a,b)},
mw(a,b,c,d){return J.a0(a).bo(a,b,c,d)},
qC(a,b){return J.a0(a).ao(a,b)},
hb(a){return J.a0(a).gU(a)},
ar(a){return J.bq(a).gZ(a)},
c3(a){return J.C(a).gL(a)},
cJ(a){return J.C(a).ga5(a)},
r(a){return J.a0(a).gn(a)},
hc(a){return J.a0(a).gO(a)},
E(a){return J.C(a).gm(a)},
qD(a){return J.bq(a).gaJ(a)},
nM(a){return J.a0(a).gau(a)},
qE(a,b){return J.C(a).ae(a,b)},
qF(a,b,c){return J.C(a).af(a,b,c)},
az(a,b){return J.a0(a).M(a,b)},
aJ(a,b,c){return J.a0(a).aj(a,b,c)},
qG(a,b,c){return J.bN(a).bM(a,b,c)},
hd(a,b){return J.a0(a).C(a,b)},
he(a,b){return J.a0(a).az(a,b)},
qH(a,b){return J.C(a).sm(a,b)},
qI(a,b,c,d,e){return J.a0(a).ai(a,b,c,d,e)},
hf(a,b){return J.a0(a).av(a,b)},
nN(a,b){return J.a0(a).bx(a,b)},
dv(a,b){return J.bN(a).bl(a,b)},
dw(a,b){return J.bN(a).v(a,b)},
bR(a,b){return J.bN(a).F(a,b)},
nO(a,b,c){return J.bN(a).u(a,b,c)},
qJ(a,b){return J.a0(a).a7(a,b)},
qK(a){return J.a0(a).aK(a)},
T(a){return J.bq(a).t(a)},
bs(a,b){return J.a0(a).aY(a,b)},
cK(a,b){return J.a0(a).dm(a,b)},
eV:function eV(){},
eY:function eY(){},
dK:function dK(){},
dL:function dL(){},
bT:function bT(){},
fa:function fa(){},
cl:function cl(){},
by:function by(){},
cY:function cY(){},
cZ:function cZ(){},
R:function R(a){this.$ti=a},
eX:function eX(){},
hK:function hK(a){this.$ti=a},
bt:function bt(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cX:function cX(){},
dJ:function dJ(){},
eZ:function eZ(){},
bw:function bw(){}},A={mz:function mz(){},
hi(a,b,c){if(t.O.b(a))return new A.eb(a,b.i("@<0>").a4(c).i("eb<1,2>"))
return new A.c4(a,b.i("@<0>").a4(c).i("c4<1,2>"))},
o6(a){return new A.ca("Field '"+a+"' has been assigned during initialization.")},
o7(a){return new A.ca("Field '"+a+"' has not been initialized.")},
r1(a){return new A.ca("Field '"+a+"' has already been initialized.")},
kJ(a){var s,r=a^48
if(r<=9)return r
s=a|32
if(97<=s&&s<=102)return s-87
return-1},
bY(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
mI(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
h0(a,b,c){return a},
nn(a){var s,r
for(s=$.aZ.length,r=0;r<s;++r)if(a===$.aZ[r])return!0
return!1},
bf(a,b,c,d){A.as(b,"start")
if(c!=null){A.as(c,"end")
if(b>c)A.K(A.ak(b,0,c,"start",null))}return new A.ci(a,b,c,d.i("ci<0>"))},
hV(a,b,c,d){if(t.O.b(a))return new A.c6(a,b,c.i("@<0>").a4(d).i("c6<1,2>"))
return new A.bA(a,b,c.i("@<0>").a4(d).i("bA<1,2>"))},
rk(a,b,c){var s="takeCount"
A.cL(b,s,t.p)
A.as(b,s)
if(t.O.b(a))return new A.dG(a,b,c.i("dG<0>"))
return new A.ck(a,b,c.i("ck<0>"))},
of(a,b,c){var s="count"
if(t.O.b(a)){A.cL(b,s,t.p)
A.as(b,s)
return new A.cS(a,b,c.i("cS<0>"))}A.cL(b,s,t.p)
A.as(b,s)
return new A.bD(a,b,c.i("bD<0>"))},
qW(a,b,c){if(t.O.b(a))return new A.cR(a,b,c.i("cR<0>"))
return new A.bv(a,b,c.i("bv<0>"))},
a5(){return new A.ch("No element")},
eW(){return new A.ch("Too many elements")},
o0(){return new A.ch("Too few elements")},
ff(a,b,c,d,e){if(c-b<=32)A.re(a,b,c,d,e)
else A.rd(a,b,c,d,e)},
re(a,b,c,d,e){var s,r,q,p,o,n
for(s=b+1,r=J.C(a);s<=c;++s){q=r.h(a,s)
p=s
for(;;){if(p>b){o=d.$2(r.h(a,p-1),q)
if(typeof o!=="number")return o.aU()
o=o>0}else o=!1
if(!o)break
n=p-1
r.j(a,p,r.h(a,n))
p=n}r.j(a,p,q)}},
rd(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j=B.d.al(a5-a4+1,6),i=a4+j,h=a5-j,g=B.d.al(a4+a5,2),f=g-j,e=g+j,d=J.C(a3),c=d.h(a3,i),b=d.h(a3,f),a=d.h(a3,g),a0=d.h(a3,e),a1=d.h(a3,h),a2=a6.$2(c,b)
if(typeof a2!=="number")return a2.aU()
if(a2>0){s=b
b=c
c=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aU()
if(a2>0){s=a1
a1=a0
a0=s}a2=a6.$2(c,a)
if(typeof a2!=="number")return a2.aU()
if(a2>0){s=a
a=c
c=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aU()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(c,a0)
if(typeof a2!=="number")return a2.aU()
if(a2>0){s=a0
a0=c
c=s}a2=a6.$2(a,a0)
if(typeof a2!=="number")return a2.aU()
if(a2>0){s=a0
a0=a
a=s}a2=a6.$2(b,a1)
if(typeof a2!=="number")return a2.aU()
if(a2>0){s=a1
a1=b
b=s}a2=a6.$2(b,a)
if(typeof a2!=="number")return a2.aU()
if(a2>0){s=a
a=b
b=s}a2=a6.$2(a0,a1)
if(typeof a2!=="number")return a2.aU()
if(a2>0){s=a1
a1=a0
a0=s}d.j(a3,i,c)
d.j(a3,g,a)
d.j(a3,h,a1)
d.j(a3,f,d.h(a3,a4))
d.j(a3,e,d.h(a3,a5))
r=a4+1
q=a5-1
p=J.j(a6.$2(b,a0),0)
if(p)for(o=r;o<=q;++o){n=d.h(a3,o)
m=a6.$2(n,b)
if(m===0)continue
if(m<0){if(o!==r){d.j(a3,o,d.h(a3,r))
d.j(a3,r,n)}++r}else for(;;){m=a6.$2(d.h(a3,q),b)
if(m>0){--q
continue}else{l=q-1
if(m<0){d.j(a3,o,d.h(a3,r))
k=r+1
d.j(a3,r,d.h(a3,q))
d.j(a3,q,n)
q=l
r=k
break}else{d.j(a3,o,d.h(a3,q))
d.j(a3,q,n)
q=l
break}}}}else for(o=r;o<=q;++o){n=d.h(a3,o)
if(a6.$2(n,b)<0){if(o!==r){d.j(a3,o,d.h(a3,r))
d.j(a3,r,n)}++r}else if(a6.$2(n,a0)>0)for(;;)if(a6.$2(d.h(a3,q),a0)>0){--q
if(q<o)break
continue}else{l=q-1
if(a6.$2(d.h(a3,q),b)<0){d.j(a3,o,d.h(a3,r))
k=r+1
d.j(a3,r,d.h(a3,q))
d.j(a3,q,n)
r=k}else{d.j(a3,o,d.h(a3,q))
d.j(a3,q,n)}q=l
break}}a2=r-1
d.j(a3,a4,d.h(a3,a2))
d.j(a3,a2,b)
a2=q+1
d.j(a3,a5,d.h(a3,a2))
d.j(a3,a2,a0)
A.ff(a3,a4,r-2,a6,a7)
A.ff(a3,q+2,a5,a6,a7)
if(p)return
if(r<i&&q>h){while(J.j(a6.$2(d.h(a3,r),b),0))++r
while(J.j(a6.$2(d.h(a3,q),a0),0))--q
for(o=r;o<=q;++o){n=d.h(a3,o)
if(a6.$2(n,b)===0){if(o!==r){d.j(a3,o,d.h(a3,r))
d.j(a3,r,n)}++r}else if(a6.$2(n,a0)===0)for(;;)if(a6.$2(d.h(a3,q),a0)===0){--q
if(q<o)break
continue}else{l=q-1
if(a6.$2(d.h(a3,q),b)<0){d.j(a3,o,d.h(a3,r))
k=r+1
d.j(a3,r,d.h(a3,q))
d.j(a3,q,n)
r=k}else{d.j(a3,o,d.h(a3,q))
d.j(a3,q,n)}q=l
break}}A.ff(a3,r,q,a6,a7)}else A.ff(a3,r,q,a6,a7)},
bK:function bK(){},
dA:function dA(a,b){this.a=a
this.$ti=b},
c4:function c4(a,b){this.a=a
this.$ti=b},
eb:function eb(a,b){this.a=a
this.$ti=b},
e9:function e9(){},
iz:function iz(a,b){this.a=a
this.b=b},
iy:function iy(a,b){this.a=a
this.b=b},
c5:function c5(a,b){this.a=a
this.$ti=b},
ca:function ca(a){this.a=a},
aW:function aW(a){this.a=a},
i4:function i4(){},
A:function A(){},
F:function F(){},
ci:function ci(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
ad:function ad(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bA:function bA(a,b,c){this.a=a
this.b=b
this.$ti=c},
c6:function c6(a,b,c){this.a=a
this.b=b
this.$ti=c},
dQ:function dQ(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
W:function W(a,b,c){this.a=a
this.b=b
this.$ti=c},
v:function v(a,b,c){this.a=a
this.b=b
this.$ti=c},
bI:function bI(a,b,c){this.a=a
this.b=b
this.$ti=c},
ba:function ba(a,b,c){this.a=a
this.b=b
this.$ti=c},
dI:function dI(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ck:function ck(a,b,c){this.a=a
this.b=b
this.$ti=c},
dG:function dG(a,b,c){this.a=a
this.b=b
this.$ti=c},
e3:function e3(a,b,c){this.a=a
this.b=b
this.$ti=c},
bD:function bD(a,b,c){this.a=a
this.b=b
this.$ti=c},
cS:function cS(a,b,c){this.a=a
this.b=b
this.$ti=c},
dX:function dX(a,b,c){this.a=a
this.b=b
this.$ti=c},
c7:function c7(a){this.$ti=a},
dH:function dH(a){this.$ti=a},
bg:function bg(a,b){this.a=a
this.$ti=b},
bJ:function bJ(a,b){this.a=a
this.$ti=b},
bv:function bv(a,b,c){this.a=a
this.b=b
this.$ti=c},
cR:function cR(a,b,c){this.a=a
this.b=b
this.$ti=c},
c8:function c8(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.$ti=c},
aL:function aL(){},
aQ:function aQ(){},
d7:function d7(){},
fL:function fL(a){this.a=a},
dP:function dP(a,b){this.a=a
this.$ti=b},
ce:function ce(a,b){this.a=a
this.$ti=b},
eu:function eu(){},
nW(a,b,c){var s,r,q,p,o,n,m,l=A.l(a),k=A.Y(new A.X(a,l.i("X<1>")),!0,b),j=k.length,i=0
for(;;){if(!(i<j)){s=!0
break}r=k[i]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++i}if(s){q={}
for(p=0,i=0;i<k.length;k.length===j||(0,A.D)(k),++i,p=o){r=k[i]
c.a(a.h(0,r))
o=p+1
q[r]=p}n=A.Y(new A.aH(a,l.i("aH<2>")),!0,c)
m=new A.x(q,n,b.i("@<0>").a4(c).i("x<1,2>"))
m.$keys=k
return m}return new A.dD(A.ai(a,b,c),b.i("@<0>").a4(c).i("dD<1,2>"))},
nX(){throw A.a(A.Z("Cannot modify unmodifiable Map"))},
nY(){throw A.a(A.Z("Cannot modify constant Set"))},
q1(a){var s=v.mangledGlobalNames[a]
if(s!=null)return s
return"minified:"+a},
v3(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
n(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.T(a)
return s},
fc(a){var s,r=$.ob
if(r==null)r=$.ob=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
aO(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.b(m,3)
s=m[3]
if(b==null){if(s!=null)return parseInt(a,10)
if(m[2]!=null)return parseInt(a,16)
return n}if(b<2||b>36)throw A.a(A.ak(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
oc(a){var s,r
if(!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(a))return null
s=parseFloat(a)
if(isNaN(s)){r=B.a.J(a)
if(r==="NaN"||r==="+NaN"||r==="-NaN")return s
return null}return s},
fd(a){var s,r,q,p
if(a instanceof A.u)return A.aI(A.af(a),null)
s=J.bq(a)
if(s===B.d4||s===B.d6||t.ak.b(a)){r=B.ad(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aI(A.af(a),null)},
od(a){var s,r,q
if(a==null||typeof a=="number"||A.fY(a))return J.T(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aD)return a.t(0)
if(a instanceof A.aT)return a.e9(!0)
s=$.qx()
for(r=0;r<1;++r){q=s[r].hU(a)
if(q!=null)return q}return"Instance of '"+A.fd(a)+"'"},
r5(){if(!!self.location)return self.location.href
return null},
oa(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
r7(a){var s,r,q,p=A.c([],t.Z)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.D)(a),++r){q=a[r]
if(!A.b4(q))throw A.a(A.cB(q))
if(q<=65535)B.b.q(p,q)
else if(q<=1114111){B.b.q(p,55296+(B.d.aH(q-65536,10)&1023))
B.b.q(p,56320+(q&1023))}else throw A.a(A.cB(q))}return A.oa(p)},
r6(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.b4(q))throw A.a(A.cB(q))
if(q<0)throw A.a(A.cB(q))
if(q>65535)return A.r7(a)}return A.oa(a)},
r8(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
I(a){var s
if(0<=a){if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.d.aH(s,10)|55296)>>>0,s&1023|56320)}}throw A.a(A.ak(a,0,1114111,null,null))},
uS(a){throw A.a(A.cB(a))},
b(a,b){if(a==null)J.E(a)
throw A.a(A.ez(a,b))},
ez(a,b){var s,r="index"
if(!A.b4(b))return new A.b9(!0,b,r,null)
s=J.E(a)
if(b<0||b>=s)return A.eS(b,s,a,null,r)
return A.i0(b,r)},
uC(a,b,c){if(a<0||a>c)return A.ak(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.ak(b,a,c,"end",null)
return new A.b9(!0,b,"end",null)},
cB(a){return new A.b9(!0,a,null,null)},
a(a){return A.aq(a,new Error())},
aq(a,b){var s
if(a==null)a=new A.bG()
b.dartException=a
s=A.vQ
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
vQ(){return J.T(this.dartException)},
K(a,b){throw A.aq(a,b==null?new Error():b)},
L(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.K(A.ts(a,b,c),s)},
ts(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.e5("'"+s+"': Cannot "+o+" "+l+k+n)},
D(a){throw A.a(A.a2(a))},
bH(a){var s,r,q,p,o,n
a=A.ns(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.c([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.i9(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
ia(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
og(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
mA(a,b){var s=b==null,r=s?null:b.method
return new A.f_(a,r,s?null:b.receiver)},
br(a){if(a==null)return new A.f5(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.cH(a,a.dartException)
return A.u6(a)},
cH(a,b){if(t.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
u6(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.d.aH(r,16)&8191)===10)switch(q){case 438:return A.cH(a,A.mA(A.n(s)+" (Error "+q+")",null))
case 445:case 5007:A.n(s)
return A.cH(a,new A.dT())}}if(a instanceof TypeError){p=$.q9()
o=$.qa()
n=$.qb()
m=$.qc()
l=$.qf()
k=$.qg()
j=$.qe()
$.qd()
i=$.qi()
h=$.qh()
g=p.aW(s)
if(g!=null)return A.cH(a,A.mA(A.d(s),g))
else{g=o.aW(s)
if(g!=null){g.method="call"
return A.cH(a,A.mA(A.d(s),g))}else if(n.aW(s)!=null||m.aW(s)!=null||l.aW(s)!=null||k.aW(s)!=null||j.aW(s)!=null||m.aW(s)!=null||i.aW(s)!=null||h.aW(s)!=null){A.d(s)
return A.cH(a,new A.dT())}}return A.cH(a,new A.fo(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.e_()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cH(a,new A.b9(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.e_()
return a},
eB(a){if(a==null)return J.ar(a)
if(typeof a=="object")return A.fc(a)
return J.ar(a)},
uH(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.j(0,a[s],a[r])}return b},
uI(a,b){var s,r=a.length
for(s=0;s<r;++s)b.q(0,a[s])
return b},
tD(a,b,c,d,e,f){t.c.a(a)
switch(A.P(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.a(new A.fF("Unsupported number of arguments for wrapped closure"))},
ul(a,b){var s=a.$identity
if(!!s)return s
s=A.um(a,b)
a.$identity=s
return s},
um(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.tD)},
qR(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.fk().constructor.prototype):Object.create(new A.cO(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.nV(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.qN(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.nV(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
qN(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.a("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.qL)}throw A.a("Error in functionType of tearoff")},
qO(a,b,c,d){var s=A.nU
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
nV(a,b,c,d){if(c)return A.qQ(a,b,d)
return A.qO(b.length,d,a,b)},
qP(a,b,c,d){var s=A.nU,r=A.qM
switch(b?-1:a){case 0:throw A.a(new A.fe("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
qQ(a,b,c){var s,r
if($.nS==null)$.nS=A.nR("interceptor")
if($.nT==null)$.nT=A.nR("receiver")
s=b.length
r=A.qP(s,c,a,b)
return r},
nc(a){return A.qR(a)},
qL(a,b){return A.ep(v.typeUniverse,A.af(a.a),b)},
nU(a){return a.a},
qM(a){return a.b},
nR(a){var s,r,q,p=new A.cO("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.a(A.a6("Field name "+a+" not found."))},
pG(a){return v.getIsolateTag(a)},
wF(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
v7(a){var s,r,q,p,o,n=A.d($.pJ.$1(a)),m=$.k8[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.kN[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.bo($.pv.$2(a,n))
if(q!=null){m=$.k8[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.kN[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.kS(s)
$.k8[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.kN[n]=s
return s}if(p==="-"){o=A.kS(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.pS(a,s)
if(p==="*")throw A.a(A.oh(n))
if(v.leafTags[n]===true){o=A.kS(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.pS(a,s)},
pS(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.no(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
kS(a){return J.no(a,!1,null,!!a.$ic9)},
v9(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.kS(s)
else return J.no(s,c,null,null)},
uY(){if(!0===$.nk)return
$.nk=!0
A.uZ()},
uZ(){var s,r,q,p,o,n,m,l
$.k8=Object.create(null)
$.kN=Object.create(null)
A.uX()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.pT.$1(o)
if(n!=null){m=A.v9(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
uX(){var s,r,q,p,o,n,m=B.aX()
m=A.dl(B.aY,A.dl(B.aZ,A.dl(B.ae,A.dl(B.ae,A.dl(B.b_,A.dl(B.b0,A.dl(B.b1(B.ad),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.pJ=new A.kK(p)
$.pv=new A.kL(o)
$.pT=new A.kM(n)},
dl(a,b){return a(b)||b},
uw(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
my(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.a(A.B("Illegal RegExp pattern ("+String(o)+")",a,null))},
vF(a,b,c){var s
if(typeof b=="string")return a.indexOf(b,c)>=0
else if(b instanceof A.bx){s=B.a.F(a,c)
return b.b.test(s)}else return!J.mv(b,B.a.F(a,c)).gL(0)},
nf(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
vI(a,b,c,d){var s=b.cE(a,d)
if(s==null)return a
return A.nx(a,s.b.index,s.gK(),c)},
ns(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
S(a,b,c){var s
if(typeof b=="string")return A.vH(a,b,c)
if(b instanceof A.bx){s=b.gdR()
s.lastIndex=0
return a.replace(s,A.nf(c))}return A.vG(a,b,c)},
vG(a,b,c){var s,r,q,p
for(s=J.mv(b,a),s=s.gn(s),r=0,q="";s.k();){p=s.gl()
q=q+a.substring(r,p.gI())+c
r=p.gK()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
vH(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.ns(b),"g"),A.nf(c))},
vJ(a,b,c,d){var s,r,q,p
if(typeof b=="string"){s=a.indexOf(b,d)
if(s<0)return a
return A.nx(a,s,s+b.length,c)}if(b instanceof A.bx)return d===0?a.replace(b.b,A.nf(c)):A.vI(a,b,c,d)
r=J.qz(b,a,d)
q=r.gn(r)
if(!q.k())return a
p=q.gl()
return B.a.b3(a,p.gI(),p.gK(),c)},
nx(a,b,c,d){return a.substring(0,b)+d+a.substring(c)},
bi:function bi(a,b){this.a=a
this.b=b},
dd:function dd(a,b){this.a=a
this.b=b},
cw:function cw(a,b){this.a=a
this.b=b},
bj:function bj(a,b){this.a=a
this.b=b},
ej:function ej(a,b){this.a=a
this.b=b},
de:function de(a,b){this.a=a
this.b=b},
ek:function ek(a,b,c){this.a=a
this.b=b
this.c=c},
dD:function dD(a,b){this.a=a
this.$ti=b},
dC:function dC(){},
x:function x(a,b,c){this.a=a
this.b=b
this.$ti=c},
cs:function cs(a,b){this.a=a
this.$ti=b},
ct:function ct(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dE:function dE(){},
cP:function cP(a,b,c){this.a=a
this.b=b
this.$ti=c},
eT:function eT(){},
cU:function cU(a,b){this.a=a
this.$ti=b},
dW:function dW(){},
i9:function i9(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dT:function dT(){},
f_:function f_(a,b,c){this.a=a
this.b=b
this.c=c},
fo:function fo(a){this.a=a},
f5:function f5(a){this.a=a},
aD:function aD(){},
eJ:function eJ(){},
eK:function eK(){},
fm:function fm(){},
fk:function fk(){},
cO:function cO(a,b){this.a=a
this.b=b},
fe:function fe(a){this.a=a},
aX:function aX(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
hM:function hM(a,b){this.a=a
this.b=b},
hL:function hL(a){this.a=a},
hQ:function hQ(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
X:function X(a,b){this.a=a
this.$ti=b},
an:function an(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aH:function aH(a,b){this.a=a
this.$ti=b},
aG:function aG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
U:function U(a,b){this.a=a
this.$ti=b},
bz:function bz(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dM:function dM(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
kK:function kK(a){this.a=a},
kL:function kL(a){this.a=a},
kM:function kM(a){this.a=a},
aT:function aT(){},
bh:function bh(){},
dc:function dc(){},
bx:function bx(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
db:function db(a){this.b=a},
fz:function fz(a,b,c){this.a=a
this.b=b
this.c=c},
fA:function fA(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
d6:function d6(a,b){this.a=a
this.c=b},
fM:function fM(a,b,c){this.a=a
this.b=b
this.c=c},
fN:function fN(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
vN(a){throw A.aq(A.o6(a),new Error())},
vP(){throw A.aq(A.o7(""),new Error())},
vO(){throw A.aq(A.r1(""),new Error())},
h7(){throw A.aq(A.o6(""),new Error())},
ow(){var s=new A.fC("")
return s.b=s},
iA(a){var s=new A.fC(a)
return s.b=s},
fC:function fC(a){this.a=a
this.b=null},
tt(a){return a},
r4(a,b,c){var s=new DataView(a,b)
return s},
mF(a){return new Uint8Array(a)},
fX(a,b,c){if(a>>>0!==a||a>=c)throw A.a(A.ez(b,a))},
p4(a,b,c){var s
if(!(a>>>0!==a))s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.a(A.uC(a,b,c))
return b},
cc:function cc(){},
dR:function dR(){},
iW:function iW(a){this.a=a},
f2:function f2(){},
bb:function bb(){},
bm:function bm(){},
f3:function f3(){},
f4:function f4(){},
dS:function dS(){},
cd:function cd(){},
eg:function eg(){},
eh:function eh(){},
mG(a,b){var s=b.c
return s==null?b.c=A.en(a,"o_",[b.x]):s},
oe(a){var s=a.w
if(s===6||s===7)return A.oe(a.x)
return s===11||s===12},
rc(a){return a.as},
b5(a){return A.iV(v.typeUniverse,a,!1)},
v0(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.c1(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
c1(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.c1(a1,s,a3,a4)
if(r===s)return a2
return A.oJ(a1,r,!0)
case 7:s=a2.x
r=A.c1(a1,s,a3,a4)
if(r===s)return a2
return A.oI(a1,r,!0)
case 8:q=a2.y
p=A.dk(a1,q,a3,a4)
if(p===q)return a2
return A.en(a1,a2.x,p)
case 9:o=a2.x
n=A.c1(a1,o,a3,a4)
m=a2.y
l=A.dk(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.mV(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.dk(a1,j,a3,a4)
if(i===j)return a2
return A.oK(a1,k,i)
case 11:h=a2.x
g=A.c1(a1,h,a3,a4)
f=a2.y
e=A.u_(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.oH(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.dk(a1,d,a3,a4)
o=a2.x
n=A.c1(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.mW(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.a(A.eH("Attempted to substitute unexpected RTI kind "+a0))}},
dk(a,b,c,d){var s,r,q,p,o=b.length,n=A.j6(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.c1(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
u0(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.j6(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.c1(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
u_(a,b,c,d){var s,r=b.a,q=A.dk(a,r,c,d),p=b.b,o=A.dk(a,p,c,d),n=b.c,m=A.u0(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fG()
s.a=q
s.b=o
s.c=m
return s},
c(a,b){a[v.arrayRti]=b
return a},
jY(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.uN(s)
return a.$S()}return null},
v_(a,b){var s
if(A.oe(b))if(a instanceof A.aD){s=A.jY(a)
if(s!=null)return s}return A.af(a)},
af(a){if(a instanceof A.u)return A.l(a)
if(Array.isArray(a))return A.z(a)
return A.n2(J.bq(a))},
z(a){var s=a[v.arrayRti],r=t.gn
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
l(a){var s=a.$ti
return s!=null?s:A.n2(a)},
n2(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.tB(a,s)},
tB(a,b){var s=a instanceof A.aD?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.t1(v.typeUniverse,s.name)
b.$ccache=r
return r},
uN(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.iV(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
ki(a){return A.bp(A.l(a))},
ni(a){var s=A.jY(a)
return A.bp(s==null?A.af(a):s)},
n7(a){var s
if(a instanceof A.aT)return A.uG(a.$r,a.cF())
s=a instanceof A.aD?A.jY(a):null
if(s!=null)return s
if(t.dm.b(a))return J.qD(a).a
if(Array.isArray(a))return A.z(a)
return A.af(a)},
bp(a){var s=a.r
return s==null?a.r=new A.iU(a):s},
uG(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.b(q,0)
s=A.ep(v.typeUniverse,A.n7(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.b(q,r)
s=A.oL(v.typeUniverse,s,A.n7(q[r]))}return A.ep(v.typeUniverse,s,a)},
ds(a){return A.bp(A.iV(v.typeUniverse,a,!1))},
tA(a){var s=this
s.b=A.tX(s)
return s.b(a)},
tX(a){var s,r,q,p,o
if(a===t.K)return A.tJ
if(A.cF(a))return A.tN
s=a.w
if(s===6)return A.tx
if(s===1)return A.pf
if(s===7)return A.tE
r=A.tW(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cF)){a.f="$i"+q
if(q==="p")return A.tH
if(a===t.v)return A.tG
return A.tM}}else if(s===10){p=A.uw(a.x,a.y)
o=p==null?A.pf:p
return o==null?A.fW(o):o}return A.tv},
tW(a){if(a.w===8){if(a===t.p)return A.b4
if(a===t.A||a===t.n)return A.tI
if(a===t.N)return A.tL
if(a===t.y)return A.fY}return null},
tz(a){var s=this,r=A.tu
if(A.cF(s))r=A.tm
else if(s===t.K)r=A.fW
else if(A.dm(s)){r=A.tw
if(s===t.gs)r=A.je
else if(s===t.dk)r=A.bo
else if(s===t.fQ)r=A.n0
else if(s===t.cg)r=A.p3
else if(s===t.cD)r=A.tj
else if(s===t.an)r=A.tl}else if(s===t.p)r=A.P
else if(s===t.N)r=A.d
else if(s===t.y)r=A.jd
else if(s===t.n)r=A.p2
else if(s===t.A)r=A.ti
else if(s===t.v)r=A.tk
s.a=r
return s.a(a)},
tv(a){var s=this
if(a==null)return A.dm(s)
return A.pP(v.typeUniverse,A.v_(a,s),s)},
tx(a){if(a==null)return!0
return this.x.b(a)},
tM(a){var s,r=this
if(a==null)return A.dm(r)
s=r.f
if(a instanceof A.u)return!!a[s]
return!!J.bq(a)[s]},
tH(a){var s,r=this
if(a==null)return A.dm(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.u)return!!a[s]
return!!J.bq(a)[s]},
tG(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.u)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
pe(a){if(typeof a=="object"){if(a instanceof A.u)return t.v.b(a)
return!0}if(typeof a=="function")return!0
return!1},
tu(a){var s=this
if(a==null){if(A.dm(s))return a}else if(s.b(a))return a
throw A.aq(A.p8(a,s),new Error())},
tw(a){var s=this
if(a==null||s.b(a))return a
throw A.aq(A.p8(a,s),new Error())},
p8(a,b){return new A.dg("TypeError: "+A.ox(a,A.aI(b,null)))},
ug(a,b,c,d){if(A.pP(v.typeUniverse,a,b))return a
throw A.aq(A.rU("The type argument '"+A.aI(a,null)+"' is not a subtype of the type variable bound '"+A.aI(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
ox(a,b){return A.eQ(a)+": type '"+A.aI(A.n7(a),null)+"' is not a subtype of type '"+b+"'"},
rU(a){return new A.dg("TypeError: "+a)},
b3(a,b){return new A.dg("TypeError: "+A.ox(a,b))},
tE(a){var s=this
return s.x.b(a)||A.mG(v.typeUniverse,s).b(a)},
tJ(a){return a!=null},
fW(a){if(a!=null)return a
throw A.aq(A.b3(a,"Object"),new Error())},
tN(a){return!0},
tm(a){return a},
pf(a){return!1},
fY(a){return!0===a||!1===a},
jd(a){if(!0===a)return!0
if(!1===a)return!1
throw A.aq(A.b3(a,"bool"),new Error())},
n0(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.aq(A.b3(a,"bool?"),new Error())},
ti(a){if(typeof a=="number")return a
throw A.aq(A.b3(a,"double"),new Error())},
tj(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aq(A.b3(a,"double?"),new Error())},
b4(a){return typeof a=="number"&&Math.floor(a)===a},
P(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.aq(A.b3(a,"int"),new Error())},
je(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.aq(A.b3(a,"int?"),new Error())},
tI(a){return typeof a=="number"},
p2(a){if(typeof a=="number")return a
throw A.aq(A.b3(a,"num"),new Error())},
p3(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aq(A.b3(a,"num?"),new Error())},
tL(a){return typeof a=="string"},
d(a){if(typeof a=="string")return a
throw A.aq(A.b3(a,"String"),new Error())},
bo(a){if(typeof a=="string")return a
if(a==null)return a
throw A.aq(A.b3(a,"String?"),new Error())},
tk(a){if(A.pe(a))return a
throw A.aq(A.b3(a,"JSObject"),new Error())},
tl(a){if(a==null)return a
if(A.pe(a))return a
throw A.aq(A.b3(a,"JSObject?"),new Error())},
pk(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aI(a[q],b)
return s},
tT(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.pk(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aI(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
p9(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.c([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.q(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.b(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aI(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aI(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aI(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aI(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aI(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aI(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aI(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aI(a.x,b)+">"
if(l===8){p=A.u5(a.x)
o=a.y
return o.length>0?p+("<"+A.pk(o,b)+">"):p}if(l===10)return A.tT(a,b)
if(l===11)return A.p9(a,b,null)
if(l===12)return A.p9(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.b(b,n)
return b[n]}return"?"},
u5(a){var s=v.mangledGlobalNames[a]
if(s!=null)return s
return"minified:"+a},
t2(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
t1(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.iV(a,b,!1)
else if(typeof m=="number"){s=m
r=A.eo(a,5,"#")
q=A.j6(s)
for(p=0;p<s;++p)q[p]=r
o=A.en(a,b,q)
n[b]=o
return o}else return m},
t0(a,b){return A.p_(a.tR,b)},
t_(a,b){return A.p_(a.eT,b)},
iV(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.oD(A.oB(a,null,b,!1))
r.set(b,s)
return s},
ep(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.oD(A.oB(a,b,c,!0))
q.set(c,r)
return r},
oL(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.mV(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
c0(a,b){b.a=A.tz
b.b=A.tA
return b},
eo(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bc(null,null)
s.w=b
s.as=c
r=A.c0(a,s)
a.eC.set(c,r)
return r},
oJ(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.rY(a,b,r,c)
a.eC.set(r,s)
return s},
rY(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cF(b))if(!(b===t.b||b===t.u))if(s!==6)r=s===7&&A.dm(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.bc(null,null)
q.w=6
q.x=b
q.as=c
return A.c0(a,q)},
oI(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.rW(a,b,r,c)
a.eC.set(r,s)
return s},
rW(a,b,c,d){var s,r
if(d){s=b.w
if(A.cF(b)||b===t.K)return b
else if(s===1)return A.en(a,"o_",[b])
else if(b===t.b||b===t.u)return t.eH}r=new A.bc(null,null)
r.w=7
r.x=b
r.as=c
return A.c0(a,r)},
rZ(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bc(null,null)
s.w=13
s.x=b
s.as=q
r=A.c0(a,s)
a.eC.set(q,r)
return r},
em(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
rV(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
en(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.em(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bc(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.c0(a,r)
a.eC.set(p,q)
return q},
mV(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.em(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bc(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.c0(a,o)
a.eC.set(q,n)
return n},
oK(a,b,c){var s,r,q="+"+(b+"("+A.em(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bc(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.c0(a,s)
a.eC.set(q,r)
return r},
oH(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.em(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.em(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.rV(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bc(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.c0(a,p)
a.eC.set(r,o)
return o},
mW(a,b,c,d){var s,r=b.as+("<"+A.em(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.rX(a,b,c,r,d)
a.eC.set(r,s)
return s},
rX(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.j6(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.c1(a,b,r,0)
m=A.dk(a,c,r,0)
return A.mW(a,n,m,c!==m)}}l=new A.bc(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.c0(a,l)},
oB(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
oD(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.rP(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.oC(a,r,l,k,!1)
else if(q===46)r=A.oC(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cv(a.u,a.e,k.pop()))
break
case 94:k.push(A.rZ(a.u,k.pop()))
break
case 35:k.push(A.eo(a.u,5,"#"))
break
case 64:k.push(A.eo(a.u,2,"@"))
break
case 126:k.push(A.eo(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.rR(a,k)
break
case 38:A.rQ(a,k)
break
case 63:p=a.u
k.push(A.oJ(p,A.cv(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.oI(p,A.cv(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.rO(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.oE(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.rT(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.cv(a.u,a.e,m)},
rP(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
oC(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.t2(s,o.x)[p]
if(n==null)A.K('No "'+p+'" in "'+A.rc(o)+'"')
d.push(A.ep(s,o,n))}else d.push(p)
return m},
rR(a,b){var s,r=a.u,q=A.oA(a,b),p=b.pop()
if(typeof p=="string")b.push(A.en(r,p,q))
else{s=A.cv(r,a.e,p)
switch(s.w){case 11:b.push(A.mW(r,s,q,a.n))
break
default:b.push(A.mV(r,s,q))
break}}},
rO(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.oA(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cv(p,a.e,o)
q=new A.fG()
q.a=s
q.b=n
q.c=m
b.push(A.oH(p,r,q))
return
case-4:b.push(A.oK(p,b.pop(),s))
return
default:throw A.a(A.eH("Unexpected state under `()`: "+A.n(o)))}},
rQ(a,b){var s=b.pop()
if(0===s){b.push(A.eo(a.u,1,"0&"))
return}if(1===s){b.push(A.eo(a.u,4,"1&"))
return}throw A.a(A.eH("Unexpected extended operation "+A.n(s)))},
oA(a,b){var s=b.splice(a.p)
A.oE(a.u,a.e,s)
a.p=b.pop()
return s},
cv(a,b,c){if(typeof c=="string")return A.en(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.rS(a,b,c)}else return c},
oE(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cv(a,b,c[s])},
rT(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cv(a,b,c[s])},
rS(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.a(A.eH("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.a(A.eH("Bad index "+c+" for "+b.t(0)))},
pP(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.at(a,b,null,c,null)
r.set(c,s)}return s},
at(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cF(d))return!0
s=b.w
if(s===4)return!0
if(A.cF(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.at(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.u){if(q===7)return A.at(a,b,c,d.x,e)
return d===p||d===t.u||q===6}if(d===t.K){if(s===7)return A.at(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.at(a,b.x,c,d,e))return!1
return A.at(a,A.mG(a,b),c,d,e)}if(s===6)return A.at(a,p,c,d,e)&&A.at(a,b.x,c,d,e)
if(q===7){if(A.at(a,b,c,d.x,e))return!0
return A.at(a,b,c,A.mG(a,d),e)}if(q===6)return A.at(a,b,c,p,e)||A.at(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.c)return!0
o=s===10
if(o&&d===t.fl)return!0
if(q===12){if(b===t.cj)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.at(a,j,c,i,e)||!A.at(a,i,e,j,c))return!1}return A.pd(a,b.x,c,d.x,e)}if(q===11){if(b===t.cj)return!0
if(p)return!1
return A.pd(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.tF(a,b,c,d,e)}if(o&&q===10)return A.tK(a,b,c,d,e)
return!1},
pd(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.at(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.at(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.at(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.at(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.at(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
tF(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.ep(a,b,r[o])
return A.p1(a,p,null,c,d.y,e)}return A.p1(a,b.y,null,c,d.y,e)},
p1(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.at(a,b[s],d,e[s],f))return!1
return!0},
tK(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.at(a,r[s],c,q[s],e))return!1
return!0},
dm(a){var s=a.w,r=!0
if(!(a===t.b||a===t.u))if(!A.cF(a))if(s!==6)r=s===7&&A.dm(a.x)
return r},
cF(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
p_(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
j6(a){return a>0?new Array(a):v.typeUniverse.sEA},
bc:function bc(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fG:function fG(){this.c=this.b=this.a=null},
iU:function iU(a){this.a=a},
fE:function fE(){},
dg:function dg(a){this.a=a},
oG(a,b,c){return 0},
el:function el(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
df:function df(a,b){this.a=a
this.$ti=b},
bU(a,b,c,d){if(b==null){if(a==null)return new A.aX(c.i("@<0>").a4(d).i("aX<1,2>"))
b=A.uj()}else{if(A.us()===b&&A.ur()===a)return new A.dM(c.i("@<0>").a4(d).i("dM<1,2>"))
if(a==null)a=A.ui()}return A.rN(a,b,null,c,d)},
V(a,b,c){return b.i("@<0>").a4(c).i("hP<1,2>").a(A.uH(a,new A.aX(b.i("@<0>").a4(c).i("aX<1,2>"))))},
m(a,b){return new A.aX(a.i("@<0>").a4(b).i("aX<1,2>"))},
rN(a,b,c,d,e){return new A.ed(a,b,new A.iM(d),d.i("@<0>").a4(e).i("ed<1,2>"))},
mT(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
mC(a){return new A.aS(a.i("aS<0>"))},
ac(a){return new A.aS(a.i("aS<0>"))},
dO(a,b){return b.i("mB<0>").a(A.uI(a,new A.aS(b.i("aS<0>"))))},
mU(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
fK(a,b,c){var s=new A.cu(a,b,c.i("cu<0>"))
s.c=a.e
return s},
tp(a,b){return J.j(a,b)},
tq(a){return J.ar(a)},
ai(a,b,c){var s=A.bU(null,null,b,c)
a.ao(0,new A.hR(s,b,c))
return s},
a7(a,b,c){var s=A.bU(null,null,b,c)
s.R(0,a)
return s},
aM(a,b){var s,r,q=A.mC(b)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.D)(a),++r)q.q(0,b.a(a[r]))
return q},
d_(a,b){var s=A.mC(b)
s.R(0,a)
return s},
r3(a,b){var s=t.J
return J.nL(s.a(a),s.a(b))},
mE(a){var s,r
if(A.nn(a))return"{...}"
s=new A.a8("")
try{r={}
B.b.q($.aZ,a)
s.a+="{"
r.a=!0
a.ao(0,new A.hU(r,s))
s.a+="}"}finally{if(0>=$.aZ.length)return A.b($.aZ,-1)
$.aZ.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
ed:function ed(a,b,c,d){var _=this
_.w=a
_.x=b
_.y=c
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=d},
iM:function iM(a){this.a=a},
cr:function cr(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
d9:function d9(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
ec:function ec(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aS:function aS(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
da:function da(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fJ:function fJ(a){this.a=a
this.c=this.b=null},
cu:function cu(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
e4:function e4(a,b){this.a=a
this.$ti=b},
hR:function hR(a,b,c){this.a=a
this.b=b
this.c=c},
w:function w(){},
G:function G(){},
hT:function hT(a){this.a=a},
hU:function hU(a,b){this.a=a
this.b=b},
d8:function d8(){},
ee:function ee(a,b){this.a=a
this.$ti=b},
ef:function ef(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.$ti=c},
aC:function aC(){},
d0:function d0(){},
bn:function bn(a,b){this.a=a
this.$ti=b},
bd:function bd(){},
c_:function c_(){},
dh:function dh(){},
tP(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.br(r)
q=A.B(String(s),null,null)
throw A.a(q)}q=A.jf(p)
return q},
jf(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.fH(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.jf(a[s])
return a},
tf(a,b,c){var s,r,q,p,o=c-b
if(o<=4096)s=$.qr()
else s=new Uint8Array(o)
for(r=J.C(a),q=0;q<o;++q){p=r.h(a,b+q)
if((p&255)!==p)p=255
s[q]=p}return s},
te(a,b,c,d){var s=a?$.qq():$.qp()
if(s==null)return null
if(0===c&&d===b.length)return A.oZ(s,b)
return A.oZ(s,b.subarray(c,d))},
oZ(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
nQ(a,b,c,d,e,f){if(B.d.aN(f,4)!==0)throw A.a(A.B("Invalid base64 padding, padded length must be multiple of four, is "+f,a,c))
if(d+e!==f)throw A.a(A.B("Invalid base64 padding, '=' not at the end",a,b))
if(e>2)throw A.a(A.B("Invalid base64 padding, more than two '=' characters",a,b))},
rw(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m,l,k,j,i=a0>>>2,h=3-(a0&3)
for(s=b.length,r=a.length,q=f.$flags|0,p=c,o=0;p<d;++p){if(!(p<s))return A.b(b,p)
n=b[p]
o|=n
i=(i<<8|n)&16777215;--h
if(h===0){m=g+1
l=i>>>18&63
if(!(l<r))return A.b(a,l)
q&2&&A.L(f)
k=f.length
if(!(g<k))return A.b(f,g)
f[g]=a.charCodeAt(l)
g=m+1
l=i>>>12&63
if(!(l<r))return A.b(a,l)
if(!(m<k))return A.b(f,m)
f[m]=a.charCodeAt(l)
m=g+1
l=i>>>6&63
if(!(l<r))return A.b(a,l)
if(!(g<k))return A.b(f,g)
f[g]=a.charCodeAt(l)
g=m+1
l=i&63
if(!(l<r))return A.b(a,l)
if(!(m<k))return A.b(f,m)
f[m]=a.charCodeAt(l)
i=0
h=3}}if(o>=0&&o<=255){if(h<3){m=g+1
j=m+1
if(3-h===1){s=i>>>2&63
if(!(s<r))return A.b(a,s)
q&2&&A.L(f)
q=f.length
if(!(g<q))return A.b(f,g)
f[g]=a.charCodeAt(s)
s=i<<4&63
if(!(s<r))return A.b(a,s)
if(!(m<q))return A.b(f,m)
f[m]=a.charCodeAt(s)
g=j+1
if(!(j<q))return A.b(f,j)
f[j]=61
if(!(g<q))return A.b(f,g)
f[g]=61}else{s=i>>>10&63
if(!(s<r))return A.b(a,s)
q&2&&A.L(f)
q=f.length
if(!(g<q))return A.b(f,g)
f[g]=a.charCodeAt(s)
s=i>>>4&63
if(!(s<r))return A.b(a,s)
if(!(m<q))return A.b(f,m)
f[m]=a.charCodeAt(s)
g=j+1
s=i<<2&63
if(!(s<r))return A.b(a,s)
if(!(j<q))return A.b(f,j)
f[j]=a.charCodeAt(s)
if(!(g<q))return A.b(f,g)
f[g]=61}return 0}return(i<<2|3-h)>>>0}for(p=c;p<d;){if(!(p<s))return A.b(b,p)
n=b[p]
if(n>255)break;++p}if(!(p<s))return A.b(b,p)
throw A.a(A.nP(b,"Not a byte value at index "+p+": 0x"+B.d.cj(b[p],16),null))},
rv(a,b,c,d,a0,a1){var s,r,q,p,o,n,m,l,k,j,i="Invalid encoding before padding",h="Invalid character",g=B.d.aH(a1,2),f=a1&3,e=$.nE()
for(s=a.length,r=e.length,q=d.$flags|0,p=b,o=0;p<c;++p){if(!(p<s))return A.b(a,p)
n=a.charCodeAt(p)
o|=n
m=n&127
if(!(m<r))return A.b(e,m)
l=e[m]
if(l>=0){g=(g<<6|l)&16777215
f=f+1&3
if(f===0){k=a0+1
q&2&&A.L(d)
m=d.length
if(!(a0<m))return A.b(d,a0)
d[a0]=g>>>16&255
a0=k+1
if(!(k<m))return A.b(d,k)
d[k]=g>>>8&255
k=a0+1
if(!(a0<m))return A.b(d,a0)
d[a0]=g&255
a0=k
g=0}continue}else if(l===-1&&f>1){if(o>127)break
if(f===3){if((g&3)!==0)throw A.a(A.B(i,a,p))
k=a0+1
q&2&&A.L(d)
s=d.length
if(!(a0<s))return A.b(d,a0)
d[a0]=g>>>10
if(!(k<s))return A.b(d,k)
d[k]=g>>>2}else{if((g&15)!==0)throw A.a(A.B(i,a,p))
q&2&&A.L(d)
if(!(a0<d.length))return A.b(d,a0)
d[a0]=g>>>4}j=(3-f)*3
if(n===37)j+=2
return A.oo(a,p+1,c,-j-1)}throw A.a(A.B(h,a,p))}if(o>=0&&o<=127)return(g<<2|f)>>>0
for(p=b;p<c;++p){if(!(p<s))return A.b(a,p)
if(a.charCodeAt(p)>127)break}throw A.a(A.B(h,a,p))},
rt(a,b,c,d){var s=A.ru(a,b,c),r=(d&3)+(s-b),q=B.d.aH(r,2)*3,p=r&3
if(p!==0&&s<c)q+=p-1
if(q>0)return new Uint8Array(q)
return $.qj()},
ru(a,b,c){var s,r=a.length,q=c,p=q,o=0
for(;;){if(!(p>b&&o<2))break
A:{--p
if(!(p>=0&&p<r))return A.b(a,p)
s=a.charCodeAt(p)
if(s===61){++o
q=p
break A}if((s|32)===100){if(p===b)break;--p
if(!(p>=0&&p<r))return A.b(a,p)
s=a.charCodeAt(p)}if(s===51){if(p===b)break;--p
if(!(p>=0&&p<r))return A.b(a,p)
s=a.charCodeAt(p)}if(s===37){++o
q=p
break A}break}}return q},
oo(a,b,c,d){var s,r,q
if(b===c)return d
s=-d-1
for(r=a.length;s>0;){if(!(b<r))return A.b(a,b)
q=a.charCodeAt(b)
if(s===3){if(q===61){s-=3;++b
break}if(q===37){--s;++b
if(b===c)break
if(!(b<r))return A.b(a,b)
q=a.charCodeAt(b)}else break}if((s>3?s-3:s)===2){if(q!==51)break;++b;--s
if(b===c)break
if(!(b<r))return A.b(a,b)
q=a.charCodeAt(b)}if((q|32)!==100)break;++b;--s
if(b===c)break}if(b!==c)throw A.a(A.B("Invalid padding character",a,b))
return-s-1},
o5(a,b,c){return new A.dN(a,b)},
tr(a){return a.hT()},
rL(a,b){return new A.iJ(a,[],A.un())},
rM(a,b,c){var s,r=new A.a8(""),q=A.rL(r,b)
q.ck(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
tg(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
fH:function fH(a,b){this.a=a
this.b=b
this.c=null},
iI:function iI(a){this.a=a},
fI:function fI(a){this.a=a},
j4:function j4(){},
j3:function j3(){},
cN:function cN(a){this.a=a},
eI:function eI(a){this.a=a},
iu:function iu(a){this.a=0
this.b=a},
hh:function hh(){},
it:function it(){this.a=0},
aK:function aK(){},
eM:function eM(){},
eP:function eP(){},
dN:function dN(a,b){this.a=a
this.b=b},
f1:function f1(a,b){this.a=a
this.b=b},
f0:function f0(){},
hO:function hO(a){this.b=a},
hN:function hN(a){this.a=a},
iK:function iK(){},
iL:function iL(a,b){this.a=a
this.b=b},
iJ:function iJ(a,b,c){this.c=a
this.a=b
this.b=c},
ft:function ft(){},
ig:function ig(){},
j5:function j5(a){this.b=0
this.c=a},
ie:function ie(a){this.a=a},
j2:function j2(a){this.a=a
this.b=16
this.c=0},
rB(a,b){var s,r,q=$.aV(),p=a.length,o=4-p%4
if(o===4)o=0
for(s=0,r=0;r<p;++r){s=s*10+a.charCodeAt(r)-48;++o
if(o===4){q=q.ah(0,$.nF()).bS(0,A.cq(s))
s=0
o=0}}if(b)return q.aV(0)
return q},
mR(a){if(48<=a&&a<=57)return a-48
return(a|32)-97+10},
rC(a,b,c){var s,r,q,p,o,n,m,l=a.length,k=l-b,j=B.av.hq(k/4),i=new Uint16Array(j),h=j-1,g=k-h*4
for(s=b,r=0,q=0;q<g;++q,s=p){p=s+1
if(!(s<l))return A.b(a,s)
o=A.mR(a.charCodeAt(s))
if(o>=16)return null
r=r*16+o}n=h-1
if(!(h>=0&&h<j))return A.b(i,h)
i[h]=r
for(;s<l;n=m){for(r=0,q=0;q<4;++q,s=p){p=s+1
if(!(s>=0&&s<l))return A.b(a,s)
o=A.mR(a.charCodeAt(s))
if(o>=16)return null
r=r*16+o}m=n-1
if(!(n>=0&&n<j))return A.b(i,n)
i[n]=r}if(j===1){if(0>=j)return A.b(i,0)
l=i[0]===0}else l=!1
if(l)return $.aV()
l=A.aR(j,i)
return new A.ap(l===0?!1:c,i,l)},
rD(a,b,c){var s,r,q,p=$.aV(),o=A.cq(b)
for(s=a.length,r=0;r<s;++r){q=A.mR(a.charCodeAt(r))
if(q>=b)return null
p=p.ah(0,o).bS(0,A.cq(q))}if(c)return p.aV(0)
return p},
rF(a,b){var s,r,q,p,o,n,m,l=null
if(a==="")return l
s=$.ql().ej(a)
if(s==null)return l
r=s.b
q=r.length
if(1>=q)return A.b(r,1)
p=r[1]==="-"
if(4>=q)return A.b(r,4)
o=r[4]
n=r[3]
if(5>=q)return A.b(r,5)
m=r[5]
if(b<2||b>36)throw A.a(A.ak(b,2,36,"radix",l))
if(b===10&&o!=null)return A.rB(o,p)
if(b===16)r=o!=null||m!=null
else r=!1
if(r){if(o==null){m.toString
r=m}else r=o
return A.rC(r,0,p)}r=o==null?m:o
if(r==null){n.toString
r=n}return A.rD(r,b,p)},
aR(a,b){var s,r=b.length
for(;;){if(a>0){s=a-1
if(!(s<r))return A.b(b,s)
s=b[s]===0}else s=!1
if(!s)break;--a}return a},
mQ(a,b,c,d){var s,r,q,p=new Uint16Array(d),o=c-b
for(s=a.length,r=0;r<o;++r){q=b+r
if(!(q>=0&&q<s))return A.b(a,q)
q=a[q]
if(!(r<d))return A.b(p,r)
p[r]=q}return p},
ry(a){var s
if(a===0)return $.aV()
if(a===1)return $.eG()
if(a===2)return $.qm()
if(Math.abs(a)<4294967296)return A.cq(B.d.hS(a))
s=A.rx(a)
return s},
cq(a){var s,r,q,p,o=a<0
if(o){if(a===-9223372036854776e3){s=new Uint16Array(4)
s[3]=32768
r=A.aR(4,s)
return new A.ap(r!==0,s,r)}a=-a}if(a<65536){s=new Uint16Array(1)
s[0]=a
r=A.aR(1,s)
return new A.ap(r===0?!1:o,s,r)}if(a<=4294967295){s=new Uint16Array(2)
s[0]=a&65535
s[1]=B.d.aH(a,16)
r=A.aR(2,s)
return new A.ap(r===0?!1:o,s,r)}r=B.d.al(B.d.gei(a)-1,16)+1
s=new Uint16Array(r)
for(q=0;a!==0;q=p){p=q+1
if(!(q<r))return A.b(s,q)
s[q]=a&65535
a=B.d.al(a,65536)}r=A.aR(r,s)
return new A.ap(r===0?!1:o,s,r)},
rx(a){var s,r,q,p,o,n,m,l
if(isNaN(a)||a==1/0||a==-1/0)throw A.a(A.a6("Value must be finite: "+a))
s=a<0
if(s)a=-a
a=Math.floor(a)
if(a===0)return $.aV()
r=$.qk()
for(q=r.$flags|0,p=0;p<8;++p){q&2&&A.L(r)
if(!(p<8))return A.b(r,p)
r[p]=0}q=J.qA(B.T.ghp(r))
q.$flags&2&&A.L(q,13)
q.setFloat64(0,a,!0)
o=(r[7]<<4>>>0)+(r[6]>>>4)-1075
n=new Uint16Array(4)
n[0]=(r[1]<<8>>>0)+r[0]
n[1]=(r[3]<<8>>>0)+r[2]
n[2]=(r[5]<<8>>>0)+r[4]
n[3]=r[6]&15|16
m=new A.ap(!1,n,4)
if(o<0)l=m.b5(0,-o)
else l=o>0?m.b4(0,o):m
if(s)return l.aV(0)
return l},
mS(a,b,c,d){var s,r,q,p,o
if(b===0)return 0
if(c===0&&d===a)return b
for(s=b-1,r=a.length,q=d.$flags|0;s>=0;--s){p=s+c
if(!(s<r))return A.b(a,s)
o=a[s]
q&2&&A.L(d)
if(!(p>=0&&p<d.length))return A.b(d,p)
d[p]=o}for(s=c-1;s>=0;--s){q&2&&A.L(d)
if(!(s<d.length))return A.b(d,s)
d[s]=0}return b+c},
ou(a,b,c,d){var s,r,q,p,o,n,m,l=B.d.al(c,16),k=B.d.aN(c,16),j=16-k,i=B.d.b4(1,j)-1
for(s=b-1,r=a.length,q=d.$flags|0,p=0;s>=0;--s){if(!(s<r))return A.b(a,s)
o=a[s]
n=s+l+1
m=B.d.b5(o,j)
q&2&&A.L(d)
if(!(n>=0&&n<d.length))return A.b(d,n)
d[n]=(m|p)>>>0
p=B.d.b4((o&i)>>>0,k)}q&2&&A.L(d)
if(!(l>=0&&l<d.length))return A.b(d,l)
d[l]=p},
op(a,b,c,d){var s,r,q,p=B.d.al(c,16)
if(B.d.aN(c,16)===0)return A.mS(a,b,p,d)
s=b+p+1
A.ou(a,b,c,d)
for(r=d.$flags|0,q=p;--q,q>=0;){r&2&&A.L(d)
if(!(q<d.length))return A.b(d,q)
d[q]=0}r=s-1
if(!(r>=0&&r<d.length))return A.b(d,r)
if(d[r]===0)s=r
return s},
rE(a,b,c,d){var s,r,q,p,o,n,m=B.d.al(c,16),l=B.d.aN(c,16),k=16-l,j=B.d.b4(1,l)-1,i=a.length
if(!(m>=0&&m<i))return A.b(a,m)
s=B.d.b5(a[m],l)
r=b-m-1
for(q=d.$flags|0,p=0;p<r;++p){o=p+m+1
if(!(o<i))return A.b(a,o)
n=a[o]
o=B.d.b4((n&j)>>>0,k)
q&2&&A.L(d)
if(!(p<d.length))return A.b(d,p)
d[p]=(o|s)>>>0
s=B.d.b5(n,l)}q&2&&A.L(d)
if(!(r>=0&&r<d.length))return A.b(d,r)
d[r]=s},
iv(a,b,c,d){var s,r,q,p,o=b-d
if(o===0)for(s=b-1,r=a.length,q=c.length;s>=0;--s){if(!(s<r))return A.b(a,s)
p=a[s]
if(!(s<q))return A.b(c,s)
o=p-c[s]
if(o!==0)return o}return o},
rz(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.b(a,o)
n=a[o]
if(!(o<r))return A.b(c,o)
p+=n+c[o]
q&2&&A.L(e)
if(!(o<e.length))return A.b(e,o)
e[o]=p&65535
p=B.d.aH(p,16)}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.b(a,o)
p+=a[o]
q&2&&A.L(e)
if(!(o<e.length))return A.b(e,o)
e[o]=p&65535
p=B.d.aH(p,16)}q&2&&A.L(e)
if(!(b>=0&&b<e.length))return A.b(e,b)
e[b]=p},
fB(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.b(a,o)
n=a[o]
if(!(o<r))return A.b(c,o)
p+=n-c[o]
q&2&&A.L(e)
if(!(o<e.length))return A.b(e,o)
e[o]=p&65535
p=0-(B.d.aH(p,16)&1)}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.b(a,o)
p+=a[o]
q&2&&A.L(e)
if(!(o<e.length))return A.b(e,o)
e[o]=p&65535
p=0-(B.d.aH(p,16)&1)}},
ov(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k
if(a===0)return
for(s=b.length,r=d.length,q=d.$flags|0,p=0;--f,f>=0;e=l,c=o){o=c+1
if(!(c<s))return A.b(b,c)
n=b[c]
if(!(e>=0&&e<r))return A.b(d,e)
m=a*n+d[e]+p
l=e+1
q&2&&A.L(d)
d[e]=m&65535
p=B.d.al(m,65536)}for(;p!==0;e=l){if(!(e>=0&&e<r))return A.b(d,e)
k=d[e]+p
l=e+1
q&2&&A.L(d)
d[e]=k&65535
p=B.d.al(k,65536)}},
rA(a,b,c){var s,r,q,p=b.length
if(!(c>=0&&c<p))return A.b(b,c)
s=b[c]
if(s===a)return 65535
r=c-1
if(!(r>=0&&r<p))return A.b(b,r)
q=B.d.eU((s<<16|b[r])>>>0,a)
if(q>65535)return 65535
return q},
uU(a){return A.eB(a)},
cD(a,b,c){var s
A.d(a)
A.je(c)
t.ck.a(b)
s=A.aO(a,c)
if(s!=null)return s
if(b!=null)return b.$1(a)
throw A.a(A.B(a,null,null))},
pM(a,b){return A.aO(A.d(a),A.je(b))},
aN(a,b,c,d){var s,r=c?J.hJ(a,d):J.o1(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
Y(a,b,c){var s,r=A.c([],c.i("R<0>"))
for(s=J.r(a);s.k();)B.b.q(r,c.a(s.gl()))
if(b)return r
r.$flags=1
return r},
q(a,b){var s,r
if(Array.isArray(a))return A.c(a.slice(0),b.i("R<0>"))
s=A.c([],b.i("R<0>"))
for(r=J.r(a);r.k();)B.b.q(s,r.gl())
return s},
mD(a,b){var s=A.Y(a,!1,b)
s.$flags=3
return s},
e1(a,b,c){var s,r
A.as(b,"start")
s=c!=null
if(s){r=c-b
if(r<0)throw A.a(A.ak(c,b,null,"end",null))
if(r===0)return""}if(t.bm.b(a))return A.ri(a,b,c)
if(s)a=A.bf(a,0,A.h0(c,"count",t.p),A.af(a).i("w.E"))
if(b>0)a=J.hf(a,b)
s=A.q(a,t.p)
return A.r6(s)},
ri(a,b,c){var s=a.length
if(b>=s)return""
return A.r8(a,b,c==null||c>s?s:c)},
H(a,b){return new A.bx(a,A.my(a,!1,b,!1,!1,""))},
uT(a,b){return a==null?b==null:a===b},
i7(a,b,c){var s=J.r(b)
if(!s.k())return a
if(c.length===0){do a+=A.n(s.gl())
while(s.k())}else{a+=A.n(s.gl())
while(s.k())a=a+c+A.n(s.gl())}return a},
mM(){var s,r,q=A.r5()
if(q==null)throw A.a(A.Z("'Uri.base' is not supported"))
s=$.ol
if(s!=null&&q===$.ok)return s
r=A.fr(q,0,null)
$.ol=r
$.ok=q
return r},
fO(a,b,c,d){var s,r,q,p,o,n="0123456789ABCDEF"
if(c===B.e){s=$.qn()
s=s.b.test(b)}else s=!1
if(s)return b
r=B.t.an(b)
for(s=r.length,q=0,p="";q<s;++q){o=r[q]
if(o<128&&(u.v.charCodeAt(o)&a)!==0)p+=A.I(o)
else p=d&&o===32?p+"+":p+"%"+n[o>>>4&15]+n[o&15]}return p.charCodeAt(0)==0?p:p},
t9(a){var s,r,q
if(!$.qo())return A.ta(a)
s=new URLSearchParams()
a.ao(0,new A.j_(s))
r=s.toString()
q=r.length
if(q>0&&r[q-1]==="=")r=B.a.u(r,0,q-1)
return r.replace(/=&|\*|%7E/g,b=>b==="=&"?"&":b==="*"?"%2A":"~")},
eQ(a){if(typeof a=="number"||A.fY(a)||a==null)return J.T(a)
if(typeof a=="string")return JSON.stringify(a)
return A.od(a)},
eH(a){return new A.cM(a)},
a6(a){return new A.b9(!1,null,null,a)},
nP(a,b,c){return new A.b9(!0,a,b,c)},
cL(a,b,c){return a},
aj(a){var s=null
return new A.d3(s,s,!1,s,s,a)},
i0(a,b){return new A.d3(null,null,!0,a,b,"Value not in range")},
ak(a,b,c,d,e){return new A.d3(b,c,!0,a,d,"Invalid value")},
d4(a,b,c,d){if(a<b||a>c)throw A.a(A.ak(a,b,c,d,null))
return a},
bC(a,b,c){if(0>a||a>c)throw A.a(A.ak(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.a(A.ak(b,a,c,"end",null))
return b}return c},
as(a,b){if(a<0)throw A.a(A.ak(a,0,null,b==null?"index":b,null))
return a},
eS(a,b,c,d,e){return new A.eR(b,!0,a,e,"Index out of range")},
Z(a){return new A.e5(a)},
oh(a){return new A.fn(a)},
bF(a){return new A.ch(a)},
a2(a){return new A.eL(a)},
B(a,b,c){return new A.k(a,b,c)},
qZ(a,b,c){var s,r
if(A.nn(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.c([],t.s)
B.b.q($.aZ,a)
try{A.tO(a,s)}finally{if(0>=$.aZ.length)return A.b($.aZ,-1)
$.aZ.pop()}r=A.i7(b,t.R.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hI(a,b,c){var s,r
if(A.nn(a))return b+"..."+c
s=new A.a8(b)
B.b.q($.aZ,a)
try{r=s
r.a=A.i7(r.a,a,", ")}finally{if(0>=$.aZ.length)return A.b($.aZ,-1)
$.aZ.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
tO(a,b){var s,r,q,p,o,n,m,l=a.gn(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.k())return
s=A.n(l.gl())
B.b.q(b,s)
k+=s.length+2;++j}if(!l.k()){if(j<=5)return
if(0>=b.length)return A.b(b,-1)
r=b.pop()
if(0>=b.length)return A.b(b,-1)
q=b.pop()}else{p=l.gl();++j
if(!l.k()){if(j<=4){B.b.q(b,A.n(p))
return}r=A.n(p)
if(0>=b.length)return A.b(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gl();++j
for(;l.k();p=o,o=n){n=l.gl();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.b(b,-1)
k-=b.pop().length+2;--j}B.b.q(b,"...")
return}}q=A.n(p)
r=A.n(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.b(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.q(b,m)
B.b.q(b,q)
B.b.q(b,r)},
f6(a,b,c,d){var s
if(B.n===c){s=J.ar(a)
b=J.ar(b)
return A.mI(A.bY(A.bY($.mt(),s),b))}if(B.n===d){s=J.ar(a)
b=J.ar(b)
c=J.ar(c)
return A.mI(A.bY(A.bY(A.bY($.mt(),s),b),c))}s=J.ar(a)
b=J.ar(b)
c=J.ar(c)
d=J.ar(d)
d=A.mI(A.bY(A.bY(A.bY(A.bY($.mt(),s),b),c),d))
return d},
fr(a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null
a8=a6.length
s=a7+5
if(a8>=s){r=a7+4
if(!(r<a8))return A.b(a6,r)
if(!(a7<a8))return A.b(a6,a7)
q=a7+1
if(!(q<a8))return A.b(a6,q)
p=a7+2
if(!(p<a8))return A.b(a6,p)
o=a7+3
if(!(o<a8))return A.b(a6,o)
n=((a6.charCodeAt(r)^58)*3|a6.charCodeAt(a7)^100|a6.charCodeAt(q)^97|a6.charCodeAt(p)^116|a6.charCodeAt(o)^97)>>>0
if(n===0)return A.oj(a7>0||a8<a8?B.a.u(a6,a7,a8):a6,5,a5).geE()
else if(n===32)return A.oj(B.a.u(a6,s,a8),0,a5).geE()}m=A.aN(8,0,!1,t.p)
B.b.j(m,0,0)
r=a7-1
B.b.j(m,1,r)
B.b.j(m,2,r)
B.b.j(m,7,r)
B.b.j(m,3,a7)
B.b.j(m,4,a7)
B.b.j(m,5,a8)
B.b.j(m,6,a8)
if(A.pl(a6,a7,a8,0,m)>=14)B.b.j(m,7,a8)
l=m[1]
if(l>=a7)if(A.pl(a6,a7,l,20,m)===20)m[7]=l
k=m[2]+1
j=m[3]
i=m[4]
h=m[5]
g=m[6]
if(g<h)h=g
if(i<k)i=h
else if(i<=l)i=l+1
if(j<k)j=i
f=m[7]<a7
e=a5
if(f){f=!1
if(!(k>l+3)){r=j>a7
d=0
if(!(r&&j+1===i)){if(!B.a.aa(a6,"\\",i))if(k>a7)q=B.a.aa(a6,"\\",k-1)||B.a.aa(a6,"\\",k-2)
else q=!1
else q=!0
if(!q){if(!(h<a8&&h===i+2&&B.a.aa(a6,"..",i)))q=h>i+2&&B.a.aa(a6,"/..",h-3)
else q=!0
if(!q)if(l===a7+4){if(B.a.aa(a6,"file",a7)){if(k<=a7){if(!B.a.aa(a6,"/",i)){c="file:///"
n=3}else{c="file://"
n=2}a6=c+B.a.u(a6,i,a8)
l-=a7
s=n-a7
h+=s
g+=s
a8=a6.length
a7=d
k=7
j=7
i=7}else if(i===h){s=a7===0
s
if(s){a6=B.a.b3(a6,i,h,"/");++h;++g;++a8}else{a6=B.a.u(a6,a7,i)+"/"+B.a.u(a6,h,a8)
l-=a7
k-=a7
j-=a7
i-=a7
s=1-a7
h+=s
g+=s
a8=a6.length
a7=d}}e="file"}else if(B.a.aa(a6,"http",a7)){if(r&&j+3===i&&B.a.aa(a6,"80",j+1)){s=a7===0
s
if(s){a6=B.a.b3(a6,j,i,"")
i-=3
h-=3
g-=3
a8-=3}else{a6=B.a.u(a6,a7,j)+B.a.u(a6,i,a8)
l-=a7
k-=a7
j-=a7
s=3+a7
i-=s
h-=s
g-=s
a8=a6.length
a7=d}}e="http"}}else if(l===s&&B.a.aa(a6,"https",a7)){if(r&&j+4===i&&B.a.aa(a6,"443",j+1)){s=a7===0
s
if(s){a6=B.a.b3(a6,j,i,"")
i-=4
h-=4
g-=4
a8-=3}else{a6=B.a.u(a6,a7,j)+B.a.u(a6,i,a8)
l-=a7
k-=a7
j-=a7
s=4+a7
i-=s
h-=s
g-=s
a8=a6.length
a7=d}}e="https"}f=!q}}}}if(f){if(a7>0||a8<a6.length){a6=B.a.u(a6,a7,a8)
l-=a7
k-=a7
j-=a7
i-=a7
h-=a7
g-=a7}return new A.b2(a6,l,k,j,i,h,g,e)}if(e==null)if(l>a7)e=A.j0(a6,a7,l)
else{if(l===a7)A.dj(a6,a7,"Invalid empty scheme")
e=""}b=a5
if(k>a7){a=l+3
a0=a<k?A.oU(a6,a,k-1):""
a1=A.oR(a6,k,j,!1)
s=j+1
if(s<i){a2=A.aO(B.a.u(a6,s,i),a5)
b=A.iX(a2==null?A.K(A.B("Invalid port",a6,s)):a2,e)}}else{a1=a5
a0=""}a3=A.oS(a6,i,h,a5,e,a1!=null)
a4=h<g?A.oT(a6,h+1,g,a5):a5
return A.er(e,a0,a1,b,a3,a4,g<a8?A.oQ(a6,g+1,a8):a5)},
rq(a){var s,r,q=0,p=null
try{s=A.fr(a,q,p)
return s}catch(r){if(t._.b(A.br(r)))return null
else throw r}},
rp(a){return A.fO(2,A.d(a),B.e,!1)},
ro(a){A.d(a)
return A.av(a,0,a.length,B.e,!1)},
on(a){var s=t.N
return B.b.bp(A.c(a.split("&"),t.s),A.m(s,s),new A.id(B.e),t.H)},
fq(a,b,c){throw A.a(A.B("Illegal IPv4 address, "+a,b,c))},
rl(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j="invalid character"
for(s=a.length,r=b,q=r,p=0,o=0;;){if(q>=c)n=0
else{if(!(q>=0&&q<s))return A.b(a,q)
n=a.charCodeAt(q)}m=n^48
if(m<=9){if(o!==0||q===r){o=o*10+m
if(o<=255){++q
continue}A.fq("each part must be in the range 0..255",a,r)}A.fq("parts must not have leading zeros",a,r)}if(q===r){if(q===c)break
A.fq(j,a,q)}l=p+1
k=e+p
d.$flags&2&&A.L(d)
if(!(k<16))return A.b(d,k)
d[k]=o
if(n===46){if(l<4){++q
p=l
r=q
o=0
continue}break}if(q===c){if(l===4)return
break}A.fq(j,a,q)
p=l}A.fq("IPv4 address should contain exactly 4 parts",a,q)},
rm(a,b,c){var s
if(b===c)throw A.a(A.B("Empty IP address",a,b))
if(!(b>=0&&b<a.length))return A.b(a,b)
if(a.charCodeAt(b)===118){s=A.rn(a,b,c)
if(s!=null)throw A.a(s)
return!1}A.om(a,b,c)
return!0},
rn(a,b,c){var s,r,q,p,o,n="Missing hex-digit in IPvFuture address",m=u.v;++b
for(s=a.length,r=b;;r=q){if(r<c){q=r+1
if(!(r>=0&&r<s))return A.b(a,r)
p=a.charCodeAt(r)
if((p^48)<=9)continue
o=p|32
if(o>=97&&o<=102)continue
if(p===46){if(q-1===b)return new A.k(n,a,q)
r=q
break}return new A.k("Unexpected character",a,q-1)}if(r-1===b)return new A.k(n,a,r)
return new A.k("Missing '.' in IPvFuture address",a,r)}if(r===c)return new A.k("Missing address in IPvFuture address, host, cursor",null,null)
for(;;){if(!(r>=0&&r<s))return A.b(a,r)
p=a.charCodeAt(r)
if(!(p<128))return A.b(m,p)
if((m.charCodeAt(p)&16)!==0){++r
if(r<c)continue
return null}return new A.k("Invalid IPvFuture address character",a,r)}},
om(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="an address must contain at most 8 parts",a2=new A.ic(a3)
if(a5-a4<2)a2.$2("address is too short",null)
s=new Uint8Array(16)
r=a3.length
if(!(a4>=0&&a4<r))return A.b(a3,a4)
q=-1
p=0
if(a3.charCodeAt(a4)===58){o=a4+1
if(!(o<r))return A.b(a3,o)
if(a3.charCodeAt(o)===58){n=a4+2
m=n
q=0
p=1}else{a2.$2("invalid start colon",a4)
n=a4
m=n}}else{n=a4
m=n}for(l=0,k=!0;;){if(n>=a5)j=0
else{if(!(n<r))return A.b(a3,n)
j=a3.charCodeAt(n)}A:{i=j^48
h=!1
if(i<=9)g=i
else{f=j|32
if(f>=97&&f<=102)g=f-87
else break A
k=h}if(n<m+4){l=l*16+g;++n
continue}a2.$2("an IPv6 part can contain a maximum of 4 hex digits",m)}if(n>m){if(j===46){if(k){if(p<=6){A.rl(a3,m,a5,s,p*2)
p+=2
n=a5
break}a2.$2(a1,m)}break}o=p*2
e=B.d.aH(l,8)
if(!(o<16))return A.b(s,o)
s[o]=e;++o
if(!(o<16))return A.b(s,o)
s[o]=l&255;++p
if(j===58){if(p<8){++n
m=n
l=0
k=!0
continue}a2.$2(a1,n)}break}if(j===58){if(q<0){d=p+1;++n
q=p
p=d
m=n
continue}a2.$2("only one wildcard `::` is allowed",n)}if(q!==p-1)a2.$2("missing part",n)
break}if(n<a5)a2.$2("invalid character",n)
if(p<8){if(q<0)a2.$2("an address without a wildcard must contain exactly 8 parts",a5)
c=q+1
b=p-c
if(b>0){a=c*2
a0=16-b*2
B.T.ai(s,a0,16,s,a)
B.T.bo(s,a,a0,0)}}return s},
er(a,b,c,d,e,f,g){return new A.eq(a,b,c,d,e,f,g)},
oM(a,b,c,d,e,f,g){var s,r,q,p,o
f=f==null?"":A.j0(f,0,f.length)
g=A.oU(g,0,g==null?0:g.length)
b=A.oR(b,0,b==null?0:b.length,!1)
s=A.oT(null,0,0,e)
a=A.oQ(a,0,a==null?0:a.length)
d=A.iX(d,f)
r=f==="file"
if(b==null)q=g.length!==0||d!=null||r
else q=!1
if(q)b=""
q=b==null
p=!q
c=A.oS(c,0,c==null?0:c.length,null,f,p)
o=f.length===0
if(o&&q&&!B.a.v(c,"/"))c=A.mZ(c,!o||p)
else c=A.cy(c)
return A.er(f,g,q&&B.a.v(c,"//")?"":b,d,c,s,a)},
oN(a){if(a==="http")return 80
if(a==="https")return 443
return 0},
dj(a,b,c){throw A.a(A.B(c,a,b))},
t4(a,b){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(B.a.p(q,"/")){s=A.Z("Illegal path character "+q)
throw A.a(s)}}},
t6(a){var s
if(a.length===0)return B.az
s=A.oY(a)
s.eD(A.py())
return A.nW(s,t.N,t.a)},
iX(a,b){if(a!=null&&a===A.oN(b))return null
return a},
oR(a,b,c,d){var s,r,q,p,o,n,m,l,k
if(a==null)return null
if(b===c)return""
s=a.length
if(!(b>=0&&b<s))return A.b(a,b)
if(a.charCodeAt(b)===91){r=c-1
if(!(r>=0&&r<s))return A.b(a,r)
if(a.charCodeAt(r)!==93)A.dj(a,b,"Missing end `]` to match `[` in host")
q=b+1
if(!(q<s))return A.b(a,q)
p=""
if(a.charCodeAt(q)!==118){o=A.t5(a,q,r)
if(o<r){n=o+1
p=A.oX(a,B.a.aa(a,"25",n)?o+3:n,r,"%25")}}else o=r
m=A.rm(a,q,o)
l=B.a.u(a,q,o)
return"["+(m?l.toLowerCase():l)+p+"]"}for(k=b;k<c;++k){if(!(k<s))return A.b(a,k)
if(a.charCodeAt(k)===58){o=B.a.af(a,"%",b)
o=o>=b&&o<c?o:c
if(o<c){n=o+1
p=A.oX(a,B.a.aa(a,"25",n)?o+3:n,c,"%25")}else p=""
A.om(a,b,o)
return"["+B.a.u(a,b,o)+p+"]"}}return A.tc(a,b,c)},
t5(a,b,c){var s=B.a.af(a,"%",b)
return s>=b&&s<c?s:c},
oX(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h=d!==""?new A.a8(d):null
for(s=a.length,r=b,q=r,p=!0;r<c;){if(!(r>=0&&r<s))return A.b(a,r)
o=a.charCodeAt(r)
if(o===37){n=A.mY(a,r,!0)
m=n==null
if(m&&p){r+=3
continue}if(h==null)h=new A.a8("")
l=h.a+=B.a.u(a,q,r)
if(m)n=B.a.u(a,r,r+3)
else if(n==="%")A.dj(a,r,"ZoneID should not contain % anymore")
h.a=l+n
r+=3
q=r
p=!0}else if(o<127&&(u.v.charCodeAt(o)&1)!==0){if(p&&65<=o&&90>=o){if(h==null)h=new A.a8("")
if(q<r){h.a+=B.a.u(a,q,r)
q=r}p=!1}++r}else{k=1
if((o&64512)===55296&&r+1<c){m=r+1
if(!(m<s))return A.b(a,m)
j=a.charCodeAt(m)
if((j&64512)===56320){o=65536+((o&1023)<<10)+(j&1023)
k=2}}i=B.a.u(a,q,r)
if(h==null){h=new A.a8("")
m=h}else m=h
m.a+=i
l=A.mX(o)
m.a+=l
r+=k
q=r}}if(h==null)return B.a.u(a,b,c)
if(q<c){i=B.a.u(a,q,c)
h.a+=i}s=h.a
return s.charCodeAt(0)==0?s:s},
tc(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=u.v
for(s=a.length,r=b,q=r,p=null,o=!0;r<c;){if(!(r>=0&&r<s))return A.b(a,r)
n=a.charCodeAt(r)
if(n===37){m=A.mY(a,r,!0)
l=m==null
if(l&&o){r+=3
continue}if(p==null)p=new A.a8("")
k=B.a.u(a,q,r)
if(!o)k=k.toLowerCase()
j=p.a+=k
i=3
if(l)m=B.a.u(a,r,r+3)
else if(m==="%"){m="%25"
i=1}p.a=j+m
r+=i
q=r
o=!0}else if(n<127&&(g.charCodeAt(n)&32)!==0){if(o&&65<=n&&90>=n){if(p==null)p=new A.a8("")
if(q<r){p.a+=B.a.u(a,q,r)
q=r}o=!1}++r}else if(n<=93&&(g.charCodeAt(n)&1024)!==0)A.dj(a,r,"Invalid character")
else{i=1
if((n&64512)===55296&&r+1<c){l=r+1
if(!(l<s))return A.b(a,l)
h=a.charCodeAt(l)
if((h&64512)===56320){n=65536+((n&1023)<<10)+(h&1023)
i=2}}k=B.a.u(a,q,r)
if(!o)k=k.toLowerCase()
if(p==null){p=new A.a8("")
l=p}else l=p
l.a+=k
j=A.mX(n)
l.a+=j
r+=i
q=r}}if(p==null)return B.a.u(a,b,c)
if(q<c){k=B.a.u(a,q,c)
if(!o)k=k.toLowerCase()
p.a+=k}s=p.a
return s.charCodeAt(0)==0?s:s},
j0(a,b,c){var s,r,q,p
if(b===c)return""
s=a.length
if(!(b<s))return A.b(a,b)
if(!A.oP(a.charCodeAt(b)))A.dj(a,b,"Scheme not starting with alphabetic character")
for(r=b,q=!1;r<c;++r){if(!(r<s))return A.b(a,r)
p=a.charCodeAt(r)
if(!(p<128&&(u.v.charCodeAt(p)&8)!==0))A.dj(a,r,"Illegal scheme character")
if(65<=p&&p<=90)q=!0}a=B.a.u(a,b,c)
return A.t3(q?a.toLowerCase():a)},
t3(a){if(a==="http")return"http"
if(a==="file")return"file"
if(a==="https")return"https"
if(a==="package")return"package"
return a},
oU(a,b,c){if(a==null)return""
return A.es(a,b,c,16,!1,!1)},
oS(a,b,c,d,e,f){var s,r=e==="file",q=r||f
if(a==null)return r?"/":""
else s=A.es(a,b,c,128,!0,!0)
if(s.length===0){if(r)return"/"}else if(q&&!B.a.v(s,"/"))s="/"+s
return A.tb(s,e,f)},
tb(a,b,c){var s=b.length===0
if(s&&!c&&!B.a.v(a,"/")&&!B.a.v(a,"\\"))return A.mZ(a,!s||c)
return A.cy(a)},
oT(a,b,c,d){if(a!=null){if(d!=null)throw A.a(A.a6("Both query and queryParameters specified"))
return A.es(a,b,c,256,!0,!1)}if(d==null)return null
return A.t9(d)},
ta(a){var s={},r=new A.a8("")
s.a=""
a.ao(0,new A.iY(new A.iZ(s,r)))
s=r.a
return s.charCodeAt(0)==0?s:s},
oQ(a,b,c){if(a==null)return null
return A.es(a,b,c,256,!0,!1)},
mY(a,b,c){var s,r,q,p,o,n,m=u.v,l=b+2,k=a.length
if(l>=k)return"%"
s=b+1
if(!(s>=0&&s<k))return A.b(a,s)
r=a.charCodeAt(s)
if(!(l>=0))return A.b(a,l)
q=a.charCodeAt(l)
p=A.kJ(r)
o=A.kJ(q)
if(p<0||o<0)return"%"
n=p*16+o
if(n<127){if(!(n>=0))return A.b(m,n)
l=(m.charCodeAt(n)&1)!==0}else l=!1
if(l)return A.I(c&&65<=n&&90>=n?(n|32)>>>0:n)
if(r>=97||q>=97)return B.a.u(a,b,b+3).toUpperCase()
return null},
mX(a){var s,r,q,p,o,n,m,l,k="0123456789ABCDEF"
if(a<=127){s=new Uint8Array(3)
s[0]=37
r=a>>>4
if(!(r<16))return A.b(k,r)
s[1]=k.charCodeAt(r)
s[2]=k.charCodeAt(a&15)}else{if(a>2047)if(a>65535){q=240
p=4}else{q=224
p=3}else{q=192
p=2}r=3*p
s=new Uint8Array(r)
for(o=0;--p,p>=0;q=128){n=B.d.h7(a,6*p)&63|q
if(!(o<r))return A.b(s,o)
s[o]=37
m=o+1
l=n>>>4
if(!(l<16))return A.b(k,l)
if(!(m<r))return A.b(s,m)
s[m]=k.charCodeAt(l)
l=o+2
if(!(l<r))return A.b(s,l)
s[l]=k.charCodeAt(n&15)
o+=3}}return A.e1(s,0,null)},
es(a,b,c,d,e,f){var s=A.oW(a,b,c,d,e,f)
return s==null?B.a.u(a,b,c):s},
oW(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i=null,h=u.v
for(s=!e,r=a.length,q=b,p=q,o=i;q<c;){if(!(q>=0&&q<r))return A.b(a,q)
n=a.charCodeAt(q)
if(n<127&&(h.charCodeAt(n)&d)!==0)++q
else{m=1
if(n===37){l=A.mY(a,q,!1)
if(l==null){q+=3
continue}if("%"===l)l="%25"
else m=3}else if(n===92&&f)l="/"
else if(s&&n<=93&&(h.charCodeAt(n)&1024)!==0){A.dj(a,q,"Invalid character")
m=i
l=m}else{if((n&64512)===55296){k=q+1
if(k<c){if(!(k<r))return A.b(a,k)
j=a.charCodeAt(k)
if((j&64512)===56320){n=65536+((n&1023)<<10)+(j&1023)
m=2}}}l=A.mX(n)}if(o==null){o=new A.a8("")
k=o}else k=o
k.a=(k.a+=B.a.u(a,p,q))+l
if(typeof m!=="number")return A.uS(m)
q+=m
p=q}}if(o==null)return i
if(p<c){s=B.a.u(a,p,c)
o.a+=s}s=o.a
return s.charCodeAt(0)==0?s:s},
oV(a){if(B.a.v(a,"."))return!0
return B.a.ae(a,"/.")!==-1},
cy(a){var s,r,q,p,o,n,m
if(!A.oV(a))return a
s=A.c([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(n===".."){m=s.length
if(m!==0){if(0>=m)return A.b(s,-1)
s.pop()
if(s.length===0)B.b.q(s,"")}p=!0}else{p="."===n
if(!p)B.b.q(s,n)}}if(p)B.b.q(s,"")
return B.b.M(s,"/")},
mZ(a,b){var s,r,q,p,o,n
if(!A.oV(a))return!b?A.oO(a):a
s=A.c([],t.s)
for(r=a.split("/"),q=r.length,p=!1,o=0;o<q;++o){n=r[o]
if(".."===n){if(s.length!==0&&B.b.gO(s)!==".."){if(0>=s.length)return A.b(s,-1)
s.pop()}else B.b.q(s,"..")
p=!0}else{p="."===n
if(!p)B.b.q(s,n.length===0&&s.length===0?"./":n)}}if(s.length===0)return"./"
if(p)B.b.q(s,"")
if(!b){if(0>=s.length)return A.b(s,0)
B.b.j(s,0,A.oO(s[0]))}return B.b.M(s,"/")},
oO(a){var s,r,q,p=u.v,o=a.length
if(o>=2&&A.oP(a.charCodeAt(0)))for(s=1;s<o;++s){r=a.charCodeAt(s)
if(r===58)return B.a.u(a,0,s)+"%3A"+B.a.F(a,s+1)
if(r<=127){if(!(r<128))return A.b(p,r)
q=(p.charCodeAt(r)&8)===0}else q=!0
if(q)break}return a},
td(a,b){if(a.hG("package")&&a.c==null)return A.pm(b,0,b.length)
return-1},
t7(){return A.c([],t.s)},
oY(a){var s,r,q,p,o,n=A.m(t.N,t.a),m=new A.j1(a,B.e,n)
for(s=a.length,r=0,q=0,p=-1;r<s;){o=a.charCodeAt(r)
if(o===61){if(p<0)p=r}else if(o===38){m.$3(q,p,r)
q=r+1
p=-1}++r}m.$3(q,p,r)
return n},
t8(a,b){var s,r,q,p,o
for(s=a.length,r=0,q=0;q<2;++q){p=b+q
if(!(p>=0&&p<s))return A.b(a,p)
o=a.charCodeAt(p)
if(48<=o&&o<=57)r=r*16+o-48
else{o|=32
if(97<=o&&o<=102)r=r*16+o-87
else throw A.a(A.a6("Invalid URL encoding"))}}return r},
av(a,b,c,d,e){var s,r,q,p,o=a.length,n=b
for(;;){if(!(n<c)){s=!0
break}if(!(n>=0&&n<o))return A.b(a,n)
r=a.charCodeAt(n)
q=!0
if(r<=127)if(r!==37)q=e&&r===43
if(q){s=!1
break}++n}if(s)if(B.e===d)return B.a.u(a,b,c)
else p=new A.aW(B.a.u(a,b,c))
else{p=A.c([],t.Z)
for(n=b;n<c;++n){if(!(n>=0&&n<o))return A.b(a,n)
r=a.charCodeAt(n)
if(r>127)throw A.a(A.a6("Illegal percent encoding in URI"))
if(r===37){if(n+3>o)throw A.a(A.a6("Truncated URI"))
B.b.q(p,A.t8(a,n+1))
n+=2}else if(e&&r===43)B.b.q(p,32)
else B.b.q(p,r)}}return d.d_(p)},
oP(a){var s=a|32
return 97<=s&&s<=122},
oj(a,b,c){var s,r,q,p,o,n,m,l,k="Invalid MIME type",j=A.c([b-1],t.Z)
for(s=a.length,r=b,q=-1,p=null;r<s;++r){p=a.charCodeAt(r)
if(p===44||p===59)break
if(p===47){if(q<0){q=r
continue}throw A.a(A.B(k,a,r))}}if(q<0&&r>b)throw A.a(A.B(k,a,r))
while(p!==44){B.b.q(j,r);++r
for(o=-1;r<s;++r){if(!(r>=0))return A.b(a,r)
p=a.charCodeAt(r)
if(p===61){if(o<0)o=r}else if(p===59||p===44)break}if(o>=0)B.b.q(j,o)
else{n=B.b.gO(j)
if(p!==44||r!==n+7||!B.a.aa(a,"base64",n+1))throw A.a(A.B("Expecting '='",a,r))
break}}B.b.q(j,r)
m=r+1
if((j.length&1)===1)a=B.r.eu(a,m,s)
else{l=A.oW(a,m,s,256,!0,!1)
if(l!=null)a=B.a.b3(a,m,s,l)}return new A.ib(a,j,c)},
pl(a,b,c,d,e){var s,r,q,p,o,n='\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe3\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0e\x03\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\n\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\xeb\xeb\x8b\xeb\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x83\xeb\xeb\x8b\xeb\x8b\xeb\xcd\x8b\xeb\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x92\x83\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\x8b\xeb\x8b\xeb\x8b\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xebD\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12D\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe8\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05\xe5\xe5\xe5\x05\xe5D\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\xe5\x8a\xe5\xe5\x05\xe5\x05\xe5\xcd\x05\xe5\x05\x05\x05\x05\x05\x05\x05\x05\x05\x8a\x05\x05\x05\x05\x05\x05\x05\x05\x05\x05f\x05\xe5\x05\xe5\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7D\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\xe7\xe7\xe7\xe7\xe7\xe7\xcd\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\xe7\x8a\x07\x07\x07\x07\x07\x07\x07\x07\x07\x07\xe7\xe7\xe7\xe7\xe7\xac\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\x05\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\b\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x10\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x12\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\n\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\f\xec\xec\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\f\xec\xec\xec\xec\f\xec\f\xec\xcd\f\xec\f\f\f\f\f\f\f\f\f\xec\f\f\f\f\f\f\f\f\f\f\xec\f\xec\f\xec\f\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\r\xed\xed\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\r\xed\xed\xed\xed\r\xed\r\xed\xed\r\xed\r\r\r\r\r\r\r\r\r\xed\r\r\r\r\r\r\r\r\r\r\xed\r\xed\r\xed\r\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xea\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x0f\xea\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe1\xe1\x01\xe1\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01\xe1\xe9\xe1\xe1\x01\xe1\x01\xe1\xcd\x01\xe1\x01\x01\x01\x01\x01\x01\x01\x01\x01\t\x01\x01\x01\x01\x01\x01\x01\x01\x01\x01"\x01\xe1\x01\xe1\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x11\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xe9\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\t\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\x13\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xeb\xeb\v\xeb\xeb\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\v\xeb\xea\xeb\xeb\v\xeb\v\xeb\xcd\v\xeb\v\v\v\v\v\v\v\v\v\xea\v\v\v\v\v\v\v\v\v\v\xeb\v\xeb\v\xeb\xac\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\xf5\x15\xf5\x15\x15\xf5\x15\x15\x15\x15\x15\x15\x15\x15\x15\x15\xf5\xf5\xf5\xf5\xf5\xf5'
for(s=a.length,r=b;r<c;++r){if(!(r<s))return A.b(a,r)
q=a.charCodeAt(r)^96
if(q>95)q=31
p=d*96+q
if(!(p<2112))return A.b(n,p)
o=n.charCodeAt(p)
d=o&31
B.b.j(e,o>>>5,r)}return d},
oF(a){if(a.b===7&&B.a.v(a.a,"package")&&a.c<=0)return A.pm(a.a,a.e,a.f)
return-1},
u1(a,b){A.d(a)
return A.mD(t.a.a(b),t.N)},
pm(a,b,c){var s,r,q,p
for(s=a.length,r=b,q=0;r<c;++r){if(!(r>=0&&r<s))return A.b(a,r)
p=a.charCodeAt(r)
if(p===47)return q!==0?r:-1
if(p===37||p===58)return-1
q|=p^46}return-1},
to(a,b,c){var s,r,q,p,o,n,m,l
for(s=a.length,r=b.length,q=0,p=0;p<s;++p){o=c+p
if(!(o<r))return A.b(b,o)
n=b.charCodeAt(o)
m=a.charCodeAt(p)^n
if(m!==0){if(m===32){l=n|m
if(97<=l&&l<=122){q=32
continue}}return-1}}return q},
ap:function ap(a,b,c){this.a=a
this.b=b
this.c=c},
iw:function iw(){},
ix:function ix(){},
j_:function j_(a){this.a=a},
iC:function iC(){},
a4:function a4(){},
cM:function cM(a){this.a=a},
bG:function bG(){},
b9:function b9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d3:function d3(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
eR:function eR(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
e5:function e5(a){this.a=a},
fn:function fn(a){this.a=a},
ch:function ch(a){this.a=a},
eL:function eL(a){this.a=a},
f7:function f7(){},
e_:function e_(){},
fF:function fF(a){this.a=a},
k:function k(a,b,c){this.a=a
this.b=b
this.c=c},
eU:function eU(){},
h:function h(){},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
bB:function bB(){},
u:function u(){},
a8:function a8(a){this.a=a},
id:function id(a){this.a=a},
ic:function ic(a){this.a=a},
eq:function eq(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.Q=_.z=_.y=_.x=_.w=$},
iZ:function iZ(a,b){this.a=a
this.b=b},
iY:function iY(a){this.a=a},
j1:function j1(a,b,c){this.a=a
this.b=b
this.c=c},
ib:function ib(a,b,c){this.a=a
this.b=b
this.c=c},
b2:function b2(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=null},
fD:function fD(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.Q=_.z=_.y=_.x=_.w=$},
eN:function eN(a){this.$ti=a},
cW:function cW(a){this.$ti=a},
di:function di(){},
cm:function cm(a){this.$ti=a},
r9(a){return 8},
ra(a){var s
a=(a<<1>>>0)-1
for(;;a=s){s=(a&a-1)>>>0
if(s===0)return a}},
a9:function a9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
ei:function ei(){},
oi(){throw A.a(A.Z("Cannot modify an unmodifiable Map"))},
b1:function b1(){},
pj(a){return a},
ps(a,b){var s,r,q,p,o,n,m,l
for(s=b.length,r=1;r<s;++r){if(b[r]==null||b[r-1]!=null)continue
for(;s>=1;s=q){q=s-1
if(b[q]!=null)break}p=new A.a8("")
o=a+"("
p.a=o
n=A.z(b)
m=n.i("ci<1>")
l=new A.ci(b,0,s,m)
l.eW(b,0,s,n.c)
m=o+new A.W(l,m.i("e(F.E)").a(new A.jw()),m.i("W<F.E,e>")).M(0,", ")
p.a=m
p.a=m+("): part "+(r-1)+" was null, but part "+r+" was not.")
throw A.a(A.a6(p.t(0)))}},
hj:function hj(a){this.a=a},
hk:function hk(){},
hl:function hl(){},
jw:function jw(){},
cV:function cV(){},
f8(a,b){var s,r,q,p,o,n,m=b.eH(a)
b.b8(a)
if(m!=null)a=B.a.F(a,m.length)
s=t.s
r=A.c([],s)
q=A.c([],s)
s=a.length
if(s!==0){if(0>=s)return A.b(a,0)
p=b.b1(a.charCodeAt(0))}else p=!1
if(p){if(0>=s)return A.b(a,0)
B.b.q(q,a[0])
o=1}else{B.b.q(q,"")
o=0}for(n=o;n<s;++n)if(b.b1(a.charCodeAt(n))){B.b.q(r,B.a.u(a,o,n))
B.b.q(q,a[n])
o=n+1}if(o<s){B.b.q(r,B.a.F(a,o))
B.b.q(q,"")}return new A.hW(b,m,r,q)},
hW:function hW(a,b,c,d){var _=this
_.a=a
_.b=b
_.d=c
_.e=d},
o9(a){return new A.f9(a)},
f9:function f9(a){this.a=a},
rj(){var s=null
if(A.mM().gar()!=="file")return $.eF()
if(!B.a.aC(A.mM().gaE(),"/"))return $.eF()
if(A.oM(s,s,"a/b",s,s,s,s).dl()==="a\\b")return $.ha()
return $.q8()},
i8:function i8(){},
fb:function fb(a,b,c){this.d=a
this.e=b
this.f=c},
fs:function fs(a,b,c,d){var _=this
_.d=a
_.e=b
_.f=c
_.r=d},
fu:function fu(a,b,c,d){var _=this
_.d=a
_.e=b
_.f=c
_.r=d},
rf(a,b){var s=A.c([0],t.Z)
s=new A.i5(b,s,new Uint32Array(a.length))
s.eV(new A.aW(a),b)
return s},
ab(a,b){if(b<0)A.K(A.aj("Offset may not be negative, was "+b+"."))
else if(b>a.c.length)A.K(A.aj("Offset "+b+u.s+a.gm(0)+"."))
return new A.cT(a,b)},
ag(a,b,c){if(c<b)A.K(A.a6("End "+c+" must come after start "+b+"."))
else if(c>a.c.length)A.K(A.aj("End "+c+u.s+a.gm(0)+"."))
else if(b<0)A.K(A.aj("Start may not be negative, was "+b+"."))
return new A.bL(a,b,c)},
i5:function i5(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
cT:function cT(a,b){this.a=a
this.b=b},
bL:function bL(a,b,c){this.a=a
this.b=b
this.c=c},
qT(a,b){var s=A.qU(A.c([A.rH(a,!0)],t.cY)),r=new A.hG(b).$0(),q=B.d.t(B.b.gO(s).b+1),p=A.qV(s)?0:3,o=A.z(s)
return new A.hm(s,r,null,1+Math.max(q.length,p),new A.W(s,o.i("i(1)").a(new A.ho()),o.i("W<1,i>")).hP(0,B.aT),!A.v1(new A.W(s,o.i("u?(1)").a(new A.hp()),o.i("W<1,u?>"))),new A.a8(""))},
qV(a){var s,r,q
for(s=0;s<a.length-1;){r=a[s];++s
q=a[s]
if(r.b+1!==q.b&&J.j(r.c,q.c))return!1}return!0},
qU(a){var s,r,q=A.uP(a,new A.hr(),t.C,t.K)
for(s=A.l(q),r=new A.aG(q,q.r,q.e,s.i("aG<2>"));r.k();)J.nN(r.d,new A.hs())
s=s.i("U<1,2>")
r=s.i("ba<h.E,aY>")
s=A.q(new A.ba(new A.U(q,s),s.i("h<aY>(h.E)").a(new A.ht()),r),r.i("h.E"))
return s},
rH(a,b){var s=new A.iG(a).$0()
return new A.au(s,!0,null)},
rJ(a){var s,r,q,p,o,n,m=a.gaq()
if(!B.a.p(m,"\r\n"))return a
s=a.gK().gP()
for(r=m.length-1,q=0;q<r;++q)if(m.charCodeAt(q)===13&&m.charCodeAt(q+1)===10)--s
r=a.gI()
p=a.ga_()
o=a.gK().gab()
p=A.cg(s,a.gK().gad(),o,p)
o=A.S(m,"\r\n","\n")
n=a.gaI()
return A.i6(r,p,o,A.S(n,"\r\n","\n"))},
rK(a){var s,r,q,p,o,n,m
if(!B.a.aC(a.gaI(),"\n"))return a
if(B.a.aC(a.gaq(),"\n\n"))return a
s=B.a.u(a.gaI(),0,a.gaI().length-1)
r=a.gaq()
q=a.gI()
p=a.gK()
if(B.a.aC(a.gaq(),"\n")){o=A.kc(a.gaI(),a.gaq(),a.gI().gad())
o.toString
o=o+a.gI().gad()+a.gm(a)===a.gaI().length}else o=!1
if(o){r=B.a.u(a.gaq(),0,a.gaq().length-1)
if(r.length===0)p=q
else{o=a.gK().gP()
n=a.ga_()
m=a.gK().gab()
p=A.cg(o-1,A.oz(s),m-1,n)
q=a.gI().gP()===a.gK().gP()?p:a.gI()}}return A.i6(q,p,r,s)},
rI(a){var s,r,q,p,o
if(a.gK().gad()!==0)return a
if(a.gK().gab()===a.gI().gab())return a
s=B.a.u(a.gaq(),0,a.gaq().length-1)
r=a.gI()
q=a.gK().gP()
p=a.ga_()
o=a.gK().gab()
p=A.cg(q-1,s.length-B.a.bh(s,"\n")-1,o-1,p)
return A.i6(r,p,s,B.a.aC(a.gaI(),"\n")?B.a.u(a.gaI(),0,a.gaI().length-1):a.gaI())},
oz(a){var s,r=a.length
if(r===0)return 0
else{s=r-1
if(!(s>=0))return A.b(a,s)
if(a.charCodeAt(s)===10)return r===1?0:r-B.a.ag(a,"\n",r-2)-1
else return r-B.a.bh(a,"\n")-1}},
hm:function hm(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hG:function hG(a){this.a=a},
ho:function ho(){},
hn:function hn(){},
hp:function hp(){},
hr:function hr(){},
hs:function hs(){},
ht:function ht(){},
hq:function hq(a){this.a=a},
hH:function hH(){},
hu:function hu(a){this.a=a},
hB:function hB(a,b,c){this.a=a
this.b=b
this.c=c},
hC:function hC(a,b){this.a=a
this.b=b},
hD:function hD(a){this.a=a},
hE:function hE(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hz:function hz(a,b){this.a=a
this.b=b},
hA:function hA(a,b){this.a=a
this.b=b},
hv:function hv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hw:function hw(a,b,c){this.a=a
this.b=b
this.c=c},
hx:function hx(a,b,c){this.a=a
this.b=b
this.c=c},
hy:function hy(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hF:function hF(a,b,c){this.a=a
this.b=b
this.c=c},
au:function au(a,b,c){this.a=a
this.b=b
this.c=c},
iG:function iG(a){this.a=a},
aY:function aY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cg(a,b,c,d){var s=c==null,r=s?0:c,q=b==null,p=q?a:b
if(a<0)A.K(A.aj("Offset may not be negative, was "+a+"."))
else if(!s&&c<0)A.K(A.aj("Line may not be negative, was "+A.n(c)+"."))
else if(!q&&b<0)A.K(A.aj("Column may not be negative, was "+A.n(b)+"."))
return new A.be(d,a,r,p)},
be:function be(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fg:function fg(){},
mH(a,b,c){var s=new A.dZ(a,b,c)
s.dr(a,b,c)
return s},
dZ:function dZ(a,b,c){this.a=a
this.b=b
this.c=c},
fh:function fh(){},
fi:function fi(){},
d5:function d5(){},
i6(a,b,c,d){var s=new A.bE(d,a,b,c)
s.dr(a,b,c)
if(!B.a.p(d,c))A.K(A.a6('The context line "'+d+'" must contain "'+c+'".'))
if(A.kc(d,c,a.gad())==null)A.K(A.a6('The span text "'+c+'" must start at column '+(a.gad()+1)+' in a line within "'+d+'".'))
return s},
bE:function bE(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eO:function eO(a,b,c){var _=this
_.at=_.as=0
_.f=a
_.a=b
_.b=c
_.c=0
_.e=_.d=null},
aB:function aB(a){this.b=a},
rg(a,b,c){return new A.e0(c,a,b)},
e0:function e0(a,b,c){this.c=a
this.a=b
this.b=c},
fj:function fj(){},
fl:function fl(){},
ux(a,b){return new A.iB([],[]).d1(a,b)},
uy(a){return new A.k0(new A.da(t.cR)).$1(a)},
iB:function iB(a,b){this.a=a
this.b=b},
k0:function k0(a){this.a=a},
nZ(a,b,c,d){return new A.dF(a,d,c==null?A.c([],t.ef):c,b)},
am:function am(a,b){this.a=a
this.b=b},
dF:function dF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cQ:function cQ(a,b){this.a=a
this.b=b},
dx:function dx(a,b){this.a=a
this.b=b},
et:function et(){},
ax:function ax(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
cf:function cf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cb:function cb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
b_:function b_(a,b){this.a=a
this.b=b},
o8(a,b,c,d){var s=A.c([],t.aq),r=t.N,q=A.aN(A.r9(null),null,!1,t.fs),p=A.c([B.f7],t.a2),o=A.c([null],t.g0),n=A.rf(a,d),m=new A.hX(new A.i1(!1,b,new A.eO(n,null,a),new A.a9(q,0,0,t.co),p,o),s,B.aP,A.m(r,t.h7))
return new A.hS(m,A.m(r,t.T),A.ac(r),m.b2().gB())},
hS:function hS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hX:function hX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hY:function hY(a,b){this.a=a
this.b=b},
hZ:function hZ(a,b){this.a=a
this.b=b},
ah:function ah(a){this.a=a},
i1:function i1(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=!1
_.f=d
_.r=0
_.w=!1
_.x=e
_.y=!0
_.z=f},
i2:function i2(a){this.a=a},
i3:function i3(a){this.a=a},
cx:function cx(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ea:function ea(a,b){this.a=a
this.b=b},
bV:function bV(a){this.a=a},
dB:function dB(a){this.a=a},
aa:function aa(a,b){this.a=a
this.b=b},
e6:function e6(a,b,c){this.a=a
this.b=b
this.c=c},
e2:function e2(a,b,c){this.a=a
this.b=b
this.c=c},
bS:function bS(a,b){this.a=a
this.b=b},
dz:function dz(a,b){this.a=a
this.b=b},
bZ:function bZ(a,b,c){this.a=a
this.b=b
this.c=c},
bW:function bW(a,b,c){this.a=a
this.b=b
this.c=c},
ae:function ae(a,b){this.a=a
this.b=b},
ms:function ms(){},
e7:function e7(a,b){this.a=a
this.b=b},
ih:function ih(a,b){this.a=a
this.b=b},
cj:function cj(a,b){this.a=a
this.b=b},
O(a,b){return new A.cn(null,a,b)},
cn:function cn(a,b,c){this.c=a
this.a=b
this.b=c},
a3:function a3(){},
cp:function cp(a,b,c){this.b=a
this.c=b
this.a=c},
ir:function ir(){},
co:function co(a,b,c){this.b=a
this.c=b
this.a=c},
aA:function aA(a,b,c){this.b=a
this.c=b
this.a=c},
fR:function fR(){},
fU:function fU(){},
fV:function fV(){},
N(a){var s=new A.fv(A.c([],t.c0),a,A.dn(a,null,!1,null).a,A.ac(t.T))
s.cG()
return s},
fv:function fv(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ij:function ij(a,b){this.a=a
this.b=b},
ik:function ik(a){this.a=a},
io:function io(a,b){this.a=a
this.b=b},
im:function im(a){this.a=a},
il:function il(a){this.a=a},
ii:function ii(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
pB(a,b){return A.bU(A.uF(),A.kb(),a,b)},
bM(a,b){var s=t.T
if(s.b(a))a=a.ga8()
if(s.b(b))b=b.ga8()
s=t.f
if(s.b(a)&&s.b(b))return A.vc(a,b)
s=t.j
if(s.b(a)&&s.b(b))return A.v5(a,b)
return J.j(a,b)},
v5(a,b){var s,r,q
if(J.E(a)!==J.E(b))return!1
s=t.h
if(s.b(a))a=a.gT()
if(s.b(b))b=b.gT()
for(s=J.C(a),r=J.C(b),q=0;q<s.gm(a);++q)if(!A.bM(s.h(a,q),r.h(b,q)))return!1
return!0},
vc(a,b){var s,r={}
r.a=a
r.b=b
if(a.gm(a)!==b.gm(b))return!1
s=a.gH()
return s.b0(s,new A.kV(r))},
uz(a){var s,r,q
if(t.f.b(a)){s=a.gH()
r=t.z
s=B.af.bf(s.aj(s,A.kb(),r))
q=a.gac()
return s^B.af.bf(q.aj(q,A.kb(),r))}else if(t.R.b(a))return B.aV.bf(J.aJ(a,A.kb(),t.z))
else if(t.m.b(a))return J.ar(a.ga8())
return J.ar(a)},
pH(a,b){var s=a.gT().gH()
return t.T.a(s.bK(s,new A.kd(b)))},
pK(a,b){var s,r,q,p,o,n,m,l
for(s=A.qW(a.gT().gG(),0,t.x),r=s.a,r=r.gn(r),q=s.b,s=new A.c8(r,q,A.l(s).i("c8<1>"));s.k();){p=s.c
p=p>=0?new A.bi(q+p,r.gl()):A.K(A.a5())
o=p.a
n=p.b
m=n.a
l=n.b
if(A.bM(m,b))return new A.ek(o,t.T.a(m),l)}throw A.a(A.O(A.n(b)+" not found in map",a.gB()))},
uM(a,b){var s=a.gH()
return s.bK(s,new A.ke(b))},
nd(a,b){var s=a.gH()
s=s.aY(s,new A.k_(b))
return!s.gL(s)},
kV:function kV(a){this.a=a},
kd:function kd(a){this.a=a},
ke:function ke(a){this.a=a},
k_:function k_(a){this.a=a},
i_(a,b,c){return new A.dU(a,b,c,!0,b,"path",null)},
hg(a,b){return new A.dy("Encountered an alias node along "+A.n(a)+'! Alias nodes are nodes that refer to a previously serialized nodes, and are denoted by either the "*" or the "&" indicators in the original YAML. As the resulting behavior of mutations on these nodes is not well-defined, the operation will not be supported by this library.\n\n'+b.gB().er("The alias was first defined here."),null,null)},
pz(a,b,c){var s=A.S(b,"\n","\n> ")
return new A.fP("(package:yaml_edit) "+a+"\n\n# YAML before edit:\n> "+s+"\n\n# YAML after edit:\n> "+A.S(c,"\n","\n> ")+"\n\nPlease file an issue at:\nhttps://github.com/dart-lang/yaml_edit/issues/new?labels=bug\n")},
dU:function dU(a,b,c,d,e,f,g){var _=this
_.e=a
_.f=b
_.r=c
_.a=d
_.b=e
_.c=f
_.d=g},
dy:function dy(a,b,c){this.a=a
this.b=b
this.c=c},
fP:function fP(a){this.a=a},
vU(a,b,c,d){var s,r,q,p,o,n,m,l
A.d4(c,0,b.gm(b)-1,null)
s=J.f(b.gT(),c)
r=s.gB().gI().gP()
q=a.b
if(b.ga6()===B.l){p=A.nh(q,b)+A.ng(a)
o=A.eA(q)
n=A.eE(A.aw(d,B.f,B.i),p,o)
if(!(t.j.b(d)&&!d.gL(d)))m=t.f.b(d)&&d.gH().ga5(0)
else m=!0
if(m)n=B.a.F(n,p)
else if(A.is(s)===B.l)n+=o
l=A.cC(s)
if(l<=r){++r
n=" "+n
l=r}return A.aP(r,l-r,n)}else{n=A.bQ(d)
m=s.gB()
return A.aP(r,m.gm(m),n)}},
vt(a,b,c){var s,r,q,p,o,n=J.f(b.gT(),c)
if(b.ga6()===B.h){A.d4(c,0,b.gm(b)-1,null)
s=n.gB()
r=a.b
q=s.gI().gP()
p=s.gK().gP()
o=q-1
if(c===0){q=B.a.ag(r,"[",o)+1
p=c===b.gm(b)-1?B.a.af(r,"]",p):B.a.af(r,",",p)+1}else q=B.a.ag(r,",",o)
return A.aP(q,p-q,"")}else return A.tU(a,b,n,c)},
tU(a,b,c,d){var s,r,q,p,o,n,m,l=b.gm(b),k=l-1
A.d4(d,0,k,null)
s=a.b
r=c.gB()
q=r.gm(r)===0
p=A.cC(c)
o=A.nh(s,b)
n=B.a.ag(s,"-",q?r.gI().gP():r.gI().gP()-1)
m=q?p+1:p
return A.pX(s,b,o,d===0,d>=k,l===1,A.eA(s),new A.jo(b,d,s),new A.bj(m,n))},
jo:function jo(a,b,c){this.a=a
this.b=b
this.c=c},
vV(a,b,c,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(!A.nd(b,c)){s=A.aw(c,B.f,B.i)
if(b.ga6()===B.h)return A.th(a,b,s,a0)
else{r=a.b
q=A.h2(r,b)
p=A.ng(a)
o=A.bQ(A.aw(s,B.f,B.i))
n=A.eA(r)
m=B.a.ah(" ",A.h2(r,b))
l=b.gB().gK().gP()
k=A.pI(b,o)
if(b.gH().ga5(0)){j=b.gH()
if(k===j.gm(j)){j=b.gT().gac()
i=B.a.af(r,"\n",A.cC(j.gO(j)))
if(i!==-1)l=i+1
else m=n+m}else{j=b.gT().gH()
j=j.aK(j)
if(!(k>=0&&k<j.length))return A.b(j,k)
l=B.a.ag(r,"\n",t.T.a(j[k]).gB().gI().gP())+1}}h=A.eE(a0,q+p,n)
if(t.f.b(a0)||t.j.b(a0)){q=A.is(a0)
q=q!==B.h&&!A.nm(a0)}else q=!1
return A.aP(l,0,q?m+(o+":"+n+h+n):m+(o+": "+h+n))}}else if(b.ga6()===B.h){g=b.gT().h(0,c).gB()
h=A.bQ(a0)
return A.aP(g.gI().gP(),g.gm(g),h)}else{r=a.b
n=A.eA(r)
q=A.h2(r,b)
p=A.ng(a)
s=A.pH(b,c)
f=A.eE(A.aw(a0,B.f,B.i),q+p,n)
if(t.f.b(a0)||t.j.b(a0)){q=A.is(a0)
q=q!==B.h&&!A.nm(a0)}else q=!1
if(q)f=n+f
if(!B.a.v(f,n))f=" "+f
e=s.gB().gK().gP()+1
q=b.gT().h(0,c)
q.toString
d=A.cC(q)
return A.aP(e,(d<e?e:d)-e,f)}},
vu(a,b,c){var s,r,q,p,o,n,m
if(b.ga6()===B.h){s=A.pK(b,c)
r=s.b
q=r.gB().gI().gP()
p=s.c.gB().gK().gP()
o=a.b
n=b.gH()
m=q-1
if(A.bM(r,n.gU(n))){q=B.a.ag(o,"{",m)+1
n=b.gH()
p=A.bM(r,n.gO(n))?B.a.af(o,"}",p):B.a.af(o,",",p)+1}else q=B.a.ag(o,",",m)
return A.aP(q,p-q,"")}else return A.tV(a,b,c)},
th(a,b,c,d){var s,r=A.bQ(c),q=A.bQ(d),p=b.gH()
if(p.gL(p))return A.aP(b.gB().gK().gP()-1,0,r+": "+q)
s=A.pI(b,r)
p=b.gH()
if(s===p.gm(p))return A.aP(b.gB().gK().gP()-1,0,", "+r+": "+q)
p=b.gT().gH()
p=p.aK(p)
if(!(s>=0&&s<p.length))return A.b(p,s)
return A.aP(t.T.a(p[s]).gB().gI().gP(),0,r+": "+q+", ")},
tV(a,b,c){var s,r,q,p,o,n,m,l,k,j,i={}
i.a=null
s=A.pK(b,c)
r=i.a=s.a
q=s.c
p=a.b
o=b.gH()
n=o.gm(o)
m=s.b.gB()
o=A.h2(p,b)
l=r===0
k=l?b.gB().gI().gP():m.gI().gP()
j=q.gB()
j=j.gm(j)===0?m.gK().gP()+2:A.cC(q)
return A.pX(p,b,o,l,r>=n-1,n===1,A.eA(p),new A.jp(i,b,p),new A.bj(j,k))},
jp:function jp(a,b,c){this.a=a
this.b=b
this.c=c},
aP(a,b,c){A.as(a,null)
A.as(b,null)
return new A.dY(a,b,c)},
dY:function dY(a,b,c){this.a=a
this.b=b
this.c=c},
n1(a){var s,r=new A.aW(a)
for(s=$.nK(),s=new A.an(s,s.r,s.e,A.l(s).i("an<1>"));s.k();)if(r.p(r,s.d))return!0
return!1},
cA(a){var s,r,q,p,o=new A.a8("")
for(s=new A.aW(a),r=t.V,s=new A.ad(s,s.gm(0),r.i("ad<w.E>")),r=r.i("w.E");s.k();){q=s.d
if(q==null)q=r.a(q)
p=$.qy()
if(p.h(0,q)!=null){q=A.n(p.h(0,q))
o.a+=q}else{q=A.I(q)
o.a+=q}}return'"'+o.t(0)+'"'},
pr(a){if(A.n1(a)||B.a.p(a,"\n"))return null
return"'"+A.S(a,"'","''")+"'"},
u3(a,b,c){var s,r,q,p,o=a.length
if(o===0||B.a.J(a).length!==o)return null
if(A.n1(a))return null
s=B.a.ah(" ",b)
r=B.a.bv(a)
q=B.a.F(a,r.length)
o=c+s
p=A.c(A.S(r,"\n",o).split(c),t.s)
r=A.qY(p,new A.jv(p,s,c),t.N)
return">-\n"+s+r+A.S(q,"\n",o)},
u4(a,b,c){var s,r=a.length
if(r===0||B.a.J(a).length!==r)return null
if(A.n1(a))return null
s=B.a.ah(" ",b)
return"|-\n"+s+A.S(a,"\n",c+s)},
ub(a){var s,r=a.ga8(),q=a.ga6()
if(typeof r!="string")return J.T(r)
switch(q){case B.V:return A.cA(r)
case B.o:s=A.pr(r)
return s==null?A.cA(r):s
default:s=A.nl(r)?null:r
return s==null?A.cA(r):s}},
ua(a,b,c){var s,r=a.ga8(),q=a.ga6()
A.n9(r)
if(typeof r!="string")return J.T(r)
switch(q){case B.j:s=A.nl(r)?null:r
return s==null?A.cA(r):s
case B.o:s=A.pr(r)
return s==null?A.cA(r):s
case B.W:s=A.u3(r,b,c)
return s==null?A.cA(r):s
case B.X:s=A.u4(r,b,c)
return s==null?A.cA(r):s
default:s=A.nl(r)?null:r
return s==null?A.cA(r):s}},
bQ(a){var s
t.T.a(a)
if(t.h.b(a))return"["+J.aJ(a.gT(),A.vK(),t.N).M(0,", ")+"]"
else if(t.S.b(a)){s=a.gT().gG()
return"{"+s.aj(s,new A.mr(),t.N).M(0,", ")+"}"}return A.ub(t.m.a(a))},
eE(a,b,c){var s,r
if(!A.v2(a))return A.bQ(a)
s=b+2
if(t.h.b(a)){if(a.gm(a)===0)return B.a.ah(" ",b)+"[]"
return J.aJ(a.gT(),new A.mp(s,c,b),t.N).M(0,c)}else if(t.S.b(a)){r=a.gH()
if(r.gL(r))return B.a.ah(" ",b)+"{}"
r=a.gT().gG()
return r.aj(r,new A.mq(b,s,c),t.N).M(0,c)}return A.ua(t.m.a(a),s,c)},
jv:function jv(a,b,c){this.a=a
this.b=b
this.c=c},
mr:function mr(){},
mp:function mp(a,b,c){this.a=a
this.b=b
this.c=c},
mq:function mq(a,b,c){this.a=a
this.b=b
this.c=c},
q4(a,b){var s,r=A.vW(),q=$.mu()
try{$.q6=r
s=a.$0()
return s}finally{$.q6=q}},
pb(a,b){},
nl(a){var s,r,q
try{s=A.q4(new A.kQ(a),t.T)
if(!J.j(s.ga8(),a))return!0
r=B.a.p(a,A.H("\\{|\\[|\\]|\\}|,",!0))
return r}catch(q){return!0}},
n9(a){if(typeof a=="number"||typeof a=="string"||A.fY(a)||a==null)return
throw A.a(A.nP(a,"value","Not a valid scalar type!"))},
v2(a){var s
if(t.m.b(a))if(a.ga6()===B.X||a.ga6()===B.W||a.ga6()===B.i)return!0
if(t.h.b(a))s=a.ga6()===B.l||a.ga6()===B.f
else s=!1
if(s)return!0
if(t.S.b(a))s=a.ga6()===B.l||a.ga6()===B.f
else s=!1
if(s)return!0
return!1},
cC(a){var s
if(t.h.b(a))if(a.ga6()===B.h)return a.gB().gK().gP()
else return A.cC(J.hc(a.gT()))
else if(t.S.b(a))if(a.ga6()===B.h)return a.gB().gK().gP()
else{s=a.gT().gac()
return A.cC(s.gO(s))}return a.gB().gK().gP()},
v4(a,b){return A.b4(a)&&a>=0&&a<b},
nm(a){var s
if(t.f.b(a)){s=a.gH()
return s.gL(s)}if(t.j.b(a))return a.gm(a)===0
return!1},
pI(a,b){var s,r,q,p,o=a.gT().gH(),n=o.aj(o,new A.kf(),t.N).aK(0)
for(o=n.length,s=1;s<o;++s){r=n[s]
q=n[s-1]
if(r===q)r=0
else r=r<q?-1:1
if(r<0){o=a.gH()
return o.gm(o)}}p=B.b.bq(n,new A.kg(b))
if(p!==-1)return p
o=a.gH()
return o.gm(o)},
ng(a){var s,r,q,p,o,n,m=a.cV([],null),l=t.S
if(l.b(m)&&m.ga6()===B.l)s=m.gT().gac()
else s=t.h.b(m)&&m.ga6()===B.l?m.gT():null
r=2
if(s!=null)for(q=J.r(s),p=t.h;q.k();){o=q.gl()
if(p.b(o))n=A.nh(a.b,o)
else n=l.b(o)?A.h2(a.b,o):0
if(n!==0)r=n}return r},
nh(a,b){var s
if(b.ga6()===B.h)return 0
if(b.gm(b)===0)throw A.a(A.Z("Unable to get indentation for empty block list"))
s=B.a.ag(a,"-",J.hc(b.gT()).gB().gI().gP()-1)
if(s===0)return s
return s-B.a.ag(a,"\n",s-1)-1},
h2(a,b){var s,r,q,p
if(b.ga6()===B.h)return 0
s=b.gH()
if(s.gL(s))throw A.a(A.Z("Unable to get indentation for empty block map"))
s=b.gT().gH()
r=t.T.a(s.gO(s)).gB().gI().gP()
q=B.a.ag(a,"\n",r)
p=B.a.ag(a,"?",r)
if(p===-1){if(q===-1)return r
return r-q-1}if(q===-1)return p
if(p>q)return p-q-1
return r-q-1},
eA(a){var s,r,q,p,o
for(s=a.length,r=-1,q=0,p=0;r=B.a.af(a,"\n",r+1),r!==-1;){if(r!==0){o=r-1
if(!(o>=0&&o<s))return A.b(a,o)
o=a[o]==="\r"}else o=!1
if(o)++p
else ++q}return p>q?"\r\n":"\n"},
uW(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.length
if(g===0||c===-1)return g
s=g-1
r=Math.min(c,s)
if(r>>>0!==r||r>=g)return A.b(a,r)
q=a[r]
if(q!=="\r"&&q!=="\n")return r
A:for(p=r;r<=s;){if(!(r>=0))return A.b(a,r)
switch(a[r]){case"\r":o=1
break
case"\n":o=2
break
case"\t":o=3
break
case"#":o=4
break
default:o=5
break}B:for(;;){n=2
switch(o){case 1:if(r<s){q=r+1
if(!(q>=0))return A.b(a,q)
q=a[q]==="\n"}else q=!1
if(q)++r
o=n
continue B
case 2:m=r+1
if(m>=s){p=s
break A}l=B.a.af(a,A.H("[^ ]",!0),m)
if(l===-1){p=s
break A}if(!(l>=0&&l<g))return A.b(a,l)
k=a[l]
if("\r"===k||"\n"===k){p=r
r=l
continue A}else if(l-m>b)if(k==="\t"){p=r
r=l
o=3
continue B}else if(k==="#"){p=r
r=l
o=4
continue B}p=r
break A
case 3:j=B.a.af(a,$.nI(),r)
if(j===-1)p=s
else{if(!(j>=0&&j<g))return A.b(a,j)
i=a[j]
if("\r"===i||"\n"===i){r=j
continue A}}break A
case 4:h=B.a.af(a,"\n",r)
if(h===-1){p=s
break A}o=n
r=h
continue B
case 5:break A}}}return p},
uV(a,b){var s,r,q=Math.max(0,B.a.ag(a,$.nI(),Math.max(0,b-1)))
if(q>>>0!==q||q>=a.length)return A.b(a,q)
s=a[q]
A:{if("\r"===s||"\n"===s){r=new A.cw(-1,q)
break A}if("-"===s||"?"===s||":"===s){r=new A.cw(q,-1)
break A}r=B.f6
break A}return r},
pX(a,b,c,d,e,f,g,h,i){var s,r,q,p,o,n,m=i.b,l=a.length,k=Math.min(A.uW(a,c,B.a.af(a,"\n",i.a-1))+1,l)
if(f){if(k<l||B.a.aC(a,"\n"))k-=g==="\r\n"?2:1
l=t.h.b(b)?"[]":"{}"
return A.aP(m,k-m,l)}else if(e){m=B.a.ag(a,"\n",m)+1
return A.aP(m,Math.max(B.a.ag(a,"\n",b.gB().gK().gP())+1,k)-m,"")}s=!1
if(m!==0)if(d){r=A.uV(a,m)
q=r.a
s=q!==-1
m=s?q+2:r.b+1}else m=B.a.ag(a,"\n",m)+1
p=h.$0()
o=p.a
n=p.b
return A.aP(m,(s&&o===k-1?k+n:k)-m,"")},
is(a){if(t.S.b(a))return a.ga6()
if(t.h.b(a))return a.ga6()
return null},
kQ:function kQ(a){this.a=a},
kf:function kf(){},
kg:function kg(a){this.a=a},
ny(a,b){var s=t.z,r=A.pB(s,s)
r.R(0,a.gT())
b.$1(r)
return t.S.a(A.aw(r,B.f,B.i))},
aw(a,b,c){var s,r,q
if(t.m.b(a)){A.n9(a.ga8())
return a}else if(t.h.b(a)){for(s=J.r(a.gT());s.k();)A.aw(s.gl(),B.f,B.i)
return a}else if(t.S.b(a)){for(s=a.gT().gG(),s=s.gn(s);s.k();){r=s.gl()
A.aw(r.a,B.f,B.i)
A.aw(r.b,B.f,B.i)}return a}else if(t.f.b(a))return A.rs(a,b,c)
else if(t.j.b(a))return A.rr(a,b,c)
else{A.n9(a)
q=A.cg(0,null,null,null)
return new A.fy(c,A.mH(q,q,""),a)}},
rs(a,b,c){var s,r,q,p=A.pB(t.z,t.T)
for(s=a.gG(),s=s.gn(s);s.k();){r=s.gl()
p.j(0,A.aw(r.a,b,c),A.aw(r.b,b,c))}q=A.cg(0,null,null,null)
s=A.mH(q,q,"")
return new A.fx(p.a===0?B.h:b,p,s)},
rr(a,b,c){var s,r,q=J.aJ(a,new A.ip(b,c),t.T)
q=A.q(q,q.$ti.i("F.E"))
s=A.cg(0,null,null,null)
r=A.mH(s,s,"")
return new A.fw(q.length===0?B.h:b,q,r)},
fy:function fy(a,b,c){this.a=a
this.b=b
this.c=c},
fx:function fx(a,b,c){this.a=a
this.b=b
this.c=c},
iq:function iq(){},
fw:function fw(a,b,c){this.a=a
this.b=b
this.c=c},
ip:function ip(a,b){this.a=a
this.b=b},
fQ:function fQ(){},
fS:function fS(){},
fT:function fT(){},
jE(a){var s,r,q,p,o,n=t.g.a(t.f.a(A.y(a)).h(0,"rules"))
if(n==null)n=[]
s=t.N
r=A.Y(n,!0,s)
for(n=a.split("\n"),q=n.length,p=0;p<q;++p){o=n[p]
if(!B.a.v(o,"# Mclash OpenWrt access-rules: "))continue
for(n=A.Y(t.j.a(B.c.Y(B.a.F(o,31),null)),!0,s),s=n.length,p=0;p<s;++p)B.b.C(r,n[p])
break}return r},
pu(a){var s,r,q,p,o,n,m,l,k,j
if(!B.a.p(a,"-")){if(B.a.p(a,"/"))s=a
else{s=B.a.p(a,":")?128:32
s=a+"/"+s}return A.c([s],t.s)}r=new A.jC()
q=new A.jB()
p=a.split("-")
s=p.length
if(0>=s)return A.b(p,0)
o=r.$1(p[0])
if(1>=s)return A.b(p,1)
n=r.$1(p[1])
m=A.c([],t.s)
while(o<=n){s=n-o+1
l=1
k=32
for(;;){if(k>0){j=l*2
j=B.d.aN(o,j)===0&&j<=s}else j=!1
if(!j)break
l*=2;--k}B.b.q(m,A.n(q.$1(o))+"/"+k)
o+=l}return m},
jC:function jC(){},
jD:function jD(){},
jB:function jB(){},
uk(a){var s,r,q,p,o,n,m,l,k=A.y(a),j=A.ac(t.N)
if(t.S.b(k))for(s=k.gH(),s=s.gn(s);s.k();){r=s.gl()
if(B.O.b7(r))j.q(0,A.d(r))}j.R(0,B.O.gac())
s=t.s
q=A.c([],s)
for(j=A.fK(j,j.r,j.$ti.c),p=j.$ti.c;j.k();){o=j.d
if(o==null)o=p.a(o)
for(n=B.O.gG(),n=n.gn(n);n.k();){m=n.gl()
if(m.b===o){l=A.c([],s)
m=m.a
if(m==="rules")l.push("ruleProviders")
l.push(m)
B.b.R(q,l)}}}return q},
h1(a){var s=t.S.a(A.y(a)),r=A.q(B.dc,t.N),q=t.g,p=q.a(s.h(0,"proxy-groups"))
p=J.r(p==null?[]:p)
while(p.k())r.push(A.d(J.f(p.gl(),"name")))
q=q.a(s.h(0,"proxies"))
q=J.r(q==null?[]:q)
while(q.k())r.push(A.d(J.f(q.gl(),"name")))
return r},
px(a){var s=t.g.a(t.S.a(A.y(a)).h(0,"rules"))
if(s==null)s=[]
return A.Y(s,!0,t.N)},
n6(a){var s,r,q
if(t.f.b(a)){s=A.m(t.N,t.z)
for(r=a.gG(),r=r.gn(r);r.k();){q=r.gl()
s.j(0,A.d(q.a),A.n6(q.b))}return s}if(t.j.b(a)){s=[]
for(r=J.r(a);r.k();)s.push(A.n6(r.gl()))
return s}return a},
ey(a){var s,r=A.c([],t.t),q=t.g.a(t.S.a(A.y(a)).h(0,"proxy-groups"))
q=J.r(q==null?[]:q)
s=t.P
while(q.k())r.push(s.a(A.n6(q.gl())))
return r},
vy(a,b){var s,r,q,p,o,n,m=A.ey(a),l=A.m(t.N,t.P)
for(s=m.length,r=0;q=m.length,r<q;m.length===s||(0,A.D)(m),++r){p=m[r]
l.j(0,A.d(p.h(0,"name")),p)}if(b.length!==q||A.aM(b,A.z(b).c).a!==b.length||B.b.N(b,new A.lN(l)))throw A.a(B.cZ)
s=A.N(a)
q=A.c([],t.t)
for(o=b.length,r=0;r<b.length;b.length===o||(0,A.D)(b),++r){n=l.h(0,b[r])
n.toString
q.push(n)}s.E(["proxy-groups"],q)
return s.b},
q0(a){var s,r,q=A.po(a),p=q.length
if(p<2)return null
s=q[0]
r=B.a.J(B.a.u(a,s.b,s.a)).toUpperCase()
if(r==="SUB-RULE")return null
if(r==="MATCH"){p=q[1]
return p}return p>=3?q[2]:null},
b7(a){var s,r=A.q0(a)
if(r==null)return null
s=B.a.J(B.a.u(a,r.b,r.a))
return s.length===0?null:s},
cG(a,b,c){var s,r,q,p,o,n,m=A.q0(a)
if(m==null)return a
s=m.b
r=m.a
q=B.a.u(a,s,r)
if(B.a.J(q)!==b)return a
p=q.length
o=B.a.bR(q)
n=B.a.bv(q)
return B.a.u(a,0,s+(p-o.length))+c+B.a.F(a,r-(p-n.length))},
pp(a){var s,r,q,p,o,n=A.c([],t.r)
for(s=a.length,r=0,q=0,p=0;p<s;++p){o=a.charCodeAt(p)
if(o===40)++r
else if(o===41&&r>0)--r
else if(o===44&&r===0){B.b.q(n,new A.bj(p,q))
q=p+1}}B.b.q(n,new A.bj(s,q))
return n},
tY(a){var s,r,q,p=A.c([],t.r)
for(s=a.length,r=0,q=0;q<s;++q)if(a.charCodeAt(q)===44){B.b.q(p,new A.bj(q,r))
r=q+1}B.b.q(p,new A.bj(s,r))
return p},
po(a){var s,r=B.a.ae(a,",")
if(r<0)return A.c([new A.bj(a.length,0)],t.r)
s=B.a.J(B.a.u(a,0,r)).toUpperCase()
if(B.aD.p(0,s)||s==="SUB-RULE")return A.pp(a)
return A.tY(a)},
cz(b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=A.po(b0),a9=a8.length
if(a9===0)return b0
if(0>=a9)return A.b(a8,0)
s=a8[0]
r=B.a.J(B.a.u(b0,s.b,s.a)).toUpperCase()
if(r==="RULE-SET"&&a9>=2){if(1>=a9)return A.b(a8,1)
a9=a8[1]
q=a9.b
p=a9.a
o=B.a.u(b0,q,p)
n=B.a.J(o)
if(n.length!==0){if(b3!=null)b3.$1(n)
if(b2!=null&&b1!=null&&n===b2){a9=o.length
s=B.a.bR(o)
m=B.a.bv(o)
return B.a.u(b0,0,q+(a9-s.length))+b1+B.a.F(b0,p-(a9-m.length))}}return b0}if(r==="SUB-RULE"&&a9>=2){if(1>=a9)return A.b(a8,1)
a9=a8[1]
l=a9.b
k=a9.a
j=B.a.u(b0,l,k)
a9=j.length
i=a9-B.a.bR(j).length
h=a9-B.a.bv(j).length
g=B.a.u(j,i,a9-h)
if(B.a.v(g,"(")&&B.a.aC(g,")")&&g.length>=2){f=B.a.u(g,1,g.length-1)
e=A.cz(f,b1,b2,b3)
if(e!==f)return B.a.u(b0,0,l+i+1)+e+B.a.F(b0,k-h-1)}return b0}if(B.aD.p(0,r)&&a8.length>=2){if(1>=a8.length)return A.b(a8,1)
a9=a8[1]
l=a9.b
k=a9.a
j=B.a.u(b0,l,k)
a9=j.length
i=a9-B.a.bR(j).length
h=a9-B.a.bv(j).length
g=B.a.u(j,i,a9-h)
if(B.a.v(g,"(")&&B.a.aC(g,")")&&g.length>=2){d=B.a.u(g,1,g.length-1)
c=A.pp(d)
b=new A.a8("")
for(a9=c.length,a=0,a0=!1,a1=0;a1<c.length;c.length===a9||(0,A.D)(c),++a1){a2=c[a1]
s=a2.b
m=a2.a
a3=B.a.u(d,s,m)
a4=a3.length
a5=a4-B.a.bR(a3).length
a6=a4-B.a.bv(a3).length
a7=B.a.u(a3,a5,a4-a6)
if(B.a.v(a7,"(")&&B.a.aC(a7,")")&&a7.length>=2){f=B.a.u(a7,1,a7.length-1)
e=A.cz(f,b1,b2,b3)
if(e!==f){b.a=(b.a+=B.a.u(d,a,s+a5+1))+e
a=m-a6-1
a0=!0}}}if(a0){a9=b.a+=B.a.F(d,a)
return B.a.u(b0,0,l+i+1)+(a9.charCodeAt(0)==0?a9:a9)+B.a.F(b0,k-h-1)}}}return b0},
lT(a){var s,r,q,p=A.ac(t.N)
for(s=J.r(a),r=p.ghl(p),q=t.Q;s.k();)A.cz(s.gl(),null,null,q.a(r))
return p},
h6(a,b){var s={}
s.a=!1
A.cz(a,null,null,new A.lS(s,b))
return s.a},
q2(a,b){var s,r,q,p,o,n,m
for(s=b.length,r=t.s,q=0;q<b.length;b.length===s||(0,A.D)(b),++q){p=b[q]
o=A.c(p.split(","),r)
if(o.length<2||B.b.N(o,new A.me()))throw A.a(B.bq)
if(B.a.J(B.b.gU(p.split(","))).toUpperCase()!=="SUB-RULE"){n=A.b7(p)
if(n==null||!B.b.p(A.h1(a),n))throw A.a(B.c2)}}m=A.N(a)
m.E(["rules"],b)
return m.b},
u8(a){var s,r,q,p,o,n,m,l,k,j="dialer-proxy",i=t.S.a(A.y(a)),h=t.N,g=A.m(h,t.a)
for(s=A.ey(a),r=s.length,q=t.g,p=0;p<s.length;s.length===r||(0,A.D)(s),++p){o=s[p]
n=A.d(o.h(0,"name"))
m=q.a(o.h(0,"proxies"))
g.j(0,n,A.Y(m==null?[]:m,!0,h))}s=q.a(i.h(0,"proxies"))
s=J.r(s==null?[]:s)
r=t.s
while(s.k()){l=s.gl()
q=J.C(l)
if(typeof q.h(l,j)=="string")g.j(0,A.d(q.h(l,"name")),A.c([A.d(q.h(l,j))],r))}k=new A.jy(A.ac(h),A.ac(h),g)
for(h=new A.an(g,g.r,g.e,g.$ti.i("an<1>"));h.k();)k.$1(h.d)},
vS(b7,b8,b9,c0,c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4="proxies",b5="DIRECT",b6=B.a.J(A.d(b8.h(0,"name")))
if((c3==="\ud83d\ude80 Domestic"||c3==="\ud83c\udf0d Foreign")&&b6!==c3)throw A.a(B.bB)
if(b6.length===0||B.a.p(b6,",")||B.a.p(b6,"\n"))throw A.a(B.bh)
if(A.b6(b7).A(c3))throw A.a(B.au)
s=A.h1(b7)
r=A.z(s)
if(new A.v(s,r.i("o(1)").a(new A.m5(c3)),r.i("v<1>")).p(0,b6)||b6==="GLOBAL")throw A.a(B.ba)
q=A.ey(b7)
p=B.b.bq(q,new A.m6(c3))
o=A.h3(b8)||J.j(b8.h(0,"include-all-proxies"),!0)||A.uR(b8)
s=p>=0
if(s){if(!(p<q.length))return A.b(q,p)
n=q[p].A(b4)}else n=!1
if(s){if(!(p<q.length))return A.b(q,p)
s=t.g.a(q[p].h(0,b4))
if(s==null)s=[]
m=A.Y(s,!0,t.N)}else m=A.cI(b7)
s=t.j
if(s.b(b8.h(0,b4))){l=A.Y(s.a(b8.h(0,b4)),!0,t.N)
if(l.length!==m.length||new A.dP(l,A.z(l).i("dP<1>")).gG().N(0,new A.m7(m)))throw A.a(B.ck)}if(m.length===0&&!o&&!n)B.b.q(m,b5)
if(B.b.p(m,b6)||B.b.p(m,c3)||B.b.N(m,new A.m8(b7)))throw A.a(B.by)
r=c0==null
k=!r
if(k){B.b.az(m,new A.m9())
if(c0)B.b.bg(m,0,b5)}j=c1!=null
if(j){B.b.az(m,new A.ma())
if(c1)B.b.bg(m,B.b.p(m,b5)?1:0,"REJECT")}if((!r||j)&&m.length===0&&b9==null&&c2==null&&!o)throw A.a(B.c_)
r=t.N
i=t.z
h=A.a7(b8,r,i)
h.j(0,"name",b6)
if(s.b(b8.h(0,b4))||n||m.length!==0||!o)h.j(0,b4,m)
g=p<0
if(g)B.b.q(q,h)
else B.b.j(q,p,h)
f=A.N(b7)
h=c3==null
e=!h
if(e&&c3!==b6){for(d=q.length,c=t.R,b=0;b<q.length;q.length===d||(0,A.D)(q),++b){a=q[b]
if(s.b(a.h(0,b4))){a0=[]
for(a1=J.r(c.a(a.h(0,b4)));a1.k();){a2=a1.gl()
a0.push(J.j(a2,c3)?b6:a2)}a.j(0,b4,a0)}}d=t.s
c=A.c([],d)
for(a0=A.px(b7),a1=a0.length,b=0;b<a0.length;a0.length===a1||(0,A.D)(a0),++b)c.push(A.cG(a0[b],c3,b6))
f.E(["rules"],c)
c=t.S
a3=t.Y.a(c.a(A.y(b7)).h(0,"sub-rules"))
for(i=(a3==null?A.m(i,i):a3).gG(),i=i.gn(i);i.k();){a0=i.gl()
a1=a0.a
a4=A.c([],d)
for(a0=J.r(s.a(a0.b));a0.k();)a4.push(A.cG(A.d(a0.gl()),c3,b6))
f.E(["sub-rules",a1],a4)}a5=t.g.a(c.a(A.y(b7)).h(0,b4))
if(a5==null)a5=[]
for(s=J.C(a5),a6=0;a6<s.gm(a5);++a6)if(J.j(J.f(s.h(a5,a6),"dialer-proxy"),c3))f.E(["proxies",a6,"dialer-proxy"],b6)}f.E(["proxy-groups"],q)
a7=A.dr(b7)
if(e&&c3!==b6&&a7.A(c3)){s=a7.C(0,c3)
s.toString
a7.j(0,b6,s)}if(g)a7.j(0,b6,"")
a8=A.mm(f.b,a7)
a9=A.eC(b7)
if(e&&c3!==b6&&a9.A(c3)){s=a9.C(0,c3)
s.toString
a9.j(0,b6,s)}if(k)a9.j(0,b6,c0)
if(a9.a!==0)a8=A.nz(a8,a9)
b0=A.eD(b7)
if(e&&c3!==b6&&b0.A(c3)){s=b0.C(0,c3)
s.toString
b0.j(0,b6,s)}if(j)b0.j(0,b6,c1)
if(b0.a!==0)a8=A.nB(a8,b0)
b1=A.h5(b7)
b2=h?null:b1.C(0,c3)
s=c2==null
b3=s?b2:c2
k=b3!=null
j=!1
if(k)if(b3.length!==0)j=!(b3!==""&&b3!=="port"&&B.C.A(b3)||A.ll(b3)!=null)
if(j)throw A.a(B.bK)
if(k)k=b3!==""&&b3!=="port"&&B.C.A(b3)||A.ll(b3)!=null
else k=!1
if(k)b1.j(0,b6,b3)
a8=A.nA(a8,b1)
k=b9==null
if(!k||!s){s=k?a7.h(0,b6):b9
if(s==null)s=""
k=A.a7(A.dr(a8),r,r)
k.j(0,b6,B.a.J(s))
a8=A.h_(a8,k,!1,A.dO([b6],r),!0)}A.u8(a8)
return a8},
uA(a,b){var s,r,q,p,o,n,m,l,k,j,i
if(b==="\ud83d\ude80 Domestic"||b==="\ud83c\udf0d Foreign")throw A.a(B.bz)
if(A.b6(a).A(b))throw A.a(B.au)
s=t.S.a(A.y(a))
r=A.ey(a)
q=t.Y.a(s.h(0,"sub-rules"))
if(q==null){p=t.z
q=A.m(p,p)}if(A.nr(s,b).length!==0)throw A.a(B.M)
o=!0
if(!B.b.N(r,new A.k1(b))){p=t.g.a(s.h(0,"proxies"))
if(p==null)p=[]
if(!J.b8(p,new A.k2(b))){p=t.N
n=A.q(A.px(a),p)
for(m=q.gac(),m=m.gn(m),l=t.j;m.k();)B.b.R(n,A.Y(l.a(m.gl()),!0,p))
p=B.b.N(n,new A.k3(b))
o=p}}if(o)throw A.a(B.M)
k=A.N(a)
p=A.z(r)
n=p.i("v<1>")
p=A.q(new A.v(r,p.i("o(1)").a(new A.k4(b)),n),n.i("h.E"))
k.E(["proxy-groups"],p)
p=k.b
n=A.h5(a)
n.C(0,b)
n=A.nA(p,n)
p=A.dr(a)
p.C(0,b)
j=A.mm(n,p)
if(B.a.p(a,"# Mclash group-reject: ")){p=A.eD(a)
p.C(0,b)
i=A.nB(j,p)}else i=j
if(B.a.p(a,"# Mclash group-direct: ")){p=A.eC(a)
p.C(0,b)
p=A.nz(i,p)}else p=i
return p},
lN:function lN(a){this.a=a},
lS:function lS(a,b){this.a=a
this.b=b},
me:function me(){},
jy:function jy(a,b,c){this.a=a
this.b=b
this.c=c},
m5:function m5(a){this.a=a},
m6:function m6(a){this.a=a},
m7:function m7(a){this.a=a},
m8:function m8(a){this.a=a},
m9:function m9(){},
ma:function ma(){},
k1:function k1(a){this.a=a},
k2:function k2(a){this.a=a},
k3:function k3(a){this.a=a},
k4:function k4(a){this.a=a},
q_(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1="proxy-providers"
for(s=a2.split("\n"),r=s.length,q=t.f,p=a0,o=0;o<r;++o){n=s[o]
if(B.a.v(n,"# Mclash group-chain-state: "))p=q.a(B.c.Y(B.a.F(n,28),a0))}if(p==null)return a2
m=q.a(B.c.Y(B.c.S(A.y(a2),a0),a0))
for(s=["proxies","proxy-groups"],r=t.j,l=t.g,o=0;o<2;++o){k=s[o]
j=r.a(p.h(0,k))
i=l.a(m.h(0,k))
if(i==null)i=[]
h=J.a0(i)
h.az(i,new A.lQ(j))
if(k==="proxy-groups")for(h=h.gn(i);h.k();){g=h.gl()
f=J.C(g)
e=q.a(p.h(0,"original")).h(0,f.h(g,"name"))
if(!q.b(e))continue
for(d=0;d<9;++d){c=B.aw[d]
if(e.A(c))f.j(g,c,e.h(0,c))
else f.C(g,c)}}m.j(0,k,i)}b=t.Y.a(m.h(0,a1))
if(b==null){s=t.z
b=A.m(s,s)}for(s=J.r(r.a(p.h(0,a1)));s.k();)b.C(0,s.gl())
if(b.ga5(b))m.j(0,a1,b)
else m.C(0,a1)
a=A.N(new A.v(A.c(a2.split("\n"),t.s),t.Q.a(new A.lR()),t.U).M(0,"\n"))
for(s=["proxies","proxy-groups","proxy-providers"],o=0;o<3;++o){k=s[o]
if(m.A(k))a.E([k],m.h(0,k))
else if(q.a(A.dn(a2,a0,!1,a0).a.ga8()).A(k))a.C(0,[k])}return a.b},
ve(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a="name",a0="proxy-providers",a1=A.y(a3),a2=t.f
if(!a2.b(a1))return a3
s=t.g
r=s.a(a1.h(0,"proxy-groups"))
if(r==null)r=[]
q=J.a0(r)
if(!q.N(r,new A.kW()))return a3
p=A.ud(a3)
o=a2.a(A.y(p))
a2=t.z
n=t.N
m=A.V(["original",A.m(a2,a2)],n,a2)
for(l=["proxies","proxy-groups"],k=0;k<2;++k){j=l[k]
i=A.ac(a2)
h=s.a(a1.h(0,j))
h=J.r(h==null?[]:h)
while(h.k())i.q(0,J.f(h.gl(),a))
h=[]
g=s.a(o.h(0,j))
g=J.r(g==null?[]:g)
while(g.k()){f=g.gl()
e=J.C(f)
if(!i.p(0,e.h(f,a)))h.push(e.h(f,a))}m.j(0,j,h)}s=[]
l=t.Y
i=l.a(o.h(0,a0))
i=(i==null?A.m(a2,a2):i).gH()
i=i.gn(i)
while(i.k()){d=i.gl()
h=l.a(a1.h(0,a0))
if(!(h==null?A.m(a2,a2):h).A(d))s.push(d)}m.j(0,a0,s)
for(s=q.gn(r);s.k();){c=s.gl()
q=m.h(0,"original")
l=J.C(c)
i=l.h(c,a)
h=A.m(n,a2)
for(k=0;k<9;++k){b=B.aw[k]
if(c.A(b))h.j(0,b,B.c.Y(B.c.S(l.h(c,b),null),null))}J.J(q,i,h)}return"# Mclash group-chain-state: "+B.c.S(m,null)+"\n"+p},
lQ:function lQ(a){this.a=a},
lR:function lR(){},
kW:function kW(){},
ph(a){var s
if(t.j.b(a)){s=J.cK(a,t.N)
s=A.q(s,s.$ti.i("h.E"))}else s=A.c([],t.s)
return s},
n5(a){var s,r,q
if(t.j.b(a)){s=J.aJ(a,A.uQ(),t.z)
s=A.q(s,s.$ti.i("F.E"))
return s}if(t.f.b(a)){s=t.z
s=A.m(s,s)
for(r=a.gG(),r=r.gn(r);r.k();){q=r.gl()
s.j(0,q.a,A.n5(q.b))}return s}return a},
pc(a){return!B.b.p(A.c(["direct","dns","pass","pass-rule","reject","compatible"],t.s),a.h(0,"type"))},
ud(a){var s,r,q,p,o,n,m,l,k,j,i,h="proxy-groups"
if(!B.a.p(a,"mclash-chain-upstream"))return a
m=A.y(a)
l=t.f
if(!l.b(m)||!t.j.b(m.h(0,h)))return a
if(!J.cK(t.j.a(m.h(0,h)),l).N(0,new A.jI()))return a
k=t.N
s=A.ai(l.a(A.n5(m)),k,t.z)
A.rG(s).hn()
try{r=A.N(a)
for(l=["proxies","proxy-groups","proxy-providers"],j=0;j<3;++j){q=l[j]
if(s.A(q))r.E([q],J.f(s,q))}l=r.b
return l}catch(i){if(A.br(i) instanceof A.dy){r=A.N("{}")
r.E([],s)
p=r
o=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.jJ()),t.U)
l=A.q(o,k)
n=l
J.M(n,p.b)
return J.az(n,"\n")}else throw i}},
rG(a){var s=t.N,r=t.P,q=A.oy(a.h(0,"proxies")),p=A.oy(a.h(0,"proxy-groups")),o=t.Y.a(a.h(0,"proxy-providers"))
if(o==null)o=B.ay
r=new A.iD(a,q,p,A.ai(o,s,t.z),A.m(s,r),A.m(s,r),A.m(s,r),A.m(s,r))
r.eX(a)
return r},
oy(a){var s,r,q,p,o,n,m=t.N,l=A.m(m,t.P)
if(t.j.b(a))for(s=J.cK(a,t.f),r=J.r(s.a),s=s.$ti,q=new A.bJ(r,s.i("bJ<1>")),s=s.c,p=t.z;q.k();){o=s.a(r.gl())
n=o.h(0,"name")
if(typeof n=="string")l.j(0,n,A.ai(o,m,p))}return l},
tR(a,b){var s,r,q,p
for(s=new A.aW(a+"\x00"+A.n(b)),r=t.V,s=new A.ad(s,s.gm(0),r.i("ad<w.E>")),r=r.i("w.E"),q=2166136261;s.k();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return B.d.cj(q,16)},
jI:function jI(){},
jJ:function jJ(){},
iD:function iD(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=$
_.f="\ud83d\udd17 "
_.r=e
_.w=f
_.x=g
_.y=h},
iF:function iF(a){this.a=a},
iE:function iE(a,b,c){this.a=a
this.b=b
this.c=c},
iP:function iP(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=null
_.w=$},
iQ:function iQ(a){this.a=a},
iR:function iR(a){this.a=a},
iS:function iS(a,b,c){this.a=a
this.b=b
this.c=c},
iT:function iT(a,b){this.a=a
this.b=b},
ay(a,b){var s,r,q,p
if(b>64)throw A.a(B.bf)
if(t.f.b(a)){s=A.m(t.N,t.X)
for(r=a.gG(),r=r.gn(r),q=b+1;r.k();){p=r.gl()
s.j(0,A.n(p.a),A.ay(p.b,q))}return s}if(t.j.b(a)){s=J.aJ(a,new A.ld(b),t.X)
s=A.q(s,s.$ti.i("F.E"))
return s}return a},
vm(a){var s,r=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.l3()),t.U).M(0,"\n"),q=A.N("")
q.E([],A.ay(A.y(a),0))
s=r.length===0?"":r+"\n"
return s+q.t(0)},
c2(a,b){var s,r,q,p,o,n,m,l,k,j,i=A.ue(a,b),h=t.Y.a(A.jU(b).h(0,"accessSubRules"))
if(h==null){s=t.z
h=A.m(s,s)}if(h.gL(h))return i
s=t.N
r=A.ac(s)
for(q=h.gac(),q=q.gn(q),p=t.j;q.k();)r.R(0,A.lT(J.cK(p.a(q.gl()),s)))
o=A.ex(i)
s=t.f
q=s.a(A.y(i)).h(0,"rule-providers")
if(q==null){q=t.z
q=A.m(q,q)}n=s.a(A.ay(q,0))
m=A.bP(i)
for(r=A.fK(r,r.r,r.$ti.c),q=r.$ti.c,p=t.z,l=!1;r.k();){k=r.d
if(k==null)k=q.a(k)
if(!o.A(k))throw A.a(A.B("Missing rule provider: "+k,null,null))
if(!n.A(k)){j=A.ai(s.a(o.h(0,k)),p,p)
j.C(0,"mclash-disabled")
n.j(0,k,j)
s.a(m.h(0,"providers")).C(0,k)
l=!0}}if(l){s=A.N(i)
s.E(["rule-providers"],n)
i=A.nw(s.b,m)}return i},
np(a){var s,r,q,p,o,n=t.N,m=A.ac(n)
for(s=a.split("\n"),r=s.length,q=t.R,p=0;p<r;++p){o=s[p]
if(B.a.v(o,"# Mclash OpenWrt access-sub-rules: "))m.R(0,A.Y(q.a(B.c.Y(B.a.F(o,35),null)),!0,n))}return m},
nj(a,b){var s,r,q,p,o,n,m=t.f,l=m.a(A.y(a)),k=A.nr(l,b),j=A.bP(a),i=t.j
if(J.b8(i.a(j.h(0,"rules")),new A.kj(b))){s=t.N
B.b.q(k,A.V(["kind","Rules"],s,s))}s=t.Y
r=s.a(A.bk(a).h(0,"accessSubRules"))
if(r==null){q=t.z
r=A.m(q,q)}p=A.np(a)
for(q=r.gG(),q=q.gn(q),o=t.N;q.k();){n=q.gl()
if(J.b8(i.a(n.b),new A.kk(b)))B.b.q(k,A.V(["kind","Source rules","name",J.T(n.a)],o,o))}s=s.a(l.h(0,"sub-rules"))
if(s==null){s=t.z
s=A.m(s,s)}s=s.gG()
s=s.gn(s)
while(s.k()){q=s.gl()
n=q.a
if(p.p(0,n))continue
if(J.b8(i.a(q.b),new A.kl(b)))B.b.q(k,A.V(["kind","Sub-rules","name",J.T(n)],o,o))}for(i=m.a(j.h(0,"providers")).gG(),i=i.gn(i);i.k();){s=i.gl()
q=s.b
if(m.b(q)&&J.j(q.h(0,"proxy"),b))B.b.q(k,A.V(["kind","Rule provider","name",J.T(s.a)],o,o))}return k},
ew(a){var s=A.b7(a)
if(s==="\ud83d\ude80 \u56fd\u5185")return A.cG(a,"\ud83d\ude80 \u56fd\u5185","\ud83d\ude80 Domestic")
if(s==="\ud83c\udf0d \u56fd\u5916")return A.cG(a,"\ud83c\udf0d \u56fd\u5916","\ud83c\udf0d Foreign")
return a},
n4(e4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=null,d0="\ud83d\ude80 Domestic",d1="\ud83c\udf0d Foreign",d2="# Mclash rule-state: ",d3="rules",d4="text",d5="providers",d6="proxy",d7="# Mclash OpenWrt capture: ",d8="accessSubRules",d9="name",e0="proxies",e1="dialer-proxy",e2="override",e3={}
if(!B.a.p(e4,"\ud83d\ude80 \u56fd\u5185")&&!B.a.p(e4,"\ud83c\udf0d \u56fd\u5916"))return e4
c=e4.split("\n")
b=A.c([],t.s)
for(a=c.length,a0=t.f,a1=t.N,a2=t.z,a3=t.j,a4=0;a4<c.length;c.length===a||(0,A.D)(c),++a4){s=c[a4]
r=s
for(a5=0;a5<4;++a5){q=B.dd[a5]
if(J.dw(s,q)){try{p=B.c.Y(J.bR(s,J.E(q)),c9)
if(a0.b(p)){a6=A.n(q)
o=A.m(a1,a2)
for(a7=p.gG(),a7=a7.gn(a7);a7.k();){n=a7.gl()
a8=J.T(n.a)
if(a8==="\ud83d\ude80 \u56fd\u5185")a8=d0
else if(a8==="\ud83c\udf0d \u56fd\u5916")a8=d1
J.J(o,a8,n.b)}r=a6+B.c.S(o,c9)}}catch(a9){}break}}if(J.dw(s,d2))try{m=B.c.Y(J.bR(s,21),c9)
if(a0.b(m)){if(a3.b(m.h(0,d3)))for(a6=J.r(a3.a(m.h(0,d3)));a6.k();){l=a6.gl()
if(a0.b(l)&&typeof l.h(0,d4)=="string")l.j(0,d4,A.ew(A.d(l.h(0,d4))))}if(a0.b(m.h(0,d5)))for(a6=a0.a(m.h(0,d5)).gac(),a6=a6.gn(a6);a6.k();){k=a6.gl()
if(a0.b(k)&&typeof k.h(0,d6)=="string"){a7=A.d(k.h(0,d6))
if(a7==="\ud83d\ude80 \u56fd\u5185")a7=d0
else if(a7==="\ud83c\udf0d \u56fd\u5916")a7=d1
k.j(0,d6,a7)}}r=d2+B.c.S(m,c9)}}catch(a9){}else if(J.dw(s,d7))try{j=B.c.Y(J.bR(s,26),c9)
if(a0.b(j)&&a0.b(j.h(0,d8))){i=A.m(a1,a2)
for(a6=a0.a(j.h(0,d8)).gG(),a6=a6.gn(a6);a6.k();){h=a6.gl()
a7=J.T(h.a)
if(a3.b(h.b)){g=[]
for(a8=J.r(a3.a(h.b));a8.k();){f=a8.gl()
b0=typeof f=="string"?A.ew(f):f
J.M(g,b0)}a8=g}else a8=h.b
J.J(i,a7,a8)}j.j(0,d8,i)
r=d7+B.c.S(j,c9)}}catch(a9){}B.b.q(b,r)}e=B.b.M(b,"\n")
d=null
try{d=A.y(e)}catch(a9){return e}if(!a0.b(d))return e
b1=A.N(e)
e3.a=!1
b2=new A.jl(e3,b1)
b3=d.h(0,"proxy-groups")
if(a3.b(b3))for(o=J.C(b3),g=t.G,b4=0;b4<o.gm(b3);++b4){b5=o.h(b3,b4)
if(!a0.b(b5))continue
if(typeof b5.h(0,d9)=="string"){a=A.d(b5.h(0,d9))
if(a==="\ud83d\ude80 \u56fd\u5185")b6=d0
else b6=a==="\ud83c\udf0d \u56fd\u5916"?d1:a
if(b6!==b5.h(0,d9))b2.$2(A.c(["proxy-groups",b4,"name"],g),b6)}if(a3.b(b5.h(0,e0))){b7=a3.a(b5.h(0,e0))
for(a=J.C(b7),b8=0;b8<a.gm(b7);++b8)if(typeof a.h(b7,b8)=="string"){a1=A.d(a.h(b7,b8))
if(a1==="\ud83d\ude80 \u56fd\u5185")b6=d0
else b6=a1==="\ud83c\udf0d \u56fd\u5916"?d1:a1
if(b6!==a.h(b7,b8))b2.$2(A.c(["proxy-groups",b4,"proxies",b8],g),b6)}}for(a4=0;a4<4;++a4){b9=B.d9[a4]
if(typeof b5.h(0,b9)=="string"){a=A.d(b5.h(0,b9))
if(a==="\ud83d\ude80 \u56fd\u5185")b6=d0
else b6=a==="\ud83c\udf0d \u56fd\u5916"?d1:a
if(b6!==b5.h(0,b9))b2.$2(A.c(["proxy-groups",b4,b9],g),b6)}}}c0=d.h(0,e0)
if(a3.b(c0))for(o=J.C(c0),g=t.G,b4=0;b4<o.gm(c0);++b4){c1=o.h(c0,b4)
if(a0.b(c1)&&typeof c1.h(0,e1)=="string"){a=A.d(c1.h(0,e1))
if(a==="\ud83d\ude80 \u56fd\u5185")b6=d0
else b6=a==="\ud83c\udf0d \u56fd\u5916"?d1:a
if(b6!==c1.h(0,e1))b2.$2(A.c(["proxies",b4,"dialer-proxy"],g),b6)}}c2=d.h(0,"listeners")
if(a3.b(c2))for(o=J.C(c2),g=t.G,b4=0;b4<o.gm(c2);++b4){c3=o.h(c2,b4)
if(a0.b(c3)&&typeof c3.h(0,d6)=="string"){a=A.d(c3.h(0,d6))
if(a==="\ud83d\ude80 \u56fd\u5185")b6=d0
else b6=a==="\ud83c\udf0d \u56fd\u5916"?d1:a
if(b6!==c3.h(0,d6))b2.$2(A.c(["listeners",b4,"proxy"],g),b6)}}for(o=t.G,a4=0;a4<2;++a4){c4=B.da[a4]
c5=d.h(0,c4)
if(!a0.b(c5))continue
for(g=c5.gG(),g=g.gn(g),a=c4==="proxy-providers";g.k();){a1=g.gl()
c3=a1.b
if(!a0.b(c3))continue
if(typeof c3.h(0,d6)=="string"){a2=A.d(c3.h(0,d6))
if(a2==="\ud83d\ude80 \u56fd\u5185")b6=d0
else b6=a2==="\ud83c\udf0d \u56fd\u5916"?d1:a2
if(b6!==c3.h(0,d6))b2.$2(A.c([c4,J.T(a1.a),"proxy"],o),b6)}if(a0.b(c3.h(0,e2))&&typeof J.f(c3.h(0,e2),e1)=="string"){a2=A.d(J.f(c3.h(0,e2),e1))
if(a2==="\ud83d\ude80 \u56fd\u5185")b6=d0
else b6=a2==="\ud83c\udf0d \u56fd\u5916"?d1:a2
if(b6!==J.f(c3.h(0,e2),e1))b2.$2(A.c([c4,J.T(a1.a),"override","dialer-proxy"],o),b6)}if(a&&a3.b(c3.h(0,"payload"))){c6=a3.a(c3.h(0,"payload"))
for(a2=J.C(c6),a1=a1.a,a6=J.bq(a1),b4=0;b4<a2.gm(c6);++b4){c1=a2.h(c6,b4)
if(a0.b(c1)&&typeof c1.h(0,e1)=="string"){a7=A.d(c1.h(0,e1))
if(a7==="\ud83d\ude80 \u56fd\u5185")b6=d0
else b6=a7==="\ud83c\udf0d \u56fd\u5916"?d1:a7
if(b6!==c1.h(0,e1))b2.$2(A.c([c4,a6.t(a1),"payload",b4,"dialer-proxy"],o),b6)}}}}}c7=new A.jk(b2)
c7.$2(A.c(["rules"],o),d.h(0,d3))
c8=d.h(0,"sub-rules")
if(a0.b(c8))for(g=c8.gG(),g=g.gn(g);g.k();){a=g.gl()
c7.$2(A.c(["sub-rules",J.T(a.a)],o),a.b)}new A.jj(b2).$2(d.h(0,"dns"),A.c(["dns"],o))
return e3.a?b1.b:e},
n3(a,b){var s,r,q,p,o,n,m="\ud83d\ude80 Domestic",l="\ud83c\udf0d Foreign"
if(typeof a=="string"){if(b==="oldName"||b==="name"||b==="proxies"||b==="proxy"||b==="dialer-proxy"||b==="mclash-chain-upstream"||b==="empty-fallback"||b==="default-selected"){if(a==="\ud83d\ude80 \u56fd\u5185")s=m
else s=a==="\ud83c\udf0d \u56fd\u5916"?l:a
return s}return a}if(t.j.b(a)){s=[]
for(r=J.r(a);r.k();)s.push(A.n3(r.gl(),b))
return s}if(t.f.b(a)){q=b==="filters"||b==="ipFilters"||b==="direct"||b==="reject"
s=t.z
s=A.m(s,s)
for(r=a.gG(),r=r.gn(r);r.k();){p=r.gl()
o=q&&typeof p.a=="string"
n=p.a
if(o){A.d(n)
if(n==="\ud83d\ude80 \u56fd\u5185")o=m
else o=n==="\ud83c\udf0d \u56fd\u5916"?l:n}else o=n
p=p.b
s.j(0,o,A.n3(p,typeof n=="string"?n:null))}return s}return a},
pL(ab0,ab1,ab2,ab3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4,k5,k6,k7,k8,k9,l0,l1,l2,l3,l4,l5,l6,l7,l8,l9,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,o0,o1,o2,o3,o4,o5,o6,o7,o8,o9,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,q0,q1,q2,q3,q4,q5,q6,q7,q8,q9,r0,r1,r2,r3,r4,r5,r6,r7,r8,r9,s0,s1,s2,s3,s4,s5,s6,s7,s8,s9,t0,t1,t2,t3,t4,t5,t6,t7,t8,t9,u0,u1,u2,u3,u4,u5,u6,u7,u8,u9,v0,v1,v2,v3,v4,v5,v6,v7,v8,v9,w0,w1,w2,w3,w4,w5,w6,w7,w8,w9,x0=null,x1="group",x2="oldName",x3="\ud83d\ude80 Domestic",x4="\ud83c\udf0d Foreign",x5="name",x6="names",x7="rules",x8="entries",x9="text",y0="provider",y1="proxy",y2="node",y3="dialer-proxy",y4="original",y5="accessSubRules",y6="template",y7="proxies",y8="dns",y9="external-controller",z0="providers",z1="\n",z2="accessPolicies",z3="# Mclash OpenWrt capture: ",z4="; ",z5="sub-rules",z6="Node is still referenced by global via node: ",z7=", ",z8="proxy-groups",z9="mclash-chain-upstream",aa0="kind",aa1="rule-providers",aa2="mclash-disabled",aa3="Rule provider is still referenced by source rules: ",aa4="fake-ip-filter",aa5="# Mclash rule-state: ",aa6="nameserver-policy",aa7="path",aa8="prefixes",aa9="refresh"
ab1=ab1
try{ab1=A.n4(A.nq(ab1))
w0=ab0!=="formatNodes"
if(w0)ab1=A.q_(ab1)
w1=t.P
s=w1.a(B.c.Y(A.nq(ab2),x0))
r=null
q=ab0
A:{if("group"===q){p=A.a7(s,t.N,t.z)
if(typeof J.f(s,x2)=="string"){o=A.d(J.f(s,x2))
if(o==="\ud83d\ude80 \u56fd\u5185")o=x3
else if(o==="\ud83c\udf0d \u56fd\u5916")o=x4
J.J(p,x2,o)}if(t.f.b(J.f(s,x1)))J.J(p,x1,A.n3(J.f(s,x1),x0))
r=p
break A}if("deleteGroup"===q){o=A.a7(s,t.N,t.z)
if(typeof J.f(s,x5)=="string"){p=A.d(J.f(s,x5))
if(p==="\ud83d\ude80 \u56fd\u5185")p=x3
else if(p==="\ud83c\udf0d \u56fd\u5916")p=x4
J.J(o,x5,p)}r=o
break A}if("groupReferences"===q){n=A.a7(s,t.N,t.z)
if(typeof J.f(s,x5)=="string"){p=A.d(J.f(s,x5))
if(p==="\ud83d\ude80 \u56fd\u5185")p=x3
else if(p==="\ud83c\udf0d \u56fd\u5916")p=x4
J.J(n,x5,p)}r=n
break A}if("reorderGroups"===q){m=A.a7(s,t.N,t.z)
p=t.j
if(p.b(J.f(s,x6))){l=[]
for(p=J.r(p.a(J.f(s,x6)));p.k();){k=p.gl()
if(typeof k=="string"){o=k
if(o==="\ud83d\ude80 \u56fd\u5185")o=x3
else if(o==="\ud83c\udf0d \u56fd\u5916")o=x4}else o=k
J.M(l,o)}J.J(m,x6,l)}r=m
break A}if("rules"===q){j=A.a7(s,t.N,t.z)
p=t.j
if(p.b(J.f(s,x7))){i=[]
for(p=J.r(p.a(J.f(s,x7)));p.k();){h=p.gl()
o=typeof h=="string"?A.ew(h):h
J.M(i,o)}J.J(j,x7,i)}r=j
break A}if("ruleEntries"===q){p=t.z
g=A.a7(s,t.N,p)
o=t.j
if(o.b(J.f(s,x8))){f=[]
for(o=J.r(o.a(J.f(s,x8))),n=t.f;o.k();){e=o.gl()
if(n.b(e)&&typeof e.h(0,x9)=="string"){m=A.bU(x0,x0,p,p)
m.R(0,e)
d=m
J.J(d,x9,A.ew(A.d(e.h(0,x9))))
m=d}else m=e
J.M(f,m)}J.J(g,x8,f)}r=g
break A}if("provider"===q){p=t.z
c=A.a7(s,t.N,p)
o=t.f
if(o.b(J.f(s,y0))){b=A.a7(o.a(J.f(s,y0)),p,p)
if(typeof o.a(J.f(s,y0)).h(0,y1)=="string"){p=A.d(o.a(J.f(s,y0)).h(0,y1))
if(p==="\ud83d\ude80 \u56fd\u5185")p=x3
else if(p==="\ud83c\udf0d \u56fd\u5916")p=x4
J.J(b,y1,p)}J.J(c,y0,b)}r=c
break A}if("saveNode"===q){p=t.z
a=A.a7(s,t.N,p)
o=t.f
if(o.b(J.f(s,y2))){a0=A.a7(o.a(J.f(s,y2)),p,p)
if(typeof o.a(J.f(s,y2)).h(0,x5)=="string"){n=A.d(o.a(J.f(s,y2)).h(0,x5))
if(n==="\ud83d\ude80 \u56fd\u5185")n=x3
else if(n==="\ud83c\udf0d \u56fd\u5916")n=x4
J.J(a0,x5,n)}if(typeof o.a(J.f(s,y2)).h(0,y3)=="string"){n=A.d(o.a(J.f(s,y2)).h(0,y3))
if(n==="\ud83d\ude80 \u56fd\u5185")n=x3
else if(n==="\ud83c\udf0d \u56fd\u5916")n=x4
J.J(a0,y3,n)}J.J(a,y2,a0)}if(o.b(J.f(s,y4))){a1=A.a7(o.a(J.f(s,y4)),p,p)
if(typeof o.a(J.f(s,y4)).h(0,x5)=="string"){p=A.d(o.a(J.f(s,y4)).h(0,x5))
if(p==="\ud83d\ude80 \u56fd\u5185")p=x3
else if(p==="\ud83c\udf0d \u56fd\u5916")p=x4
J.J(a1,x5,p)}if(typeof o.a(J.f(s,y4)).h(0,y3)=="string"){p=A.d(o.a(J.f(s,y4)).h(0,y3))
if(p==="\ud83d\ude80 \u56fd\u5185")p=x3
else if(p==="\ud83c\udf0d \u56fd\u5916")p=x4
J.J(a1,y3,p)}J.J(a,y4,a1)}r=a
break A}if("network"===q){p=t.z
a2=A.a7(s,t.N,p)
o=t.f
if(o.b(J.f(s,y5))){a3=A.m(p,p)
for(p=o.a(J.f(s,y5)).gG(),p=p.gn(p),o=t.j;p.k();){a4=p.gl()
n=a4.a
if(o.b(a4.b)){a5=[]
for(m=J.r(o.a(a4.b));m.k();){a6=m.gl()
l=typeof a6=="string"?A.ew(a6):a6
J.M(a5,l)}m=a5}else m=a4.b
J.J(a3,n,m)}J.J(a2,y5,a3)}r=a2
break A}r=s
break A}a7=r
if(typeof J.f(a7,y6)=="string")J.J(a7,y6,A.n4(A.nq(A.d(J.f(a7,y6)))))
a8=null
switch(ab0){case"nodeDomains":a8=A.vk(ab1)
break
case"resolveNodes":r=ab1
p=t.f.a(J.f(a7,"addresses"))
o=J.f(a7,"fakeIpRanges")
if(o==null)o=[]
a8=A.vB(r,p,A.Y(t.R.a(o),!0,t.N))
break
case"nodeSource":a9=t.f.a(A.y(ab1))
r=A.N("")
p=J.f(a9,y7)
r.E([],A.V(["proxies",A.ay(p==null?[]:p,0)],t.N,t.X))
a8=r.b
break
case"subscriptionChanges":b0=new A.kH()
b1=new A.kn()
b2=b0.$1(ab1)
b3=b0.$1(A.d(J.f(a7,"after")))
r=t.s
b4=A.c([],r)
for(p=b3,p=new A.an(p,p.r,p.e,A.l(p).i("an<1>"));p.k();){b5=p.d
if(!b2.A(b5))J.M(b4,b5)}b6=A.c([],r)
for(p=b3,p=new A.an(p,p.r,p.e,A.l(p).i("an<1>"));p.k();){b7=p.d
if(b2.A(b7)&&B.c.S(b1.$1(J.f(b2,b7)),x0)!==B.c.S(b1.$1(J.f(b3,b7)),x0))J.M(b6,b7)}b8=A.c([],r)
for(r=b2,r=new A.an(r,r.r,r.e,A.l(r).i("an<1>"));r.k();){b9=r.d
if(!b3.A(b9))J.M(b8,b9)}a8=A.V(["added",b4,"changed",b6,"deleted",b8],t.N,t.a)
break
case"subscriptionProxy":c0=t.f.a(A.y(ab1))
c1=new A.kI(c0)
w2=c1.$1("mixed-port")
c2=w2==null?c1.$1("socks-port"):w2
c3=c1.$1("port")
if(c2==null&&c3==null)throw A.a(B.bp)
r=J.f(c0,"bind-address")
c4=B.a.J(A.n(r==null?"":r))
if(J.dw(c4,"[")&&J.qB(c4,"]"))c4=J.nO(c4,1,J.E(c4)-1)
if(J.E(c4)===0||J.j(c4,"*")||J.j(c4,"0.0.0.0")||J.j(c4,"::")||J.j(c4,"localhost"))c4="127.0.0.1"
r=A.H("^[0-9A-Fa-f:.]+$",!0)
p=A.d(c4)
if(!r.b.test(p))throw A.a(B.b9)
c5=J.a1(c4,":")?"["+A.n(c4)+"]":c4
w3=t.g.a(J.f(c0,"authentication"))
c6=w3==null?[]:w3
r=c2==null?"http":"socks5h"
p=A.n(c5)
o=c2
o=A.n(o==null?c3:o)
n=J.c3(c6)?"":J.T(J.hb(c6))
m=t.N
a8=A.V(["proxy",r+"://"+p+":"+o,"credentials",n],m,m)
break
case"formatNodes":a8=ab1
break
case"summary":r=t.f
c7=r.a(A.y(ab1))
p=A.bk(ab1)
o=A.N("")
n=t.N
c8=A.m(n,t.X)
if(r.b(J.f(c7,y8)))for(r=r.a(J.f(c7,y8)).gG(),r=r.gn(r),m=t.s;r.k();){c9=r.gl()
if(!B.b.p(A.c(["enable","listen","ipv6"],m),c9.a))J.J(c8,A.n(c9.a),A.ay(c9.b,0))}o.E([],c8)
r=o.b
o=J.f(c7,y9)
if(o==null)o=""
m=J.f(c7,"secret")
if(m==null)m=""
l=A.vl(ab1)
j=A.lY(ab1)
i=A.cI(ab1)
g=A.ly(ab1)
f=A.dp(ab1)
d=A.vi(ab1)
c=A.ey(ab1)
b=A.b6(ab1)
a=A.l(b).i("X<1>")
b=A.q(new A.X(b,a),a.i("h.E"))
a8=A.V(["network",p,"dnsYaml",r,"controller",o,"secret",m,"fakeIpRanges",l,"manualNodes",j,"nodes",i,"host",g,"chains",f,"nextChainId",d,"groups",c,"managedGroups",b,"filters",A.dr(ab1),"ipFilters",A.h5(ab1),"direct",A.eC(ab1),"reject",A.eD(ab1),"providers",A.pw(ab1),"rules",A.jE(ab1),"ruleState",A.bP(ab1),"allProviders",A.ex(ab1),"policies",A.h1(ab1),"actions",A.uk(ab1)],n,t.z)
break
case"controller":a8=A.uc(ab1,a7)
break
case"network":a8=A.c2(ab1,a7)
break
case"dns":d0=A.y(A.d(J.f(a7,"yaml")))
r=t.f
if(!r.b(d0))throw A.a(B.bQ)
d1=r.a(A.y(ab1)).h(0,y8)
d2=A.ai(r.a(A.ay(d0,0)),t.N,t.z)
for(p=["enable","listen","ipv6"],w4=0;w4<3;++w4){d3=p[w4]
J.hd(d2,d3)
if(r.b(d1)&&d1.A(d3))J.J(d2,d3,A.ay(d1.h(0,d3),0))}d4=A.N(ab1)
d4.E(["dns"],d2)
a8=A.n4(d4.b)
break
case"addNode":d5=B.a.J(A.d(J.f(a7,"link")))
r=A.H("^[a-zA-Z][a-zA-Z0-9+.-]*://",!0)
p=A.d(d5)
if(r.b.test(p)){d6=A.pR(d5)
if(J.j(J.f(d6,x5),"\ud83d\ude80 \u56fd\u5185")||J.j(J.f(d6,x5),"\ud83c\udf0d \u56fd\u5916"))J.J(d6,x5,A.n(J.f(d6,x5))+" (2)")
a8=A.n8(ab1,A.c([d6],t.t))}else{d7=A.vo(d5)
d8=A.ac(t.N)
for(r=d7,p=r.length,w4=0;w4<r.length;r.length===p||(0,A.D)(r),++w4){d9=r[w4]
if(typeof J.f(d9,x5)=="string")J.M(d8,A.d(J.f(d9,x5)))}e0=d8
for(r=d7,p=r.length,w4=0;w4<r.length;r.length===p||(0,A.D)(r),++w4){e1=r[w4]
if(typeof J.f(e1,y3)=="string"&&!J.a1(e0,J.f(e1,y3))){o=A.d(J.f(e1,y3))
if(o==="\ud83d\ude80 \u56fd\u5185")o=x3
else if(o==="\ud83c\udf0d \u56fd\u5916")o=x4
J.J(e1,y3,o)}if(J.j(J.f(e1,x5),"\ud83d\ude80 \u56fd\u5185")||J.j(J.f(e1,x5),"\ud83c\udf0d \u56fd\u5916"))J.J(e1,x5,A.n(J.f(e1,x5))+" (2)")}a8=A.n8(ab1,d7)}break
case"nodeSchema":a8=A.V(["protocols",B.P,"fields",B.aA],t.N,t.h6)
break
case"readNode":a8=A.nt(ab1,A.d(J.f(a7,x5)))
break
case"saveNode":e2=J.f(a7,y4)==null?x0:A.ai(t.f.a(J.f(a7,y4)),t.N,t.z)
r=t.f
p=t.z
e3=A.ai(r.a(J.f(a7,y2)),t.N,p)
w5=A.N(ab1)
w5.E(["rules"],A.jE(ab1))
e4=w5
o=t.s
a8=A.vD(new A.v(A.c(e4.b.split(z1),o),t.Q.a(new A.ko()),t.U).M(0,z1),e3,e2)
e5=A.bk(ab1)
e6=J.f(e5,z2)
if(e2!=null&&r.b(J.f(e5,y5))&&!J.j(e2.h(0,x5),J.f(e3,x5))){e7=A.m(p,t.a)
for(n=r.a(J.f(e5,y5)).gG(),n=n.gn(n),m=t.j;n.k();){e8=n.gl()
l=e8.a
e9=A.c([],o)
for(j=J.r(m.a(e8.b));j.k();){f0=j.gl()
J.M(e9,A.cG(A.d(f0),A.d(e2.h(0,x5)),A.d(J.f(e3,x5))))}J.J(e7,l,e9)}J.J(e5,y5,e7)}if(e2!=null&&r.b(e6)&&!J.j(e2.h(0,x5),J.f(e3,x5))){f1=A.m(p,p)
for(r=e6.gG(),r=r.gn(r);r.k();){f2=r.gl()
p=f2.a
o=J.j(f2.b,e2.h(0,x5))?J.f(e3,x5):f2.b
J.J(f1,p,o)}J.J(e5,z2,f1)}if(J.a1(ab1,z3))a8=A.c2(A.d(a8),e5)
break
case"shareNode":f3=A.nt(ab1,A.d(J.f(a7,x5)))
r=A.N("")
r.E([],f3)
a8=A.V(["yaml",r.b,"link",A.va(f3)],t.N,t.dk)
break
case"deleteNode":f4=A.d(J.f(a7,x5))
f5=A.bk(ab1)
r=t.s
f6=A.c([],r)
p=t.Y
o=p.a(J.f(f5,z2))
if(o==null){o=t.z
o=A.m(o,o)}o=o.gG()
o=o.gn(o)
while(o.k()){f7=o.gl()
if(J.j(f7.b,f4))J.M(f6,J.T(f7.a))}f8=f6
f9=A.c([],r)
o=p.a(J.f(f5,y5))
if(o==null){o=t.z
o=A.m(o,o)}o=o.gG()
o=o.gn(o)
n=t.j
while(o.k()){g0=o.gl()
if(J.b8(n.a(g0.b),new A.kp(f4)))J.M(f9,J.T(g0.a))}g1=f9
g2=A.c([],r)
for(o=t.f,n=A.Y(t.R.a(A.bP(ab1).h(0,x7)),!0,o),m=n.length,w4=0;w4<m;++w4){g3=n[w4]
l=A.b7(A.d(J.f(g3,x9)))
j=f4
if(l==null?j==null:l===j)J.M(g2,A.d(J.f(g3,x9)))}g4=g2
if(J.E(g4)!==0){r=A.B("Node is still referenced by rules: "+J.az(g4,z4),x0,x0)
throw A.a(r)}g5=o.a(A.y(ab1))
g6=A.np(ab1)
g7=A.c([],r)
p=p.a(J.f(g5,z5))
if(p==null){p=t.z
p=A.m(p,p)}p=p.gG()
p=p.gn(p)
n=t.g
while(p.k()){g8=p.gl()
if(!J.a1(g6,g8.a)){m=n.a(g8.b)
m=J.r(m==null?[]:m)
while(m.k()){g9=m.gl()
if(typeof g9=="string"){l=A.b7(g9)
j=f4
j=l==null?j==null:l===j
l=j}else l=!1
if(l)J.M(g7,A.n(g8.a)+": "+g9)}}}h0=g7
if(J.E(h0)!==0){r=A.B("Node is still referenced by sub-rules: "+J.az(h0,z4),x0,x0)
throw A.a(r)}if(J.E(f8)!==0&&J.E(g1)!==0){r=A.B(z6+J.az(f8,z7)+"; source rules: "+J.az(g1,z7),x0,x0)
throw A.a(r)}if(J.E(f8)!==0){r=A.B(z6+J.az(f8,z7),x0,x0)
throw A.a(r)}if(J.E(g1)!==0){r=A.B("Node is still referenced by source rules: "+J.az(g1,z7),x0,x0)
throw A.a(r)}h1=A.bP(ab1)
h2=A.c([],r)
for(p=A.dp(ab1),p=new A.U(p,A.l(p).i("U<1,2>")).gn(0);p.k();){m=p.d
m.toString
h3=m
m=h3.b.h(0,"front")
if(m==null)m=B.x
if(!J.a1(m,f4)){m=h3.b.h(0,"back")
if(m==null)m=B.x
m=J.a1(m,f4)}else m=!0
if(m)J.M(h2,"Chain "+h3.a)}h4=h2
h5=A.c([],r)
p=n.a(J.f(g5,y7))
p=J.r(p==null?[]:p)
while(p.k()){h6=p.gl()
if(o.b(h6)&&!J.j(h6.h(0,x5),f4)&&J.j(h6.h(0,y3),f4))J.M(h5,"Node: "+A.n(h6.h(0,x5)))}h7=h5
h8=A.c([],r)
p=n.a(J.f(g5,z8))
p=J.r(p==null?[]:p)
while(p.k()){h9=p.gl()
if(o.b(h9)&&B.b.N(A.c(["dialer-proxy",z9,"empty-fallback","default-selected"],r),new A.kq(h9,f4)))J.M(h8,"Proxy group: "+A.n(h9.h(0,x5)))}i0=h8
r=A.q(h7,t.N)
i1=r
J.dt(i1,h4)
J.dt(i1,i0)
for(r=A.nr(g5,f4),p=r.length,w4=0;w4<r.length;r.length===p||(0,A.D)(r),++w4){i2=r[w4]
if(J.f(i2,aa0)!=="Node"&&J.f(i2,aa0)!=="Proxy group"){if(J.f(i2,x5)==null){n=J.f(i2,aa0)
n.toString}else n=A.n(J.f(i2,aa0))+": "+A.n(J.f(i2,x5))
J.M(i1,n)}}for(r=o.a(J.f(h1,z0)).gG(),r=r.gn(r);r.k();){i3=r.gl()
if(o.b(i3.b)&&J.j(J.f(i3.b,y1),f4))J.M(i1,"Rule provider: "+A.n(i3.a))}i4=i1
if(J.E(i4)!==0){r=A.B("Node is still referenced by: "+J.az(i4,z4),x0,x0)
throw A.a(r)}a8=A.uB(ab1,f4)
break
case"reorderNodes":a8=A.vz(ab1,A.Y(t.R.a(J.f(a7,x6)),!0,t.N))
break
case"host":a8=A.pF(ab1,A.d(J.f(a7,"host")))
break
case"chain":r=t.R
p=t.N
a8=A.vE(ab1,A.d(J.f(a7,"id")),A.Y(r.a(J.f(a7,"selected")),!0,p),A.jd(J.f(a7,"prepend")),A.Y(r.a(J.f(a7,"targets")),!0,p))
break
case"group":r=ab1
p=A.ai(t.f.a(J.f(a7,x1)),t.N,t.z)
o=A.bo(J.f(a7,x2))
n=A.bo(J.f(a7,"filter"))
m=A.bo(J.f(a7,"ipFilter"))
a8=A.vS(r,p,n,A.n0(J.f(a7,"includeDirect")),A.n0(J.f(a7,"includeReject")),m,o)
break
case"deleteGroup":r=A.d(J.f(a7,x5))
if(!(r==="\ud83d\ude80 Domestic"||r==="\ud83c\udf0d Foreign")&&A.nj(ab1,A.d(J.f(a7,x5))).length!==0)throw A.a(B.M)
a8=A.uA(ab1,A.d(J.f(a7,x5)))
break
case"groupReferences":a8=A.nj(ab1,A.d(J.f(a7,x5)))
break
case"resetGroups":i5=t.f.a(A.y(A.d(J.f(a7,y6))))
r=t.t
i6=A.c([],r)
p=t.g.a(J.f(i5,z8))
p=J.r(p==null?[]:p)
while(p.k()){i7=p.gl()
J.M(i6,w1.a(A.ay(i7,0)))}i8=i6
p=t.N
i9=A.ac(p)
for(o=i8,n=o.length,w4=0;w4<o.length;o.length===n||(0,A.D)(o),++w4){j0=o[w4]
J.M(i9,A.d(J.f(j0,x5)))}j1=i9
o=A.b6(ab1)
n=A.l(o).i("X<1>")
j2=A.d_(new A.X(o,n),n.i("h.E"))
j3=A.ey(ab1)
j4=A.c([],t.s)
for(o=j3,n=o.length,w4=0;w4<o.length;o.length===n||(0,A.D)(o),++w4){j5=o[w4]
if(!J.a1(j1,J.f(j5,x5))&&!J.a1(j2,J.f(j5,x5)))J.M(j4,A.d(J.f(j5,x5)))}j6=j4
o=j6
j7=A.aM(o,A.z(o).c)
for(o=j6,n=o.length,w4=0;w4<o.length;o.length===n||(0,A.D)(o),++w4){j8=o[w4]
m=A.nj(ab1,j8)
l=A.z(m)
j=l.i("v<1>")
w6=A.q(new A.v(m,l.i("o(1)").a(new A.kz(j7)),j),j.i("h.E"))
j9=w6
if(J.E(j9)!==0){r=j9
p=A.z(r)
k0=new A.W(r,p.i("e?(1)").a(new A.kA()),p.i("W<1,e?>")).M(0,z4)
p=A.B("Group "+A.n(j8)+" is used by: "+A.n(k0),x0,x0)
throw A.a(p)}}k1=A.c([],r)
for(r=j3,o=r.length,w4=0;w4<r.length;r.length===o||(0,A.D)(r),++w4){k2=r[w4]
if(J.a1(j2,J.f(k2,x5)))J.M(k1,k2)}k3=k1
r=A.N(ab1)
o=A.q(i8,w1)
k4=o
J.dt(k4,k3)
r.E(["proxy-groups"],k4)
k5=r.b
k6=A.m(p,p)
for(r=j1,r=A.fK(r,r.r,A.l(r).c),o=r.$ti.c;r.k();){n=r.d
k7=n==null?o.a(n):n
J.J(k6,k7,"")}k8=k6
k5=A.mm(k5,k8)
k5=A.nA(k5,A.m(p,p))
k9=A.eC(A.d(J.f(a7,y6)))
r=J.dv(k5,z1)
p=A.z(r)
k5=new A.v(r,p.i("o(1)").a(new A.kB()),p.i("v<1>")).M(0,z1)
if(k9.a!==0)k5=A.nz(k5,k9)
l0=A.eD(A.d(J.f(a7,y6)))
r=J.dv(k5,z1)
p=A.z(r)
k5=new A.v(r,p.i("o(1)").a(new A.kC()),p.i("v<1>")).M(0,z1)
if(l0.a!==0)k5=A.nB(k5,l0)
a8=A.h_(k5,k8,!0,x0,!0)
break
case"reorderGroups":a8=A.vy(ab1,A.Y(t.R.a(J.f(a7,x6)),!0,t.N))
break
case"provider":l1=A.ex(ab1)
d4=A.N(ab1)
d4.E(["rule-providers"],l1)
l2=d4
r=t.f
p=t.N
o=t.z
l3=A.ai(r.a(J.f(a7,y0)),p,o)
if(J.f(l3,y1)!=null&&!B.b.p(A.h1(ab1),J.f(l3,y1)))throw A.a(B.bj)
if(J.j(J.f(l3,aa2),!0)){l4=A.bk(ab1)
l5=A.d(J.f(a7,x5))
l6=A.bo(J.f(a7,x2))
l7=A.c([],t.s)
n=t.Y.a(J.f(l4,y5))
n=(n==null?A.m(o,o):n).gG()
n=n.gn(n)
m=t.j
while(n.k()){l8=n.gl()
if(J.b8(m.a(l8.b),new A.kD(l5,l6)))J.M(l7,J.T(l8.a))}l9=l7
if(J.E(l9)!==0){r=A.B(aa3+J.az(l9,z7),x0,x0)
throw A.a(r)}m0=A.ne(r.a(A.y(ab1)).h(0,y8))
if(!J.a1(m0,l5))n=l6!=null&&J.a1(m0,l6)
else n=!0
if(n)throw A.a(B.at)}m1=A.Y(t.R.a(A.bP(ab1).h(0,x7)),!0,r)
m2=A.vT(l2.b,A.d(J.f(a7,x5)),l3,A.bo(J.f(a7,x2)))
m3=r.a(A.y(m2))
m4=J.f(m3,y8)
if(J.f(a7,x2)!=null&&!J.j(J.f(a7,x2),J.f(a7,x5))&&r.b(m4)){m5=A.d(J.f(a7,x2))
m6=A.d(J.f(a7,x5))
for(n=t.c0,m=t.T,w4=0;w4<2;++w4){m7=B.ax[w4]
if(r.b(m4.h(0,m7))){m8=A.m(p,o)
m9=!1
for(l=r.a(m4.h(0,m7)).gG(),l=l.gn(l);l.k();){n0=l.gl()
n1=A.n(n0.a)
n2=A.pY(n1,m5,m6)
if(!J.j(n2,n1))m9=!0
J.J(m8,n2,A.ay(n0.b,0))}if(m9){l=m2
l=new A.fv(A.c([],n),l,A.dn(l,x0,!1,x0).a,A.ac(m))
l.cG()
l.E(["dns",m7],m8)
m2=l.b}}}p=t.j
if(p.b(m4.h(0,aa4))){n3=A.pO(m4)
n4=[]
n5=!1
for(p=J.r(p.a(m4.h(0,aa4)));p.k();){n6=p.gl()
if(typeof n6=="string"){n7=n3?A.cz(n6,m6,m5,x0):A.pY(n6,m5,m6)
if(!J.j(n7,n6))n5=!0
J.M(n4,n7)}else J.M(n4,A.ay(n6,0))}if(n5){p=A.N(m2)
p.E(["dns","fake-ip-filter"],n4)
m2=p.b}}}if(J.f(a7,x2)!=null&&!J.j(J.f(a7,x2),J.f(a7,x5))){n8=A.d(J.f(a7,x2))
n9=A.d(J.f(a7,x5))
for(p=m1,n=p.length,w4=0;w4<p.length;p.length===n||(0,A.D)(p),++w4){o0=p[w4]
J.J(o0,x9,A.cz(A.d(J.f(o0,x9)),n9,n8,x0))}}o1=J.a1(ab1,aa5)||J.j(J.f(l3,aa2),!0)
a8=o1?A.jM(m2,m1,r.a(r.a(A.y(m2)).h(0,aa1))):m2
if(J.j(J.f(l3,aa2),!0)&&r.a(r.a(A.y(A.d(a8))).h(0,aa1)).A(J.f(a7,x5)))throw A.a(B.cJ)
if(J.a1(ab1,z3)){o2=A.bk(A.d(a8))
if(r.b(J.f(o2,y5))&&J.f(a7,x2)!=null&&!J.j(J.f(a7,x2),J.f(a7,x5))){o3=A.d(J.f(a7,x2))
o4=A.d(J.f(a7,x5))
o5=A.m(o,t.a)
for(r=r.a(J.f(o2,y5)).gG(),r=r.gn(r),p=t.j,o=t.s;r.k();){o6=r.gl()
n=o6.a
o7=A.c([],o)
for(m=J.r(p.a(o6.b));m.k();){o8=m.gl()
J.M(o7,A.cz(A.d(o8),o4,o3,x0))}J.J(o5,n,o7)}J.J(o2,y5,o5)}o9=o1?new A.v(A.c(a8.split(z1),t.s),t.Q.a(new A.kE()),t.U).M(0,z1):a8
a8=A.c2(o9,o2)}break
case"deleteProvider":p0=A.d(J.f(a7,x5))
r=t.f
p1=A.Y(t.R.a(A.bP(ab1).h(0,x7)),!0,r)
p2=A.bk(ab1)
p=t.s
p3=A.c([],p)
o=t.Y
n=o.a(J.f(p2,y5))
if(n==null){n=t.z
n=A.m(n,n)}n=n.gG()
n=n.gn(n)
m=t.j
while(n.k()){p4=n.gl()
if(J.b8(m.a(p4.b),new A.kF(p0)))J.M(p3,J.T(p4.a))}p5=p3
if(J.E(p5)!==0){r=A.B(aa3+J.az(p5,z7),x0,x0)
throw A.a(r)}p6=r.a(A.y(ab1))
p7=A.np(ab1)
r=o.a(J.f(p6,z5))
if(r==null){r=t.z
r=A.m(r,r)}r=r.gG()
p8=r.N(r,new A.kG(p7,p0))
if(J.b8(p1,new A.kr(p0))||p8)throw A.a(B.c8)
p9=A.ne(J.f(p6,y8))
if(J.a1(p9,p0))throw A.a(B.at)
l1=A.ex(ab1)
l1.C(0,p0)
q0=l1
a8=A.jM(ab1,p1,q0)
if(J.a1(ab1,z3)){q1=new A.v(A.c(A.d(a8).split(z1),p),t.Q.a(new A.ks()),t.U).M(0,z1)
a8=A.c2(q1,p2)}break
case"rules":a8=new A.v(A.c(A.q2(ab1,A.Y(t.R.a(J.f(a7,x7)),!0,t.N)).split(z1),t.s),t.Q.a(new A.kt()),t.U).M(0,z1)
break
case"ruleEntries":a8=A.jM(ab1,A.Y(t.R.a(J.f(a7,x8)),!0,t.f),x0)
a8=new A.v(A.c(A.d(a8).split(z1),t.s),t.Q.a(new A.ku()),t.U).M(0,z1)
if(J.a1(ab1,z3))a8=A.c2(a8,A.bk(ab1))
break
case"resetRules":r=t.f
q2=r.a(A.y(A.d(J.f(a7,y6))))
q3=r.a(A.y(ab1))
q4=A.N(ab1)
q4.E(["geo-auto-update"],!1)
p=J.f(q3,y8)
if(p==null){p=t.z
p=A.m(p,p)}o=t.z
q5=A.a7(r.a(A.ay(p,0)),o,o)
p=t.Y.a(J.f(q3,y8))
p=p==null?x0:p.h(0,aa6)
q6=A.a7(r.a(A.ay(p==null?A.m(o,o):p,0)),o,o)
J.dt(q6,r.a(A.ay(r.a(J.f(q2,y8)).h(0,aa6),0)))
J.J(q5,aa6,q6)
q4.E(["dns"],q5)
q7=r.a(B.c.Y('{"rules":[{"text":"RULE-SET,geosite-ads,REJECT","enabled":false},{"text":"AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((RULE-SET,geosite-cn)))),REJECT","enabled":false},{"text":"RULE-SET,geosite-ai,\ud83c\udf0d Foreign","enabled":true},{"text":"RULE-SET,geosite-youtube,\ud83c\udf0d Foreign","enabled":true},{"text":"RULE-SET,geosite-telegram,\ud83c\udf0d Foreign","enabled":true},{"text":"RULE-SET,geoip-telegram,\ud83c\udf0d Foreign,no-resolve","enabled":true},{"text":"RULE-SET,geosite-google,\ud83c\udf0d Foreign","enabled":true},{"text":"RULE-SET,geosite-github,\ud83c\udf0d Foreign","enabled":false},{"text":"RULE-SET,geosite-microsoft-cn,\ud83d\ude80 Domestic","enabled":false},{"text":"RULE-SET,geosite-apple-cn,\ud83d\ude80 Domestic","enabled":false},{"text":"RULE-SET,geosite-steam-cn,\ud83d\ude80 Domestic","enabled":false},{"text":"RULE-SET,geosite-steam,\ud83c\udf0d Foreign","enabled":false},{"text":"RULE-SET,geosite-tiktok,\ud83c\udf0d Foreign","enabled":false},{"text":"RULE-SET,geosite-netflix,\ud83c\udf0d Foreign","enabled":false},{"text":"RULE-SET,geosite-spotify,\ud83c\udf0d Foreign","enabled":false},{"text":"RULE-SET,geosite-twitter,\ud83c\udf0d Foreign","enabled":false},{"text":"RULE-SET,geosite-facebook,\ud83c\udf0d Foreign","enabled":false},{"text":"RULE-SET,geosite-instagram,\ud83c\udf0d Foreign","enabled":false},{"text":"RULE-SET,geosite-discord,\ud83c\udf0d Foreign","enabled":false},{"text":"RULE-SET,geosite-cn,\ud83d\ude80 Domestic","enabled":true},{"text":"RULE-SET,geosite-non-cn,\ud83c\udf0d Foreign","enabled":true},{"text":"RULE-SET,geoip-cn,\ud83d\ude80 Domestic,no-resolve","enabled":true},{"text":"MATCH,\ud83c\udf0d Foreign","enabled":true}],"providers":{"geosite-ai":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ai-!cn.mrs","path":"/etc/mclash/ruleset/geosite-ai.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400},"geosite-youtube":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/youtube.mrs","path":"/etc/mclash/ruleset/geosite-youtube.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400},"geosite-telegram":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/telegram.mrs","path":"/etc/mclash/ruleset/geosite-telegram.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400},"geoip-telegram":{"type":"http","behavior":"ipcidr","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/telegram.mrs","path":"/etc/mclash/ruleset/geoip-telegram.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400},"geosite-google":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/google.mrs","path":"/etc/mclash/ruleset/geosite-google.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400},"geosite-cn":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs","path":"/etc/mclash/ruleset/geosite-cn.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400},"geosite-non-cn":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/geolocation-!cn.mrs","path":"/etc/mclash/ruleset/geosite-non-cn.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400},"geoip-cn":{"type":"http","behavior":"ipcidr","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/cn.mrs","path":"/etc/mclash/ruleset/geoip-cn.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400},"geosite-ads":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ads-all.mrs","path":"/etc/mclash/ruleset/geosite-ads.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-github":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/github.mrs","path":"/etc/mclash/ruleset/geosite-github.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-microsoft-cn":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/microsoft@cn.mrs","path":"/etc/mclash/ruleset/geosite-microsoft-cn.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-apple-cn":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/apple@cn.mrs","path":"/etc/mclash/ruleset/geosite-apple-cn.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-steam-cn":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/steam@cn.mrs","path":"/etc/mclash/ruleset/geosite-steam-cn.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-steam":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/steam.mrs","path":"/etc/mclash/ruleset/geosite-steam.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-tiktok":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/tiktok.mrs","path":"/etc/mclash/ruleset/geosite-tiktok.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-netflix":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/netflix.mrs","path":"/etc/mclash/ruleset/geosite-netflix.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-spotify":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/spotify.mrs","path":"/etc/mclash/ruleset/geosite-spotify.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-twitter":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/twitter.mrs","path":"/etc/mclash/ruleset/geosite-twitter.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-facebook":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/facebook.mrs","path":"/etc/mclash/ruleset/geosite-facebook.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-instagram":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/instagram.mrs","path":"/etc/mclash/ruleset/geosite-instagram.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true},"geosite-discord":{"type":"http","behavior":"domain","format":"mrs","url":"https://v6.gh-proxy.org/https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/discord.mrs","path":"/etc/mclash/ruleset/geosite-discord.mrs","proxy":"\ud83c\udf0d Foreign","interval":86400,"mclash-disabled":true}}}',x0))
p=t.N
q8=A.m(p,o)
for(n=r.a(J.f(q7,z0)).gG(),n=n.gn(n);n.k();){q9=n.gl()
r0=A.d(q9.a)
r1=q9.b
J.J(q8,r0,r1)}for(n=r.a(A.ay(J.f(q2,aa1),0)).gG(),n=n.gn(n);n.k();){r2=n.gl()
r3=A.d(r2.a)
r4=r2.b
J.J(q8,r3,r4)}r5=q8
r6=A.ac(p)
for(p=r5,p=new A.aG(p,p.r,p.e,A.l(p).i("aG<2>"));p.k();){r7=p.d
if(r.b(r7)){n=r7.h(0,aa7)
n=B.a.J(A.n(n==null?"":n)).length!==0}else n=!1
if(n)J.M(r6,B.a.J(A.n(r7.h(0,aa7))))}r8=r6
r9=A.ex(ab1)
for(p=r9,p=new A.U(p,A.l(p).i("U<1,2>")).gn(0);p.k();){n=p.d
n.toString
s0=n
if(r5.A(s0.a))continue
if(r.b(s0.b)){n=J.f(s0.b,aa7)
w7=B.a.J(A.n(n==null?"":n))}else w7=""
s1=w7
if(J.E(s1)!==0&&J.a1(r8,s1))throw A.a(B.ap)}s2=A.a7(r9,o,o)
J.dt(s2,r5)
s3=s2
a8=A.jM(q4.b,A.Y(t.R.a(J.f(q7,x7)),!0,r),s3)
s4=A.bk(ab1)
a8=new A.v(A.c(A.d(a8).split(z1),t.s),t.Q.a(new A.kv()),t.U).M(0,z1)
if(J.a1(ab1,z3))a8=A.c2(a8,s4)
break
case"subscription":r=t.R
p=t.N
o=A.Y(r.a(J.f(a7,"sources")),!0,p)
s5=A.vh(o,J.f(a7,aa8)==null?x0:A.Y(r.a(J.f(a7,aa8)),!0,p))
if(J.j(J.f(a7,aa9),!0)&&J.a1(ab1,aa5)){o=t.f
s6=o.a(A.y(ab1))
s7=A.ac(p)
n=t.g
m=n.a(o.a(A.y(s5)).h(0,y7))
m=J.r(m==null?[]:m)
while(m.k()){s8=m.gl()
if(o.b(s8)&&typeof s8.h(0,x5)=="string")J.M(s7,A.d(s8.h(0,x5)))}J.dt(s7,A.lY(ab1))
s9=s7
t0=A.ac(p)
p=n.a(J.f(s6,y7))
p=J.r(p==null?[]:p)
while(p.k()){t1=p.gl()
if(o.b(t1)&&typeof t1.h(0,x5)=="string")J.M(t0,A.d(t1.h(0,x5)))}w8=t0
w8.ey(s9)
t2=w8
for(r=A.Y(r.a(A.bP(ab1).h(0,x7)),!0,o),p=r.length,w4=0;w4<p;++w4){t3=r[w4]
if(J.j(J.f(t3,"enabled"),!1)){t4=A.b7(A.d(J.f(t3,x9)))
if(J.a1(t2,t4)){r=A.B("Node "+A.n(t4)+" was removed from the subscription but is still referenced by disabled rule "+A.n(J.f(t3,x9))+"; update the rules first; original configuration retained",x0,x0)
throw A.a(r)}}}}r=A.d(J.f(a7,y6))
p=J.j(J.f(a7,aa9),!0)?ab1:x0
a8=A.uf(r,s5,J.j(J.f(a7,"allowEmpty"),!0),p)
t5=A.y(ab1)
if(t.f.b(t5)){t6=A.N(A.d(a8))
for(r=[y9,"secret","mixed-port","authentication"],w4=0;w4<4;++w4){t7=r[w4]
if(t5.A(t7))t6.E([t7],A.ay(t5.h(0,t7),0))}a8=t6.b}a8=A.na(A.d(a8),B.b.N(J.dv(ab1,z1),new A.kw()))
if(B.b.N(J.dv(ab1,z1),new A.kx())){t8=A.bk(ab1)
if(!J.j(J.f(a7,aa9),!0)){J.hd(t8,z2)
J.hd(t8,y5)}a8=A.c2(a8,t8)}break
case"resetSubscription":t9=t.f.a(A.y(ab1))
u0=A.N(A.d(J.f(a7,y6)))
for(r=[y9,"secret","mixed-port","authentication"],w4=0;w4<4;++w4){u1=r[w4]
if(t9.A(u1))u0.E([u1],A.ay(J.f(t9,u1),0))}e5=A.bk(ab1)
e5.C(0,z2)
e5.C(0,y5)
u2=e5
a8=A.c2(u0.b,u2)
a8=A.na(A.d(a8),B.b.N(J.dv(ab1,z1),new A.ky()))
break
case"subscriptionSources":r=ab1
p=A.P(J.f(a7,"count"))
a8=A.vL(r,p,J.f(a7,aa8)==null?x0:A.Y(t.R.a(J.f(a7,aa8)),!0,t.N))
break
default:throw A.a(B.bL)}if(typeof a8=="string"&&J.a1(ab1,aa5)){r=ab0==="group"
if(r)m5=J.f(a7,x2)
else if(ab0==="saveNode"){p=t.Y.a(J.f(a7,y4))
p=p==null?x0:p.h(0,x5)
m5=p}else m5=x0
u3=m5
if(r){r=t.Y.a(J.f(a7,x1))
m6=r==null?x0:r.h(0,x5)}else if(ab0==="saveNode"){r=t.Y.a(J.f(a7,y2))
r=r==null?x0:r.h(0,x5)
m6=r}else m6=x0
u4=m6
if(typeof u3=="string"&&typeof u4=="string"&&u3!==u4){u5=A.bP(ab1)
for(r=J.r(t.j.a(J.f(u5,x7)));r.k();){u6=r.gl()
J.J(u6,x9,A.cG(A.d(J.f(u6,x9)),u3,u4))}for(r=t.f.a(J.f(u5,z0)).gac(),r=r.gn(r);r.k();){u7=r.gl()
if(J.j(J.f(u7,y1),u3))J.J(u7,y1,u4)}a8=A.nw(a8,u5)}}if(typeof a8=="string"){r=ab0==="group"
if(r)m5=J.f(a7,x2)
else if(ab0==="saveNode"){p=t.Y.a(J.f(a7,y4))
p=p==null?x0:p.h(0,x5)
m5=p}else m5=x0
u8=m5
if(r){r=t.Y.a(J.f(a7,x1))
m6=r==null?x0:r.h(0,x5)}else if(ab0==="saveNode"){r=t.Y.a(J.f(a7,y2))
r=r==null?x0:r.h(0,x5)
m6=r}else m6=x0
u9=m6
if(typeof u8=="string"&&typeof u9=="string"&&u8!==u9){a8=A.vw(a8,u8,u9)
v0=A.bk(a8)
r=t.f
if(r.b(J.f(v0,y5))){v1=A.m(t.z,t.a)
for(p=r.a(J.f(v0,y5)).gG(),p=p.gn(p),o=t.j,n=t.s;p.k();){v2=p.gl()
m=v2.a
v3=A.c([],n)
for(l=J.r(o.a(v2.b));l.k();){v4=l.gl()
J.M(v3,A.cG(A.d(v4),u8,u9))}J.J(v1,m,v3)}J.J(v0,y5,v1)
a8=A.c2(a8,v0)}v5=A.y(a8)
if(r.b(v5)&&t.j.b(v5.h(0,z8))){v6=A.N(a8)
v7=t.j.a(v5.h(0,z8))
v8=0
for(;;){r=v8
p=J.E(v7)
if(typeof r!=="number")return r.hY()
if(!(r<p))break
if(J.j(J.f(J.f(v7,v8),z9),u8))v6.E(["proxy-groups",v8,z9],u9)
r=v8
if(typeof r!=="number")return r.bS()
v8=r+1}a8=v6.b}}if(w0)a8=A.ve(a8)
a8=A.uJ(a8)}r=B.c.S(A.V(["ok",!0,"value",a8],t.N,t.K),x0)
return r}catch(w9){v9=A.br(w9)
if(!ab3&&v9 instanceof A.cM&&B.a.p(v9.t(0),"package:yaml_edit"))try{r=A.pL(ab0,A.vm(ab1),ab2,!0)
return r}catch(w9){}return B.c.S(A.V(["ok",!1,"error",J.T(v9)],t.N,t.K),x0)}},
v8(){var s,r=new A.kR()
if(typeof r=="function")A.K(A.a6("Attempting to rewrap a JS function."))
s=function(a,b){return function(c,d,e){return a(b,c,d,e,arguments.length)}}(A.tn,r)
s[$.nC()]=r
v.G.mclashOverrideCall=s},
ld:function ld(a){this.a=a},
l3:function l3(){},
kj:function kj(a){this.a=a},
kk:function kk(a){this.a=a},
kl:function kl(a){this.a=a},
jl:function jl(a,b){this.a=a
this.b=b},
jk:function jk(a){this.a=a},
jj:function jj(a){this.a=a},
kH:function kH(){},
kn:function kn(){},
kI:function kI(a){this.a=a},
ko:function ko(){},
kp:function kp(a){this.a=a},
kq:function kq(a,b){this.a=a
this.b=b},
kz:function kz(a){this.a=a},
kA:function kA(){},
kB:function kB(){},
kC:function kC(){},
kD:function kD(a,b){this.a=a
this.b=b},
kE:function kE(){},
kF:function kF(a){this.a=a},
kG:function kG(a,b){this.a=a
this.b=b},
km:function km(a){this.a=a},
kr:function kr(a){this.a=a},
ks:function ks(){},
kt:function kt(){},
ku:function ku(){},
kv:function kv(){},
kw:function kw(){},
kx:function kx(){},
ky:function ky(){},
kR:function kR(){},
nt(a,b){var s,r,q=t.g.a(t.S.a(A.y(a)).h(0,"proxies"))
if(q==null)q=[]
if(B.b.p(A.bO(a),b))for(s=J.r(q);s.k();){r=s.gl()
if(J.j(J.f(r,"name"),b))return t.P.a(B.c.Y(B.c.S(t.f.a(r),null),null))}throw A.a(B.cV)},
u9(a,b){var s,r,q,p,o,n,m,l,k,j=null,i=a.h(0,"name"),h=a.h(0,"type"),g=a.h(0,"server"),f=a.h(0,"port")
if(typeof i!="string"||B.a.J(i).length===0||B.a.p(i,A.H("[\\r\\n]",!0)))throw A.a(B.bw)
if(b.p(0,i))throw A.a(B.cM)
if(typeof h!="string"||h.length===0)throw A.a(B.cY)
s=B.aA.h(0,B.P.h(0,h))
if(h==="wireguard"){r=t.j
q=r.b(a.h(0,"peers"))&&J.cJ(r.a(a.h(0,"peers")))}else q=!1
p=a.h(0,h==="mieru"?"port-range":"ports")
r=t.s
o=B.b.p(A.c(["hysteria","hysteria2","mieru"],r),h)&&typeof p=="string"&&p.length!==0
n=s==null
m=!1
if((n?j:s.A("server"))===!0)if(!q)m=typeof g!="string"||g.length===0||B.a.p(g,A.H("[\\s/\\\\?#]",!0))
if(m)throw A.a(B.d_)
m=!1
if((n?j:s.A("port"))===!0)if(!q&&!o||f!=null)n=!A.b4(f)||f<1||f>65535
else n=m
else n=m
if(n)throw A.a(B.K)
A:{if("vmess"===h||"vless"===h){r=A.c(["uuid"],r)
break A}if("tuic"===h){r=a.A("token")?A.c(["token"],r):A.c(["uuid","password"],r)
break A}if("ss"===h||"ssr"===h){r=A.c(["cipher","password"],r)
break A}if("wireguard"===h){r=A.c(["private-key"],r)
if(!q)r.push("public-key")
break A}if("masque"===h){r=A.c(["private-key","public-key"],r)
break A}if("snell"===h){r=A.c(["psk"],r)
break A}if("trojan"===h||"hysteria2"===h||"anytls"===h){r=A.c(["password"],r)
break A}r=A.c([],r)
break A}for(n=r.length,l=0;l<r.length;r.length===n||(0,A.D)(r),++l){k=r[l]
if(typeof a.h(0,k)!="string"||A.d(a.h(0,k)).length===0)throw A.a(A.B("Enter "+k,j,j))}},
ev(a){var s,r,q,p,o
if(t.f.b(a)){s=a.gH()
r=t.N
s=s.bI(s,r)
q=s.aK(s)
B.b.bV(q)
r=A.m(r,t.X)
for(s=q.length,p=0;p<q.length;q.length===s||(0,A.D)(q),++p){o=q[p]
r.j(0,o,A.ev(a.h(0,o)))}return r}if(t.j.b(a)){s=J.aJ(a,A.vb(),t.X)
s=A.q(s,s.$ti.i("F.E"))
return s}return a},
vD(a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4="name",a5="dialer-proxy",a6=t.S.a(A.y(a9)),a7=t.g,a8=a7.a(a6.h(0,"proxies"))
if(a8==null)a8=[]
s=a7.a(a6.h(0,"proxy-groups"))
if(s==null)s=[]
a7=b1==null
r=A.bo(a7?a3:b1.h(0,a4))
q=t.P.a(B.c.Y(B.c.S(b0,a3),a3))
p=t.N
o=A.dO(["DIRECT","REJECT","REJECT-DROP","PASS","COMPATIBLE","GLOBAL"],p)
for(n=J.a0(a8),m=n.gn(a8);m.k();){l=m.gl()
k=J.C(l)
if(!J.j(k.h(l,a4),r))o.q(0,A.d(k.h(l,a4)))}for(m=J.a0(s),k=m.gn(s);k.k();)o.q(0,A.d(J.f(k.gl(),a4)))
A.u9(q,o)
j=A.ly(a9)
A.nv(q,j,!a7&&A.q3(b1)?b1:a3)
if(r==null)return A.n8(a9,A.c([q],t.t))
i=A.nt(a9,r)
if(B.c.S(A.ev(i),a3)!==B.c.S(A.ev(b1),a3))throw A.a(B.cI)
h=n.bq(a8,new A.lU(r))
g=A.d(q.h(0,a4))
f=A.N(a9)
f.E(["proxies",h],q)
if(g===r){a7=J.j(i.h(0,"server"),q.h(0,"server"))&&J.j(i.h(0,"port"),q.h(0,"port"))
e=f.b
e=a7?e:A.pW(e)
A.h8(e)
return e}d=new A.lX(r,g)
for(c=0;c<n.gm(a8);++c)if(J.j(J.f(c===h?q:n.h(a8,c),a5),r))f.E(["proxies",c,"dialer-proxy"],g)
for(a7=t.j,o=t.s,c=0;c<m.gm(s);++c){b=m.h(s,c)
n=J.C(b)
a=n.h(b,"proxies")
if(a7.b(a)&&J.a1(a,r)){k=A.c([],o)
for(a0=J.r(a);a0.k();)k.push(d.$1(A.d(a0.gl())))
f.E(["proxy-groups",c,"proxies"],k)}if(J.j(n.h(b,a5),r))f.E(["proxy-groups",c,"dialer-proxy"],g)}a1=new A.lW(new A.lV(r,g),f)
a7=t.G
a1.$2(A.c(["rules"],a7),a6.h(0,"rules"))
a2=a6.h(0,"sub-rules")
if(t.f.b(a2))for(o=a2.gG(),o=o.gn(o);o.k();){n=o.gl()
a1.$2(A.c(["sub-rules",A.d(n.a)],a7),n.b)}a7=f.b
o=A.bO(a9)
n=A.z(o)
m=n.i("W<1,e>")
o=A.q(new A.W(o,n.i("e(1)").a(d),m),m.i("F.E"))
e=A.pW(A.vx(A.h9(a7,o),A.V([r,g],p,p)))
A.h8(e)
return e},
va(d6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=null,c6="uuid",c7="http",c8="grpc-service-name",c9="tls",d0="servername",d1="client-fingerprint",d2="alpn",d3="password",d4="username",d5="plugin"
try{s=A.d(d6.h(0,"type"))
a7=d6.h(0,"network")
r=a7==null?"tcp":a7
a8=t.Y
a9=a8.a(d6.h(0,A.n(r)+"-opts"))
if(a9==null){b0=t.z
a9=A.m(b0,b0)}q=a9
b1=J.f(q,"host")
p=b1==null?A.vR(d6):b1
b0=t.j
o=b0.b(p)?J.az(p,","):p
n=J.f(q,"path")
m=b0.b(n)?J.az(n,","):n
b2=t.N
l=A.m(b2,b2)
k=new A.kT(l)
j=new A.kU(d6)
i=a8.a(d6.h(0,"reality-opts"))
if(J.j(s,"vmess")){d=j.$1("name")
b=j.$1("server")
a4=j.$1("port")
a8=j.$1(c6)
b0=j.$1("alterId")
b3=j.$1("cipher")
b4=J.j(r,c7)?"tcp":r
b5=J.j(r,c7)?c7:"none"
b6=o
if(b6==null)b6=""
b7=J.f(q,c8)
if(b7==null)b7=m
if(b7==null)b7=""
b8=J.j(d6.h(0,c9),!0)?c9:""
b9=j.$1(d0)
c0=j.$1(d1)
c1=t.g.a(d6.h(0,d2))
c1=c1==null?c5:J.az(c1,",")
h=A.V(["v","2","ps",d,"add",b,"port",a4,"id",a8,"aid",b0,"scy",b3,"net",b4,"type",b5,"host",b6,"path",b7,"tls",b8,"sni",b9,"fp",c0,"alpn",c1==null?"":c1],b2,t.z)
d=t.o.i("aK.S").a(B.t.an(B.c.S(h,c5)))
g="vmess://"+B.r.gbn().an(d)
d=A.pg(d6,g)?g:c5
return d}b0=B.P.gH()
if(!b0.p(b0,s))return c5
f=J.j(s,c7)&&J.j(d6.h(0,c9),!0)?"https":s
e=A.up()
d=null
c=s
A:{if("vless"===c){d=e.$1(j.$1(c6))
break A}if("ss"===c){b=t.o.i("aK.S").a(B.t.an(A.n(j.$1("cipher"))+":"+A.n(j.$1(d3))))
d=B.J.gbn().an(b)
break A}if("tuic"===c){d=A.n(e.$1(j.$1(c6)))+":"+A.n(e.$1(j.$1(d3)))
break A}if("http"===c||"socks5"===c){b=A.c([],t.s)
if(d6.A(d4)||d6.A(d3))J.M(b,e.$1(j.$1(d4)))
if(d6.A(d3))J.M(b,e.$1(j.$1(d3)))
d=J.az(b,":")
break A}d=e.$1(j.$1(d3))
break A}a=d
if(J.j(s,"vless")||J.j(s,"trojan")){if(i!=null)d="reality"
else d=J.j(s,"trojan")||J.j(d6.h(0,c9),!0)?c9:"none"
k.$2("security",d)
k.$2("type",r)
k.$2("host",o)
k.$2("path",m)
k.$2("serviceName",J.f(q,c8))
k.$2("mode",J.f(q,"mode"))
k.$2("ed",J.f(q,"max-early-data"))
k.$2("eh",J.f(q,"early-data-header-name"))
k.$2("flow",d6.h(0,"flow"))
k.$2("packetEncoding",d6.h(0,"packet-encoding"))
d=i
d=d==null?c5:J.f(d,"public-key")
k.$2("pbk",d)
d=i
d=d==null?c5:J.f(d,"short-id")
k.$2("sid",d)}if(B.b.p(A.c(["vless","trojan","hysteria2","tuic","anytls"],t.s),s)){d=d6.h(0,"sni")
if(d==null)d=d6.h(0,d0)
k.$2("sni",d)
k.$2("insecure",d6.h(0,"skip-cert-verify"))
d=t.g.a(d6.h(0,d2))
d=d==null?c5:J.az(d,",")
k.$2(d2,d)
k.$2("fp",d6.h(0,d1))}if(J.j(s,"hysteria2"))for(d=["up","down","ports","obfs","obfs-password"],c2=0;c2<5;++c2){a0=d[c2]
k.$2(a0,d6.h(0,a0))}if(J.j(s,"tuic"))for(d=["congestion-controller","udp-relay-mode","disable-sni","reduce-rtt"],c2=0;c2<4;++c2){a1=d[c2]
k.$2(a1,d6.h(0,a1))}if(J.j(s,"ss")&&d6.h(0,d5)!=null){a2=d6.h(0,d5)
c3=a8.a(d6.h(0,"plugin-opts"))
if(c3==null){d=t.z
c3=A.m(d,d)}a3=c3
a4=[a2]
for(d=a3.gG(),d=d.gn(d);d.k();){a5=d.gl()
J.M(a4,A.n(a5.a)+"="+A.n(a5.b))}k.$2(d5,J.az(a4,";"))}d=j.$1("server")
b=A.P(d6.h(0,"port"))
a4=l.a===0?c5:l
a6=A.oM(j.$1("name"),d,c5,b,a4,f,a).gcU()
d=A.pg(d6,a6)?a6:c5
return d}catch(c4){d=A.br(c4)
if(t._.b(d))return c5
else if(d instanceof A.b9)return c5
else if(t.eK.b(d))return c5
else throw c4}},
pg(a,b){var s=A.pR(b),r=new A.ji()
return B.c.S(A.ev(r.$1(a)),null)===B.c.S(A.ev(r.$1(s)),null)},
lU:function lU(a){this.a=a},
lX:function lX(a,b){this.a=a
this.b=b},
lV:function lV(a,b){this.a=a
this.b=b},
lW:function lW(a,b){this.a=a
this.b=b},
kT:function kT(a){this.a=a},
kU:function kU(a){this.a=a},
ji:function ji(){},
vo(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="name",b={}
if(a.length>8388608||B.t.an(a).length>8388608)throw A.a(B.bY)
b.a=0
s=new A.l4(b,new A.d9(t.d_))
r=A.c([],t.t)
try{for(l=A.v6(B.a.dk(a,A.H("^\\uFEFF",!0),"")),k=l.length,j=t.P,i=t.j,h=t.f,g=0;g<l.length;l.length===k||(0,A.D)(l),++g){q=l[g]
p=q.a.ga8()
o=null
if(h.b(p)&&p.A("proxies")){o=p.h(0,"proxies")
if(!i.b(o))throw A.a(B.bW)}else o=p
n=s.$1(o)
if(n==null)continue
f=J.r(i.b(n)?n:[n])
while(f.k()){m=f.gl()
if(!j.b(m)||typeof m.h(0,c)!="string"||B.a.J(A.d(m.h(0,c))).length===0||typeof m.h(0,"type")!="string"||B.a.J(A.d(m.h(0,"type"))).length===0)throw A.a(B.bP)
J.M(r,m)}}}catch(e){if(A.br(e) instanceof A.cn)throw A.a(B.cf)
else throw e}if(J.E(r)===0)throw A.a(B.c3)
d=A.ac(t.N)
for(l=r,k=l.length,g=0;g<l.length;l.length===k||(0,A.D)(l),++g)if(!d.q(0,A.d(l[g].h(0,c))))throw A.a(B.bE)
return r},
l4:function l4(a,b){this.a=a
this.b=b},
l5:function l5(a){this.a=a},
na(a,b){var s={},r=s.a=!1,q=t.U,p=A.q(new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.jT(s)),q),q.i("h.E"))
return(b?!s.a:r)?"# Mclash OpenWrt controller: true\n"+B.b.M(p,"\n"):B.b.M(p,"\n")},
bk(a){var s,r,q,p
for(s=a.split("\n"),r=s.length,q=0;q<r;++q){p=s[q]
if(B.a.v(p,"# Mclash OpenWrt capture: "))return A.jU(t.f.a(B.c.Y(B.a.F(p,26),null)))}s=t.z
return A.jU(A.V(["mode","none","interfaces",A.c(["br-lan"],t.s)],s,s))},
cE(a){var s=A.c(a.split("."),t.s)
if(s.length!==4||B.b.N(s,new A.kO()))return null
return B.b.bp(s,0,new A.kP(),t.p)},
mf(a){var s,r,q,p=A.H("^[0-9a-fA-F:]+$",!0)
if(!p.b.test(a))return!1
s=A.c(a.split("::"),t.s)
if(s.length>2)return!1
p=t.f_
r=A.q(new A.ba(s,t.ah.a(new A.mg()),p),p.i("h.E"))
if(B.b.N(r,new A.mh()))return!1
p=s.length
q=r.length
return p===2?q<8:q===8},
nb(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
t.g.a(a)
s=a==null?[]:a
r=A.Y(s,!0,t.N)
s=r.length
if(s>64)throw A.a(B.cj)
q=A.c([],t.s)
for(p=0;p<s;++p){o=B.a.J(r[p]).toLowerCase()
n=o.split("-")
m=n.length
if(m===2){if(0>=m)return A.b(n,0)
l=A.cE(n[0])
if(1>=m)return A.b(n,1)
k=A.cE(n[1])
j=l!=null&&k!=null&&l<=k}else{j=!1
if(m===1){i=o.split("/")
m=i.length
if(0>=m)return A.b(i,0)
h=i[0]
g=A.cE(h)==null
f=!g||A.mf(h)
h=m===2
if(h){if(1>=m)return A.b(i,1)
e=A.aO(i[1],null)}else e=null
if(f)if(m!==1){if(h){h=A.H("^[0-9]{1,3}$",!0)
if(1>=m)return A.b(i,1)
m=i[1]
if(h.b.test(m))if(e!=null)if(e>=0)m=e<=(!g?32:128)
else m=j
else m=j
else m=j}else m=j
j=m}else j=!0}}if(!j)throw A.a(B.ca)
if(!B.b.p(q,o))B.b.q(q,o)}return q},
jU(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b="interfaces",a="accessPolicies",a0="accessSubRules",a1="bootDelay",a2=a3.h(0,"mode")
if(a2==null)a2="none"
s=a3.h(0,"stack")
if(s==null)s="mixed"
r=a3.h(0,b)
if(r==null)r=["br-lan"]
q=t.R
p=t.N
o=A.Y(q.a(r),!0,p)
r=t.s
if(!B.b.p(A.c(["none","tun","tproxy"],r),a2))throw A.a(B.bI)
if(!B.b.p(A.c(["system","gvisor","mixed","mips"],r),s))throw A.a(B.bU)
r=o.length
if(r===0||r>16||A.aM(o,A.z(o).c).a!==o.length||B.b.N(o,new A.jV()))throw A.a(B.cL)
for(r=["lan","router","ipv6"],n=0;n<3;++n){m=r[n]
if(a3.h(0,m)!=null&&!A.fY(a3.h(0,m)))throw A.a(B.bA)}l=A.nb(a3.h(0,"access"))
k=A.m(p,p)
if(a3.h(0,a)!=null){r=t.f
if(!r.b(a3.h(0,a)))throw A.a(B.an)
for(r=r.a(a3.h(0,a)).gG(),r=r.gn(r);r.k();){j=r.gl()
i=j.a
if(typeof i!="string"||typeof j.b!="string")throw A.a(B.an)
h=B.b.gau(A.nb([i]))
g=A.d(j.b)
j=!0
if(B.b.p(l,h)){i=g.length
if(i!==0)if(i<=200){j=A.H("[,\\r\\n]",!0)
j=j.b.test(g)}}if(j)throw A.a(B.d2)
k.j(0,h,g)}}f=A.m(p,t.a)
if(a3.h(0,a0)!=null){r=t.f
if(!r.b(a3.h(0,a0)))throw A.a(B.am)
for(r=r.a(a3.h(0,a0)).gG(),r=r.gn(r),j=t.j;r.k();){i=r.gl()
h=B.b.gau(A.nb([i.a]))
if(!B.b.p(l,h)||k.A(h)||!j.b(i.b))throw A.a(B.am)
e=A.Y(q.a(i.b),!0,p)
i=e.length
if(i===0||i>256||B.b.N(e,new A.jW()))throw A.a(B.bx)
i=A.z(e)
if(new A.v(e,i.i("o(1)").a(new A.jX()),i.i("v<1>")).gm(0)!==1||B.a.J(B.b.gU(B.b.gO(e).split(","))).toUpperCase()!=="MATCH")throw A.a(B.bo)
f.j(0,h,e)}}d=a3.h(0,a1)
if(d!=null&&!J.j(d,0)){if(!A.b4(d)||d<1||d>3600)throw A.a(B.bH)
c=d}else c=null
r=A.m(p,t.z)
r.j(0,"mode",a2)
r.j(0,b,o)
q=a3.h(0,"lan")
r.j(0,"lan",q==null?!0:q)
r.j(0,"access",l)
if(k.a!==0)r.j(0,a,k)
if(f.a!==0)r.j(0,a0,f)
q=a3.h(0,"router")
r.j(0,"router",q==null?!0:q)
q=a3.h(0,"ipv6")
r.j(0,"ipv6",q==null?!1:q)
r.j(0,"stack",s)
if(c!=null)r.j(0,a1,c)
return r},
ue(d2,d3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="sub-rules",b7="# Mclash OpenWrt access-sub-rules: ",b8="proxies",b9="name",c0="ipv6",c1="routing-mark",c2="default-nameserver",c3="external-controller",c4=A.jU(d3),c5=c4.h(0,"mode"),c6=J.bq(c5),c7=!c6.a9(c5,"none"),c8=t.s,c9=A.N(new A.v(A.c(d2.split("\n"),c8),t.Q.a(new A.jK()),t.U).M(0,"\n")),d0=A.y(d2),d1=t.f
if(!d1.b(d0))throw A.a(B.c7)
s=t.Y
r=s.a(c4.h(0,"accessPolicies"))
if(r==null){q=t.z
r=A.m(q,q)}p=s.a(c4.h(0,"accessSubRules"))
if(p==null){s=t.z
p=A.m(s,s)}s=d0.h(0,b6)
if(s==null){s=t.z
s=A.m(s,s)}o=d1.a(B.c.Y(B.c.S(s,b5),b5))
for(s=d2.split("\n"),q=s.length,n=t.j,m=0;m<s.length;s.length===q||(0,A.D)(s),++m){l=s[m]
if(B.a.v(l,b7))for(k=J.r(n.a(B.c.Y(B.a.F(l,35),b5)));k.k();)o.C(0,k.gl())}j=A.c([],c8)
s=t.N
i=A.m(s,s)
q=t.z
k=A.dO(["DIRECT","REJECT","REJECT-DROP","PASS","COMPATIBLE","GLOBAL"],q)
h=t.g
g=h.a(d0.h(0,b8))
g=J.r(g==null?[]:g)
while(g.k())k.q(0,J.f(g.gl(),b9))
g=h.a(d0.h(0,"proxy-groups"))
g=J.r(g==null?[]:g)
while(g.k())k.q(0,J.f(g.gl(),b9))
for(g=p.gG(),g=g.gn(g);g.k();){f=g.gl()
for(e=n.a(f.b),d=J.r(e);d.k();){c=A.d(d.gl())
b=A.b7(c)
if(B.a.J(B.b.gU(c.split(","))).toUpperCase()==="SUB-RULE"||b==null)throw A.a(B.bv)
if(!k.p(0,b))throw A.a(B.bO)}if(c7){a="mclash-source-"+(i.a+1)
while(o.A(a))a+="-"
o.j(0,a,e)
i.j(0,A.d(f.a),a)
B.b.q(j,a)}}if(o.ga5(o)||d0.A(b6))c9.E(["sub-rules"],o)
k=A.ac(q)
h=h.a(d0.h(0,b8))
h=J.r(h==null?[]:h)
while(h.k()){a0=h.gl()
if(d1.b(a0))k.q(0,a0.h(0,b9))}for(h=r.gac(),h=h.gn(h);h.k();)if(!k.p(0,h.gl()))throw A.a(B.bD)
k=A.c([],c8)
if(c7)for(h=J.r(t.a.a(c4.h(0,"access")));h.k();){g=h.gl()
if(i.A(g))for(f=A.pu(g),e=f.length,m=0;m<f.length;f.length===e||(0,A.D)(f),++m)k.push("SUB-RULE,(SRC-IP-CIDR,"+f[m]+"),"+A.n(i.h(0,g)))
else if(r.A(g))for(f=A.pu(g),e=f.length,m=0;m<f.length;f.length===e||(0,A.D)(f),++m)k.push("SRC-IP-CIDR,"+f[m]+","+A.n(r.h(0,g)))}a1=A.jE(d2)
a2=B.b.N(A.c(d2.split("\n"),c8),new A.jL())
if(k.length!==0||a2){h=A.q(k,s)
B.b.R(h,a1)
c9.E(["rules"],A.aw(h,B.l,B.o))}if(k.length!==0)c9.E(["mode"],"rule")
a3=A.V(["enable",c6.a9(c5,"tun")],s,q)
if(c6.a9(c5,"tun")){a3.R(0,A.V(["device","Mclash","stack",c4.h(0,"stack"),"auto-route",!1,"auto-redirect",!1,"auto-detect-interface",!0,"mtu",1500,"dns-hijack",A.c(["any:53","tcp://any:53"],c8)],s,q))
if(J.j(c4.h(0,c0),!0))a3.j(0,"inet6-address",A.c(["fdfe:dcba:9876::1/126"],c8))}c9.E(["tun"],a3)
c6=c6.a9(c5,"tproxy")?7893:0
c9.E(["tproxy-port"],c6)
if(d1.b(c9.cV([],b5).ga8())&&d1.a(c9.cV([],b5).ga8()).A(c1))c9.C(0,["routing-mark"])
if(c7)c9.E(["routing-mark"],359)
if(c7){c9.E(["allow-lan"],!0)
c9.E(["bind-address"],"*")
c9.E(["ipv6"],c4.h(0,c0))
a4=d0.h(0,"dns")
c6=d1.b(a4)
if(!c6)c9.E(["dns"],A.m(s,q))
c9.E(["dns","enable"],!0)
h=J.j(c4.h(0,c0),!0)?"[::]:1053":"0.0.0.0:1053"
c9.E(["dns","listen"],h)
c9.E(["dns","ipv6"],c4.h(0,c0))
if(!c6||!a4.A(c2))c9.E(["dns",c2],A.c(["223.5.5.5","1.1.1.1"],c8))
if(!c6||!a4.A("nameserver"))c9.E(["dns","nameserver"],A.c(["https://dns.alidns.com/dns-query","https://cloudflare-dns.com/dns-query"],c8))
c6=d0.h(0,c3)
a5=A.n(c6==null?"0.0.0.0:9097":c6)
a6=A.H(":([0-9]+)$",!0).ej(a5)
c6=a6==null
if(c6)c8=b5
else{c8=a6.b
if(1>=c8.length)return A.b(c8,1)
c8=c8[1]}a7=A.aO(c8==null?"":c8,b5)
if(a7==null)a7=9097
if(a7<1||a7>65535)throw A.a(B.ct)
a8=c6?"0.0.0.0":B.a.u(a5,0,a6.b.index)
c9.E([c3],a8+":"+a7)
a9=d0.h(0,b8)
if(n.b(a9))for(c6=J.C(a9),b0=0;b0<c6.gm(a9);++b0)if(d1.b(c6.h(a9,b0))&&d1.a(c6.h(a9,b0)).A(c1))c9.C(0,["proxies",b0,"routing-mark"])
b1=d0.h(0,"proxy-providers")
if(d1.b(b1))for(c6=b1.gG(),c6=c6.gn(c6);c6.k();){c8=c6.gl()
n=c8.b
if(!d1.b(n))continue
b2=n.h(0,"override")
if(d1.b(b2)){n=A.m(s,q)
for(h=b2.gG(),h=h.gn(h);h.k();){g=h.gl()
n.j(0,A.n(g.a),g.b)}b3=n}else b3=A.m(s,q)
b3.j(0,c1,359)
c9.E(["proxy-providers",c8.a,"override"],b3)}}b4=B.c.S(c4,b5)
if(b4.length>32768||B.t.an(b4).length>32768)throw A.a(B.bg)
c6=k.length===0?"":"# Mclash OpenWrt access-rules: "+B.c.S(k,b5)+"\n"
c8=j.length===0?"":b7+B.c.S(j,b5)+"\n"
return A.na("# Mclash OpenWrt capture: "+b4+"\n"+c6+c8+c9.t(0),!1)},
uc(a,b){var s,r,q,p,o,n=b.h(0,"address"),m=B.a.J(A.n(n==null?"0.0.0.0":n)),l=A.aO(A.n(b.h(0,"port")),null)
n=t.s
s=A.c(m.split("."),n)
r=s.length===4&&B.b.b0(s,new A.jG())
if(B.a.p(m,":")){q=A.H("^[0-9a-fA-F:]{2,39}$",!0)
p=q.b.test(m)}else p=!1
if(!r&&!p&&m!=="localhost")throw A.a(B.cy)
if(l==null||l<1||l>65535)throw A.a(B.cO)
o=A.N(new A.v(A.c(a.split("\n"),n),t.Q.a(new A.jH()),t.U).M(0,"\n"))
n=p?"["+m+"]":m
o.E(["external-controller"],n+":"+A.n(l))
return"# Mclash OpenWrt controller: true\n"+o.t(0)},
jT:function jT(a){this.a=a},
kO:function kO(){},
kP:function kP(){},
mg:function mg(){},
mh:function mh(){},
jV:function jV(){},
jW:function jW(){},
jX:function jX(){},
jK:function jK(){},
jL:function jL(){},
jG:function jG(){},
jH:function jH(){},
vk(a){var s,r,q,p,o,n="server",m=A.y(a),l=t.f
if(!l.b(m)||!t.j.b(m.h(0,"proxies")))return A.c([],t.s)
s=A.ac(t.N)
for(r=J.r(t.j.a(m.h(0,"proxies")));r.k();){q=r.gl()
p=!1
if(l.b(q))if(typeof q.h(0,n)=="string"){o=A.d(q.h(0,n))
if(o.length<=253){p=A.H("^[A-Za-z0-9][A-Za-z0-9.-]*$",!0)
p=p.b.test(o)&&A.cE(o)==null}}if(p)s.q(0,A.d(q.h(0,n)))}l=A.rk(s,256,s.$ti.c)
l=A.q(l,A.l(l).i("h.E"))
return l},
vl(a){var s,r=A.y(a),q=t.f,p=q.b(r)?r.h(0,"dns"):null
if(!q.b(p)||!J.j(p.h(0,"enhanced-mode"),"fake-ip"))return A.c([],t.s)
q=p.h(0,"fake-ip-range")
q=A.n(q==null?"198.18.0.1/16":q)
s=p.h(0,"fake-ip-range6")
return A.c([q,A.n(s==null?"fc00::/18":s)],t.s)},
vj(a,b){var s,r,q,p,o,n=b.split("/"),m=n.length
if(m===2){s=B.a.p(a,":")
if(0>=m)return A.b(n,0)
s=s!==B.a.p(n[0],":")}else s=!0
if(s)return!1
r=B.a.p(a,":")?128:32
if(1>=m)return A.b(n,1)
q=A.aO(n[1],null)
if(q==null||q<0||q>r)return!1
m=new A.l1()
p=m.$1(a)
o=m.$1(n[0])
m=!1
if(p!=null)if(o!=null){m=r-q
m=p.b5(0,m).aw(0,o.b5(0,m))===0}return m},
vB(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c="headers",b=A.y(a0),a=t.f
if(!a.b(b)||!t.j.b(b.h(0,"proxies")))return a0
s=t.j.a(b.h(0,"proxies"))
r=A.N(a0)
for(q=J.C(s),p=t.s,o=t.N,n=t.z,m=0;m<q.gm(s);++m){l=q.h(s,m)
if(!a.b(l))continue
k=l.h(0,"server")
j=a1.h(0,k)
i=!0
if(typeof k=="string")if(typeof j=="string")i=A.cE(j)==null&&!A.mf(j)
if(i)continue
i=A.c(["198.18.0.0/15"],p)
B.b.R(i,a2)
if(B.b.N(i,new A.lO(j)))continue
i=l.h(0,"type")
h=i==null?null:J.T(i).toLowerCase()
if(J.j(l.h(0,"tls"),!0)||B.b.p(A.c(["trojan","hysteria","hysteria2","tuic","anytls"],p),h)){g=B.b.p(A.c(["vmess","vless"],p),h)?"servername":"sni"
if(l.h(0,g)==null||J.j(l.h(0,g),""))r.E(["proxies",m,g],k)}if(J.j(l.h(0,"network"),"ws")){f=l.h(0,"ws-opts")
e=a.b(f)?A.ai(f,o,n):A.m(o,n)
d=a.b(e.h(0,c))?A.ai(a.a(e.h(0,c)),o,n):A.m(o,n)
if(!new A.X(d,A.l(d).i("X<1>")).N(0,new A.lP()))d.j(0,"Host",k)
e.j(0,c,d)
r.E(["proxies",m,"ws-opts"],e)}r.E(["proxies",m,"server"],j)}return r.b},
l1:function l1(){},
l2:function l2(){},
lO:function lO(a){this.a=a},
lP:function lP(){},
bO(a){var s,r,q,p
for(s=a.split("\n"),r=s.length,q=0;q<r;++q){p=s[q]
if(B.a.v(p,"# Mclash manual-nodes: "))return A.Y(t.j.a(B.c.Y(B.a.F(p,23),null)),!0,t.N)}return A.c([],t.s)},
vg(a,b){var s,r,q,p,o,n
if(b==null)return a
s=A.bO(b)
r=A.aM(s,A.z(s).c)
q=t.g.a(t.S.a(A.y(b)).h(0,"proxies"))
if(q==null)q=[]
s=J.bs(q,new A.kX(r))
p=A.q(s,s.$ti.i("h.E"))
s=A.z(p)
o=new A.W(p,s.i("@(1)").a(new A.kY()),s.i("W<1,@>")).ba(0)
s=A.q(p,t.z)
n=A.l(a)
B.b.R(s,new A.v(a,n.i("o(w.E)").a(new A.kZ(o)),n.i("v<w.E>")))
return s},
h9(a,b){var s=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.ml()),t.U).M(0,"\n")
return b.length===0?s:"# Mclash manual-nodes: "+B.c.S(b,null)+"\n"+s},
vq(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="alpn",a1="path",a2={},a3=B.a.J(a6),a4=A.H("\\s",!0),a5=A.S(a3,a4,"")
if(!J.dw(a5,"vmess://")||J.E(a5)>1048576)throw A.a(B.cc)
a2.a=null
try{s=B.b.gU(J.bR(a5,8).split("#"))
a2.a=A.ai(t.f.a(B.c.Y(B.e.d_(B.z.an(B.r.b9(s))),a)),t.N,t.z)}catch(r){throw A.a(B.cb)}q=new A.lc(a2)
p=new A.lb(q)
o=q.$1("add")
n=q.$1("id")
m=p.$1("port")
l=p.$2$fallback("aid",0)
if(o.length===0||n.length===0||m<1||m>65535||l<0)throw A.a(B.bF)
k=q.$2("net","tcp")
if(k.length===0)k="tcp"
j=q.$2("type","none")
if(k==="tcp"&&j==="http")k="http"
a3=t.s
if(!B.b.p(A.c(["tcp","http","ws","h2","grpc"],a3),k))throw A.a(A.B("Unsupported VMess transport type: "+k,a,a))
if(k==="tcp"&&j.length!==0&&j!=="none")throw A.a(A.B("Unsupported TCP camouflage type: "+j,a,a))
i=q.$1("tls")
if(i.length!==0&&i!=="none"&&i!=="tls")throw A.a(A.B("Unsupported VMess TLS type: "+i,a,a))
a4=t.N
h=A.m(a4,t.z)
h.j(0,"name",J.E(q.$1("ps"))===0?"VMess "+o+":"+A.n(m):q.$1("ps"))
h.j(0,"type","vmess")
h.j(0,"server",o)
h.j(0,"port",m)
h.j(0,"uuid",n)
h.j(0,"alterId",l)
h.j(0,"cipher",J.E(q.$1("scy"))===0?"auto":q.$1("scy"))
h.j(0,"udp",!0)
h.j(0,"network",k)
h.j(0,"tls",i==="tls")
if(J.E(q.$1("sni"))!==0)h.j(0,"servername",q.$1("sni"))
if(J.E(q.$1("fp"))!==0)h.j(0,"client-fingerprint",q.$1("fp"))
if(J.E(q.$1(a0))!==0){g=J.dv(q.$1(a0),",")
f=A.z(g)
e=f.i("W<1,e>")
e=new A.W(g,f.i("e(1)").a(new A.l6()),e).bW(0,e.i("o(F.E)").a(new A.l7()))
g=A.q(e,e.$ti.i("h.E"))
h.j(0,a0,g)}d=q.$1("host")
c=J.E(q.$1(a1))===0?"/":q.$1(a1)
g=t.k
f=t.e
e=new A.W(A.c(d.split(","),a3),g.a(new A.l8()),f).bW(0,f.i("o(F.E)").a(new A.l9()))
b=A.q(e,e.$ti.i("h.E"))
switch(k){case"http":e=A.m(a4,t.K)
e.j(0,"method","GET")
a3=A.q(new A.W(A.c(c.split(","),a3),g.a(new A.la()),f),f.i("F.E"))
e.j(0,a1,a3)
if(b.length!==0)e.j(0,"headers",A.V(["Host",b],a4,t.a))
h.j(0,"http-opts",e)
break
case"ws":a3=A.m(a4,t.K)
a3.j(0,a1,c)
if(d.length!==0)a3.j(0,"headers",A.V(["Host",d],a4,a4))
h.j(0,"ws-opts",a3)
break
case"h2":a3=A.m(a4,t.K)
a3.j(0,a1,c)
if(b.length!==0)a3.j(0,"host",b)
h.j(0,"h2-opts",a3)
break
case"grpc":h.j(0,"grpc-opts",A.V(["grpc-service-name",q.$1(a1)],a4,a4))
break}return h},
pR(a){var s=B.a.J(a)
if(B.a.v(s,"vmess://"))return A.vq(s)
return A.vp(s)},
n8(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="proxies",a5="name",a6="dialer-proxy",a7=A.ly(a8)
if(a7.length!==0)for(s=a9.length,r=0;r<a9.length;a9.length===s||(0,A.D)(a9),++r)A.nv(a9[r],a7,null)
q=t.S.a(A.y(a8))
s=t.g
p=s.a(q.h(0,a4))
if(p==null)p=[]
o=s.a(q.h(0,"proxy-groups"))
if(o==null)o=[]
s=t.N
n=A.dO(["DIRECT","REJECT","REJECT-DROP","PASS","COMPATIBLE","GLOBAL"],s)
for(m=J.r(p);m.k();)n.q(0,A.d(J.f(m.gl(),a5)))
for(m=J.a0(o),l=m.gn(o);l.k();)n.q(0,A.d(J.f(l.gl(),a5)))
k=A.m(s,s)
l=t.s
j=A.c([],l)
for(i=a9.length,r=0;h=a9.length,r<h;a9.length===i||(0,A.D)(a9),++r){g=a9[r]
f=A.d(g.h(0,a5))
for(h=f+" (",e=f,d=2;n.p(0,e);){e=h+d+")";++d}n.q(0,e)
k.j(0,f,e)
g.j(0,a5,e)
B.b.q(j,e)}for(r=0;r<a9.length;a9.length===h||(0,A.D)(a9),++r){g=a9[r]
c=g.h(0,a6)
if(k.A(c))g.j(0,a6,k.h(0,c))}b=A.N(a8)
n=t.z
i=A.q(a9,n)
B.b.R(i,p)
b.E(["proxies"],i)
a=b.b
a0=A.dr(a8)
if(a0.a!==0)a=A.h_(a,a0,!1,null,!0)
else if(!B.b.N(A.c(a8.split("\n"),l),new A.jF())){for(l=t.j,i=t.R,a1=0;a1<m.gm(o);++a1){a2=m.h(o,a1)
h=J.C(a2)
if(J.j(h.h(a2,"type"),"select")&&l.b(h.h(a2,a4))&&!A.b6(a8).A(h.h(a2,a5))){a3=A.q(j,n)
B.b.R(a3,i.a(h.h(a2,a4)))
b.E(["proxy-groups",a1,"proxies"],a3)}}a=b.b}s=A.q(j,s)
B.b.R(s,A.bO(a8))
return A.jO(A.h9(a,s),a8)},
lY(a){var s,r,q=A.cI(a),p=A.aM(q,A.z(q).c)
q=A.bO(a)
s=A.z(q)
r=s.i("v<1>")
q=A.q(new A.v(q,s.i("o(1)").a(p.gam(p)),r),r.i("h.E"))
return q},
vz(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="name",a3=A.lY(a5),a4=A.aM(a3,A.z(a3).c)
if(a6.length!==a4.a||A.aM(a6,A.z(a6).c).a!==a4.a||!a4.hs(a6))throw A.a(B.cv)
s=t.S.a(A.y(a5))
a3=t.g
r=a3.a(s.h(0,"proxies"))
if(r==null)r=[]
q=t.z
q=A.m(q,q)
for(p=J.a0(r),o=p.gn(r);o.k();){n=o.gl()
m=J.C(n)
if(a4.p(0,m.h(n,a2)))q.j(0,m.h(n,a2),n)}l=A.N(a5)
o=[]
for(p=p.gn(r),k=0;p.k();){n=p.gl()
if(a4.p(0,J.f(n,a2))){j=k+1
if(!(k<a6.length))return A.b(a6,k)
o.push(q.h(0,a6[k]))
k=j}else o.push(n)}l.E(["proxies"],o)
i=a3.a(s.h(0,"proxy-groups"))
if(i==null)i=[]
h=A.b6(a5)
for(a3=J.C(i),q=A.z(a6),p=q.i("o(1)"),q=q.i("v<1>"),o=q.i("h.E"),m=t.j,g=0;g<a3.gm(i);++g){if(h.A(J.f(a3.h(i,g),a2)))continue
f=J.f(a3.h(i,g),"proxies")
if(!m.b(f))continue
e=J.C(f)
d=A.q(new A.v(a6,p.a(e.gam(f)),q),o)
c=[]
for(e=e.gn(f),b=0;e.k();){a=e.gl()
if(a4.p(0,a)){a0=b+1
if(!(b<d.length))return A.b(d,b)
c.push(d[b])
b=a0}else c.push(a)}l.E(["proxy-groups",g,"proxies"],c)}a1=A.h9(l.b,a6)
A.h8(a1)
return a1},
vC(a,b){var s,r,q,p,o,n,m,l,k,j,i="name"
if(b==null)return a
s=A.bO(b)
r=A.aM(s,A.z(s).c)
if(r.a===0)return a
s=t.S
q=t.g
p=q.a(s.a(A.y(b)).h(0,"proxies"))
if(p==null)p=[]
o=t.z
o=A.m(o,o)
for(n=J.r(p);n.k();){m=n.gl()
l=J.C(m)
if(r.p(0,l.h(m,i)))o.j(0,l.h(m,i),m)}k=q.a(s.a(A.y(a)).h(0,"proxies"))
if(k==null)k=[]
s=A.N(a)
q=[]
for(n=J.r(k);n.k();){m=n.gl()
l=o.h(0,J.f(m,i))
q.push(l==null?m:l)}s.E(["proxies"],q)
j=s.b
A.h8(j)
return j},
uB(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a="proxy-groups",a0="proxies",a1="name",a2="empty-fallback"
if(!B.b.p(A.lY(a3),a4))throw A.a(B.cl)
s=t.S.a(A.y(a3))
r=t.g
q=r.a(s.h(0,a))
if(q==null)q=[]
if(J.b8(q,new A.k5(a4)))throw A.a(B.cH)
q=t.s
p=A.c([],q)
for(o=t.j,n=J.r(o.a(s.h(0,a0)));n.k();){m=n.gl()
l=J.C(m)
if(!J.j(l.h(m,a1),a4)&&J.j(l.h(m,"dialer-proxy"),a4))p.push(J.T(l.h(m,a1)))}if(p.length!==0)throw A.a(A.B("Node is still referenced by node dialer-proxy: "+B.b.M(p,", "),null,null))
p=A.c([],t.d)
for(n=J.r(o.a(s.h(0,a0))),l=t.f,k=t.z;n.k();){m=n.gl()
if(!J.j(J.f(m,a1),a4))p.push(A.ai(l.a(m),k,k))}j=A.N(a3)
j.E(["proxies"],p)
i=r.a(s.h(0,a))
if(i==null)i=[]
for(r=J.C(i),h=0;h<r.gm(i);++h){g=r.h(i,h)
f=J.f(g,a0)
if(o.b(f)&&J.a1(f,a4)){p=J.bs(f,new A.k6(a4))
e=A.q(p,p.$ti.i("h.E"))
p=l.b(g)
if(p)d=A.h3(g)||J.j(g.h(0,"include-all-proxies"),!0)
else d=!1
c=p&&typeof g.h(0,a2)=="string"&&B.a.J(A.d(g.h(0,a2))).length!==0?A.c([B.a.J(A.d(g.h(0,a2)))],q):A.c(["DIRECT"],q)
p=e.length===0&&!d?c:e
j.E(["proxy-groups",h,"proxies"],p)}}r=j.b
q=A.bO(a3)
p=A.z(q)
o=p.i("v<1>")
q=A.q(new A.v(q,p.i("o(1)").a(new A.k7(a4)),o),o.i("h.E"))
b=A.vv(A.h9(r,q),a4)
A.h8(b)
return b},
kX:function kX(a){this.a=a},
kY:function kY(){},
kZ:function kZ(a){this.a=a},
ml:function ml(){},
lc:function lc(a){this.a=a},
lb:function lb(a){this.a=a},
l6:function l6(){},
l7:function l7(){},
l8:function l8(){},
l9:function l9(){},
la:function la(){},
jF:function jF(){},
k5:function k5(a){this.a=a},
k6:function k6(a){this.a=a},
k7:function k7(a){this.a=a},
p7(a){var s,r,q,p=B.a.ae(a,"#")
if(p<0)return null
s=B.b.gU(B.a.F(a,p+1).split("&"))
try{r=s
r=A.av(r,0,r.length,B.e,!1)
return r}catch(q){return s}},
nr(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="override",e=A.c([],t.gE),d=new A.le(e)
for(s=["proxies","proxy-groups","listeners"],r=t.s,q=t.f,p=t.g,o=0;o<3;++o){n=s[o]
m=p.a(a.h(0,n))
m=J.r(m==null?[]:m)
l=n==="proxies"
k=n==="listeners"
j=n==="proxy-groups"
while(m.k()){i=m.gl()
if(q.b(i))h=j&&J.j(i.h(0,"name"),b)
else h=!0
if(h)continue
if(k)g=A.c(["proxy"],r)
else g=l?A.c(["dialer-proxy"],r):A.c(["dialer-proxy","mclash-chain-upstream","empty-fallback","default-selected"],r)
if(!B.b.N(g,new A.lf(i,b)))if(j){h=p.a(i.h(0,"proxies"))
h=J.a1(h==null?[]:h,b)}else h=!1
else h=!0
if(h){if(l)h="Node"
else h=k?"Listener":"Proxy group"
d.$2(h,i.h(0,"name"))}}}for(s=["proxy-providers","rule-providers"],r=t.Y,m=t.z,o=0;o<2;++o){n=s[o]
l=r.a(a.h(0,n))
l=(l==null?A.m(m,m):l).gG()
l=l.gn(l)
k=n==="proxy-providers"
while(l.k()){j=l.gl()
i=j.b
h=!1
if(q.b(i))if(!J.j(i.h(0,"proxy"),b))if(!(q.b(i.h(0,f))&&J.j(J.f(i.h(0,f),"dialer-proxy"),b))){if(k){h=p.a(i.h(0,"payload"))
if(h==null)h=[]
h=J.b8(h,new A.lg(b))}}else h=!0
else h=!0
if(h){h=k?"Proxy provider":"Rule provider"
d.$2(h,j.a)}}}if(new A.lh(b).$1(a.h(0,"dns")))d.$1("DNS")
return e},
vw(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2="dialer-proxy",a3="override",a4=t.f,a5=a4.a(A.y(a8)),a6=A.N(a8),a7=new A.lI(a6)
for(s=["proxies","proxy-groups","listeners"],r=t.G,q=t.s,p=t.j,o=t.g,n=0;n<3;++n){m=s[n]
l=o.a(a5.h(0,m))
if(l==null)l=[]
for(k=J.C(l),j=m==="proxy-groups",i=m==="proxies",h=m==="listeners",g=0;g<k.gm(l);++g){f=k.h(l,g)
if(!a4.b(f))continue
if(h)e=A.c(["proxy"],q)
else e=i?A.c(["dialer-proxy"],q):A.c(["dialer-proxy","mclash-chain-upstream","empty-fallback","default-selected"],q)
for(d=e.length,c=0;c<e.length;e.length===d||(0,A.D)(e),++c){b=e[c]
if(J.j(f.h(0,b),a9))a7.$2(A.c([m,g,b],r),b0)}if(j&&p.b(f.h(0,"proxies"))){a=p.a(f.h(0,"proxies"))
for(d=J.C(a),a0=0;a0<d.gm(a);++a0)if(J.j(d.h(a,a0),a9))a7.$2(A.c([m,g,"proxies",a0],r),b0)}}}for(s=["proxy-providers","rule-providers"],q=t.Y,p=t.z,n=0;n<2;++n){m=s[n]
k=q.a(a5.h(0,m))
k=(k==null?A.m(p,p):k).gG()
k=k.gn(k)
j=m==="proxy-providers"
while(k.k()){i=k.gl()
f=i.b
if(!a4.b(f))continue
if(J.j(f.h(0,"proxy"),a9))a7.$2(A.c([m,A.d(i.a),"proxy"],r),b0)
if(a4.b(f.h(0,a3))&&J.j(J.f(f.h(0,a3),a2),a9))a7.$2(A.c([m,A.d(i.a),"override","dialer-proxy"],r),b0)
if(j){a1=o.a(f.h(0,"payload"))
if(a1==null)a1=[]
for(h=J.C(a1),i=i.a,g=0;g<h.gm(a1);++g)if(a4.b(h.h(a1,g))&&J.j(J.f(h.h(a1,g),a2),a9))a7.$2(A.c([m,A.d(i),"payload",g,"dialer-proxy"],r),b0)}}}new A.lH(a9,b0,a7).$2(a5.h(0,"dns"),A.c(["dns"],r))
return a6.b},
le:function le(a){this.a=a},
lf:function lf(a,b){this.a=a
this.b=b},
lg:function lg(a){this.a=a},
lh:function lh(a){this.a=a},
lI:function lI(a){this.a=a},
lH:function lH(a,b,c){this.a=a
this.b=b
this.c=c},
cI(a){var s,r=t.g.a(t.S.a(A.y(a)).h(0,"proxies"))
if(r==null)r=[]
s=J.aJ(r,new A.lZ(),t.N)
s=A.q(s,s.$ti.i("F.E"))
return s},
dq(a){var s,r,q,p
for(s=a.split("\n"),r=s.length,q=0;q<r;++q){p=s[q]
if(B.a.v(p,"# Mclash node-chains: ")){s=t.N
return A.ai(t.f.a(B.c.Y(B.a.F(p,22),null)),s,s)}}s=t.N
return A.m(s,s)},
b6(a){var s,r,q,p,o,n,m
for(s=a.split("\n"),r=s.length,q=0;q<r;++q){p=s[q]
if(B.a.v(p,"# Mclash chain-groups: ")){s=t.N
r=A.m(s,t.a)
for(o=t.f.a(B.c.Y(B.a.F(p,23),null)).gG(),o=o.gn(o),n=t.j;o.k();){m=o.gl()
r.j(0,A.d(m.a),A.Y(n.a(m.b),!0,s))}return r}}return A.m(t.N,t.a)},
h4(a){var s,r,q,p,o,n,m
for(s=a.split("\n"),r=s.length,q=0;q<r;++q){p=s[q]
if(B.a.v(p,"# Mclash global-chain: ")){s=t.N
r=A.m(s,t.a)
for(o=t.f.a(B.c.Y(B.a.F(p,23),null)).gG(),o=o.gn(o),n=t.j;o.k();){m=o.gl()
r.j(0,A.d(m.a),A.Y(n.a(m.b),!0,s))}return r}}return A.m(t.N,t.a)},
vs(a,b){var s=A.h4(a),r=s.h(0,b?"frontTargets":"backTargets"),q=A.cI(a),p=A.z(q),o=p.i("v<1>"),n=new A.v(q,p.i("o(1)").a(new A.ls(s)),o)
if(r!=null){q=J.bs(r,n.gam(n))
q=A.q(q,q.$ti.i("h.E"))
return q}q=s.h(0,b?"front":"back")
if(J.c3(q==null?A.c([],t.s):q))q=A.c([],t.s)
else q=A.q(n,o.i("h.E"))
return q},
p0(a,a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="proxy-groups",c=A.cI(a),b=a1.h(0,"front")
if(b==null)b=A.c([],t.s)
s=B.b.gam(c)
b=J.bs(b,s)
r=A.q(b,b.$ti.i("h.E"))
b=a1.h(0,"back")
b=J.bs(b==null?A.c([],t.s):b,s)
q=A.q(b,b.$ti.i("h.E"))
b=A.z(c)
s=b.i("v<1>")
p=A.q(new A.v(c,b.i("o(1)").a(new A.j7(r,q)),s),s.i("h.E"))
if(p.length===0)throw A.a(B.cB)
o=A.dq(a0)
n=A.b6(a0)
m=t.S.a(A.y(a))
l=A.N(a)
b=t.j
k=b.a(m.h(0,"proxies"))
for(s=J.C(k),j=0;j<s.gm(k);++j)if(o.A(J.f(s.h(k,j),"name"))&&s.h(k,j).A("dialer-proxy"))l.C(0,["proxies",j,"dialer-proxy"])
if(m.gH().p(0,d)){s=[]
for(b=J.r(b.a(m.h(0,d)));b.k();){i=b.gl()
if(!n.A(J.f(i,"name")))s.push(i)}l.E(["proxy-groups"],s)}b=t.s
h=new A.v(A.c(l.b.split("\n"),b),t.Q.a(new A.j8()),t.U).M(0,"\n")
if(r.length!==0){for(g=1;g<r.length;++g){s=r[g]
f=r[g-1]
h=A.nu(h,A.c([s],b),A.c([f],b),"",!0)}s=a1.h(0,"frontTargets")
if(s==null)s=p
s=J.bs(s,B.b.gam(p))
e=A.q(s,s.$ti.i("h.E"))
if(e.length!==0)h=A.nu(h,e,A.c([B.b.gO(r)],b),a2,!0)}if(q.length!==0){b=a1.h(0,"backTargets")
if(b==null)b=p
b=J.bs(b,B.b.gam(p))
e=A.q(b,b.$ti.i("h.E"))
if(e.length!==0)h=A.nu(h,e,q,a2,!1)}return"# Mclash global-chain: "+B.c.S(a1,null)+"\n"+h},
pt(a){var s=t.N,r=new A.jx(A.ac(s),A.ac(s),a)
for(s=new A.an(a,a.r,a.e,A.l(a).i("an<1>"));s.k();)r.$1(s.d)},
jz(a,b,c){var s=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.jA()),t.U).M(0,"\n"),r=b.a===0?"":"# Mclash node-chains: "+B.c.S(b,null)+"\n"
return r+(c.a===0?"":"# Mclash chain-groups: "+B.c.S(c,null)+"\n")+s},
jO(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5="name",a6="dialer-proxy",a7=t.s
if(B.b.N(A.c(a9.split("\n"),a7),new A.jP()))return A.n_(a8,a9,A.dp(a9))
s=A.h4(a9)
if(s.a!==0)return A.p0(a8,a9,s,"")
r=A.dq(a9)
q=A.b6(a9)
p=t.S.a(A.y(a8))
o=t.g
n=o.a(p.h(0,"proxies"))
if(n==null)n=[]
m=t.N
l=J.a0(n)
k=l.aj(n,new A.jQ(),m).ba(0)
j=[]
i=o.a(p.h(0,"proxy-groups"))
i=J.r(i==null?[]:i)
while(i.k()){h=i.gl()
if(!q.A(J.f(h,a5)))j.push(h)}for(i=new A.U(q,A.l(q).i("U<1,2>")).gn(0),g=t.K;i.k();){f=i.d
e=f.a
d=f.b
c=J.a0(d)
if(!c.aY(d,k.gam(k)).gn(0).k())d=A.c(["DIRECT"],a7)
else{d=c.aY(d,k.gam(k))
d=A.q(d,d.$ti.i("h.E"))}j.push(A.V(["name",e,"type","select","proxies",d],m,g))}i=A.z(j)
b=new A.W(j,i.i("@(1)").a(new A.jR()),i.i("W<1,@>")).ba(0)
i=A.m(m,t.a)
for(g=l.gn(n);g.k();){a=g.gl()
e=J.C(a)
if(typeof e.h(a,a6)=="string")i.j(0,A.d(e.h(a,a5)),A.c([A.d(e.h(a,a6))],a7))}for(g=j.length,a0=0;a0<j.length;j.length===g||(0,A.D)(j),++a0){h=j[a0]
e=J.C(h)
d=A.d(e.h(h,a5))
e=o.a(e.h(h,"proxies"))
i.j(0,d,A.Y(e==null?[]:e,!0,m))}a1=A.N(a8)
if(q.a!==0)a1.E(["proxy-groups"],j)
for(a2=0;a2<l.gm(n);++a2){a3=A.d(J.f(l.h(n,a2),a5))
a4=r.h(0,a3)
if(a4!=null)o=k.p(0,a4)||b.p(0,a4)
else o=!1
if(o){i.j(0,a3,A.c([a4],a7))
a1.E(["proxies",a2,"dialer-proxy"],a4)}}A.pt(i)
return A.jz(a1.b,r,q)},
nu(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h=A.cI(a),g=A.aM(b,A.z(b).c),f=A.aM(c,A.z(c).c)
if(g.a===0||f.a===0)throw A.a(B.bS)
s=g.hF(f)
if(s.ga5(s))throw A.a(B.c5)
s=t.N
r=A.q(g,s)
B.b.R(r,f)
if(!B.b.b0(r,B.b.gam(h)))throw A.a(B.ar)
q=e?g:f
r=e?f:g
p=A.q(r,A.l(r).c)
o=A.dq(a)
n=A.b6(a)
m=B.b.gU(p)
if(p.length>1){l=t.S.a(A.y(a))
s=A.d_(h,s)
r=t.g.a(l.h(0,"proxy-groups"))
r=J.r(r==null?[]:r)
while(r.k())s.q(0,A.d(J.f(r.gl(),"name")))
k=(e?"\ud83d\udd17 Proxy chain":"\ud83d\udd17 Back-chain entry")+d
for(r=k+" (",m=k,j=2;s.p(0,m);){m=r+j+")";++j}n.j(0,m,p)}for(s=A.fK(q,q.r,A.l(q).c),r=s.$ti.c;s.k();){i=s.d
o.j(0,i==null?r.a(i):i,m)}return A.jO(a,A.jz("",o,n))},
h8(a){var s,r,q,p,o="dialer-proxy",n=t.S.a(A.y(a)),m=t.N,l=A.m(m,t.a),k=t.g,j=k.a(n.h(0,"proxies"))
j=J.r(j==null?[]:j)
s=t.s
while(j.k()){r=j.gl()
q=J.C(r)
if(typeof q.h(r,o)=="string")l.j(0,A.d(q.h(r,"name")),A.c([A.d(q.h(r,o))],s))}j=k.a(n.h(0,"proxy-groups"))
j=J.r(j==null?[]:j)
while(j.k()){p=j.gl()
s=J.C(p)
q=A.d(s.h(p,"name"))
s=k.a(s.h(p,"proxies"))
l.j(0,q,A.Y(s==null?[]:s,!0,m))}A.pt(l)},
vv(a,b){var s,r,q,p,o,n,m=t.s
if(B.b.N(A.c(a.split("\n"),m),new A.lz())){s=A.dp(a)
for(m=new A.aG(s,s.r,s.e,A.l(s).i("aG<2>"));m.k();)for(r=m.d.gac(),r=r.gn(r);r.k();)J.he(r.gl(),new A.lA(b))
return A.n_(a,a,s)}q=A.dq(a)
q.az(0,new A.lB(b))
p=A.b6(a)
for(r=new A.aG(p,p.r,p.e,A.l(p).i("aG<2>"));r.k();)J.he(r.d,new A.lC(b))
o=A.h4(a)
for(r=new A.aG(o,o.r,o.e,A.l(o).i("aG<2>"));r.k();)J.he(r.d,new A.lD(b))
o.az(0,new A.lE())
if(!B.b.N(A.cI(a),new A.lF(o)))o.bJ(0)
n=A.jz(new A.v(A.c(a.split("\n"),m),t.Q.a(new A.lG()),t.U).M(0,"\n"),q,p)
return o.a===0?n:"# Mclash global-chain: "+B.c.S(o,null)+"\n"+n},
dp(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.s,d=new A.v(A.c(a.split("\n"),e),t.Q.a(new A.lr()),t.U)
if(!d.gL(0)){e=t.f
s=t.N
r=A.m(s,t.W)
for(q=e.a(B.c.Y(B.a.F(d.gU(0),25),null)).gG(),q=q.gn(q),p=t.j,o=t.a;q.k();){n=q.gl()
m=A.d(n.a)
l=A.m(s,o)
for(n=e.a(n.b).gG(),n=n.gn(n);n.k();){k=n.gl()
l.j(0,A.d(k.a),A.Y(p.a(k.b),!0,s))}r.j(0,m,l)}return r}j=A.h4(a)
s=t.N
i=A.m(s,t.W)
for(r=[!0,!1],q=t.a,h=0;h<2;++h){g=r[h]
f=g?"front":"back"
p=j.h(0,f)
if(J.cJ(p==null?A.c([],e):p)){p=i.a
o=j.h(0,f)
o.toString
o=A.q(o,s)
i.j(0,""+(p+1),A.V([f,o,f+"Targets",A.vs(a,g)],s,q))}}return i},
vi(a){var s=A.dp(a),r=A.l(s).i("X<1>"),q=t.p
return""+(A.hV(new A.X(s,r),r.i("i(h.E)").a(A.ut()),r.i("h.E"),q).bp(0,0,new A.l0(),q)+1)},
vE(a,b,c,d,e){var s,r,q,p,o,n=B.b.gam(A.cI(a))
if(!B.b.b0(c,n)||!B.b.b0(e,n))throw A.a(B.ar)
if(c.length!==0&&e.length===0)throw A.a(B.d3)
if(B.b.N(e,B.b.gam(c)))throw A.a(B.bc)
s=A.dp(a)
n=A.l(s).i("U<1,2>")
r=n.i("v<h.E>")
q=r.i("ba<h.E,e>")
p=A.d_(new A.ba(new A.v(new A.U(s,n),n.i("o(h.E)").a(new A.m_(b)),r),r.i("h<e>(h.E)").a(new A.m0(d)),q),q.i("h.E"))
if(B.b.N(c,p.gam(p)))throw A.a(B.cK)
o=d?"front":"back"
if(c.length===0)s.C(0,b)
else{n=t.N
r=A.q(c,n)
q=A.aM(e,A.z(e).c)
q=A.q(q,A.l(q).c)
s.j(0,b,A.V([o,r,o+"Targets",q],n,t.a))}return A.n_(a,a,s)},
n_(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="proxy-groups",b0=t.S.a(A.y(b2)),b1=t.g.a(b0.h(0,"proxies"))
if(b1==null)b1=[]
s=t.N
r=J.a0(b1)
q=r.aj(b1,new A.j9(),s).ba(0)
p=A.dq(b3)
o=A.b6(b3)
n=A.N(b2)
for(m=0;m<r.gm(b1);++m)if(p.A(J.f(r.h(b1,m),"name"))&&r.h(b1,m).A("dialer-proxy"))n.C(0,["proxies",m,"dialer-proxy"])
if(b0.gH().p(0,a9)){r=[]
for(l=J.r(t.j.a(b0.h(0,a9)));l.k();){k=l.gl()
if(!o.A(J.f(k,"name")))r.push(k)}n.E(["proxy-groups"],r)}r=t.s
j=new A.v(A.c(n.b.split("\n"),r),t.Q.a(new A.ja()),t.U).M(0,"\n")
i=A.m(s,t.W)
for(l=new A.U(b4,A.l(b4).i("U<1,2>")).gn(0),h=t.a;l.k();){g=l.d
f=A.m(s,h)
for(e=g.b.gG(),e=e.gn(e);e.k();){d=e.gl()
c=d.a
d=J.bs(d.b,q.gam(q))
d=A.q(d,d.$ti.i("h.E"))
f.j(0,c,d)}e=f.h(0,"front")
if(!J.cJ(e==null?A.c([],r):e)){e=f.h(0,"back")
e=J.cJ(e==null?A.c([],r):e)}else e=!0
if(e)i.j(0,g.a,f)}l=i.$ti
f=l.i("aH<2>")
e=f.i("ba<h.E,e>")
b=A.d_(new A.ba(new A.aH(i,f),f.i("h<e>(h.E)").a(new A.jb()),e),e.i("h.E"))
a=A.m(s,s)
a0=A.m(s,h)
a1=A.m(s,t.H)
for(l=new A.U(i,l.i("U<1,2>")).gn(0);l.k();){g=l.d
f=A.m(s,h)
for(e=g.b.gG(),e=e.gn(e);e.k();){d=e.gl()
c=d.a
a2=B.a.aC(c,"Targets")
d=d.b
if(a2){d=J.bs(d,new A.jc(b))
d=A.q(d,d.$ti.i("h.E"))}f.j(0,c,d)}e=g.a
i.j(0,e,f)
a3=A.p0(j,j,f," (chain "+e+")")
a4=A.b6(a3)
a5=A.dq(a3)
a0.R(0,a4)
for(f=new A.bz(a5,a5.r,a5.e,A.l(a5).i("bz<1,2>"));f.k();){a6=f.d
d=a6.a
if(a.A(d)&&a.h(0,d)!==a6.b)throw A.a(A.B("Node "+d+" connects to different entries in multiple chains; adjust the selection",a8,a8))
a.j(0,d,a6.b)}a1.j(0,e,a5)}a7=A.jO(j,A.jz("",a,a0))
s=B.c.S(i,a8)
r=A.c([],r)
for(l=new A.U(a1,a1.$ti.i("U<1,2>")).gn(0);l.k();){g=l.d
h=g.a
f=i.h(0,h).A("back")?"# Mclash back-chain ":"# Mclash chain "
r.push(f+h+": "+B.c.S(g.b,a8)+"\n")}return"# Mclash chain-settings: "+s+"\n"+B.b.dc(r)+a7},
pU(a){var s,r,q
for(s=["# Mclash chain ","# Mclash front-chain ","# Mclash back-chain ","# Mclash node-chain "],r=0;r<4;++r){q=s[r]
if(B.a.v(a,q))return q}return null},
vx(a,b){var s=new A.lK(b)
return new A.W(A.c(a.split("\n"),t.s),t.k.a(new A.lJ(new A.lL(s),a,new A.lM(s))),t.e).M(0,"\n")},
lZ:function lZ(){},
ls:function ls(a){this.a=a},
j7:function j7(a,b){this.a=a
this.b=b},
j8:function j8(){},
jx:function jx(a,b,c){this.a=a
this.b=b
this.c=c},
jA:function jA(){},
jP:function jP(){},
jQ:function jQ(){},
jR:function jR(){},
lz:function lz(){},
lA:function lA(a){this.a=a},
lB:function lB(a){this.a=a},
lC:function lC(a){this.a=a},
lD:function lD(a){this.a=a},
lE:function lE(){},
lF:function lF(a){this.a=a},
lG:function lG(){},
lr:function lr(){},
l0:function l0(){},
m_:function m_(a){this.a=a},
m0:function m0(a){this.a=a},
j9:function j9(){},
ja:function ja(){},
jb:function jb(){},
jc:function jc(a){this.a=a},
lK:function lK(a){this.a=a},
lL:function lL(a){this.a=a},
lM:function lM(a){this.a=a},
lJ:function lJ(a,b,c){this.a=a
this.b=b
this.c=c},
pw(a){var s,r,q,p,o,n,m,l=A.y(a),k=t.f,j=k.b(l)?l.h(0,"rule-providers"):null
if(j==null)return A.m(t.N,t.P)
if(!k.b(j))throw A.a(B.cu)
s=new A.jZ()
r=t.N
q=A.m(r,t.P)
for(p=j.gG(),p=p.gn(p),o=t.z;p.k();){n=p.gl()
m=n.a
if(typeof m!="string"||!k.b(n.b))throw A.a(B.bb)
q.j(0,m,A.ai(k.a(s.$1(n.b)),r,o))}return q},
vT(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1={}
a1.a=a3
a3=a1.a=B.a.J(a3)
if(a3.length!==0){s=A.H("[,()\\r\\n]",!0)
s=s.b.test(a3)}else s=!0
if(s)throw A.a(B.cw)
r=A.pw(a2)
s=a5==null
q=!s
if(q&&!r.A(a5))throw A.a(B.cd)
if(a3!==a5&&r.A(a3))throw A.a(B.cP)
p=a4.h(0,"type")
o=a4.h(0,"behavior")
n=a4.h(0,"format")
if(n==null)n="yaml"
m=t.s
if(!B.b.p(A.c(["http","file","inline"],m),p)||!B.b.p(A.c(["domain","ipcidr","classical"],m),o)||!B.b.p(A.c(["yaml","text","mrs"],m),n))throw A.a(B.b7)
if(J.j(n,"mrs"))l=J.j(o,"classical")||J.j(p,"inline")
else l=!1
if(l)throw A.a(B.cT)
l=J.bq(p)
if(l.a9(p,"http")){k=a4.h(0,"url")
j=A.rq(A.n(k==null?"":k))
if(j==null||!B.b.p(A.c(["http","https"],m),j.gar())||j.gaS().length===0)throw A.a(B.bV)
i=a4.h(0,"interval")
if(i!=null)k=!A.b4(i)||i<0
else k=!1
if(k)throw A.a(B.cR)}k=a4.h(0,"path")
h=B.a.J(A.n(k==null?"":k))
if(l.a9(p,"file")&&h.length===0)throw A.a(B.bk)
if(h.length!==0&&new A.U(r,A.l(r).i("U<1,2>")).N(0,new A.mb(a5,h)))throw A.a(B.ap)
if(l.a9(p,"inline")){g=a4.h(0,"payload")
if(t.j.b(g)){l=J.C(g)
l=l.gL(g)||l.N(g,new A.mc())}else l=!0
if(l)throw A.a(B.bZ)}f=A.m(t.N,t.z)
for(l=new A.U(r,A.l(r).i("U<1,2>")).gn(0);l.k();){e=l.d
k=e.a
d=k===a5
if(d)k=a1.a
f.j(0,k,d?a4:e.b)}if(s)f.j(0,a1.a,a4)
c=A.N(a2)
c.E(["rule-providers"],f)
if(q&&a5!==a1.a){s=t.f
b=s.a(A.y(a2))
a=new A.md(a1,a5)
q=t.j
if(q.b(b.h(0,"rules"))){l=A.c([],m)
for(k=J.r(t.R.a(b.h(0,"rules")));k.k();)l.push(a.$1(A.d(k.gl())))
c.E(["rules"],l)}a0=b.h(0,"sub-rules")
if(s.b(a0))for(s=a0.gG(),s=s.gn(s);s.k();){l=s.gl()
k=l.a
d=A.c([],m)
for(l=J.r(q.a(l.b));l.k();)d.push(a.$1(A.d(l.gl())))
c.E(["sub-rules",k],d)}}return c.b},
jZ:function jZ(){},
mb:function mb(a,b){this.a=a
this.b=b},
mc:function mc(){},
md:function md(a,b){this.a=a
this.b=b},
bP(a){var s,r,q,p,o,n,m,l,k="providers",j=A.jE(a),i=t.z,h=A.m(i,i)
for(s=a.split("\n"),r=s.length,q=t.f,p=0;p<r;++p){o=s[p]
if(B.a.v(o,"# Mclash rule-state: "))h=q.a(B.c.Y(B.a.F(o,21),null))}s=h.h(0,"rules")
if(s==null)s=[]
n=A.Y(t.R.a(s),!0,q)
s=[]
for(r=n.length,p=0;p<n.length;n.length===r||(0,A.D)(n),++p){m=n[p]
if(!J.j(m.h(0,"enabled"),!1))s.push(m.h(0,"text"))}if(B.c.S(s,null)!==B.c.S(j,null)){s=A.c([],t.d)
for(r=n.length,p=0;p<n.length;n.length===r||(0,A.D)(n),++p){m=n[p]
if(J.j(m.h(0,"enabled"),!1))s.push(m)}s=A.q(s,q)
for(r=j.length,q=t.N,l=t.K,p=0;p<j.length;j.length===r||(0,A.D)(j),++p)s.push(A.V(["text",j[p],"enabled",!0],q,l))
r=h.h(0,k)
return A.V(["rules",s,"providers",r==null?A.m(i,i):r],i,i)}s=h.h(0,k)
return A.V(["rules",n,"providers",s==null?A.m(i,i):s],i,i)},
ex(a){var s=t.f,r=t.z,q=A.a7(s.a(A.bP(a).h(0,"providers")),r,r),p=s.a(A.y(a)).h(0,"rule-providers")
q.R(0,s.a(B.c.Y(B.c.S(p==null?A.m(r,r):p,null),null)))
return q},
nw(a,b){return"# Mclash rule-state: "+B.c.S(b,null)+"\n"+new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.m3()),t.U).M(0,"\n")},
pO(a){var s=a.h(0,"fake-ip-filter-mode")
return B.a.J(A.n(s==null?"":s)).toLowerCase()==="rule"},
pC(a){var s=$.nH()
if(!s.b.test(a))return B.x
s=t.U
s=A.q(new A.v(A.c(B.a.F(a,9).split(","),t.s),t.Q.a(new A.k9()),s),s.i("h.E"))
return s},
pY(a,b,c){var s,r,q,p,o=$.nH()
if(!o.b.test(a))return a
s=B.a.u(a,0,9)
r=A.c(B.a.F(a,9).split(","),t.s)
for(q=!1,p=0;p<r.length;++p)if(r[p]===b){B.b.j(r,p,c)
q=!0}return q?s+B.b.M(r,","):a},
ne(a){var s,r,q,p,o,n,m=A.ac(t.N),l=t.f
if(!l.b(a))return m
for(s=0;s<2;++s){r=a.h(0,B.ax[s])
if(l.b(r))for(q=r.gH(),q=q.gn(q);q.k();)m.R(0,A.pC(A.n(q.gl())))}p=a.h(0,"fake-ip-filter")
if(t.j.b(p)){o=A.pO(a)
for(l=J.r(p),q=t.s;l.k();){n=l.gl()
if(typeof n=="string")m.R(0,o?A.lT(A.c([n],q)):A.pC(n))}}return m},
jM(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="mclash-disabled",a1=new A.jN(),a2=A.z(a4)
if(new A.v(a4,a2.i("o(1)").a(a1),a2.i("v<1>")).gm(0)!==1)throw A.a(B.cE)
a2=A.c([],t.d)
for(s=a4.length,r=0;q=a4.length,r<q;a4.length===s||(0,A.D)(a4),++r){p=a4[r]
if(!a1.$1(p))a2.push(p)}for(s=t.z,r=0;r<a4.length;a4.length===q||(0,A.D)(a4),++r){p=a4[r]
if(a1.$1(p)){o=A.bU(a,a,s,s)
o.R(0,p)
o.j(0,"enabled",!0)
a2.push(o)}}n=a5==null?A.ex(a3):a5
q=A.c([],t.s)
for(o=a2.length,r=0;r<a2.length;a2.length===o||(0,A.D)(a2),++r){p=a2[r]
if(!J.j(p.h(0,"enabled"),!1))q.push(A.d(p.h(0,"text")))}o=t.N
m=A.d_(A.lT(q),o)
l=t.f
k=l.a(A.y(a3))
j=k.h(0,"sub-rules")
if(l.b(j))for(i=j.gac(),i=i.gn(i),h=t.j;i.k();){g=i.gl()
if(h.b(g))m.R(0,A.lT(J.cK(g,o)))}m.R(0,A.ne(k.h(0,"dns")))
for(i=A.fK(m,m.r,A.l(m).c),h=i.$ti.c;i.k();){f=i.d
if(f==null)f=h.a(f)
if(!n.A(f))throw A.a(A.B("Missing rule provider: "+f,a,a))}e=A.m(o,s)
d=A.m(o,s)
for(i=n.gG(),i=i.gn(i);i.k();){h=i.gl()
c=A.ai(l.a(h.b),o,s)
h=h.a
if(m.p(0,h))c.C(0,a0)
if(J.j(c.h(0,a0),!0))d.j(0,A.n(h),c)
else e.j(0,A.n(h),c)}b=A.N(a3)
b.E(["rule-providers"],e)
return A.nw(A.q2(b.b,q),A.V(["rules",a2,"providers",d],s,s))},
m3:function m3(){},
k9:function k9(){},
jN:function jN(){},
p6(a){var s,r
try{s=B.e.d_(B.z.an(B.r.b9(a)))
return s}catch(r){throw A.a(B.ch)}},
pq(a,b,c,d){var s,r,q,p,o="skip-cert-verify",n="client-fingerprint",m=t.s,l=b.a7(0,A.c(["sni","peer","serverName","servername"],m))
if(l.length!==0)a.j(0,c,l)
s=b.ek(A.c(["insecure","allowInsecure",o],m))
if(s!=null)a.j(0,o,s)
r=b.a7(0,A.c(["alpn"],m))
if(r.length!==0){q=t.e
q=new A.W(A.c(r.split(","),m),t.k.a(new A.js()),q).bW(0,q.i("o(F.E)").a(new A.jt()))
q=A.q(q,q.$ti.i("h.E"))
a.j(0,"alpn",q)}if(d){p=b.a7(0,A.c(["fp",n],m))
if(p.length!==0)a.j(0,n,p)}},
u2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f="path",e=t.s,d=b.aX(0,A.c(["type","network"],e),"tcp")
if(d.length===0)d="tcp"
s=b.aX(0,A.c(["headerType"],e),"none")
if(d==="tcp"&&s==="http"&&J.j(a.h(0,"type"),"vless"))d="http"
else if(s.length!==0&&s!=="none")throw A.a(B.bs)
if(!B.b.p(J.j(a.h(0,"type"),"vless")?A.c(["tcp","ws","http","h2","grpc","xhttp"],e):A.c(["tcp","ws","grpc"],e),d))throw A.a(B.bR)
a.j(0,"network",d)
if(d==="tcp")return
if(d==="grpc"){r=b.a7(0,A.c(["serviceName","service-name","path"],e))
q=b.aX(0,A.c(["mode"],e),"gun")
if(q!=="gun"&&q.length!==0)throw A.a(B.bt)
e=t.N
a.j(0,"grpc-opts",A.V(["grpc-service-name",r],e,e))
return}p=b.aX(0,A.c(["path"],e),"/")
o=b.a7(0,A.c(["host"],e))
if(d==="xhttp"){q=b.aX(0,A.c(["mode"],e),"auto")
if(!B.b.p(A.c(["auto","stream-one","stream-up","packet-up"],e),q))throw A.a(B.cX)
e=t.N
e=A.m(e,e)
e.j(0,f,p)
e.j(0,"mode",q)
if(o.length!==0)e.j(0,"host",o)
a.j(0,"xhttp-opts",e)}else if(d==="ws"){n=t.N
m=A.m(n,t.z)
m.j(0,f,p)
if(o.length!==0)m.j(0,"headers",A.V(["Host",o],n,n))
l=b.a7(0,A.c(["ed"],e))
if(l.length!==0){k=A.aO(l,null)
if(k==null||k<0)throw A.a(B.cF)
m.j(0,"max-early-data",k)}j=b.a7(0,A.c(["eh"],e))
if(j.length!==0)m.j(0,"early-data-header-name",j)
a.j(0,"ws-opts",m)}else{n=t.U
i=A.q(new A.v(A.c(o.split(","),e),t.Q.a(new A.ju()),n),n.i("h.E"))
n=d==="h2"
m=n?"h2-opts":"http-opts"
h=t.N
g=t.K
if(n){e=A.m(h,g)
e.j(0,f,p)
if(i.length!==0)e.j(0,"host",i)}else{n=A.m(h,g)
n.j(0,"method","GET")
n.j(0,f,A.c(p.split(","),e))
if(i.length!==0)n.j(0,"headers",A.V(["Host",i],h,t.a))
e=n}a.j(0,m,e)}},
tS(a,b){var s,r,q,p,o=t.s,n=b.a7(0,A.c(["pbk","public-key"],o))
if(n.length===0)A.K(A.B("Node is missing Reality public key",null,null))
s=n
try{if(B.z.an(B.r.b9(s)).length!==32)throw A.a(B.bu)}catch(r){throw A.a(B.cC)}q=b.a7(0,A.c(["sid","short-id"],o))
p=A.H("^[0-9a-fA-F]{0,16}$",!0)
if(!p.b.test(q)||(q.length&1)===1)throw A.a(B.bT)
b.a7(0,A.c(["spx"],o))
o=t.o.i("aK.S").a(B.z.an(B.r.b9(s)))
o=B.J.gbn().an(o)
p=t.N
a.j(0,"reality-opts",A.V(["public-key",A.S(o,"=",""),"short-id",q],p,p))},
tZ(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="mode"
if(b.length===0)return
s=t.s
r=A.c(b.split(";"),s)
q=B.b.bt(r,0)
p=t.N
o=A.m(p,p)
for(n=t.Q.a(new A.jr()),m=B.b.gn(r),n=new A.bI(m,n,t.fj);n.k();){l=m.gl()
k=B.a.ae(l,"=")
j=k<0
i=j?l:B.a.u(l,0,k)
if(o.A(i))throw A.a(B.bC)
o.j(0,i,j?"true":B.a.F(l,k+1))}h=A.m(p,t.z)
if(B.b.p(A.c(["obfs-local","simple-obfs","obfs"],s),q)){p=o.C(0,"obfs")
g=p==null?o.C(0,d):p
if(g==null)g=""
if(!B.b.p(A.c(["http","tls"],s),g))throw A.a(B.cn)
h.j(0,d,g)
f=o.C(0,"obfs-host")
if(f==null)f=o.C(0,"host")
if(f!=null)h.j(0,"host",f)
a.j(0,"plugin","obfs")}else if(q==="v2ray-plugin"){g=o.C(0,d)
if(g==null)g="websocket"
if(g!=="websocket")throw A.a(B.cs)
h.j(0,d,g)
for(p=["host","path"],e=0;e<2;++e){l=p[e]
b=o.C(0,l)
if(b!=null)h.j(0,l,b)}for(p=["tls","mux"],e=0;e<2;++e){l=p[e]
b=o.C(0,l)
if(b==null)continue
if(!B.b.p(A.c(["true","false","1","0"],s),b))throw A.a(B.be)
h.j(0,l,b==="true"||b==="1")}a.j(0,"plugin",q)}else throw A.a(B.d0)
if(o.a!==0)throw A.a(B.cq)
a.j(0,"plugin-opts",h)},
vp(a){var s,r,q
try{r=A.tQ(a)
return r}catch(q){r=A.br(q)
if(t._.b(r)){s=r
throw A.a(A.B(s.geq(),null,null))}else throw A.a(B.L)}},
tQ(d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=null,c3="password",c4="tls",c5="udp",c6="^[0-9a-fA-F]{8}(-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$",c7="congestion-controller",c8="Node is missing Password",c9=d1.length,d0=!0
if(c9!==0)if(c9<=1048576){c9=A.H("\\s|%(?![0-9a-fA-F]{2})",!0)
c9=c9.b.test(d1)}else c9=d0
else c9=d0
if(c9)throw A.a(B.bX)
s=d1
if(J.dw(s,"ss://")){q=J.qF(s,A.H("[?#]",!0),5)
c9=q<0
p=c9?J.bR(s,5):J.nO(s,5,q)
if(!B.a.p(p,"@")){o=A.p6(p)
n=B.a.bh(o,"@")
if(n<0)throw A.a(B.cg)
d0=t.o.i("aK.S").a(B.t.an(B.a.u(o,0,n)))
m=B.J.gbn().an(d0)
d0=B.a.F(o,n)
c9=c9?"":J.bR(s,q)
s="ss://"+m+d0+c9}}l=J.qE(s,"://")
if(l<0)throw A.a(B.L)
k=B.b.gU(B.a.bl(J.bR(s,l+3),A.H("[/?#]",!0)))
j=B.a.F(k,B.a.bh(k,"@")+1)
i=B.a.v(j,"[")?B.a.ae(j,"]")+1:B.a.bh(j,":")
if(i>=0&&i<j.length&&j[i]===":"){h=B.a.F(j,i+1)
g=A.aO(h,c2)
c9=A.H("^\\d+$",!0)
if(!c9.b.test(h)||g==null||g<1||g>65535)throw A.a(B.K)}else g=c2
r=null
try{r=A.fr(s,0,c2)
c9=r.gaM()
A.av(c9,0,c9.length,B.e,!1)
c9=r.gbe()
A.av(c9,0,c9.length,B.e,!1)}catch(f){throw A.a(B.L)}if(!B.b.p(B.db,r.gar()))throw A.a(B.br)
if(r.gaS().length!==0)c9=r.gaE().length!==0&&r.gaE()!=="/"
else c9=!0
if(c9)throw A.a(B.ci)
e=r.gar()
A:{if("hy2"===e){c9="hysteria2"
break A}if("socks"===e){c9="socks5"
break A}if("https"===e){c9="http"
break A}c9=e
break A}d0=c9==="ss"
if(d0&&g==null)throw A.a(B.bN)
if(g==null)if(c9==="socks5")d=1080
else{c=e==="http"?80:443
d=c}else d=g
if(d<1||d>65535)throw A.a(B.K)
c=t.N
b=new A.iN(A.a7(r.gew(),c,c))
a=r.gex().gac()
if(a.N(a,new A.jm()))throw A.a(B.cr)
if(r.gbe().length===0)a=e.toUpperCase()+" "+r.gaS()+":"+d
else{a=r.gbe()
a=A.av(a,0,a.length,B.e,!1)}a0=A.V(["name",a,"type",c9,"server",r.gaS(),"port",d],c,t.z)
c=r.gaM()
a1=A.av(c,0,c.length,B.e,!1)
if(c9==="http"||c9==="socks5"){a2=B.a.ae(r.gaM(),":")
if(a1.length!==0){d0=a2<0?r.gaM():B.a.u(r.gaM(),0,a2)
a0.j(0,"username",A.av(d0,0,d0.length,B.e,!1))
if(a2>=0){d0=B.a.F(r.gaM(),a2+1)
a0.j(0,c3,A.av(d0,0,d0.length,B.e,!1))}}if(e==="https")a0.j(0,c4,!0)
if(c9==="socks5")a0.j(0,c5,!0)
if(r.gbL())throw A.a(B.b8)}else if(d0){m=B.a.p(r.gaM(),":")?a1:A.p6(a1)
a3=B.a.ae(m,":")
if(a3<=0)throw A.a(B.bn)
a4=B.a.u(m,0,a3)
if(!B.f8.p(0,a4))throw A.a(B.bd)
a0.j(0,"cipher",a4)
c9=B.a.F(m,a3+1)
if(c9.length===0)A.K(A.B(c8,c2,c2))
a0.j(0,c3,c9)
a0.j(0,c5,!0)
A.tZ(a0,b.a7(0,A.c(["plugin"],t.s)))}else{d0=c9==="vless"
if(d0||c9==="trojan"){a0.j(0,c5,!0)
c=d0?"uuid":c3
if(d0){a=A.H(c6,!0)
if(!a.b.test(a1))A.K(B.al)}else if(a1.length===0)A.K(A.B(c8,c2,c2))
a0.j(0,c,a1)
c=t.s
a=A.c(["security"],c)
a5=b.aX(0,a,d0?"none":c4)
if(B.b.p(A.c(["none","tls","reality"],c),a5))c9=c9==="trojan"&&a5==="none"
else c9=!0
if(c9)throw A.a(B.c6)
if(d0){a6=b.aX(0,A.c(["encryption"],c),"none")
if(a6!=="none"&&a6.length!==0)throw A.a(B.d1)
a0.j(0,c4,a5!=="none")}c9=a5!=="none"
if(c9)A.pq(a0,b,d0?"servername":"sni",!0)
if(a5==="reality")A.tS(a0,b)
A.u2(a0,b)
if(d0){a7=b.a7(0,A.c(["flow"],c))
if(a7.length!==0){if(a7!=="xtls-rprx-vision"||!c9||!J.j(a0.h(0,"network"),"tcp"))throw A.a(B.cG)
a0.j(0,"flow",a7)}a8=b.a7(0,A.c(["packetEncoding","packet-encoding"],c))
if(a8.length!==0){if(!B.b.p(A.c(["xudp","packetaddr"],c),a8))throw A.a(B.c0)
a0.j(0,"packet-encoding",a8)}}}else{a0.j(0,c5,!0)
d0=c9==="anytls"
if(d0){c=t.s
if(b.aX(0,A.c(["security"],c),c4)!=="tls"||b.aX(0,A.c(["type","network"],c),"tcp")!=="tcp")throw A.a(B.cW)}A.pq(a0,b,"sni",d0)
if(c9==="tuic"){a3=B.a.ae(r.gaM(),":")
if(a3<0)throw A.a(B.cA)
c9=B.a.u(r.gaM(),0,a3)
c9=A.av(c9,0,c9.length,B.e,!1)
d0=A.H(c6,!0)
if(!d0.b.test(c9))A.K(B.al)
a0.j(0,"uuid",c9)
c9=B.a.F(r.gaM(),a3+1)
c9=A.av(c9,0,c9.length,B.e,!1)
if(c9.length===0)A.K(A.B(c8,c2,c2))
a0.j(0,c3,c9)
c9=t.s
a9=b.a7(0,A.c(["congestion_control",c7],c9))
if(a9.length!==0){if(!B.b.p(A.c(["bbr","cubic","new_reno"],c9),a9))throw A.a(B.bJ)
a0.j(0,c7,a9)}b0=b.a7(0,A.c(["udp_relay_mode","udp-relay-mode"],c9))
if(b0.length!==0){if(!B.b.p(A.c(["native","quic"],c9),b0))throw A.a(B.co)
a0.j(0,"udp-relay-mode",b0)}for(c9=[A.c(["disable_sni","disable-sni"],c9),A.c(["reduce_rtt","reduce-rtt"],c9)],b1=0;b1<2;++b1){b2=c9[b1]
s=b.ek(b2)
if(s!=null)a0.j(0,B.b.gO(b2),s)}}else{if(a1.length===0)A.K(A.B(c8,c2,c2))
a0.j(0,c3,a1)
if(c9==="hysteria2"){for(c9=["up","down"],d0=t.s,b1=0;b1<2;++b1){b3=c9[b1]
s=b.a7(0,A.c([b3],d0))
if(s.length!==0){c=A.H("^\\d+(\\.\\d+)?(\\s*[KMG]?bps)?$",!1)
if(!c.b.test(s))throw A.a(B.c1)
a0.j(0,b3,s)}}b4=b.a7(0,A.c(["mport","ports"],d0))
if(b4.length!==0){for(c9=b4.split(","),c=c9.length,a=t.bR,b5=t.aC,b6=b5.i("F.E"),b1=0;b1<c;++b1){b7=A.q(new A.W(A.c(c9[b1].split("-"),d0),a.a(A.uu()),b5),b6)
b8=b7.length
b9=!0
if(b8!==0)if(b8<=2)if(!B.b.N(b7,new A.jn()))if(b7.length===2){b8=B.b.gU(b7)
b8.toString
b9=B.b.gO(b7)
b9.toString
b9=b8>b9
b8=b9}else b8=!1
else b8=b9
else b8=b9
else b8=b9
if(b8)throw A.a(B.cz)}a0.j(0,"ports",b4)}c0=b.a7(0,A.c(["obfs"],d0))
c1=b.a7(0,A.c(["obfs-password","obfsPassword"],d0))
if(c0.length!==0){if(c0!=="salamander")throw A.a(B.cU)
a0.j(0,"obfs",c0)
if(c1.length===0)A.K(A.B("Node is missing Obfuscation password",c2,c2))
a0.j(0,"obfs-password",c1)}else if(c1.length!==0)throw A.a(B.cx)}}}}b.hz()
return a0},
iN:function iN(a){this.a=a},
js:function js(){},
jt:function jt(){},
ju:function ju(){},
jr:function jr(){},
jm:function jm(){},
jn:function jn(){},
pV(a){var s,r,q,p,o,n,m
for(s=a.split("\n"),r=s.length,q=t.f,p=0;p<r;++p){o=s[p]
if(B.a.v(o,"# Mclash OpenWrt subscription-owners: ")){n=B.c.Y(B.a.F(o,38),null)
if(q.b(n)){s=t.N
s=A.m(s,s)
for(r=n.gG(),r=r.gn(r);r.k();){q=r.gl()
m=q.a
if(typeof m=="string"&&typeof q.b=="string")s.j(0,m,A.d(q.b))}return s}}}return null},
q5(a,b){var s=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.mo()),t.U).M(0,"\n")
if(b==null||b.a===0)return s
return"# Mclash OpenWrt subscription-owners: "+B.c.S(b,null)+"\n"+s},
fZ(a){var s,r,q
if(t.f.b(a)){s=A.m(t.z,t.X)
for(r=a.gG(),r=r.gn(r);r.k();){q=r.gl()
s.j(0,q.a,A.fZ(q.b))}return s}if(t.j.b(a)){s=J.aJ(a,A.vM(),t.X)
s=A.q(s,s.$ti.i("F.E"))
return s}return a},
uJ(a){var s,r,q,p=A.y(a),o=t.f.b(p)?p.h(0,"proxies"):null
if(!t.j.b(o)||J.c3(o))return a
s=A.N(a)
r=A.c([],t.fT)
for(q=J.r(o);q.k();)r.push(A.aw(A.fZ(q.gl()),B.h,B.i))
s.E(["proxies"],r)
return s.b},
pn(a,b){var s,r,q,p
if(b==null){s=J.mx(a,t.N)
for(r=a===1,q=0;q<a;++q)s[q]=r?"":""+(q+1)+"-"
p=s}else p=b
if(p.length!==a||A.aM(p,A.z(p).c).a!==a||B.b.N(p,new A.jq()))throw A.a(B.bi)
return p},
vL(a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="name",a5="dialer-proxy",a6=A.pn(a8,a9)
if(a8<1)return A.c([],t.s)
s=t.f
r=s.a(A.y(a7))
q=A.bO(a7)
p=A.aM(q,A.z(q).c)
o=A.pV(a7)
n=J.mx(a8,t.D)
for(q=t.t,m=0;m<a8;++m)n[m]=A.c([],q)
l=t.N
k=A.m(l,l)
j=A.c([],q)
i=B.b.p(a6,"")
q=t.g.a(r.h(0,"proxies"))
q=J.r(q==null?[]:q)
h=t.s
g=t.z
while(q.k()){f=A.ai(s.a(A.fZ(q.gl())),l,g)
e=A.d(f.h(0,a4))
if(p.p(0,e))continue
if(o!=null){d=o.h(0,e)
c=!0
if(d!=null)if(B.b.p(a6,d))c=d.length!==0&&!B.a.v(e,d)
if(c)throw A.a(B.N)
b=d}else{c=A.c([],h)
for(a=a6.length,m=0;m<a6.length;a6.length===a||(0,A.D)(a6),++m){a0=a6[m]
if(a0.length!==0&&B.a.v(e,a0))c.push(a0)}a=c.length
if(a<=1)a1=a===1&&i
else a1=!0
if(a1)throw A.a(B.N)
if(a===1)b=B.b.gau(c)
else{if(!i)throw A.a(B.N)
b=""}}k.j(0,e,b)
B.b.q(j,f)}for(s=j.length,m=0;m<j.length;j.length===s||(0,A.D)(j),++m){f=j[m]
e=A.d(f.h(0,a4))
q=k.h(0,e)
q.toString
a2=B.b.ae(a6,q)
l=q.length
f.j(0,a4,B.a.F(e,l))
a3=f.h(0,a5)
if(l!==0&&typeof a3=="string"&&k.h(0,a3)===q&&B.a.v(a3,q))f.j(0,a5,B.a.F(a3,l))
if(!(a2>=0&&a2<n.length))return A.b(n,a2)
B.b.q(n[a2],f)}s=A.z(n)
q=s.i("W<1,e>")
s=A.q(new A.W(n,s.i("e(1)").a(new A.m4()),q),q.i("F.E"))
return s},
vh(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="name",a1="dialer-proxy",a2=A.pn(a3.length,a4)
if(a3.length===0){if(a4!=null)return"proxies: []\n"
throw A.a(B.cS)}s=A.c([],t.gT)
for(r=t.dY,q=t.gh,p=t.f,o=t.N,n=t.z,m=t.t,l=t.j,k=0;k<a3.length;++k){j=A.dn(a3[k],a,!1,a).a.ga8()
i=p.b(j)?j.h(0,"proxies"):a
if(!l.b(i)||J.c3(i))throw A.a(A.B("Subscription "+(k+1)+" has no embedded proxies",a,a))
h=A.c([],m)
for(g=J.r(i);g.k();){f=g.gl()
if(!p.b(f)||typeof f.h(0,a0)!="string"||B.a.J(A.d(f.h(0,a0))).length===0||typeof f.h(0,"type")!="string")throw A.a(A.B("Subscription "+(k+1)+" has a node without a name or type",a,a))
B.b.q(h,A.ai(p.a(A.fZ(f)),o,n))}if(new A.W(h,r.a(new A.l_()),q).ba(0).a!==h.length)throw A.a(A.B("Subscription "+(k+1)+" has duplicate node names",a,a))
B.b.q(s,h)}e=A.c([],m)
d=A.m(o,o)
for(r=t.s,k=0;k<s.length;++k){q=A.m(o,o)
for(p=s[k],n=p.length,c=0;c<p.length;p.length===n||(0,A.D)(p),++c){f=p[c]
m=A.d(f.h(0,a0))
if(!(k<a2.length))return A.b(a2,k)
q.j(0,m,a2[k]+A.n(f.h(0,a0)))}if(!(k<s.length))return A.b(s,k)
p=s[k]
n=p.length
c=0
for(;c<p.length;p.length===n||(0,A.D)(p),++c){f=p[c]
m=q.h(0,f.h(0,a0))
m.toString
if(d.A(m))throw A.a(A.B("Duplicate subscription node name: "+m,a,a))
if(!(k<a2.length))return A.b(a2,k)
d.j(0,m,a2[k])
f.j(0,a0,m)
b=f.h(0,a1)
if(q.A(b))f.j(0,a1,q.h(0,b))
else if(b!=null&&!B.b.p(A.c(["DIRECT","REJECT","REJECT-DROP","PASS","COMPATIBLE"],r),b))f.C(0,a1)}if(!(k<s.length))return A.b(s,k)
B.b.R(e,s[k])}r=A.N("")
r.E([],A.V(["proxies",e],o,t.D))
return A.q5(r.b,d)},
uf(c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5="proxies",b6=null,b7="name",b8="include-all-proxies",b9="empty-fallback",c0=A.y(c4),c1=t.S,c2=c1.b(c0)?c0.h(0,b5):b6
if(t.h.b(c2))s=c2.gm(c2)===0&&!c5
else s=!0
if(s)throw A.a(B.cQ)
r=A.pV(c4)
s=c6==null
if(s)q=A.ac(t.N)
else{p=A.bO(c6)
q=A.aM(p,A.z(p).c)}o=A.vg(c2,c6)
p=t.s
n=A.c([],p)
for(m=J.a0(o),l=m.gn(o);l.k();){k=l.gl()
if(!c1.b(k)||typeof k.h(0,b7)!="string"||B.a.J(A.d(k.h(0,b7))).length===0||typeof k.h(0,"type")!="string")throw A.a(B.ce)
B.b.q(n,A.d(k.h(0,b7)))}l=t.N
if(A.aM(n,l).a!==n.length)throw A.a(B.cm)
if(!s){j=c1.a(A.y(c6))
i=A.ac(l)
h=t.g
g=h.a(j.h(0,b5))
g=J.r(g==null?[]:g)
while(g.k())i.q(0,A.d(J.f(g.gl(),b7)))
i.ey(n)
f=t.Y.a(j.h(0,"sub-rules"))
if(f==null){g=t.z
f=A.m(g,g)}h=h.a(j.h(0,"rules"))
h=A.q(A.Y(h==null?[]:h,!0,l),l)
for(g=f.gac(),g=g.gn(g),e=t.j;g.k();)B.b.R(h,A.Y(e.a(g.gl()),!0,l))
g=h.length
d=0
for(;d<h.length;h.length===g||(0,A.D)(h),++d){c=A.b7(h[d])
if(i.p(0,c))throw A.a(A.B("Node "+A.n(c)+" was removed from the subscription but is still referenced by rules; update the rules first; original configuration retained",b6,b6))}}b=s?c3:c6
a=c1.a(A.y(b))
i=t.g
a0=i.a(a.h(0,"proxy-groups"))
if(a0==null)a0=[]
h=A.dO(["DIRECT","REJECT","REJECT-DROP","PASS","COMPATIBLE","GLOBAL"],l)
for(g=J.a0(a0),e=g.gn(a0);e.k();)h.q(0,A.d(J.f(e.gl(),b7)))
if(B.b.N(n,h.gam(h)))throw A.a(B.cp)
a1=A.N(b)
if(s&&a.gH().p(0,"proxy-providers"))a1.C(0,["proxy-providers"])
a1.E(["proxies"],o)
a2=A.dr(b)
for(a3=0;a3<g.gm(a0);++a3){a4=c1.a(g.h(a0,a3))
s=c6==null
if(s)for(e=["use","include-all",b8,"include-all-providers","filter","empty-fallback"],d=0;d<6;++d){a5=e[d]
if(a4.gH().p(0,a5))a1.C(0,["proxy-groups",a3,a5])}s=!s
if(s)a6=A.h3(a4)||J.j(a4.h(0,b8),!0)
else a6=!1
a7=s&&typeof a4.h(0,b9)=="string"&&B.a.J(A.d(a4.h(0,b9))).length!==0
s=i.a(a4.h(0,b5))
if(s==null)s=[]
s=J.bs(s,new A.jS(n,h))
a8=A.q(s,s.$ti.i("h.E"))
if(a4.gH().p(0,b5)||a8.length!==0||!a6){if(a8.length===0&&!a6&&!a2.A(a4.h(0,b7)))s=A.c([a7?B.a.J(A.d(a4.h(0,b9))):"DIRECT"],p)
else s=a8
a1.E(["proxy-groups",a3,"proxies"],s)}}c1=c6==null
a9=A.h_(a1.b,a2,c5,b6,!c1)
b0=A.ly(c1?c3:c6)
s=A.h9(a9,A.bO(c1?"":c6))
b1=A.vC(A.jO(s,c1?"":c6),c6)
b2=b0.length===0||m.gL(o)?b1:A.pF(b1,b0)
if(r==null)b3=b6
else{c1=A.m(l,l)
for(s=n.length,d=0;d<n.length;n.length===s||(0,A.D)(n),++d){b4=n[d]
if(!q.p(0,b4)&&r.A(b4)){p=r.h(0,b4)
p.toString
c1.j(0,b4,p)}}b3=c1}return A.q5(b2,b3)},
mo:function mo(){},
jq:function jq(){},
m4:function m4(){},
l_:function l_(){},
jS:function jS(a,b){this.a=a
this.b=b},
ty(a,b){var s,r=a.h(0,"proxy-groups")
if(t.h.b(r)){s=r.bq(r,new A.jh(b))
if(s>=0)return s}throw A.a(A.B("Proxy group "+b+" was not found in the configuration",null,null))},
dr(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=t.g.a(t.S.a(A.y(a)).h(0,"proxy-groups"))
if(c==null)c=[]
s=J.a0(c)
r=s.aj(c,new A.lt(),t.z).ba(0)
q=t.s
p=t.Q
o=t.U
n=new A.v(A.c(a.split("\n"),q),p.a(new A.lu()),o)
if(!n.gL(0)){s=t.N
m=A.ai(t.f.a(B.c.Y(B.a.F(n.gU(0),24),null)),s,s)
m.az(0,new A.lv(r))
for(s=B.Q.gG(),s=s.gn(s);s.k();){l=s.gl()
k=new A.v(A.c(a.split("\n"),q),p.a(new A.lw(l)),o)
j=l.a
if(m.A(j)&&!k.gL(0)){i=k.gn(0)
if(!i.k())A.K(A.a5())
m.j(0,j,A.d(B.c.Y(J.bR(i.gl(),l.b.length),null)))}}return m}l=t.N
m=A.m(l,l)
for(s=s.gn(c),l=t.f;s.k();){h=s.gl()
j=J.C(h)
g=A.d(j.h(h,"name"))
f=B.Q.h(0,g)
e=new A.v(A.c(a.split("\n"),q),p.a(new A.lx(f)),o)
if(!e.gL(0)){i=e.gn(0)
if(!i.k())A.K(A.a5())
m.j(0,g,A.d(B.c.Y(J.bR(i.gl(),f.length),null)))}else{d=!1
if(B.du.A(g))if(typeof j.h(h,"filter")!="string"){l.a(h)
j=!(A.h3(h)||J.j(h.h(0,"include-all-proxies"),!0))}else j=d
else j=d
if(j)m.j(0,g,"")}}return m},
mm(a,b){var s=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.mn()),t.U).M(0,"\n")
return"# Mclash group-filters: "+B.c.S(b,null)+"\n"+s},
h5(a){var s,r=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.lm()),t.U)
if(!r.gn(0).k()){s=t.N
return A.m(s,s)}s=t.N
s=A.ai(t.f.a(B.c.Y(B.a.F(r.gU(0),27),null)),s,s)
s.az(0,new A.ln())
return s},
nA(a,b){var s=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.mj()),t.U).M(0,"\n")
if(b.a===0)return s
return"# Mclash group-ip-filters: "+B.c.S(b,null)+"\n"+s},
eC(a){var s,r,q=t.g.a(t.S.a(A.y(a)).h(0,"proxy-groups"))
if(q==null)q=[]
s=J.aJ(q,new A.li(),t.z).ba(0)
r=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.lj()),t.U)
if(!r.gn(0).k())return A.m(t.N,t.y)
q=A.ai(t.f.a(B.c.Y(B.a.F(r.gU(0),23),null)),t.N,t.y)
q.az(0,new A.lk(s))
return q},
nz(a,b){var s=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.mi()),t.U).M(0,"\n")
return"# Mclash group-direct: "+B.c.S(b,null)+"\n"+s},
eD(a){var s,r,q=t.g.a(t.S.a(A.y(a)).h(0,"proxy-groups"))
if(q==null)q=[]
s=J.aJ(q,new A.lo(),t.z).ba(0)
r=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.lp()),t.U)
if(!r.gn(0).k())return A.m(t.N,t.y)
q=A.ai(t.f.a(B.c.Y(B.a.F(r.gU(0),23),null)),t.N,t.y)
q.az(0,new A.lq(s))
return q},
nB(a,b){var s=new A.v(A.c(a.split("\n"),t.s),t.Q.a(new A.mk()),t.U).M(0,"\n")
return"# Mclash group-reject: "+B.c.S(b,null)+"\n"+s},
uO(a,b){var s,r,q=t.g.a(b.h(0,"proxies"))
if(q==null)q=[]
s=A.c([],t.s)
r=A.eC(a).h(0,b.h(0,"name"))
if(r==null?J.a1(q,"DIRECT"):r)s.push("DIRECT")
r=A.eD(a).h(0,b.h(0,"name"))
if(r==null?J.a1(q,"REJECT"):r)s.push("REJECT")
return s},
h3(a){var s=t.g.a(a.h(0,"use"))
return(s==null?null:J.cJ(s))===!0||J.j(a.h(0,"include-all-providers"),!0)||J.j(a.h(0,"include-all"),!0)},
uR(a){var s="empty-fallback"
return typeof a.h(0,s)=="string"&&B.a.J(A.d(a.h(0,s))).length!==0},
h_(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6="include-all-proxies",a7="empty-fallback",a8=t.S,a9=a8.a(A.y(b1)),b0=a9.h(0,"proxies")
if(t.h.b(b0))s=b0.gm(b0)===0&&!b3
else s=!0
if(s)throw A.a(B.ao)
r=A.h5(b1)
q=A.N(b1)
p=A.eC(b1)
for(s=new A.an(b2,b2.r,b2.e,A.l(b2).i("an<1>")),o=A.l(b0),n=o.i("ad<w.E>"),o=o.i("w.E"),m=t.N,l=!b3,k=t.s;s.k();){j=s.d
if(b4!=null&&!b4.p(0,j))continue
i=A.ty(a9,j)
h=a8.a(J.f(a9.h(0,"proxy-groups"),i))
g=b2.h(0,j)
g.toString
f=B.a.v(g,"(?i)")
if(f)e=B.a.F(g,4)
else e=g
d=A.H(e,!f)
g=A.q(A.uO(b1,h),m)
for(c=new A.ad(b0,b0.gm(b0),n),b=d.b;c.k();){a=c.d
if(a==null)a=o.a(a)
a0=J.C(a)
a1=A.d(a0.h(a,"name"))
if(b.test(a1)&&A.vd(a0.h(a,"server"),r.h(0,j),a0.h(a,"port")))g.push(A.d(a0.h(a,"name")))}if(!b5){for(c=["filter","use",a6,"include-all","include-all-providers","empty-fallback"],a2=0;a2<6;++a2){a3=c[a2]
if(h.gH().p(0,a3))q.C(0,["proxy-groups",i,a3])}b5=!1}if(b5)a4=A.h3(h)||J.j(h.h(0,a6),!0)
else a4=!1
a5=b5&&typeof h.h(0,a7)=="string"&&B.a.J(A.d(h.h(0,a7))).length!==0
c=!1
if(g.length===0)if(!a4)if(!a5)c=(r.A(j)||p.h(0,j)===!1||A.eD(b1).h(0,j)===!1)&&l
if(c)throw A.a(A.B("No nodes match "+j+"; adjust the IP filter or regex, or add a built-in policy",null,null))
if(h.gH().p(0,"proxies")||g.length!==0||!a4){if(g.length===0&&!a4)j=A.c([a5?B.a.J(A.d(h.h(0,a7))):"DIRECT"],k)
else j=g
q.E(["proxy-groups",i,"proxies"],j)}}return A.mm(q.b,b2)},
pW(a){var s=A.h5(a),r=A.l(s).i("X<1>"),q=A.d_(new A.X(s,r),r.i("h.E"))
return q.a===0?a:A.h_(a,A.dr(a),!1,q,!0)},
jh:function jh(a){this.a=a},
lt:function lt(){},
lu:function lu(){},
lv:function lv(a){this.a=a},
lw:function lw(a){this.a=a},
lx:function lx(a){this.a=a},
mn:function mn(){},
lm:function lm(){},
ln:function ln(){},
mj:function mj(){},
li:function li(){},
lj:function lj(){},
lk:function lk(a){this.a=a},
mi:function mi(){},
lo:function lo(){},
lp:function lp(){},
lq:function lq(a){this.a=a},
mk:function mk(){},
pa(a){var s="# Mclash VMess HTTP/WS Host: ",r="# Mclash HTTP/WS Host: "
if(B.a.v(a,s))return s
return B.a.v(a,r)?r:null},
ly(a){var s,r,q,p,o
for(s=a.split("\n"),r=s.length,q=0;q<r;++q){p=s[q]
o=A.pa(p)
if(o!=null)return A.d(B.c.Y(B.a.F(p,o.length),null))}return""},
q3(a){return J.j(a.h(0,"type"),"vmess")&&B.b.p(A.c(["http","ws"],t.s),a.h(0,"network"))},
vR(a){var s,r,q=a.h(0,A.n(a.h(0,"network"))+"-opts"),p=t.f
if(!p.b(q)||!p.b(q.h(0,"headers")))return null
for(p=p.a(q.h(0,"headers")).gG(),p=p.gn(p);p.k();){s=p.gl()
if(J.T(s.a).toLowerCase()==="host"){r=s.b
if(t.j.b(r))p=J.az(r,",")
else p=r==null?null:J.T(r)
return p}}return null},
nv(a,b,c){var s,r,q,p,o,n,m,l,k="network",j="headers"
if(!A.q3(a))return
s=A.n(a.h(0,k))+"-opts"
r=t.Y
q=r.a(a.h(0,s))
if(q==null){q=t.z
q=A.m(q,q)}p=t.z
o=A.a7(q,p,p)
r=r.a(o.h(0,j))
n=A.a7(r==null?A.m(p,p):r,p,p)
n.az(0,new A.m1())
if(b.length!==0){r=A.H("[\\s/\\\\?#]",!0)
if(r.b.test(b))A.K(B.aq)
n.j(0,"Host",J.j(a.h(0,k),"http")?A.c([b],t.s):b)}else if(c!=null&&J.j(c.h(0,k),a.h(0,k))){m=c.h(0,s)
r=t.f
l=r.b(m)?m.h(0,j):null
if(r.b(l)){r=l.gG()
n.hm(r.aY(r,new A.m2()))}}if(n.a===0)o.C(0,j)
else o.j(0,j,n)
if(o.a!==0||a.A(s))a.j(0,s,o)},
pF(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h=B.a.J(b),g=A.H("[\\s/\\\\?#]",!0)
if(g.b.test(h))A.K(B.aq)
g=t.S
s=g.a(A.y(a)).h(0,"proxies")
if(!t.h.b(s)||s.gm(s)===0)throw A.a(B.ao)
r=A.N(a)
for(q=t.z,p=t.s,o=0;o<s.gm(s);++o){n=s.h(0,o)
if(g.b(n))m=!(J.j(n.h(0,"type"),"vmess")&&B.b.p(A.c(["http","ws"],p),n.h(0,"network")))
else m=!0
if(m)continue
l=A.bU(i,i,q,q)
l.R(0,n)
A.nv(l,h,i)
k=A.n(n.h(0,"network"))+"-opts"
if(l.A(k))r.E(["proxies",o,k],l.h(0,k))}j=new A.v(A.c(r.b.split("\n"),p),t.Q.a(new A.ka()),t.U).M(0,"\n")
return h.length===0?j:"# Mclash VMess HTTP/WS Host: "+B.c.S(h,i)+"\n"+j},
m1:function m1(){},
m2:function m2(){},
ka:function ka(){},
vr(a){if(typeof dartPrint=="function"){dartPrint(a)
return}if(typeof console=="object"&&typeof console.log!="undefined"){console.log(a)
return}if(typeof print=="function"){print(a)
return}throw"Unable to print message: "+String(a)},
tn(a,b,c,d,e){t.c.a(a)
A.P(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
pQ(a,b,c){A.ug(c,t.n,"T","max")
return Math.max(c.a(a),c.a(b))},
uP(a,b,c,d){var s,r,q,p,o,n=A.m(d,c.i("p<0>"))
for(s=c.i("R<0>"),r=0;r<1;++r){q=a[r]
p=b.$1(q)
o=n.h(0,p)
if(o==null){o=A.c([],s)
n.j(0,p,o)
p=o}else p=o
J.M(p,q)}return n},
qY(a,b,c){var s,r,q,p,o=A.z(a),n=new J.bt(a,a.length,o.i("bt<1>"))
if(!n.k())throw A.a(A.bF("no elements"))
s=n.d
if(s==null)s=o.c.a(s)
for(o=o.c,r=1;n.k();r=q){q=r+1
p=n.d
s=b.$3(r,s,p==null?o.a(p):p)}return s},
pA(){var s,r,q,p,o=null
try{o=A.mM()}catch(s){if(t.g8.b(A.br(s))){r=$.jg
if(r!=null)return r
throw s}else throw s}if(J.j(o,$.p5)){r=$.jg
r.toString
return r}$.p5=o
if($.nD()===$.eF())r=$.jg=o.eC(".").t(0)
else{q=o.dl()
p=q.length-1
r=$.jg=p===0?q:B.a.u(q,0,p)}return r},
pN(a){var s
if(!(a>=65&&a<=90))s=a>=97&&a<=122
else s=!0
return s},
pE(a,b){var s,r,q=null,p=a.length,o=b+2
if(p<o)return q
if(!(b>=0&&b<p))return A.b(a,b)
if(!A.pN(a.charCodeAt(b)))return q
s=b+1
if(!(s<p))return A.b(a,s)
if(a.charCodeAt(s)!==58){r=b+4
if(p<r)return q
if(B.a.u(a,s,r).toLowerCase()!=="%3a")return q
b=o}s=b+2
if(p===s)return s
if(!(s>=0&&s<p))return A.b(a,s)
if(a.charCodeAt(s)!==47)return q
return b+3},
v1(a){var s,r,q,p
if(a.gm(0)===0)return!0
s=a.gU(0)
for(r=A.bf(a,1,null,a.$ti.i("F.E")),q=r.$ti,r=new A.ad(r,r.gm(0),q.i("ad<F.E>")),q=q.i("F.E");r.k();){p=r.d
if(!J.j(p==null?q.a(p):p,s))return!1}return!0},
vA(a,b,c){var s=B.b.ae(a,null)
if(s<0)throw A.a(A.a6(A.n(a)+" contains no null elements."))
B.b.j(a,s,b)},
pZ(a,b,c){var s=B.b.ae(a,b)
if(s<0)throw A.a(A.a6(A.n(a)+" contains no elements matching "+b.t(0)+"."))
B.b.j(a,s,null)},
uv(a,b){var s,r,q,p
for(s=new A.aW(a),r=t.V,s=new A.ad(s,s.gm(0),r.i("ad<w.E>")),r=r.i("w.E"),q=0;s.k();){p=s.d
if((p==null?r.a(p):p)===b)++q}return q},
kc(a,b,c){var s,r,q
if(b.length===0)for(s=0;;){r=B.a.af(a,"\n",s)
if(r===-1)return a.length-s>=c?s:null
if(r-s>=c)return s
s=r+1}r=B.a.ae(a,b)
while(r!==-1){q=r===0?0:B.a.ag(a,"\n",r-1)+1
if(c===r-q)return q
r=B.a.af(a,b,r+1)}return null},
vX(a,b,c,d){var s=c!=null
if(s)if(c<0)throw A.a(A.aj("position must be greater than or equal to 0."))
else if(c>a.length)throw A.a(A.aj("position must be less than or equal to the string length."))
if(s&&d!=null&&c+d>a.length)throw A.a(A.aj("position plus length must not go beyond the end of the string."))},
y(a){return A.dn(a,null,!1,null).a.ga8()},
dn(a,b,c,d){var s,r,q=A.o8(a,b,!1,d),p=q.cf()
if(p==null){s=q.d
return new A.e7(new A.aA(null,B.i,s),s)}r=q.cf()
if(r!=null)throw A.a(A.O("Only expected one document.",r.b))
return p},
v6(a){var s=A.o8(a,null,!1,null),r=A.c([],t.gw),q=s.cf()
while(q!=null){B.b.q(r,q)
q=s.cf()}return r},
u7(a){var s,r,q
if(B.a.p(a,".")){s=B.a.bh(a,":")
r=s+1
q=A.cE(B.a.F(a,r))
if(s<0||q==null)return!1
a=B.a.u(a,0,r)+B.d.cj(B.d.aH(q,16),16)+":"+B.d.cj(q&65535,16)}return A.mf(a)},
pi(a){var s,r,q=a==null?null:B.a.J(J.T(a))
if(q==null)q=""
s=$.qv()
if(!s.b.test(q))return null
r=A.aO(q,10)
return r!=null&&r>=1&&r<=65535?r:null},
vn(a){var s,r,q,p,o=A.ac(t.p)
for(s=B.a.bl(a,$.qw()),r=s.length,q=0;q<s.length;s.length===r||(0,A.D)(s),++q){p=A.pi(s[q])
if(p==null)return null
o.q(0,p)}return o},
ll(a){if(a==="port80")return A.dO([80],t.p)
if(a==null||!B.a.v(a,"port:"))return null
return A.vn(B.a.F(a,5))},
vd(a,b,c){var s,r,q,p,o,n=A.ll(b)
if(n!=null)return n.p(0,A.pi(c))
if(!(b!==""&&b!=="port"&&B.C.A(b)))return!0
if(typeof a!="string")return!1
s=B.a.J(a)
r=B.a.v(s,"[")&&B.a.aC(s,"]")
q=r?B.a.u(s,1,s.length-1):s
if(b==="ipv6"){if(!B.a.p(q,":"))return!1
p=B.b.gU(q.split("%"))
o=$.qt()
return o.b.test(p)&&A.u7(p)}if(!r){o=$.qs()
o=!o.b.test(q)||A.cE(q)==null}else o=!0
if(o)return!1
return b!=="xxx.*"||B.a.ae(q,".")===3},
nq(a){a=A.S(a,"# Mclash OpenWrt \u673a\u573a\u524d\u7f00: ","# Mclash OpenWrt subscription-prefixes: ")
a=A.S(a,"# Mclash OpenWrt \u673a\u573a\u540d\u79f0: ","# Mclash OpenWrt subscription-names: ")
a=A.S(a,"# Mclash OpenWrt \u673a\u573a\u7528\u91cf: ","# Mclash OpenWrt subscription-usage: ")
a=A.S(a,"# Mclash OpenWrt \u8ba2\u9605\u94fe\u63a5: ","# Mclash OpenWrt subscription-urls: ")
a=A.S(a,"# Mclash OpenWrt \u63a5\u7ba1: ","# Mclash OpenWrt capture: ")
a=A.S(a,"# Mclash OpenWrt \u63a7\u5236: true","# Mclash OpenWrt controller: true")
a=A.S(a,"# Mclash \u4ee3\u7406\u7ec4\u6b63\u5219: ","# Mclash group-filters: ")
a=A.S(a,"# Mclash \u4ee3\u7406\u7ec4 DIRECT: ","# Mclash group-direct: ")
a=A.S(a,"# Mclash \u4ee3\u7406\u7ec4 REJECT: ","# Mclash group-reject: ")
a=A.S(a,"# Mclash \u4ee3\u7406\u7ec4 IP \u7b5b\u9009: ","# Mclash group-ip-filters: ")
a=A.S(a,"# Mclash \u56fd\u5185\u6b63\u5219: ","# Mclash domestic-filter: ")
a=A.S(a,"# Mclash \u56fd\u5916\u6b63\u5219: ","# Mclash foreign-filter: ")
a=A.S(a,"# Mclash \u5168\u5c40\u94fe\u8def: ","# Mclash global-chain: ")
a=A.S(a,"# Mclash \u524d\u7f6e\u94fe\u8def ","# Mclash front-chain ")
a=A.S(a,"# Mclash \u540e\u7f6e\u94fe\u8def ","# Mclash back-chain ")
a=A.S(a,"# Mclash \u624b\u52a8\u8282\u70b9: ","# Mclash manual-nodes: ")
a=A.S(a,"# Mclash \u8282\u70b9\u94fe\u8def: ","# Mclash node-chains: ")
a=A.S(a,"# Mclash \u8282\u70b9\u94fe\u8def ","# Mclash node-chain ")
a=A.S(a,"# Mclash \u94fe\u5f0f\u8282\u70b9 ","# Mclash chain ")
a=A.S(a,"# Mclash \u94fe\u8def\u4ee3\u7406\u7ec4: ","# Mclash chain-groups: ")
a=A.S(a,"# Mclash \u94fe\u8def\u8bbe\u7f6e: ","# Mclash chain-settings: ")
a=A.S(a,"# Mclash \u9ed8\u8ba4\u673a\u573a\u8ba2\u9605","# Mclash default subscription")
a=A.S(a,"# Mclash \u8ba2\u9605\u7528\u91cf: ","# Mclash subscription-usage: ")
a=A.S(a,"# Mclash \u8ba2\u9605\u914d\u7f6e\u6a21\u677f","# Mclash subscription configuration template")
a=A.S(a,"# Mclash \u4ee3\u7406\u7ec4\u300c","# Mclash proxy group [")
a=A.S(a,"\ud83d\udd17 \u540e\u7f6e\u5165\u53e3","\ud83d\udd17 Back-chain entry")
return A.S(a,"\ud83d\udd17 \u94fe\u5f0f\u8282\u70b9","\ud83d\udd17 Proxy chain")}},B={}
var w=[A,J,B]
var $={}
A.mz.prototype={}
J.eV.prototype={
a9(a,b){return a===b},
gZ(a){return A.fc(a)},
t(a){return"Instance of '"+A.fd(a)+"'"},
gaJ(a){return A.bp(A.n2(this))}}
J.eY.prototype={
t(a){return String(a)},
gZ(a){return a?519018:218159},
gaJ(a){return A.bp(t.y)},
$iao:1,
$io:1}
J.dK.prototype={
a9(a,b){return null==b},
t(a){return"null"},
gZ(a){return 0},
$iao:1,
$ibB:1}
J.dL.prototype={$iaF:1}
J.bT.prototype={
gZ(a){return 0},
t(a){return String(a)}}
J.fa.prototype={}
J.cl.prototype={}
J.by.prototype={
t(a){var s=a[$.q7()]
if(s==null)s=a[$.nC()]
if(s==null)return this.eN(a)
return"JavaScript function for "+J.T(s)},
$ibu:1}
J.cY.prototype={
gZ(a){return 0},
t(a){return String(a)}}
J.cZ.prototype={
gZ(a){return 0},
t(a){return String(a)}}
J.R.prototype={
q(a,b){A.z(a).c.a(b)
a.$flags&1&&A.L(a,29)
a.push(b)},
bt(a,b){A.P(b)
a.$flags&1&&A.L(a,"removeAt",1)
if(b<0||b>=a.length)throw A.a(A.i0(b,null))
return a.splice(b,1)[0]},
bg(a,b,c){var s
A.z(a).c.a(c)
a.$flags&1&&A.L(a,"insert",2)
s=a.length
if(b>s)throw A.a(A.i0(b,null))
a.splice(b,0,c)},
d8(a,b,c){var s,r
A.z(a).i("h<1>").a(c)
a.$flags&1&&A.L(a,"insertAll",2)
A.d4(b,0,a.length,"index")
if(!t.O.b(c))c=J.qK(c)
s=J.E(c)
a.length=a.length+s
r=b+s
this.ai(a,r,a.length,a,b)
this.bk(a,b,r,c)},
ez(a){a.$flags&1&&A.L(a,"removeLast",1)
if(a.length===0)throw A.a(A.ez(a,-1))
return a.pop()},
C(a,b){var s
a.$flags&1&&A.L(a,"remove",1)
for(s=0;s<a.length;++s)if(J.j(a[s],b)){a.splice(s,1)
return!0}return!1},
az(a,b){A.z(a).i("o(1)").a(b)
a.$flags&1&&A.L(a,16)
this.e0(a,b,!0)},
e0(a,b,c){var s,r,q,p,o
A.z(a).i("o(1)").a(b)
s=[]
r=a.length
for(q=0;q<r;++q){p=a[q]
if(!b.$1(p))s.push(p)
if(a.length!==r)throw A.a(A.a2(a))}o=s.length
if(o===r)return
this.sm(a,o)
for(q=0;q<s.length;++q)a[q]=s[q]},
aY(a,b){var s=A.z(a)
return new A.v(a,s.i("o(1)").a(b),s.i("v<1>"))},
R(a,b){var s
A.z(a).i("h<1>").a(b)
a.$flags&1&&A.L(a,"addAll",2)
if(Array.isArray(b)){this.eY(a,b)
return}for(s=J.r(b);s.k();)a.push(s.gl())},
eY(a,b){var s,r
t.gn.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.a(A.a2(a))
for(r=0;r<s;++r)a.push(b[r])},
bJ(a){a.$flags&1&&A.L(a,"clear","clear")
a.length=0},
ao(a,b){var s,r
A.z(a).i("~(1)").a(b)
s=a.length
for(r=0;r<s;++r){b.$1(a[r])
if(a.length!==s)throw A.a(A.a2(a))}},
aj(a,b,c){var s=A.z(a)
return new A.W(a,s.a4(c).i("1(2)").a(b),s.i("@<1>").a4(c).i("W<1,2>"))},
M(a,b){var s,r=A.aN(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.j(r,s,A.n(a[s]))
return r.join(b)},
dc(a){return this.M(a,"")},
a7(a,b){return A.bf(a,0,A.h0(b,"count",t.p),A.z(a).c)},
av(a,b){return A.bf(a,b,null,A.z(a).c)},
bp(a,b,c,d){var s,r,q
d.a(b)
A.z(a).a4(d).i("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.a(A.a2(a))}return r},
V(a,b){if(!(b>=0&&b<a.length))return A.b(a,b)
return a[b]},
gU(a){if(a.length>0)return a[0]
throw A.a(A.a5())},
gO(a){var s=a.length
if(s>0)return a[s-1]
throw A.a(A.a5())},
gau(a){var s=a.length
if(s===1){if(0>=s)return A.b(a,0)
return a[0]}if(s===0)throw A.a(A.a5())
throw A.a(A.eW())},
ai(a,b,c,d,e){var s,r,q,p,o
A.z(a).i("h<1>").a(d)
a.$flags&2&&A.L(a,5)
A.bC(b,c,a.length)
s=c-b
if(s===0)return
A.as(e,"skipCount")
if(t.j.b(d)){r=d
q=e}else{r=J.hf(d,e).aL(0,!1)
q=0}p=J.C(r)
if(q+s>p.gm(r))throw A.a(A.o0())
if(q<b)for(o=s-1;o>=0;--o)a[b+o]=p.h(r,q+o)
else for(o=0;o<s;++o)a[b+o]=p.h(r,q+o)},
bk(a,b,c,d){return this.ai(a,b,c,d,0)},
bo(a,b,c,d){var s
a.$flags&2&&A.L(a,"fillRange")
A.bC(b,c,a.length)
A.z(a).c.a(d)
for(s=b;s<c;++s)a[s]=d},
N(a,b){var s,r
A.z(a).i("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.a(A.a2(a))}return!1},
b0(a,b){var s,r
A.z(a).i("o(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.a(A.a2(a))}return!0},
bx(a,b){var s,r,q,p,o,n=A.z(a)
n.i("i(1,1)?").a(b)
a.$flags&2&&A.L(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.tC()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.aU()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.ul(b,2))
if(p>0)this.fX(a,p)},
bV(a){return this.bx(a,null)},
fX(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
ae(a,b){var s,r=a.length
if(0>=r)return-1
for(s=0;s<r;++s){if(!(s<a.length))return A.b(a,s)
if(J.j(a[s],b))return s}return-1},
p(a,b){var s
for(s=0;s<a.length;++s)if(J.j(a[s],b))return!0
return!1},
gL(a){return a.length===0},
ga5(a){return a.length!==0},
t(a){return A.hI(a,"[","]")},
aL(a,b){var s=A.c(a.slice(0),A.z(a))
return s},
aK(a){return this.aL(a,!0)},
gn(a){return new J.bt(a,a.length,A.z(a).i("bt<1>"))},
gZ(a){return A.fc(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.L(a,"set length","change the length of")
if(b<0)throw A.a(A.ak(b,0,null,"newLength",null))
if(b>a.length)A.z(a).c.a(null)
a.length=b},
h(a,b){A.P(b)
if(!(b>=0&&b<a.length))throw A.a(A.ez(a,b))
return a[b]},
j(a,b,c){A.P(b)
A.z(a).c.a(c)
a.$flags&2&&A.L(a)
if(!(b>=0&&b<a.length))throw A.a(A.ez(a,b))
a[b]=c},
dm(a,b){return new A.bg(a,b.i("bg<0>"))},
bq(a,b){var s
A.z(a).i("o(1)").a(b)
if(0>=a.length)return-1
for(s=0;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
hI(a,b){var s,r
A.z(a).i("o(1)").a(b)
s=a.length-1
if(s<0)return-1
for(r=s;r>=0;--r){if(!(r<a.length))return A.b(a,r)
if(b.$1(a[r]))return r}return-1},
$iA:1,
$ih:1,
$ip:1}
J.eX.prototype={
hU(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.fd(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.hK.prototype={}
J.bt.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.D(q)
throw A.a(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iQ:1}
J.cX.prototype={
aw(a,b){var s
A.p2(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gda(b)
if(this.gda(a)===s)return 0
if(this.gda(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gda(a){return a===0?1/a<0:a<0},
hS(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.a(A.Z(""+a+".toInt()"))},
hq(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.a(A.Z(""+a+".ceil()"))},
cj(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.a(A.ak(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.b(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.K(A.Z("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.b(p,1)
s=p[1]
if(3>=r)return A.b(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.a.ah("0",o)},
t(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gZ(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
aN(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
eU(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.e7(a,b)},
al(a,b){return(a|0)===a?a/b|0:this.e7(a,b)},
e7(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.a(A.Z("Result of truncating division is "+A.n(s)+": "+A.n(a)+" ~/ "+b))},
b4(a,b){if(b<0)throw A.a(A.cB(b))
return b>31?0:a<<b>>>0},
b5(a,b){var s
if(b<0)throw A.a(A.cB(b))
if(a>0)s=this.cS(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
aH(a,b){var s
if(a>0)s=this.cS(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
h7(a,b){if(0>b)throw A.a(A.cB(b))
return this.cS(a,b)},
cS(a,b){return b>31?0:a>>>b},
gaJ(a){return A.bp(t.n)},
$ial:1,
$iaU:1}
J.dJ.prototype={
gei(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.al(q,4294967296)
s+=32}return s-Math.clz32(q)},
gaJ(a){return A.bp(t.p)},
$iao:1,
$ii:1}
J.eZ.prototype={
gaJ(a){return A.bp(t.A)},
$iao:1}
J.bw.prototype={
cb(a,b,c){var s=b.length
if(c>s)throw A.a(A.ak(c,0,s,null,null))
return new A.fM(b,a,c)},
ca(a,b){return this.cb(a,b,0)},
bM(a,b,c){var s,r,q,p,o=null
if(c<0||c>b.length)throw A.a(A.ak(c,0,b.length,o,o))
s=a.length
r=b.length
if(c+s>r)return o
for(q=0;q<s;++q){p=c+q
if(!(p>=0&&p<r))return A.b(b,p)
if(b.charCodeAt(p)!==a.charCodeAt(q))return o}return new A.d6(c,a)},
aC(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.F(a,r-s)},
dk(a,b,c){A.d4(0,0,a.length,"startIndex")
return A.vJ(a,b,c,0)},
bl(a,b){var s
if(typeof b=="string")return A.c(a.split(b),t.s)
else{if(b instanceof A.bx){s=b.e
s=!(s==null?b.e=b.f5():s)}else s=!1
if(s)return A.c(a.split(b.b),t.s)
else return this.f9(a,b)}},
b3(a,b,c,d){var s=A.bC(b,c,a.length)
return A.nx(a,b,s,d)},
f9(a,b){var s,r,q,p,o,n,m=A.c([],t.s)
for(s=J.mv(b,a),s=s.gn(s),r=0,q=1;s.k();){p=s.gl()
o=p.gI()
n=p.gK()
q=n-o
if(q===0&&r===o)continue
B.b.q(m,this.u(a,r,o))
r=n}if(r<a.length||q>0)B.b.q(m,this.F(a,r))
return m},
aa(a,b,c){var s
t.eh.a(b)
if(c<0||c>a.length)throw A.a(A.ak(c,0,a.length,null,null))
if(typeof b=="string"){s=c+b.length
if(s>a.length)return!1
return b===a.substring(c,s)}return J.qG(b,a,c)!=null},
v(a,b){return this.aa(a,b,0)},
u(a,b,c){return a.substring(b,A.bC(b,c,a.length))},
F(a,b){return this.u(a,b,null)},
J(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.b(p,0)
if(p.charCodeAt(0)===133){s=J.o3(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.b(p,r)
q=p.charCodeAt(r)===133?J.o4(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
bR(a){var s=a.trimStart(),r=s.length
if(r===0)return s
if(0>=r)return A.b(s,0)
if(s.charCodeAt(0)!==133)return s
return s.substring(J.o3(s,1))},
bv(a){var s,r=a.trimEnd(),q=r.length
if(q===0)return r
s=q-1
if(!(s>=0))return A.b(r,s)
if(r.charCodeAt(s)!==133)return r
return r.substring(0,J.o4(r,s))},
ah(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.a(B.b2)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
hK(a,b){var s=b-a.length
if(s<=0)return a
return a+this.ah(" ",s)},
af(a,b,c){var s,r,q,p
if(c<0||c>a.length)throw A.a(A.ak(c,0,a.length,null,null))
if(typeof b=="string")return a.indexOf(b,c)
if(b instanceof A.bx){s=b.cE(a,c)
return s==null?-1:s.b.index}for(r=a.length,q=J.bN(b),p=c;p<=r;++p)if(q.bM(b,a,p)!=null)return p
return-1},
ae(a,b){return this.af(a,b,0)},
ag(a,b,c){var s,r,q
if(c==null)c=a.length
else if(c<0||c>a.length)throw A.a(A.ak(c,0,a.length,null,null))
if(typeof b=="string"){s=b.length
r=a.length
if(c+s>r)c=r-s
return a.lastIndexOf(b,c)}for(s=J.bN(b),q=c;q>=0;--q)if(s.bM(b,a,q)!=null)return q
return-1},
bh(a,b){return this.ag(a,b,null)},
p(a,b){return A.vF(a,b,0)},
aw(a,b){var s
A.d(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
t(a){return a},
gZ(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gaJ(a){return A.bp(t.N)},
gm(a){return a.length},
h(a,b){A.P(b)
if(!(b>=0&&b<a.length))throw A.a(A.ez(a,b))
return a[b]},
$iao:1,
$ial:1,
$id2:1,
$ie:1}
A.bK.prototype={
gn(a){return new A.dA(J.r(this.gaP()),A.l(this).i("dA<1,2>"))},
gm(a){return J.E(this.gaP())},
gL(a){return J.c3(this.gaP())},
ga5(a){return J.cJ(this.gaP())},
av(a,b){var s=A.l(this)
return A.hi(J.hf(this.gaP(),b),s.c,s.y[1])},
V(a,b){return A.l(this).y[1].a(J.du(this.gaP(),b))},
gU(a){return A.l(this).y[1].a(J.hb(this.gaP()))},
gO(a){return A.l(this).y[1].a(J.hc(this.gaP()))},
gau(a){return A.l(this).y[1].a(J.nM(this.gaP()))},
p(a,b){return J.a1(this.gaP(),b)},
t(a){return J.T(this.gaP())}}
A.dA.prototype={
k(){return this.a.k()},
gl(){return this.$ti.y[1].a(this.a.gl())},
$iQ:1}
A.c4.prototype={
bI(a,b){return A.hi(this.a,A.l(this).c,b)},
gaP(){return this.a}}
A.eb.prototype={$iA:1}
A.e9.prototype={
h(a,b){return this.$ti.y[1].a(J.f(this.a,A.P(b)))},
j(a,b,c){var s=this.$ti
J.J(this.a,A.P(b),s.c.a(s.y[1].a(c)))},
sm(a,b){J.qH(this.a,b)},
q(a,b){var s=this.$ti
J.M(this.a,s.c.a(s.y[1].a(b)))},
bx(a,b){var s
this.$ti.i("i(2,2)?").a(b)
s=b==null?null:new A.iz(this,b)
J.nN(this.a,s)},
C(a,b){return J.hd(this.a,b)},
az(a,b){J.he(this.a,new A.iy(this,this.$ti.i("o(2)").a(b)))},
ai(a,b,c,d,e){var s=this.$ti
J.qI(this.a,b,c,A.hi(s.i("h<2>").a(d),s.y[1],s.c),e)},
bk(a,b,c,d){return this.ai(0,b,c,d,0)},
bo(a,b,c,d){J.mw(this.a,b,c,this.$ti.c.a(d))},
$iA:1,
$ip:1}
A.iz.prototype={
$2(a,b){var s=this.a.$ti,r=s.c
r.a(a)
r.a(b)
s=s.y[1]
return this.b.$2(s.a(a),s.a(b))},
$S(){return this.a.$ti.i("i(1,1)")}}
A.iy.prototype={
$1(a){var s=this.a.$ti
return this.b.$1(s.y[1].a(s.c.a(a)))},
$S(){return this.a.$ti.i("o(1)")}}
A.c5.prototype={
bI(a,b){return new A.c5(this.a,this.$ti.i("@<1>").a4(b).i("c5<1,2>"))},
gaP(){return this.a}}
A.ca.prototype={
t(a){return"LateInitializationError: "+this.a}}
A.aW.prototype={
gm(a){return this.a.length},
h(a,b){var s
A.P(b)
s=this.a
if(!(b>=0&&b<s.length))return A.b(s,b)
return s.charCodeAt(b)}}
A.i4.prototype={}
A.A.prototype={}
A.F.prototype={
gn(a){var s=this
return new A.ad(s,s.gm(s),A.l(s).i("ad<F.E>"))},
gL(a){return this.gm(this)===0},
gU(a){if(this.gm(this)===0)throw A.a(A.a5())
return this.V(0,0)},
gO(a){var s=this
if(s.gm(s)===0)throw A.a(A.a5())
return s.V(0,s.gm(s)-1)},
gau(a){var s=this
if(s.gm(s)===0)throw A.a(A.a5())
if(s.gm(s)>1)throw A.a(A.eW())
return s.V(0,0)},
p(a,b){var s,r=this,q=r.gm(r)
for(s=0;s<q;++s){if(J.j(r.V(0,s),b))return!0
if(q!==r.gm(r))throw A.a(A.a2(r))}return!1},
b0(a,b){var s,r,q=this
A.l(q).i("o(F.E)").a(b)
s=q.gm(q)
for(r=0;r<s;++r){if(!b.$1(q.V(0,r)))return!1
if(s!==q.gm(q))throw A.a(A.a2(q))}return!0},
N(a,b){var s,r,q=this
A.l(q).i("o(F.E)").a(b)
s=q.gm(q)
for(r=0;r<s;++r){if(b.$1(q.V(0,r)))return!0
if(s!==q.gm(q))throw A.a(A.a2(q))}return!1},
bK(a,b){var s,r,q,p=this
A.l(p).i("o(F.E)").a(b)
s=p.gm(p)
for(r=0;r<s;++r){q=p.V(0,r)
if(b.$1(q))return q
if(s!==p.gm(p))throw A.a(A.a2(p))}throw A.a(A.a5())},
M(a,b){var s,r,q,p=this,o=p.gm(p)
if(b.length!==0){if(o===0)return""
s=A.n(p.V(0,0))
if(o!==p.gm(p))throw A.a(A.a2(p))
for(r=s,q=1;q<o;++q){r=r+b+A.n(p.V(0,q))
if(o!==p.gm(p))throw A.a(A.a2(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.n(p.V(0,q))
if(o!==p.gm(p))throw A.a(A.a2(p))}return r.charCodeAt(0)==0?r:r}},
dc(a){return this.M(0,"")},
aY(a,b){return this.bW(0,A.l(this).i("o(F.E)").a(b))},
aj(a,b,c){var s=A.l(this)
return new A.W(this,s.a4(c).i("1(F.E)").a(b),s.i("@<F.E>").a4(c).i("W<1,2>"))},
hP(a,b){var s,r,q,p=this
A.l(p).i("F.E(F.E,F.E)").a(b)
s=p.gm(p)
if(s===0)throw A.a(A.a5())
r=p.V(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.V(0,q))
if(s!==p.gm(p))throw A.a(A.a2(p))}return r},
av(a,b){return A.bf(this,b,null,A.l(this).i("F.E"))},
aL(a,b){var s=A.q(this,A.l(this).i("F.E"))
return s},
aK(a){return this.aL(0,!0)},
ba(a){var s,r=this,q=A.mC(A.l(r).i("F.E"))
for(s=0;s<r.gm(r);++s)q.q(0,r.V(0,s))
return q}}
A.ci.prototype={
eW(a,b,c,d){var s,r=this.b
A.as(r,"start")
s=this.c
if(s!=null){A.as(s,"end")
if(r>s)throw A.a(A.ak(r,0,s,"start",null))}},
gfd(){var s=J.E(this.a),r=this.c
if(r==null||r>s)return s
return r},
gh9(){var s=J.E(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.E(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
V(a,b){var s=this,r=s.gh9()+b
if(b<0||r>=s.gfd())throw A.a(A.eS(b,s.gm(0),s,null,"index"))
return J.du(s.a,r)},
av(a,b){var s,r,q=this
A.as(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.c7(q.$ti.i("c7<1>"))
return A.bf(q.a,s,r,q.$ti.c)},
a7(a,b){var s,r,q,p=this
A.as(b,"count")
s=p.c
r=p.b
q=r+b
if(s==null)return A.bf(p.a,r,q,p.$ti.c)
else{if(s<q)return p
return A.bf(p.a,r,q,p.$ti.c)}},
aL(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.C(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.hJ(0,n):J.o1(0,n)}r=A.aN(s,m.V(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.b.j(r,q,m.V(n,o+q))
if(m.gm(n)<l)throw A.a(A.a2(p))}return r},
aK(a){return this.aL(0,!0)}}
A.ad.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s,r=this,q=r.a,p=J.C(q),o=p.gm(q)
if(r.b!==o)throw A.a(A.a2(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.V(q,s);++r.c
return!0},
$iQ:1}
A.bA.prototype={
gn(a){return new A.dQ(J.r(this.a),this.b,A.l(this).i("dQ<1,2>"))},
gm(a){return J.E(this.a)},
gL(a){return J.c3(this.a)},
gU(a){return this.b.$1(J.hb(this.a))},
gO(a){return this.b.$1(J.hc(this.a))},
gau(a){return this.b.$1(J.nM(this.a))},
V(a,b){return this.b.$1(J.du(this.a,b))}}
A.c6.prototype={$iA:1}
A.dQ.prototype={
k(){var s=this,r=s.b
if(r.k()){s.a=s.c.$1(r.gl())
return!0}s.a=null
return!1},
gl(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iQ:1}
A.W.prototype={
gm(a){return J.E(this.a)},
V(a,b){return this.b.$1(J.du(this.a,b))}}
A.v.prototype={
gn(a){return new A.bI(J.r(this.a),this.b,this.$ti.i("bI<1>"))},
aj(a,b,c){var s=this.$ti
return new A.bA(this,s.a4(c).i("1(2)").a(b),s.i("@<1>").a4(c).i("bA<1,2>"))}}
A.bI.prototype={
k(){var s,r
for(s=this.a,r=this.b;s.k();)if(r.$1(s.gl()))return!0
return!1},
gl(){return this.a.gl()},
$iQ:1}
A.ba.prototype={
gn(a){return new A.dI(J.r(this.a),this.b,B.ac,this.$ti.i("dI<1,2>"))}}
A.dI.prototype={
gl(){var s=this.d
return s==null?this.$ti.y[1].a(s):s},
k(){var s,r,q=this,p=q.c
if(p==null)return!1
for(s=q.a,r=q.b;!p.k();){q.d=null
if(s.k()){q.c=null
p=J.r(r.$1(s.gl()))
q.c=p}else return!1}q.d=q.c.gl()
return!0},
$iQ:1}
A.ck.prototype={
gn(a){var s=this.a
return new A.e3(s.gn(s),this.b,A.l(this).i("e3<1>"))}}
A.dG.prototype={
gm(a){var s=this.a,r=s.gm(s)
s=this.b
if(r>s)return s
return r},
$iA:1}
A.e3.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gl(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gl()},
$iQ:1}
A.bD.prototype={
av(a,b){A.cL(b,"count",t.p)
A.as(b,"count")
return new A.bD(this.a,this.b+b,A.l(this).i("bD<1>"))},
gn(a){var s=this.a
return new A.dX(s.gn(s),this.b,A.l(this).i("dX<1>"))}}
A.cS.prototype={
gm(a){var s=this.a,r=s.gm(s)-this.b
if(r>=0)return r
return 0},
av(a,b){A.cL(b,"count",t.p)
A.as(b,"count")
return new A.cS(this.a,this.b+b,this.$ti)},
$iA:1}
A.dX.prototype={
k(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.k()
this.b=0
return s.k()},
gl(){return this.a.gl()},
$iQ:1}
A.c7.prototype={
gn(a){return B.ac},
gL(a){return!0},
gm(a){return 0},
gU(a){throw A.a(A.a5())},
gO(a){throw A.a(A.a5())},
gau(a){throw A.a(A.a5())},
V(a,b){throw A.a(A.ak(b,0,0,"index",null))},
p(a,b){return!1},
b0(a,b){this.$ti.i("o(1)").a(b)
return!0},
N(a,b){this.$ti.i("o(1)").a(b)
return!1},
bK(a,b){this.$ti.i("o(1)").a(b)
throw A.a(A.a5())},
M(a,b){return""},
aY(a,b){this.$ti.i("o(1)").a(b)
return this},
aj(a,b,c){this.$ti.a4(c).i("1(2)").a(b)
return new A.c7(c.i("c7<0>"))},
av(a,b){A.as(b,"count")
return this},
aL(a,b){var s=J.hJ(0,this.$ti.c)
return s},
aK(a){return this.aL(0,!0)}}
A.dH.prototype={
k(){return!1},
gl(){throw A.a(A.a5())},
$iQ:1}
A.bg.prototype={
gn(a){return new A.bJ(J.r(this.a),this.$ti.i("bJ<1>"))}}
A.bJ.prototype={
k(){var s,r
for(s=this.a,r=this.$ti.c;s.k();)if(r.b(s.gl()))return!0
return!1},
gl(){return this.$ti.c.a(this.a.gl())},
$iQ:1}
A.bv.prototype={
gm(a){var s=this.a
return s.gm(s)},
gL(a){var s=this.a
return s.gL(s)},
ga5(a){var s=this.a
return s.ga5(s)},
gU(a){var s=this.a
return new A.bi(this.b,s.gU(s))},
gau(a){var s=this.a
return new A.bi(this.b,s.gau(s))},
V(a,b){var s=this.a
return new A.bi(b+this.b,s.V(s,b))},
p(a,b){var s,r,q,p=null,o=null,n=!1
if(t.ei.b(b)){s=b.a
if(A.b4(s)){A.P(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.by()
n=this.a
n=n.av(n,p-this.b)
q=n.gn(n)
return q.k()&&J.j(q.gl(),o)}return!1},
av(a,b){var s=this.a
A.cL(b,"count",t.p)
A.as(b,"count")
return new A.bv(s.av(s,b),b+this.b,A.l(this).i("bv<1>"))},
gn(a){var s=this.a
return new A.c8(s.gn(s),this.b,A.l(this).i("c8<1>"))}}
A.cR.prototype={
gO(a){var s,r=this.a,q=r.gm(r)
if(q<=0)throw A.a(A.a5())
s=r.gO(r)
if(q!==r.gm(r))throw A.a(A.a2(this))
return new A.bi(q-1+this.b,s)},
p(a,b){var s,r,q,p=null,o=null,n=!1
if(t.ei.b(b)){s=b.a
if(A.b4(s)){A.P(s)
r=b.b
n=s>=this.b
o=r
p=s}}if(n){if(typeof p!=="number")return p.by()
q=p-this.b
n=this.a
return q<n.gm(n)&&J.j(n.V(n,q),o)}return!1},
av(a,b){var s=this.a
A.cL(b,"count",t.p)
A.as(b,"count")
return new A.cR(s.av(s,b),this.b+b,this.$ti)},
$iA:1}
A.c8.prototype={
k(){if(++this.c>=0&&this.a.k())return!0
this.c=-2
return!1},
gl(){var s=this.c
return s>=0?new A.bi(this.b+s,this.a.gl()):A.K(A.a5())},
$iQ:1}
A.aL.prototype={
sm(a,b){throw A.a(A.Z("Cannot change the length of a fixed-length list"))},
q(a,b){A.af(a).i("aL.E").a(b)
throw A.a(A.Z("Cannot add to a fixed-length list"))},
C(a,b){throw A.a(A.Z("Cannot remove from a fixed-length list"))},
az(a,b){A.af(a).i("o(aL.E)").a(b)
throw A.a(A.Z("Cannot remove from a fixed-length list"))}}
A.aQ.prototype={
j(a,b,c){A.P(b)
A.l(this).i("aQ.E").a(c)
throw A.a(A.Z("Cannot modify an unmodifiable list"))},
sm(a,b){throw A.a(A.Z("Cannot change the length of an unmodifiable list"))},
q(a,b){A.l(this).i("aQ.E").a(b)
throw A.a(A.Z("Cannot add to an unmodifiable list"))},
C(a,b){throw A.a(A.Z("Cannot remove from an unmodifiable list"))},
az(a,b){A.l(this).i("o(aQ.E)").a(b)
throw A.a(A.Z("Cannot remove from an unmodifiable list"))},
bx(a,b){A.l(this).i("i(aQ.E,aQ.E)?").a(b)
throw A.a(A.Z("Cannot modify an unmodifiable list"))},
ai(a,b,c,d,e){A.l(this).i("h<aQ.E>").a(d)
throw A.a(A.Z("Cannot modify an unmodifiable list"))},
bk(a,b,c,d){return this.ai(0,b,c,d,0)},
bo(a,b,c,d){throw A.a(A.Z("Cannot modify an unmodifiable list"))}}
A.d7.prototype={}
A.fL.prototype={
gm(a){return J.E(this.a)},
V(a,b){var s=J.E(this.a)
if(0>b||b>=s)A.K(A.eS(b,s,this,null,"index"))
return b}}
A.dP.prototype={
h(a,b){return this.A(b)?J.f(this.a,A.P(b)):null},
gm(a){return J.E(this.a)},
gac(){return A.bf(this.a,0,null,this.$ti.c)},
gH(){return new A.fL(this.a)},
gL(a){return J.c3(this.a)},
ga5(a){return J.cJ(this.a)},
b7(a){return J.a1(this.a,a)},
A(a){return A.b4(a)&&a>=0&&a<J.E(this.a)},
ao(a,b){var s,r,q,p
this.$ti.i("~(i,1)").a(b)
s=this.a
r=J.C(s)
q=r.gm(s)
for(p=0;p<q;++p){b.$2(p,r.h(s,p))
if(q!==r.gm(s))throw A.a(A.a2(s))}}}
A.ce.prototype={
gm(a){return J.E(this.a)},
V(a,b){var s=this.a,r=J.C(s)
return r.V(s,r.gm(s)-1-b)}}
A.eu.prototype={}
A.bi.prototype={$r:"+(1,2)",$s:1}
A.dd.prototype={$r:"+column,type(1,2)",$s:2}
A.cw.prototype={$r:"+compactCharOffset,lineEndingIndex(1,2)",$s:3}
A.bj.prototype={$r:"+end,start(1,2)",$s:4}
A.ej.prototype={$r:"+indent,trailingBreaks(1,2)",$s:5}
A.de.prototype={$r:"+nearestLineEnding,nextNodeColStart(1,2)",$s:6}
A.ek.prototype={$r:"+index,keyNode,valueNode(1,2,3)",$s:7}
A.dD.prototype={}
A.dC.prototype={
gL(a){return this.gm(this)===0},
ga5(a){return this.gm(this)!==0},
t(a){return A.mE(this)},
j(a,b,c){var s=A.l(this)
s.c.a(b)
s.y[1].a(c)
A.nX()},
C(a,b){A.nX()},
gG(){return new A.df(this.hx(),A.l(this).i("df<a_<1,2>>"))},
hx(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gG(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gH(),o=o.gn(o),n=A.l(s),m=n.y[1],n=n.i("a_<1,2>")
case 2:if(!o.k()){r=3
break}l=o.gl()
k=s.h(0,l)
r=4
return a.b=new A.a_(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$it:1}
A.x.prototype={
gm(a){return this.b.length},
gdP(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
b7(a){return B.b.p(this.b,a)},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
h(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
ao(a,b){var s,r,q,p
this.$ti.i("~(1,2)").a(b)
s=this.gdP()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gH(){return new A.cs(this.gdP(),this.$ti.i("cs<1>"))},
gac(){return new A.cs(this.b,this.$ti.i("cs<2>"))}}
A.cs.prototype={
gm(a){return this.a.length},
gL(a){return 0===this.a.length},
ga5(a){return 0!==this.a.length},
gn(a){var s=this.a
return new A.ct(s,s.length,this.$ti.i("ct<1>"))}}
A.ct.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iQ:1}
A.dE.prototype={
q(a,b){A.l(this).c.a(b)
A.nY()},
C(a,b){A.nY()}}
A.cP.prototype={
gm(a){return this.b},
gL(a){return this.b===0},
ga5(a){return this.b!==0},
gn(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.ct(s,s.length,r.$ti.i("ct<1>"))},
p(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.eT.prototype={
a9(a,b){if(b==null)return!1
return b instanceof A.cU&&this.a.a9(0,b.a)&&A.ni(this)===A.ni(b)},
gZ(a){return A.f6(this.a,A.ni(this),B.n,B.n)},
t(a){var s=B.b.M([A.bp(this.$ti.c)],", ")
return this.a.t(0)+" with "+("<"+s+">")}}
A.cU.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.v0(A.jY(this.a),this.$ti)}}
A.dW.prototype={}
A.i9.prototype={
aW(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.dT.prototype={
t(a){return"Null check operator used on a null value"}}
A.f_.prototype={
t(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.fo.prototype={
t(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.f5.prototype={
t(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"},
$iaE:1}
A.aD.prototype={
t(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.q1(r==null?"unknown":r)+"'"},
$ibu:1,
ghX(){return this},
$C:"$1",
$R:1,
$D:null}
A.eJ.prototype={$C:"$0",$R:0}
A.eK.prototype={$C:"$2",$R:2}
A.fm.prototype={}
A.fk.prototype={
t(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.q1(s)+"'"}}
A.cO.prototype={
a9(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cO))return!1
return this.$_target===b.$_target&&this.a===b.a},
gZ(a){return(A.eB(this.a)^A.fc(this.$_target))>>>0},
t(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.fd(this.a)+"'")}}
A.fe.prototype={
t(a){return"RuntimeError: "+this.a}}
A.aX.prototype={
gm(a){return this.a},
gL(a){return this.a===0},
ga5(a){return this.a!==0},
gH(){return new A.X(this,A.l(this).i("X<1>"))},
gac(){return new A.aH(this,A.l(this).i("aH<2>"))},
gG(){return new A.U(this,A.l(this).i("U<1,2>"))},
A(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.em(a)},
em(a){var s=this.d
if(s==null)return!1
return this.bs(s[this.br(a)],a)>=0},
b7(a){return new A.X(this,A.l(this).i("X<1>")).N(0,new A.hM(this,a))},
R(a,b){A.l(this).i("t<1,2>").a(b).ao(0,new A.hL(this))},
h(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.en(b)},
en(a){var s,r,q=this.d
if(q==null)return null
s=q[this.br(a)]
r=this.bs(s,a)
if(r<0)return null
return s[r].b},
j(a,b,c){var s,r,q=this,p=A.l(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.du(s==null?q.b=q.cJ():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.du(r==null?q.c=q.cJ():r,b,c)}else q.ep(b,c)},
ep(a,b){var s,r,q,p,o=this,n=A.l(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.cJ()
r=o.br(a)
q=s[r]
if(q==null)s[r]=[o.cK(a,b)]
else{p=o.bs(q,a)
if(p>=0)q[p].b=b
else q.push(o.cK(a,b))}},
cg(a,b){var s,r,q=this,p=A.l(q)
p.c.a(a)
p.i("2()").a(b)
if(q.A(a)){s=q.h(0,a)
return s==null?p.y[1].a(s):s}r=b.$0()
q.j(0,a,r)
return r},
C(a,b){var s=this
if(typeof b=="string")return s.ds(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.ds(s.c,b)
else return s.eo(b)},
eo(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.br(a)
r=n[s]
q=o.bs(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.dt(p)
if(r.length===0)delete n[s]
return p.b},
bJ(a){var s=this
if(s.a>0){s.b=s.c=s.d=s.e=s.f=null
s.a=0
s.cI()}},
ao(a,b){var s,r,q=this
A.l(q).i("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.a(A.a2(q))
s=s.c}},
du(a,b,c){var s,r=A.l(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.cK(b,c)
else s.b=c},
ds(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.dt(s)
delete a[b]
return s.b},
cI(){this.r=this.r+1&1073741823},
cK(a,b){var s=this,r=A.l(s),q=new A.hQ(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.cI()
return q},
dt(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.cI()},
br(a){return J.ar(a)&1073741823},
bs(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.j(a[r].a,b))return r
return-1},
t(a){return A.mE(this)},
cJ(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ihP:1}
A.hM.prototype={
$1(a){var s=this.a
return J.j(s.h(0,A.l(s).c.a(a)),this.b)},
$S(){return A.l(this.a).i("o(1)")}}
A.hL.prototype={
$2(a,b){var s=this.a,r=A.l(s)
s.j(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.l(this.a).i("~(1,2)")}}
A.hQ.prototype={}
A.X.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
gn(a){var s=this.a
return new A.an(s,s.r,s.e,this.$ti.i("an<1>"))},
p(a,b){return this.a.A(b)}}
A.an.prototype={
gl(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.a(A.a2(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iQ:1}
A.aH.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
gn(a){var s=this.a
return new A.aG(s,s.r,s.e,this.$ti.i("aG<1>"))}}
A.aG.prototype={
gl(){return this.d},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.a(A.a2(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iQ:1}
A.U.prototype={
gm(a){return this.a.a},
gL(a){return this.a.a===0},
gn(a){var s=this.a
return new A.bz(s,s.r,s.e,this.$ti.i("bz<1,2>"))}}
A.bz.prototype={
gl(){var s=this.d
s.toString
return s},
k(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.a(A.a2(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.a_(s.a,s.b,r.$ti.i("a_<1,2>"))
r.c=s.c
return!0}},
$iQ:1}
A.dM.prototype={
br(a){return A.eB(a)&1073741823},
bs(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.kK.prototype={
$1(a){return this.a(a)},
$S:3}
A.kL.prototype={
$2(a,b){return this.a(a,b)},
$S:52}
A.kM.prototype={
$1(a){return this.a(A.d(a))},
$S:18}
A.aT.prototype={
t(a){return this.e9(!1)},
e9(a){var s,r,q,p,o,n=this.fj(),m=this.cF(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.b(m,q)
o=m[q]
l=a?l+A.od(o):l+A.n(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
fj(){var s,r=this.$s
while($.iO.length<=r)B.b.q($.iO,null)
s=$.iO[r]
if(s==null){s=this.f4()
B.b.j($.iO,r,s)}return s},
f4(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.mx(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.j(j,q,r[s])}}return A.mD(j,k)}}
A.bh.prototype={
cF(){return[this.a,this.b]},
a9(a,b){if(b==null)return!1
return b instanceof A.bh&&this.$s===b.$s&&J.j(this.a,b.a)&&J.j(this.b,b.b)},
gZ(a){return A.f6(this.$s,this.a,this.b,B.n)}}
A.dc.prototype={
cF(){return[this.a,this.b,this.c]},
a9(a,b){var s=this
if(b==null)return!1
return b instanceof A.dc&&s.$s===b.$s&&J.j(s.a,b.a)&&J.j(s.b,b.b)&&J.j(s.c,b.c)},
gZ(a){var s=this
return A.f6(s.$s,s.a,s.b,s.c)}}
A.bx.prototype={
t(a){return"RegExp/"+this.a+"/"+this.b.flags},
gdR(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.my(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
gfC(){var s=this,r=s.d
if(r!=null)return r
r=s.b
return s.d=A.my(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"y")},
f5(){var s,r=this.a
if(!B.a.p(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
ej(a){var s=this.b.exec(a)
if(s==null)return null
return new A.db(s)},
cb(a,b,c){var s=b.length
if(c>s)throw A.a(A.ak(c,0,s,null,null))
return new A.fz(this,b,c)},
ca(a,b){return this.cb(0,b,0)},
cE(a,b){var s,r=this.gdR()
if(r==null)r=A.fW(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.db(s)},
fe(a,b){var s,r=this.gfC()
if(r==null)r=A.fW(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.db(s)},
bM(a,b,c){if(c<0||c>b.length)throw A.a(A.ak(c,0,b.length,null,null))
return this.fe(b,c)},
$id2:1,
$irb:1}
A.db.prototype={
gI(){return this.b.index},
gK(){var s=this.b
return s.index+s[0].length},
h(a,b){var s
A.P(b)
s=this.b
if(!(b>=0&&b<s.length))return A.b(s,b)
return s[b]},
$id1:1,
$idV:1}
A.fz.prototype={
gn(a){return new A.fA(this.a,this.b,this.c)}}
A.fA.prototype={
gl(){var s=this.d
return s==null?t.cz.a(s):s},
k(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cE(l,s)
if(p!=null){m.d=p
o=p.gK()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.b(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.b(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iQ:1}
A.d6.prototype={
gK(){return this.a+this.c.length},
h(a,b){A.P(b)
if(b!==0)throw A.a(A.i0(b,null))
return this.c},
$id1:1,
gI(){return this.a}}
A.fM.prototype={
gn(a){return new A.fN(this.a,this.b,this.c)},
gU(a){var s=this.b,r=this.a.indexOf(s,this.c)
if(r>=0)return new A.d6(r,s)
throw A.a(A.a5())}}
A.fN.prototype={
k(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.d6(s,o)
q.c=r===q.c?r+1:r
return!0},
gl(){var s=this.d
s.toString
return s},
$iQ:1}
A.fC.prototype={
c3(){var s=this.b
if(s===this)throw A.a(new A.ca("Local '"+this.a+"' has not been initialized."))
return s},
aR(){var s=this.b
if(s===this)throw A.a(A.o7(this.a))
return s}}
A.cc.prototype={
gaJ(a){return B.fd},
ho(a,b,c){var s=new DataView(a,b)
return s},
eh(a){return this.ho(a,0,null)},
$iao:1,
$icc:1}
A.dR.prototype={
ghp(a){if(((a.$flags|0)&2)!==0)return new A.iW(a.buffer)
else return a.buffer},
fm(a,b,c,d){var s=A.ak(b,0,c,d,null)
throw A.a(s)},
dv(a,b,c,d){if(b>>>0!==b||b>c)this.fm(a,b,c,d)}}
A.iW.prototype={
eh(a){var s=A.r4(this.a,0,null)
s.$flags=3
return s}}
A.f2.prototype={
gaJ(a){return B.fe},
$iao:1}
A.bb.prototype={
gm(a){return a.length},
$ic9:1}
A.bm.prototype={
j(a,b,c){A.P(b)
A.P(c)
a.$flags&2&&A.L(a)
A.fX(b,a,a.length)
a[b]=c},
ai(a,b,c,d,e){var s,r,q,p
t.hb.a(d)
a.$flags&2&&A.L(a,5)
if(t.eB.b(d)){s=a.length
this.dv(a,b,s,"start")
this.dv(a,c,s,"end")
if(b>c)A.K(A.ak(b,0,c,null,null))
r=c-b
if(e<0)A.K(A.a6(e))
q=d.length
if(q-e<r)A.K(A.bF("Not enough elements"))
p=e!==0||q!==r?d.subarray(e,e+r):d
a.set(p,b)
return}this.eO(a,b,c,d,e)},
bk(a,b,c,d){return this.ai(a,b,c,d,0)},
$iA:1,
$ih:1,
$ip:1}
A.f3.prototype={
gaJ(a){return B.ff},
h(a,b){A.P(b)
A.fX(b,a,a.length)
return a[b]},
$iao:1}
A.f4.prototype={
gaJ(a){return B.fh},
h(a,b){A.P(b)
A.fX(b,a,a.length)
return a[b]},
$iao:1,
$imJ:1}
A.dS.prototype={
gaJ(a){return B.fi},
h(a,b){A.P(b)
A.fX(b,a,a.length)
return a[b]},
co(a,b,c){return new Uint32Array(a.subarray(b,A.p4(b,c,a.length)))},
$iao:1,
$imK:1}
A.cd.prototype={
gaJ(a){return B.fj},
gm(a){return a.length},
h(a,b){A.P(b)
A.fX(b,a,a.length)
return a[b]},
$iao:1,
$icd:1,
$imL:1}
A.eg.prototype={}
A.eh.prototype={}
A.bc.prototype={
i(a){return A.ep(v.typeUniverse,this,a)},
a4(a){return A.oL(v.typeUniverse,this,a)}}
A.fG.prototype={}
A.iU.prototype={
t(a){return A.aI(this.a,null)}}
A.fE.prototype={
t(a){return this.a}}
A.dg.prototype={$ibG:1}
A.el.prototype={
gl(){var s=this.b
return s==null?this.$ti.c.a(s):s},
fY(a,b){var s,r,q
a=A.P(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
k(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.k()){o.b=s.gl()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.fY(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.oG
return!1}if(0>=p.length)return A.b(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.oG
throw n
return!1}if(0>=p.length)return A.b(p,-1)
o.a=p.pop()
m=1
continue}throw A.a(A.bF("sync*"))}return!1},
hZ(a){var s,r,q=this
if(a instanceof A.df){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.q(r,q.a)
q.a=s
return 2}else{q.d=J.r(a)
return 2}},
$iQ:1}
A.df.prototype={
gn(a){return new A.el(this.a(),this.$ti.i("el<1>"))}}
A.ed.prototype={
h(a,b){if(!this.y.$1(b))return null
return this.eK(b)},
j(a,b,c){var s=this.$ti
this.eM(s.c.a(b),s.y[1].a(c))},
A(a){if(!this.y.$1(a))return!1
return this.eJ(a)},
C(a,b){if(!this.y.$1(b))return null
return this.eL(b)},
br(a){return this.x.$1(this.$ti.c.a(a))&1073741823},
bs(a,b){var s,r,q,p
if(a==null)return-1
s=a.length
for(r=this.$ti.c,q=this.w,p=0;p<s;++p)if(q.$2(r.a(a[p].a),r.a(b)))return p
return-1}}
A.iM.prototype={
$1(a){return this.a.b(a)},
$S:4}
A.cr.prototype={
c2(){return new A.cr(A.l(this).i("cr<1>"))},
gn(a){return new A.ec(this,this.f3(),A.l(this).i("ec<1>"))},
gm(a){return this.a},
gL(a){return this.a===0},
ga5(a){return this.a!==0},
p(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
return s==null?!1:s[b]!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
return r==null?!1:r[b]!=null}else return this.cv(b)},
cv(a){var s=this.d
if(s==null)return!1
return this.b_(s[this.aZ(a)],a)>=0},
q(a,b){var s,r,q=this
A.l(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bz(s==null?q.b=A.mT():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bz(r==null?q.c=A.mT():r,b)}else return q.cr(b)},
cr(a){var s,r,q,p=this
A.l(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.mT()
r=p.aZ(a)
q=s[r]
if(q==null)s[r]=[a]
else{if(p.b_(q,a)>=0)return!1
q.push(a)}++p.a
p.e=null
return!0},
C(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.bF(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.bF(s.c,b)
else return s.cP(b)},
cP(a){var s,r,q,p=this,o=p.d
if(o==null)return!1
s=p.aZ(a)
r=o[s]
q=p.b_(r,a)
if(q<0)return!1;--p.a
p.e=null
r.splice(q,1)
if(0===r.length)delete o[s]
return!0},
f3(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.aN(i.a,null,!1,t.z)
s=i.b
r=0
if(s!=null){q=Object.getOwnPropertyNames(s)
p=q.length
for(o=0;o<p;++o){h[r]=q[o];++r}}n=i.c
if(n!=null){q=Object.getOwnPropertyNames(n)
p=q.length
for(o=0;o<p;++o){h[r]=+q[o];++r}}m=i.d
if(m!=null){q=Object.getOwnPropertyNames(m)
p=q.length
for(o=0;o<p;++o){l=m[q[o]]
k=l.length
for(j=0;j<k;++j){h[r]=l[j];++r}}}return i.e=h},
bz(a,b){A.l(this).c.a(b)
if(a[b]!=null)return!1
a[b]=0;++this.a
this.e=null
return!0},
bF(a,b){if(a!=null&&a[b]!=null){delete a[b];--this.a
this.e=null
return!0}else return!1},
aZ(a){return J.ar(a)&1073741823},
b_(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.j(a[r],b))return r
return-1}}
A.d9.prototype={
c2(){return new A.d9(this.$ti)},
aZ(a){return A.eB(a)&1073741823},
b_(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.ec.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.a(A.a2(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iQ:1}
A.aS.prototype={
c2(){return new A.aS(A.l(this).i("aS<1>"))},
gn(a){var s=this,r=new A.cu(s,s.r,A.l(s).i("cu<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gL(a){return this.a===0},
ga5(a){return this.a!==0},
p(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.M.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.M.a(r[b])!=null}else return this.cv(b)},
cv(a){var s=this.d
if(s==null)return!1
return this.b_(s[this.aZ(a)],a)>=0},
gU(a){var s=this.e
if(s==null)throw A.a(A.bF("No elements"))
return A.l(this).c.a(s.a)},
gO(a){var s=this.f
if(s==null)throw A.a(A.bF("No elements"))
return A.l(this).c.a(s.a)},
q(a,b){var s,r,q=this
A.l(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bz(s==null?q.b=A.mU():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bz(r==null?q.c=A.mU():r,b)}else return q.cr(b)},
cr(a){var s,r,q,p=this
A.l(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.mU()
r=p.aZ(a)
q=s[r]
if(q==null)s[r]=[p.cu(a)]
else{if(p.b_(q,a)>=0)return!1
q.push(p.cu(a))}return!0},
C(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.bF(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.bF(s.c,b)
else return s.cP(b)},
cP(a){var s,r,q,p,o=this,n=o.d
if(n==null)return!1
s=o.aZ(a)
r=n[s]
q=o.b_(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete n[s]
o.ec(p)
return!0},
bz(a,b){A.l(this).c.a(b)
if(t.M.a(a[b])!=null)return!1
a[b]=this.cu(b)
return!0},
bF(a,b){var s
if(a==null)return!1
s=t.M.a(a[b])
if(s==null)return!1
this.ec(s)
delete a[b]
return!0},
dw(){this.r=this.r+1&1073741823},
cu(a){var s,r=this,q=new A.fJ(A.l(r).c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.dw()
return q},
ec(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.dw()},
aZ(a){return J.ar(a)&1073741823},
b_(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.j(a[r].a,b))return r
return-1},
$imB:1}
A.da.prototype={
c2(){return new A.da(this.$ti)},
aZ(a){return A.eB(a)&1073741823},
b_(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;++r){q=a[r].a
if(q==null?b==null:q===b)return r}return-1}}
A.fJ.prototype={}
A.cu.prototype={
gl(){var s=this.d
return s==null?this.$ti.c.a(s):s},
k(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.a(A.a2(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.i("1?").a(r.a)
s.c=r.b
return!0}},
$iQ:1}
A.e4.prototype={
gm(a){return J.E(this.a)},
h(a,b){return J.du(this.a,A.P(b))}}
A.hR.prototype={
$2(a,b){this.a.j(0,this.b.a(a),this.c.a(b))},
$S:42}
A.w.prototype={
gn(a){return new A.ad(a,this.gm(a),A.af(a).i("ad<w.E>"))},
V(a,b){return this.h(a,b)},
ao(a,b){var s,r
A.af(a).i("~(w.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){b.$1(this.h(a,r))
if(s!==this.gm(a))throw A.a(A.a2(a))}},
gL(a){return this.gm(a)===0},
ga5(a){return!this.gL(a)},
gU(a){if(this.gm(a)===0)throw A.a(A.a5())
return this.h(a,0)},
gO(a){if(this.gm(a)===0)throw A.a(A.a5())
return this.h(a,this.gm(a)-1)},
gau(a){if(this.gm(a)===0)throw A.a(A.a5())
if(this.gm(a)>1)throw A.a(A.eW())
return this.h(a,0)},
p(a,b){var s,r=this.gm(a)
for(s=0;s<r;++s){if(J.j(this.h(a,s),b))return!0
if(r!==this.gm(a))throw A.a(A.a2(a))}return!1},
b0(a,b){var s,r
A.af(a).i("o(w.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){if(!b.$1(this.h(a,r)))return!1
if(s!==this.gm(a))throw A.a(A.a2(a))}return!0},
N(a,b){var s,r
A.af(a).i("o(w.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){if(b.$1(this.h(a,r)))return!0
if(s!==this.gm(a))throw A.a(A.a2(a))}return!1},
bK(a,b){var s,r,q
A.af(a).i("o(w.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){q=this.h(a,r)
if(b.$1(q))return q
if(s!==this.gm(a))throw A.a(A.a2(a))}throw A.a(A.a5())},
M(a,b){var s
if(this.gm(a)===0)return""
s=A.i7("",a,b)
return s.charCodeAt(0)==0?s:s},
aY(a,b){var s=A.af(a)
return new A.v(a,s.i("o(w.E)").a(b),s.i("v<w.E>"))},
dm(a,b){return new A.bg(a,b.i("bg<0>"))},
aj(a,b,c){var s=A.af(a)
return new A.W(a,s.a4(c).i("1(w.E)").a(b),s.i("@<w.E>").a4(c).i("W<1,2>"))},
av(a,b){return A.bf(a,b,null,A.af(a).i("w.E"))},
aL(a,b){var s,r,q,p,o=this
if(o.gL(a)){s=J.hJ(0,A.af(a).i("w.E"))
return s}r=o.h(a,0)
q=A.aN(o.gm(a),r,!0,A.af(a).i("w.E"))
for(p=1;p<o.gm(a);++p)B.b.j(q,p,o.h(a,p))
return q},
aK(a){return this.aL(a,!0)},
q(a,b){var s
A.af(a).i("w.E").a(b)
s=this.gm(a)
this.sm(a,s+1)
this.j(a,s,b)},
C(a,b){var s
for(s=0;s<this.gm(a);++s)if(J.j(this.h(a,s),b)){this.f2(a,s,s+1)
return!0}return!1},
f2(a,b,c){var s,r=this,q=r.gm(a),p=c-b
for(s=c;s<q;++s)r.j(a,s-p,r.h(a,s))
r.sm(a,q-p)},
az(a,b){this.fl(a,A.af(a).i("o(w.E)").a(b),!1)},
fl(a,b,c){var s,r,q,p,o=this,n=A.af(a)
n.i("o(w.E)").a(b)
s=A.c([],n.i("R<w.E>"))
r=o.gm(a)
for(q=0;q<r;++q){p=o.h(a,q)
if(J.j(b.$1(p),!1))B.b.q(s,p)
if(r!==o.gm(a))throw A.a(A.a2(a))}if(s.length!==o.gm(a)){o.bk(a,0,s.length,s)
o.sm(a,s.length)}},
bI(a,b){return new A.c5(a,A.af(a).i("@<w.E>").a4(b).i("c5<1,2>"))},
bx(a,b){var s,r=A.af(a)
r.i("i(w.E,w.E)?").a(b)
s=b==null?A.uh():b
A.ff(a,0,this.gm(a)-1,s,r.i("w.E"))},
bo(a,b,c,d){var s,r,q=A.af(a)
q.i("w.E?").a(d)
s=d==null?q.i("w.E").a(d):d
A.bC(b,c,this.gm(a))
for(r=b;r<c;++r)this.j(a,r,s)},
ai(a,b,c,d,e){var s,r,q,p,o
A.af(a).i("h<w.E>").a(d)
A.bC(b,c,this.gm(a))
s=c-b
if(s===0)return
A.as(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.hf(d,e).aL(0,!1)
r=0}p=J.C(q)
if(r+s>p.gm(q))throw A.a(A.o0())
if(r<b)for(o=s-1;o>=0;--o)this.j(a,b+o,p.h(q,r+o))
else for(o=0;o<s;++o)this.j(a,b+o,p.h(q,r+o))},
bk(a,b,c,d){return this.ai(a,b,c,d,0)},
bq(a,b){var s
A.af(a).i("o(w.E)").a(b)
for(s=0;s<this.gm(a);++s)if(b.$1(this.h(a,s)))return s
return-1},
bg(a,b,c){var s,r=this
A.af(a).i("w.E").a(c)
A.h0(b,"index",t.p)
s=r.gm(a)
A.d4(b,0,s,"index")
r.q(a,c)
if(b!==s){r.ai(a,b+1,s+1,a,b)
r.j(a,b,c)}},
t(a){return A.hI(a,"[","]")},
$iA:1,
$ih:1,
$ip:1}
A.G.prototype={
ao(a,b){var s,r,q,p=A.l(this)
p.i("~(G.K,G.V)").a(b)
for(s=this.gH(),s=s.gn(s),p=p.i("G.V");s.k();){r=s.gl()
q=this.h(0,r)
b.$2(r,q==null?p.a(q):q)}},
b7(a){var s
for(s=this.gH(),s=s.gn(s);s.k();)if(J.j(this.h(0,s.gl()),a))return!0
return!1},
eD(a){var s,r,q,p=this,o=A.l(p)
o.i("G.V(G.K,G.V)").a(a)
for(s=p.gH(),s=s.gn(s),o=o.i("G.V");s.k();){r=s.gl()
q=p.h(0,r)
p.j(0,r,a.$2(r,q==null?o.a(q):q))}},
gG(){var s=this.gH()
return s.aj(s,new A.hT(this),A.l(this).i("a_<G.K,G.V>"))},
hm(a){var s,r
A.l(this).i("h<a_<G.K,G.V>>").a(a)
for(s=a.gn(a);s.k();){r=s.gl()
this.j(0,r.a,r.b)}},
az(a,b){var s,r,q,p,o,n=this,m=A.l(n)
m.i("o(G.K,G.V)").a(b)
s=A.c([],m.i("R<G.K>"))
for(r=n.gH(),r=r.gn(r),m=m.i("G.V");r.k();){q=r.gl()
p=n.h(0,q)
if(b.$2(q,p==null?m.a(p):p))B.b.q(s,q)}for(m=s.length,o=0;o<s.length;s.length===m||(0,A.D)(s),++o)n.C(0,s[o])},
A(a){var s=this.gH()
return s.p(s,a)},
gm(a){var s=this.gH()
return s.gm(s)},
gL(a){var s=this.gH()
return s.gL(s)},
ga5(a){var s=this.gH()
return s.ga5(s)},
gac(){return new A.ee(this,A.l(this).i("ee<G.K,G.V>"))},
t(a){return A.mE(this)},
$it:1}
A.hT.prototype={
$1(a){var s=this.a,r=A.l(s)
r.i("G.K").a(a)
s=s.h(0,a)
if(s==null)s=r.i("G.V").a(s)
return new A.a_(a,s,r.i("a_<G.K,G.V>"))},
$S(){return A.l(this.a).i("a_<G.K,G.V>(G.K)")}}
A.hU.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.n(a)
r.a=(r.a+=s)+": "
s=A.n(b)
r.a+=s},
$S:22}
A.d8.prototype={}
A.ee.prototype={
gm(a){var s=this.a
return s.gm(s)},
gL(a){var s=this.a
return s.gL(s)},
ga5(a){var s=this.a
return s.ga5(s)},
gU(a){var s=this.a,r=s.gH()
r=s.h(0,r.gU(r))
return r==null?this.$ti.y[1].a(r):r},
gau(a){var s=this.a,r=s.gH()
r=s.h(0,r.gau(r))
return r==null?this.$ti.y[1].a(r):r},
gO(a){var s=this.a,r=s.gH()
r=s.h(0,r.gO(r))
return r==null?this.$ti.y[1].a(r):r},
gn(a){var s=this.a,r=s.gH()
return new A.ef(r.gn(r),s,this.$ti.i("ef<1,2>"))}}
A.ef.prototype={
k(){var s=this,r=s.a
if(r.k()){s.c=s.b.h(0,r.gl())
return!0}s.c=null
return!1},
gl(){var s=this.c
return s==null?this.$ti.y[1].a(s):s},
$iQ:1}
A.aC.prototype={
j(a,b,c){var s=A.l(this)
s.i("aC.K").a(b)
s.i("aC.V").a(c)
throw A.a(A.Z("Cannot modify unmodifiable map"))},
C(a,b){throw A.a(A.Z("Cannot modify unmodifiable map"))}}
A.d0.prototype={
h(a,b){return this.a.h(0,b)},
j(a,b,c){var s=A.l(this)
this.a.j(0,s.c.a(b),s.y[1].a(c))},
A(a){return this.a.A(a)},
b7(a){return this.a.b7(a)},
ao(a,b){this.a.ao(0,A.l(this).i("~(1,2)").a(b))},
gL(a){var s=this.a
return s.gL(s)},
ga5(a){var s=this.a
return s.ga5(s)},
gm(a){var s=this.a
return s.gm(s)},
gH(){return this.a.gH()},
C(a,b){return this.a.C(0,b)},
t(a){return this.a.t(0)},
gac(){return this.a.gac()},
gG(){return this.a.gG()},
$it:1}
A.bn.prototype={}
A.bd.prototype={
gL(a){return this.gm(this)===0},
ga5(a){return this.gm(this)!==0},
R(a,b){var s
for(s=J.r(A.l(this).i("h<1>").a(b));s.k();)this.q(0,s.gl())},
ey(a){var s
for(s=J.r(a);s.k();)this.C(0,s.gl())},
hs(a){var s,r
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.D)(a),++r)if(!this.p(0,a[r]))return!1
return!0},
aj(a,b,c){var s=A.l(this)
return new A.c6(this,s.a4(c).i("1(2)").a(b),s.i("@<1>").a4(c).i("c6<1,2>"))},
gau(a){var s,r=this
if(r.gm(r)>1)throw A.a(A.eW())
s=r.gn(r)
if(!s.k())throw A.a(A.a5())
return s.gl()},
t(a){return A.hI(this,"{","}")},
N(a,b){var s
A.l(this).i("o(1)").a(b)
for(s=this.gn(this);s.k();)if(b.$1(s.gl()))return!0
return!1},
av(a,b){return A.of(this,b,A.l(this).c)},
gU(a){var s=this.gn(this)
if(!s.k())throw A.a(A.a5())
return s.gl()},
gO(a){var s,r=this.gn(this)
if(!r.k())throw A.a(A.a5())
do s=r.gl()
while(r.k())
return s},
V(a,b){var s,r
A.as(b,"index")
s=this.gn(this)
for(r=b;s.k();){if(r===0)return s.gl();--r}throw A.a(A.eS(b,b-r,this,null,"index"))},
$iA:1,
$ih:1,
$ibX:1}
A.c_.prototype={
hF(a){var s,r,q=this.c2()
for(s=this.gn(this);s.k();){r=s.gl()
if(a.p(0,r))q.q(0,r)}return q}}
A.dh.prototype={}
A.fH.prototype={
h(a,b){var s,r=this.b
if(r==null)return this.c.h(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.fV(b):s}},
gm(a){return this.b==null?this.c.a:this.bc().length},
gL(a){return this.gm(0)===0},
ga5(a){return this.gm(0)>0},
gH(){if(this.b==null){var s=this.c
return new A.X(s,A.l(s).i("X<1>"))}return new A.fI(this)},
gac(){var s,r=this
if(r.b==null){s=r.c
return new A.aH(s,A.l(s).i("aH<2>"))}return A.hV(r.bc(),new A.iI(r),t.N,t.z)},
j(a,b,c){var s,r,q=this
A.d(b)
if(q.b==null)q.c.j(0,b,c)
else if(q.A(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.ed().j(0,b,c)},
b7(a){var s,r,q=this
if(q.b==null)return q.c.b7(a)
s=q.bc()
for(r=0;r<s.length;++r)if(J.j(q.h(0,s[r]),a))return!0
return!1},
A(a){if(this.b==null)return this.c.A(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
C(a,b){if(this.b!=null&&!this.A(b))return null
return this.ed().C(0,b)},
ao(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.ao(0,b)
s=o.bc()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.jf(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.a(A.a2(o))}},
bc(){var s=t.g.a(this.c)
if(s==null)s=this.c=A.c(Object.keys(this.a),t.s)
return s},
ed(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.m(t.N,t.z)
r=n.bc()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.j(0,o,n.h(0,o))}if(p===0)B.b.q(r,"")
else B.b.bJ(r)
n.a=n.b=null
return n.c=s},
fV(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.jf(this.a[a])
return this.b[a]=s}}
A.iI.prototype={
$1(a){return this.a.h(0,A.d(a))},
$S:18}
A.fI.prototype={
gm(a){return this.a.gm(0)},
V(a,b){var s=this.a
if(s.b==null)s=s.gH().V(0,b)
else{s=s.bc()
if(!(b>=0&&b<s.length))return A.b(s,b)
s=s[b]}return s},
gn(a){var s=this.a
if(s.b==null){s=s.gH()
s=s.gn(s)}else{s=s.bc()
s=new J.bt(s,s.length,A.z(s).i("bt<1>"))}return s},
p(a,b){return this.a.A(b)}}
A.j4.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:14}
A.j3.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:14}
A.cN.prototype={
gbn(){return this.a},
eu(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=u.n,a1="Invalid base64 encoding length ",a2=a3.length
a5=A.bC(a4,a5,a2)
s=$.nE()
for(r=s.length,q=a4,p=q,o=null,n=-1,m=-1,l=0;q<a5;q=k){k=q+1
if(!(q<a2))return A.b(a3,q)
j=a3.charCodeAt(q)
if(j===37){i=k+2
if(i<=a5){if(!(k<a2))return A.b(a3,k)
h=A.kJ(a3.charCodeAt(k))
g=k+1
if(!(g<a2))return A.b(a3,g)
f=A.kJ(a3.charCodeAt(g))
e=h*16+f-(f&256)
if(e===37)e=-1
k=i}else e=-1}else e=j
if(0<=e&&e<=127){if(!(e>=0&&e<r))return A.b(s,e)
d=s[e]
if(d>=0){if(!(d<64))return A.b(a0,d)
e=a0.charCodeAt(d)
if(e===j)continue
j=e}else{if(d===-1){if(n<0){g=o==null?null:o.a.length
if(g==null)g=0
n=g+(q-p)
m=q}++l
if(j===61)continue}j=e}if(d!==-2){if(o==null){o=new A.a8("")
g=o}else g=o
g.a+=B.a.u(a3,p,q)
c=A.I(j)
g.a+=c
p=k
continue}}throw A.a(A.B("Invalid base64 data",a3,q))}if(o!=null){a2=B.a.u(a3,p,a5)
a2=o.a+=a2
r=a2.length
if(n>=0)A.nQ(a3,m,a5,n,l,r)
else{b=B.d.aN(r-1,4)+1
if(b===1)throw A.a(A.B(a1,a3,a5))
while(b<4){a2+="="
o.a=a2;++b}}a2=o.a
return B.a.b3(a3,a4,a5,a2.charCodeAt(0)==0?a2:a2)}a=a5-a4
if(n>=0)A.nQ(a3,m,a5,n,l,a)
else{b=B.d.aN(a,4)
if(b===1)throw A.a(A.B(a1,a3,a5))
if(b>1)a3=B.a.b3(a3,a5,a5,b===2?"==":"=")}return a3},
b9(a){return this.eu(a,0,null)}}
A.eI.prototype={
an(a){var s
t.L.a(a)
s=a.length
if(s===0)return""
s=new A.iu(this.a?"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_":u.n).hw(a,0,s,!0)
s.toString
return A.e1(s,0,null)}}
A.iu.prototype={
hw(a,b,c,d){var s,r,q,p,o
t.L.a(a)
s=this.a
r=(s&3)+(c-b)
q=B.d.al(r,3)
p=q*4
if(r-q*3>0)p+=4
o=new Uint8Array(p)
this.a=A.rw(this.b,a,b,c,!0,o,0,s)
if(p>0)return o
return null}}
A.hh.prototype={
an(a){var s,r,q,p
A.d(a)
s=A.bC(0,null,a.length)
if(0===s)return new Uint8Array(0)
r=new A.it()
q=r.ht(a,0,s)
q.toString
p=r.a
if(p<-1)A.K(A.B("Missing padding character",a,s))
if(p>0)A.K(A.B("Invalid length, must be multiple of four",a,s))
r.a=-1
return q}}
A.it.prototype={
ht(a,b,c){var s,r=this,q=r.a
if(q<0){r.a=A.oo(a,b,c,q)
return null}if(b===c)return new Uint8Array(0)
s=A.rt(a,b,c,q)
r.a=A.rv(a,b,c,s,0,r.a)
return s}}
A.aK.prototype={}
A.eM.prototype={}
A.eP.prototype={}
A.dN.prototype={
t(a){var s=A.eQ(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.f1.prototype={
t(a){return"Cyclic error in JSON stringify"}}
A.f0.prototype={
Y(a,b){var s=A.tP(a,this.ghv().a)
return s},
S(a,b){var s=A.rM(a,this.gbn().b,null)
return s},
gbn(){return B.d8},
ghv(){return B.d7}}
A.hO.prototype={}
A.hN.prototype={}
A.iK.prototype={
eG(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.a.u(a,r,q)
r=q+1
o=A.I(92)
s.a+=o
o=A.I(117)
s.a+=o
o=A.I(100)
s.a+=o
o=p>>>8&15
o=A.I(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.I(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.I(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.a.u(a,r,q)
r=q+1
o=A.I(92)
s.a+=o
switch(p){case 8:o=A.I(98)
s.a+=o
break
case 9:o=A.I(116)
s.a+=o
break
case 10:o=A.I(110)
s.a+=o
break
case 12:o=A.I(102)
s.a+=o
break
case 13:o=A.I(114)
s.a+=o
break
default:o=A.I(117)
s.a+=o
o=A.I(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.I(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.I(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.a.u(a,r,q)
r=q+1
o=A.I(92)
s.a+=o
o=A.I(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.a.u(a,r,m)},
ct(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.a(new A.f1(a,null))}B.b.q(s,a)},
ck(a){var s,r,q,p,o=this
if(o.eF(a))return
o.ct(a)
try{s=o.b.$1(a)
if(!o.eF(s)){q=A.o5(a,null,o.gdZ())
throw A.a(q)}q=o.a
if(0>=q.length)return A.b(q,-1)
q.pop()}catch(p){r=A.br(p)
q=A.o5(a,r,o.gdZ())
throw A.a(q)}},
eF(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.av.t(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.eG(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.ct(a)
q.hV(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return!0}else if(t.f.b(a)){q.ct(a)
r=q.hW(a)
s=q.a
if(0>=s.length)return A.b(s,-1)
s.pop()
return r}else return!1},
hV(a){var s,r,q=this.c
q.a+="["
s=J.C(a)
if(s.ga5(a)){this.ck(s.h(a,0))
for(r=1;r<s.gm(a);++r){q.a+=","
this.ck(s.h(a,r))}}q.a+="]"},
hW(a){var s,r,q,p,o,n,m=this,l={}
if(a.gL(a)){m.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.aN(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.ao(0,new A.iL(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.eG(A.d(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.b(r,n)
m.ck(r[n])}p.a+="}"
return!0}}
A.iL.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.j(s,r.a++,a)
B.b.j(s,r.a++,b)},
$S:22}
A.iJ.prototype={
gdZ(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.ft.prototype={
d_(a){t.L.a(a)
return B.fk.an(a)}}
A.ig.prototype={
an(a){var s,r,q,p,o,n
A.d(a)
s=a.length
r=A.bC(0,null,s)
if(r===0)return new Uint8Array(0)
q=r*3
p=new Uint8Array(q)
o=new A.j5(p)
if(o.fk(a,0,r)!==r){n=r-1
if(!(n>=0&&n<s))return A.b(a,n)
o.cX()}return new Uint8Array(p.subarray(0,A.p4(0,o.b,q)))}}
A.j5.prototype={
cX(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.L(q)
s=q.length
if(!(p<s))return A.b(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.b(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.b(q,p)
q[p]=189},
hi(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.L(r)
o=r.length
if(!(q<o))return A.b(r,q)
r[q]=s>>>18|240
q=n.b=p+1
if(!(p<o))return A.b(r,p)
r[p]=s>>>12&63|128
p=n.b=q+1
if(!(q<o))return A.b(r,q)
r[q]=s>>>6&63|128
n.b=p+1
if(!(p<o))return A.b(r,p)
r[p]=s&63|128
return!0}else{n.cX()
return!1}},
fk(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.b(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.b(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.L(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.b(a,m)
if(k.hi(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.cX()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.L(s)
if(!(m<q))return A.b(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.L(s)
if(!(m<q))return A.b(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.b(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.b(s,m)
s[m]=n&63|128}}}return o}}
A.ie.prototype={
an(a){return new A.j2(this.a).f7(t.L.a(a),0,null,!0)}}
A.j2.prototype={
f7(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bC(b,c,J.E(a))
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.tf(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.te(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.cz(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.tg(o)
l.b=0
throw A.a(A.B(m,a,p+l.c))}return n},
cz(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.d.al(b+c,2)
r=q.cz(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.cz(a,s,c,d)}return q.hu(a,b,c,d)},
hu(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.a8(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.b(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.b(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.b(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.I(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.I(h)
e.a+=p
break
case 65:p=A.I(h)
e.a+=p;--d
break
default:p=A.I(h)
e.a=(e.a+=p)+p
break}else{k.b=g
k.c=d-1
return""}g=0}if(d===a0)break A
o=d+1
if(!(d>=0&&d<c))return A.b(a,d)
s=a[d]}o=d+1
if(!(d>=0&&d<c))return A.b(a,d)
s=a[d]
if(s<128){for(;;){if(!(o<a0)){n=a0
break}m=o+1
if(!(o>=0&&o<c))return A.b(a,o)
s=a[o]
if(s>=128){n=m-1
o=m
break}o=m}if(n-d<20)for(l=d;l<n;++l){if(!(l<c))return A.b(a,l)
p=A.I(a[l])
e.a+=p}else{p=A.e1(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.I(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.ap.prototype={
aV(a){var s,r,q=this,p=q.c
if(p===0)return q
s=!q.a
r=q.b
p=A.aR(p,r)
return new A.ap(p===0?!1:s,r,p)},
fb(a){var s,r,q,p,o,n,m,l=this.c
if(l===0)return $.aV()
s=l+a
r=this.b
q=new Uint16Array(s)
for(p=l-1,o=r.length;p>=0;--p){n=p+a
if(!(p<o))return A.b(r,p)
m=r[p]
if(!(n>=0&&n<s))return A.b(q,n)
q[n]=m}o=this.a
n=A.aR(s,q)
return new A.ap(n===0?!1:o,q,n)},
fc(a){var s,r,q,p,o,n,m,l,k=this,j=k.c
if(j===0)return $.aV()
s=j-a
if(s<=0)return k.a?$.nG():$.aV()
r=k.b
q=new Uint16Array(s)
for(p=r.length,o=a;o<j;++o){n=o-a
if(!(o>=0&&o<p))return A.b(r,o)
m=r[o]
if(!(n<s))return A.b(q,n)
q[n]=m}n=k.a
m=A.aR(s,q)
l=new A.ap(m===0?!1:n,q,m)
if(n)for(o=0;o<a;++o){if(!(o<p))return A.b(r,o)
if(r[o]!==0)return l.by(0,$.eG())}return l},
b4(a,b){var s,r,q,p,o,n=this
if(b<0)throw A.a(A.a6("shift-amount must be posititve "+b))
s=n.c
if(s===0)return n
r=B.d.al(b,16)
if(B.d.aN(b,16)===0)return n.fb(r)
q=s+r+1
p=new Uint16Array(q)
A.ou(n.b,s,b,p)
s=n.a
o=A.aR(q,p)
return new A.ap(o===0?!1:s,p,o)},
b5(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(b<0)throw A.a(A.a6("shift-amount must be posititve "+b))
s=j.c
if(s===0)return j
r=B.d.al(b,16)
q=B.d.aN(b,16)
if(q===0)return j.fc(r)
p=s-r
if(p<=0)return j.a?$.nG():$.aV()
o=j.b
n=new Uint16Array(p)
A.rE(o,s,b,n)
s=j.a
m=A.aR(p,n)
l=new A.ap(m===0?!1:s,n,m)
if(s){s=o.length
if(!(r>=0&&r<s))return A.b(o,r)
if((o[r]&B.d.b4(1,q)-1)>>>0!==0)return l.by(0,$.eG())
for(k=0;k<r;++k){if(!(k<s))return A.b(o,k)
if(o[k]!==0)return l.by(0,$.eG())}}return l},
aw(a,b){var s,r
t.cl.a(b)
s=this.a
if(s===b.a){r=A.iv(this.b,this.c,b.b,b.c)
return s?0-r:r}return s?-1:1},
cq(a,b){var s,r,q,p=this,o=p.c,n=a.c
if(o<n)return a.cq(p,b)
if(o===0)return $.aV()
if(n===0)return p.a===b?p:p.aV(0)
s=o+1
r=new Uint16Array(s)
A.rz(p.b,o,a.b,n,r)
q=A.aR(s,r)
return new A.ap(q===0?!1:b,r,q)},
bX(a,b){var s,r,q,p=this,o=p.c
if(o===0)return $.aV()
s=a.c
if(s===0)return p.a===b?p:p.aV(0)
r=new Uint16Array(o)
A.fB(p.b,o,a.b,s,r)
q=A.aR(o,r)
return new A.ap(q===0?!1:b,r,q)},
bS(a,b){var s,r,q=this,p=q.c
if(p===0)return b
s=b.c
if(s===0)return q
r=q.a
if(r===b.a)return q.cq(b,r)
if(A.iv(q.b,p,b.b,s)>=0)return q.bX(b,r)
return b.bX(q,!r)},
by(a,b){var s,r,q=this,p=q.c
if(p===0)return b.aV(0)
s=b.c
if(s===0)return q
r=q.a
if(r!==b.a)return q.cq(b,r)
if(A.iv(q.b,p,b.b,s)>=0)return q.bX(b,r)
return b.bX(q,!r)},
ah(a,b){var s,r,q,p,o,n,m,l=this.c,k=b.c
if(l===0||k===0)return $.aV()
s=l+k
r=this.b
q=b.b
p=new Uint16Array(s)
for(o=q.length,n=0;n<k;){if(!(n<o))return A.b(q,n)
A.ov(q[n],r,0,p,n,l);++n}o=this.a!==b.a
m=A.aR(s,p)
return new A.ap(m===0?!1:o,p,m)},
fa(a){var s,r,q,p
if(this.c<a.c)return $.aV()
this.dz(a)
s=$.mO.aR()-$.e8.aR()
r=A.mQ($.mN.aR(),$.e8.aR(),$.mO.aR(),s)
q=A.aR(s,r)
p=new A.ap(!1,r,q)
return this.a!==a.a&&q>0?p.aV(0):p},
fW(a){var s,r,q,p=this
if(p.c<a.c)return p
p.dz(a)
s=A.mQ($.mN.aR(),0,$.e8.aR(),$.e8.aR())
r=A.aR($.e8.aR(),s)
q=new A.ap(!1,s,r)
if($.mP.aR()>0)q=q.b5(0,$.mP.aR())
return p.a&&q.c>0?q.aV(0):q},
dz(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.c
if(b===$.or&&a.c===$.ot&&c.b===$.oq&&a.b===$.os)return
s=a.b
r=a.c
q=r-1
if(!(q>=0&&q<s.length))return A.b(s,q)
p=16-B.d.gei(s[q])
if(p>0){o=new Uint16Array(r+5)
n=A.op(s,r,p,o)
m=new Uint16Array(b+5)
l=A.op(c.b,b,p,m)}else{m=A.mQ(c.b,0,b,b+2)
n=r
o=s
l=b}q=n-1
if(!(q>=0&&q<o.length))return A.b(o,q)
k=o[q]
j=l-n
i=new Uint16Array(l)
h=A.mS(o,n,j,i)
g=l+1
q=m.$flags|0
if(A.iv(m,l,i,h)>=0){q&2&&A.L(m)
if(!(l>=0&&l<m.length))return A.b(m,l)
m[l]=1
A.fB(m,g,i,h,m)}else{q&2&&A.L(m)
if(!(l>=0&&l<m.length))return A.b(m,l)
m[l]=0}q=n+2
f=new Uint16Array(q)
if(!(n>=0&&n<q))return A.b(f,n)
f[n]=1
A.fB(f,n+1,o,n,f)
e=l-1
for(q=m.length;j>0;){d=A.rA(k,m,e);--j
A.ov(d,f,0,m,j,n)
if(!(e>=0&&e<q))return A.b(m,e)
if(m[e]<d){h=A.mS(f,n,j,i)
A.fB(m,g,i,h,m)
while(--d,m[e]<d)A.fB(m,g,i,h,m)}--e}$.oq=c.b
$.or=b
$.os=s
$.ot=r
$.mN.b=m
$.mO.b=g
$.e8.b=n
$.mP.b=p},
gZ(a){var s,r,q,p,o=new A.iw(),n=this.c
if(n===0)return 6707
s=this.a?83585:429689
for(r=this.b,q=r.length,p=0;p<n;++p){if(!(p<q))return A.b(r,p)
s=o.$2(s,r[p])}return new A.ix().$1(s)},
a9(a,b){if(b==null)return!1
return b instanceof A.ap&&this.aw(0,b)===0},
t(a){var s,r,q,p,o,n=this,m=n.c
if(m===0)return"0"
if(m===1){if(n.a){m=n.b
if(0>=m.length)return A.b(m,0)
return B.d.t(-m[0])}m=n.b
if(0>=m.length)return A.b(m,0)
return B.d.t(m[0])}s=A.c([],t.s)
m=n.a
r=m?n.aV(0):n
while(r.c>1){q=$.nF()
if(q.c===0)A.K(B.aU)
p=r.fW(q).t(0)
B.b.q(s,p)
o=p.length
if(o===1)B.b.q(s,"000")
if(o===2)B.b.q(s,"00")
if(o===3)B.b.q(s,"0")
r=r.fa(q)}q=r.b
if(0>=q.length)return A.b(q,0)
B.b.q(s,B.d.t(q[0]))
if(m)B.b.q(s,"-")
return new A.ce(s,t.bJ).dc(0)},
$ibl:1,
$ial:1}
A.iw.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:33}
A.ix.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:50}
A.j_.prototype={
$2(a,b){var s,r
A.d(a)
if(typeof b=="string")this.a.set(a,b)
else if(b==null)this.a.set(a,"")
else for(s=J.r(t.R.a(b)),r=this.a;s.k();){b=s.gl()
if(typeof b=="string")r.append(a,b)
else if(b==null)r.append(a,"")
else A.bo(b)}},
$S:31}
A.iC.prototype={
t(a){return this.bA()}}
A.a4.prototype={}
A.cM.prototype={
t(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.eQ(s)
return"Assertion failed"}}
A.bG.prototype={}
A.b9.prototype={
gcD(){return"Invalid argument"+(!this.a?"(s)":"")},
gcC(){return""},
t(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.n(p),n=s.gcD()+q+o
if(!s.a)return n
return n+s.gcC()+": "+A.eQ(s.gd9())},
gd9(){return this.b}}
A.d3.prototype={
gd9(){return A.p3(this.b)},
gcD(){return"RangeError"},
gcC(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.n(q):""
else if(q==null)s=": Not greater than or equal to "+A.n(r)
else if(q>r)s=": Not in inclusive range "+A.n(r)+".."+A.n(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.n(r)
return s}}
A.eR.prototype={
gd9(){return A.P(this.b)},
gcD(){return"RangeError"},
gcC(){if(A.P(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.e5.prototype={
t(a){return"Unsupported operation: "+this.a}}
A.fn.prototype={
t(a){return"UnimplementedError: "+this.a}}
A.ch.prototype={
t(a){return"Bad state: "+this.a}}
A.eL.prototype={
t(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.eQ(s)+"."}}
A.f7.prototype={
t(a){return"Out of Memory"},
$ia4:1}
A.e_.prototype={
t(a){return"Stack Overflow"},
$ia4:1}
A.fF.prototype={
t(a){return"Exception: "+this.a},
$iaE:1}
A.k.prototype={
t(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.a.u(e,0,75)+"..."
return g+"\n"+e}for(r=e.length,q=1,p=0,o=!1,n=0;n<f;++n){if(!(n<r))return A.b(e,n)
m=e.charCodeAt(n)
if(m===10){if(p!==n||!o)++q
p=n+1
o=!1}else if(m===13){++q
p=n+1
o=!0}}g=q>1?g+(" (at line "+q+", character "+(f-p+1)+")\n"):g+(" (at character "+(f+1)+")\n")
for(n=f;n<r;++n){if(!(n>=0))return A.b(e,n)
m=e.charCodeAt(n)
if(m===10||m===13){r=n
break}}l=""
if(r-p>78){k="..."
if(f-p<75){j=p+75
i=p}else{if(r-f<75){i=r-75
j=r
k=""}else{i=f-36
j=f+36}l="..."}}else{j=r
i=p
k=""}return g+l+B.a.u(e,i,j)+k+"\n"+B.a.ah(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.n(f)+")"):g},
$iaE:1,
geq(){return this.a}}
A.eU.prototype={
t(a){return"IntegerDivisionByZeroException"},
$ia4:1,
$iaE:1}
A.h.prototype={
bI(a,b){return A.hi(this,A.l(this).i("h.E"),b)},
aj(a,b,c){var s=A.l(this)
return A.hV(this,s.a4(c).i("1(h.E)").a(b),s.i("h.E"),c)},
aY(a,b){var s=A.l(this)
return new A.v(this,s.i("o(h.E)").a(b),s.i("v<h.E>"))},
dm(a,b){return new A.bg(this,b.i("bg<0>"))},
p(a,b){var s
for(s=this.gn(this);s.k();)if(J.j(s.gl(),b))return!0
return!1},
bp(a,b,c,d){var s,r
d.a(b)
A.l(this).a4(d).i("1(1,h.E)").a(c)
for(s=this.gn(this),r=b;s.k();)r=c.$2(r,s.gl())
return r},
b0(a,b){var s
A.l(this).i("o(h.E)").a(b)
for(s=this.gn(this);s.k();)if(!b.$1(s.gl()))return!1
return!0},
M(a,b){var s,r,q=this.gn(this)
if(!q.k())return""
s=J.T(q.gl())
if(!q.k())return s
if(b.length===0){r=s
do r+=J.T(q.gl())
while(q.k())}else{r=s
do r=r+b+J.T(q.gl())
while(q.k())}return r.charCodeAt(0)==0?r:r},
N(a,b){var s
A.l(this).i("o(h.E)").a(b)
for(s=this.gn(this);s.k();)if(b.$1(s.gl()))return!0
return!1},
aL(a,b){var s=A.l(this).i("h.E")
if(b)s=A.q(this,s)
else{s=A.q(this,s)
s.$flags=1
s=s}return s},
aK(a){return this.aL(0,!0)},
gm(a){var s,r=this.gn(this)
for(s=0;r.k();)++s
return s},
gL(a){return!this.gn(this).k()},
ga5(a){return!this.gL(this)},
av(a,b){return A.of(this,b,A.l(this).i("h.E"))},
gU(a){var s=this.gn(this)
if(!s.k())throw A.a(A.a5())
return s.gl()},
gO(a){var s,r=this.gn(this)
if(!r.k())throw A.a(A.a5())
do s=r.gl()
while(r.k())
return s},
gau(a){var s,r=this.gn(this)
if(!r.k())throw A.a(A.a5())
s=r.gl()
if(r.k())throw A.a(A.eW())
return s},
bK(a,b){var s,r
A.l(this).i("o(h.E)").a(b)
for(s=this.gn(this);s.k();){r=s.gl()
if(b.$1(r))return r}throw A.a(A.a5())},
V(a,b){var s,r
A.as(b,"index")
s=this.gn(this)
for(r=b;s.k();){if(r===0)return s.gl();--r}throw A.a(A.eS(b,b-r,this,null,"index"))},
t(a){return A.qZ(this,"(",")")}}
A.a_.prototype={
t(a){return"MapEntry("+A.n(this.a)+": "+A.n(this.b)+")"}}
A.bB.prototype={
gZ(a){return A.u.prototype.gZ.call(this,0)},
t(a){return"null"}}
A.u.prototype={$iu:1,
a9(a,b){return this===b},
gZ(a){return A.fc(this)},
t(a){return"Instance of '"+A.fd(this)+"'"},
gaJ(a){return A.ki(this)},
toString(){return this.t(this)}}
A.a8.prototype={
gm(a){return this.a.length},
t(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$irh:1}
A.id.prototype={
$2(a,b){var s,r,q,p
t.H.a(a)
A.d(b)
s=B.a.ae(b,"=")
if(s===-1){if(b!=="")a.j(0,A.av(b,0,b.length,this.a,!0),"")}else if(s!==0){r=B.a.u(b,0,s)
q=B.a.F(b,s+1)
p=this.a
a.j(0,A.av(r,0,r.length,p,!0),A.av(q,0,q.length,p,!0))}return a},
$S:53}
A.ic.prototype={
$2(a,b){throw A.a(A.B("Illegal IPv6 address, "+a,this.a,b))},
$S:56}
A.eq.prototype={
gcU(){var s,r,q,p,o=this,n=o.w
if(n===$){s=o.a
r=s.length!==0?s+":":""
q=o.c
p=q==null
if(!p||s==="file"){s=r+"//"
r=o.b
if(r.length!==0)s=s+r+"@"
if(!p)s+=q
r=o.d
if(r!=null)s=s+":"+A.n(r)}else s=r
s+=o.e
r=o.f
if(r!=null)s=s+"?"+r
r=o.r
if(r!=null)s=s+"#"+r
n=o.w=s.charCodeAt(0)==0?s:s}return n},
ghM(){var s,r,q,p=this,o=p.x
if(o===$){s=p.e
r=s.length
if(r!==0){if(0>=r)return A.b(s,0)
r=s.charCodeAt(0)===47}else r=!1
if(r)s=B.a.F(s,1)
q=s.length===0?B.x:A.mD(new A.W(A.c(s.split("/"),t.s),t.dO.a(A.uo()),t.do),t.N)
p.x!==$&&A.h7()
o=p.x=q}return o},
gZ(a){var s,r=this,q=r.y
if(q===$){s=B.a.gZ(r.gcU())
r.y!==$&&A.h7()
r.y=s
q=s}return q},
gew(){var s,r=this,q=r.z
if(q===$){s=r.f
s=A.on(s==null?"":s)
r.z!==$&&A.h7()
q=r.z=new A.bn(s,t.dw)}return q},
gex(){var s,r,q=this,p=q.Q
if(p===$){s=q.f
r=A.t6(s==null?"":s)
q.Q!==$&&A.h7()
q.Q=r
p=r}return p},
gaM(){return this.b},
gaS(){var s=this.c
if(s==null)return""
if(B.a.v(s,"[")&&!B.a.aa(s,"v",1))return B.a.u(s,1,s.length-1)
return s},
gbP(){var s=this.d
return s==null?A.oN(this.a):s},
gbi(){var s=this.f
return s==null?"":s},
gbe(){var s=this.r
return s==null?"":s},
hG(a){var s=this.a
if(a.length!==s.length)return!1
return A.to(a,s,0)>=0},
eB(a){var s,r,q,p,o,n,m,l=this
a=A.j0(a,0,a.length)
s=a==="file"
r=l.b
q=l.d
if(a!==l.a)q=A.iX(q,a)
p=l.c
if(!(p!=null))p=r.length!==0||q!=null||s?"":null
o=l.e
if(!s)n=p!=null&&o.length!==0
else n=!0
if(n&&!B.a.v(o,"/"))o="/"+o
m=o
return A.er(a,r,p,q,m,l.f,l.r)},
dQ(a,b){var s,r,q,p,o,n,m,l,k
for(s=0,r=0;B.a.aa(b,"../",r);){r+=3;++s}q=B.a.bh(a,"/")
p=a.length
for(;;){if(!(q>0&&s>0))break
o=B.a.ag(a,"/",q-1)
if(o<0)break
n=q-o
m=n!==2
l=!1
if(!m||n===3){k=o+1
if(!(k<p))return A.b(a,k)
if(a.charCodeAt(k)===46)if(m){m=o+2
if(!(m<p))return A.b(a,m)
m=a.charCodeAt(m)===46}else m=!0
else m=l}else m=l
if(m)break;--s
q=o}return B.a.b3(a,q+1,null,B.a.F(b,r-3*s))},
eC(a){return this.bQ(A.fr(a,0,null))},
bQ(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
if(a.gar().length!==0)return a
else{s=h.a
if(a.gd5()){r=a.eB(s)
return r}else{q=h.b
p=h.c
o=h.d
n=h.e
if(a.gel())m=a.gbL()?a.gbi():h.f
else{l=A.td(h,n)
if(l>0){k=B.a.u(n,0,l)
n=a.gd4()?k+A.cy(a.gaE()):k+A.cy(h.dQ(B.a.F(n,k.length),a.gaE()))}else if(a.gd4())n=A.cy(a.gaE())
else if(n.length===0)if(p==null)n=s.length===0?a.gaE():A.cy(a.gaE())
else n=A.cy("/"+a.gaE())
else{j=h.dQ(n,a.gaE())
r=s.length===0
if(!r||p!=null||B.a.v(n,"/"))n=A.cy(j)
else n=A.mZ(j,!r||p!=null)}m=a.gbL()?a.gbi():null}}}i=a.gd6()?a.gbe():null
return A.er(s,q,p,o,n,m,i)},
gd5(){return this.c!=null},
gbL(){return this.f!=null},
gd6(){return this.r!=null},
gel(){return this.e.length===0},
gd4(){return B.a.v(this.e,"/")},
dl(){var s,r=this,q=r.a
if(q!==""&&q!=="file")throw A.a(A.Z("Cannot extract a file path from a "+q+" URI"))
q=r.f
if((q==null?"":q)!=="")throw A.a(A.Z(u.y))
q=r.r
if((q==null?"":q)!=="")throw A.a(A.Z(u.l))
if(r.c!=null&&r.gaS()!=="")A.K(A.Z(u.j))
s=r.ghM()
A.t4(s,!1)
q=A.i7(B.a.v(r.e,"/")?"/":"",s,"/")
q=q.charCodeAt(0)==0?q:q
return q},
t(a){return this.gcU()},
a9(a,b){var s,r,q,p=this
if(b==null)return!1
if(p===b)return!0
s=!1
if(t.l.b(b))if(p.a===b.gar())if(p.c!=null===b.gd5())if(p.b===b.gaM())if(p.gaS()===b.gaS())if(p.gbP()===b.gbP())if(p.e===b.gaE()){r=p.f
q=r==null
if(!q===b.gbL()){if(q)r=""
if(r===b.gbi()){r=p.r
q=r==null
if(!q===b.gd6()){s=q?"":r
s=s===b.gbe()}}}}return s},
$ifp:1,
gar(){return this.a},
gaE(){return this.e}}
A.iZ.prototype={
$2(a,b){var s=this.b,r=this.a
s.a+=r.a
r.a="&"
r=A.fO(1,a,B.e,!0)
r=s.a+=r
if(b!=null&&b.length!==0){s.a=r+"="
r=A.fO(1,b,B.e,!0)
s.a+=r}},
$S:65}
A.iY.prototype={
$2(a,b){var s,r
A.d(a)
if(b==null||typeof b=="string")this.a.$2(a,A.bo(b))
else for(s=J.r(t.R.a(b)),r=this.a;s.k();)r.$2(a,A.d(s.gl()))},
$S:31}
A.j1.prototype={
$3(a,b,c){var s,r,q,p
if(a===c)return
s=this.a
r=this.b
if(b<0){q=A.av(s,a,c,r,!0)
p=""}else{q=A.av(s,a,b,r,!0)
p=A.av(s,b+1,c,r,!0)}J.M(this.c.cg(q,A.uq()),p)},
$S:75}
A.ib.prototype={
geE(){var s,r,q,p,o=this,n=null,m=o.c
if(m==null){m=o.b
if(0>=m.length)return A.b(m,0)
s=o.a
m=m[0]+1
r=B.a.af(s,"?",m)
q=s.length
if(r>=0){p=A.es(s,r+1,q,256,!1,!1)
q=r}else p=n
m=o.c=new A.fD("data","",n,n,A.es(s,m,q,128,!1,!1),p,n)}return m},
t(a){var s,r=this.b
if(0>=r.length)return A.b(r,0)
s=this.a
return r[0]===-1?"data:"+s:s}}
A.b2.prototype={
gd5(){return this.c>0},
gd7(){return this.c>0&&this.d+1<this.e},
gbL(){return this.f<this.r},
gd6(){return this.r<this.a.length},
gd4(){return B.a.aa(this.a,"/",this.e)},
gel(){return this.e===this.f},
gar(){var s=this.w
return s==null?this.w=this.f6():s},
f6(){var s,r=this,q=r.b
if(q<=0)return""
s=q===4
if(s&&B.a.v(r.a,"http"))return"http"
if(q===5&&B.a.v(r.a,"https"))return"https"
if(s&&B.a.v(r.a,"file"))return"file"
if(q===7&&B.a.v(r.a,"package"))return"package"
return B.a.u(r.a,0,q)},
gaM(){var s=this.c,r=this.b+3
return s>r?B.a.u(this.a,r,s-1):""},
gaS(){var s=this.c
return s>0?B.a.u(this.a,s,this.d):""},
gbP(){var s,r=this
if(r.gd7())return A.cD(B.a.u(r.a,r.d+1,r.e),null,null)
s=r.b
if(s===4&&B.a.v(r.a,"http"))return 80
if(s===5&&B.a.v(r.a,"https"))return 443
return 0},
gaE(){return B.a.u(this.a,this.e,this.f)},
gbi(){var s=this.f,r=this.r
return s<r?B.a.u(this.a,s+1,r):""},
gbe(){var s=this.r,r=this.a
return s<r.length?B.a.F(r,s+1):""},
gew(){if(this.f>=this.r)return B.dU
return new A.bn(A.on(this.gbi()),t.dw)},
gex(){if(this.f>=this.r)return B.az
var s=A.oY(this.gbi())
s.eD(A.py())
return A.nW(s,t.N,t.a)},
dN(a){var s=this.d+1
return s+a.length===this.e&&B.a.aa(this.a,a,s)},
hR(){var s=this,r=s.r,q=s.a
if(r>=q.length)return s
return new A.b2(B.a.u(q,0,r),s.b,s.c,s.d,s.e,s.f,r,s.w)},
eB(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=null
a=A.j0(a,0,a.length)
s=!(h.b===a.length&&B.a.v(h.a,a))
r=a==="file"
q=h.c
p=q>0?B.a.u(h.a,h.b+3,q):""
o=h.gd7()?h.gbP():g
if(s)o=A.iX(o,a)
q=h.c
if(q>0)n=B.a.u(h.a,q,h.d)
else n=p.length!==0||o!=null||r?"":g
q=h.a
m=h.f
l=B.a.u(q,h.e,m)
if(!r)k=n!=null&&l.length!==0
else k=!0
if(k&&!B.a.v(l,"/"))l="/"+l
k=h.r
j=m<k?B.a.u(q,m+1,k):g
m=h.r
i=m<q.length?B.a.F(q,m+1):g
return A.er(a,p,n,o,l,j,i)},
eC(a){return this.bQ(A.fr(a,0,null))},
bQ(a){if(a instanceof A.b2)return this.h8(this,a)
return this.e8().bQ(a)},
h8(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=b.b
if(c>0)return b
s=b.c
if(s>0){r=a.b
if(r<=0)return b
q=r===4
if(q&&B.a.v(a.a,"file"))p=b.e!==b.f
else if(q&&B.a.v(a.a,"http"))p=!b.dN("80")
else p=!(r===5&&B.a.v(a.a,"https"))||!b.dN("443")
if(p){o=r+1
return new A.b2(B.a.u(a.a,0,o)+B.a.F(b.a,c+1),r,s+o,b.d+o,b.e+o,b.f+o,b.r+o,a.w)}else return this.e8().bQ(b)}n=b.e
c=b.f
if(n===c){s=b.r
if(c<s){r=a.f
o=r-c
return new A.b2(B.a.u(a.a,0,r)+B.a.F(b.a,c),a.b,a.c,a.d,a.e,c+o,s+o,a.w)}c=b.a
if(s<c.length){r=a.r
return new A.b2(B.a.u(a.a,0,r)+B.a.F(c,s),a.b,a.c,a.d,a.e,a.f,s+(r-s),a.w)}return a.hR()}s=b.a
if(B.a.aa(s,"/",n)){m=a.e
l=A.oF(this)
k=l>0?l:m
o=k-n
return new A.b2(B.a.u(a.a,0,k)+B.a.F(s,n),a.b,a.c,a.d,m,c+o,b.r+o,a.w)}j=a.e
i=a.f
if(j===i&&a.c>0){while(B.a.aa(s,"../",n))n+=3
o=j-n+1
return new A.b2(B.a.u(a.a,0,j)+"/"+B.a.F(s,n),a.b,a.c,a.d,j,c+o,b.r+o,a.w)}h=a.a
l=A.oF(this)
if(l>=0)g=l
else for(g=j;B.a.aa(h,"../",g);)g+=3
f=0
for(;;){e=n+3
if(!(e<=c&&B.a.aa(s,"../",n)))break;++f
n=e}for(r=h.length,d="";i>g;){--i
if(!(i>=0&&i<r))return A.b(h,i)
if(h.charCodeAt(i)===47){if(f===0){d="/"
break}--f
d="/"}}if(i===g&&a.b<=0&&!B.a.aa(h,"/",j)){n-=f*3
d=""}o=i-n+d.length
return new A.b2(B.a.u(h,0,i)+d+B.a.F(s,n),a.b,a.c,a.d,j,c+o,b.r+o,a.w)},
dl(){var s,r=this,q=r.b
if(q>=0){s=!(q===4&&B.a.v(r.a,"file"))
q=s}else q=!1
if(q)throw A.a(A.Z("Cannot extract a file path from a "+r.gar()+" URI"))
q=r.f
s=r.a
if(q<s.length){if(q<r.r)throw A.a(A.Z(u.y))
throw A.a(A.Z(u.l))}if(r.c<r.d)A.K(A.Z(u.j))
q=B.a.u(s,r.e,q)
return q},
gZ(a){var s=this.x
return s==null?this.x=B.a.gZ(this.a):s},
a9(a,b){if(b==null)return!1
if(this===b)return!0
return t.l.b(b)&&this.a===b.t(0)},
e8(){var s=this,r=null,q=s.gar(),p=s.gaM(),o=s.c>0?s.gaS():r,n=s.gd7()?s.gbP():r,m=s.a,l=s.f,k=B.a.u(m,s.e,l),j=s.r
l=l<j?s.gbi():r
return A.er(q,p,o,n,k,l,j<m.length?s.gbe():r)},
t(a){return this.a},
$ifp:1}
A.fD.prototype={}
A.eN.prototype={}
A.cW.prototype={
bf(a){var s,r
this.$ti.i("h<1>?").a(a)
for(s=a.gn(a),r=0;s.k();){r=r+J.ar(s.gl())&2147483647
r=r+(r<<10>>>0)&2147483647
r^=r>>>6}r=r+(r<<3>>>0)&2147483647
r^=r>>>11
return r+(r<<15>>>0)&2147483647}}
A.di.prototype={
bf(a){var s,r
this.$ti.i("di.T?").a(a)
for(s=a.gn(a),r=0;s.k();)r=r+J.ar(s.gl())&2147483647
r=r+(r<<3>>>0)&2147483647
r^=r>>>11
return r+(r<<15>>>0)&2147483647}}
A.cm.prototype={}
A.a9.prototype={
q(a,b){this.aG(A.l(this).i("a9.E").a(b))},
t(a){return A.hI(this,"{","}")},
gm(a){return(this.gak()-this.gaB()&J.E(this.a)-1)>>>0},
sm(a,b){var s,r,q,p,o=this
if(b<0)throw A.a(A.aj("Length "+b+" may not be negative."))
if(b>o.gm(0)&&!A.l(o).i("a9.E").b(null))throw A.a(A.Z("The length can only be increased when the element type is nullable, but the current element type is `"+A.bp(A.l(o).i("a9.E")).t(0)+"`."))
s=b-o.gm(0)
if(s>=0){if(J.E(o.a)<=b)o.fU(b)
o.sak((o.gak()+s&J.E(o.a)-1)>>>0)
return}r=o.gak()+s
q=o.a
if(r>=0)J.mw(q,r,o.gak(),null)
else{r+=J.E(q)
J.mw(o.a,0,o.gak(),null)
q=o.a
p=J.C(q)
p.bo(q,r,p.gm(q),null)}o.sak(r)},
h(a,b){var s,r=this
A.P(b)
if(b<0||b>=r.gm(0))throw A.a(A.aj("Index "+b+" must be in the range [0.."+r.gm(0)+")."))
s=J.f(r.a,(r.gaB()+b&J.E(r.a)-1)>>>0)
return s==null?A.l(r).i("a9.E").a(s):s},
j(a,b,c){var s=this
A.P(b)
A.l(s).i("a9.E").a(c)
if(b<0||b>=s.gm(0))throw A.a(A.aj("Index "+b+" must be in the range [0.."+s.gm(0)+")."))
J.J(s.a,(s.gaB()+b&J.E(s.a)-1)>>>0,c)},
aG(a){var s,r,q=this,p=A.l(q)
p.i("a9.E").a(a)
J.J(q.a,q.gak(),a)
q.sak((q.gak()+1&J.E(q.a)-1)>>>0)
if(q.gaB()===q.gak()){s=A.aN(J.E(q.a)*2,null,!1,p.i("a9.E?"))
r=J.E(q.a)-q.gaB()
B.b.ai(s,0,r,q.a,q.gaB())
B.b.ai(s,r,r+q.gaB(),q.a,0)
q.saB(0)
q.sak(J.E(q.a))
q.a=s}},
hj(a){var s,r,q=this
A.l(q).i("p<a9.E?>").a(a)
if(q.gaB()<=q.gak()){s=q.gak()-q.gaB()
B.b.ai(a,0,s,q.a,q.gaB())
return s}else{r=J.E(q.a)-q.gaB()
B.b.ai(a,0,r,q.a,q.gaB())
B.b.ai(a,r,r+q.gak(),q.a,0)
return q.gak()+r}},
fU(a){var s=this,r=A.aN(A.ra(a+B.d.aH(a,1)),null,!1,A.l(s).i("a9.E?"))
s.sak(s.hj(r))
s.a=r
s.saB(0)},
saB(a){this.b=A.P(a)},
sak(a){this.c=A.P(a)},
$iA:1,
$ih:1,
$ip:1,
gaB(){return this.b},
gak(){return this.c}}
A.ei.prototype={}
A.b1.prototype={
j(a,b,c){var s=A.l(this)
s.i("b1.K").a(b)
s.i("b1.V").a(c)
return A.oi()},
C(a,b){return A.oi()}}
A.hj.prototype={
hk(a){var s,r,q=t.d4
A.ps("absolute",A.c([a,null,null,null,null,null,null,null,null,null,null,null,null,null,null],q))
s=this.a
s=s.aF(a)>0&&!s.b8(a)
if(s)return a
s=A.pA()
r=A.c([s,a,null,null,null,null,null,null,null,null,null,null,null,null,null,null],q)
A.ps("join",r)
return this.hH(new A.bg(r,t.eJ))},
hH(a){var s,r,q,p,o,n,m,l,k,j
t.cs.a(a)
for(s=a.$ti,r=s.i("o(h.E)").a(new A.hk()),q=a.gn(0),s=new A.bI(q,r,s.i("bI<h.E>")),r=this.a,p=!1,o=!1,n="";s.k();){m=q.gl()
if(r.b8(m)&&o){l=A.f8(m,r)
k=n.charCodeAt(0)==0?n:n
n=B.a.u(k,0,r.bu(k,!0))
l.b=n
if(r.bN(n))B.b.j(l.e,0,r.gbj())
n=l.t(0)}else if(r.aF(m)>0){o=!r.b8(m)
n=m}else{j=m.length
if(j!==0){if(0>=j)return A.b(m,0)
j=r.cZ(m[0])}else j=!1
if(!j)if(p)n+=r.gbj()
n+=m}p=r.bN(m)}return n.charCodeAt(0)==0?n:n},
bl(a,b){var s=A.f8(b,this.a),r=s.d,q=A.z(r),p=q.i("v<1>")
r=A.q(new A.v(r,q.i("o(1)").a(new A.hl()),p),p.i("h.E"))
s.shL(r)
r=s.b
if(r!=null)B.b.bg(s.d,0,r)
return s.d},
b9(a){var s
if(!this.fD(a))return a
s=A.f8(a,this.a)
s.dg()
return s.t(0)},
fD(a){var s,r,q,p,o,n,m,l=this.a,k=l.aF(a)
if(k!==0){if(l===$.ha())for(s=a.length,r=0;r<k;++r){if(!(r<s))return A.b(a,r)
if(a.charCodeAt(r)===47)return!0}q=k
p=47}else{q=0
p=null}for(s=a.length,r=q,o=null;r<s;++r,o=p,p=n){if(!(r>=0))return A.b(a,r)
n=a.charCodeAt(r)
if(l.b1(n)){if(l===$.ha()&&n===47)return!0
if(p!=null&&l.b1(p))return!0
if(p===46)m=o==null||o===46||l.b1(o)
else m=!1
if(m)return!0}}if(p==null)return!0
if(l.b1(p))return!0
if(p===46)l=o==null||l.b1(o)||o===46
else l=!1
if(l)return!0
return!1},
hQ(a){var s,r,q,p,o,n,m,l=this,k='Unable to find a path to "',j=l.a,i=j.aF(a)
if(i<=0)return l.b9(a)
s=A.pA()
if(j.aF(s)<=0&&j.aF(a)>0)return l.b9(a)
if(j.aF(a)<=0||j.b8(a))a=l.hk(a)
if(j.aF(a)<=0&&j.aF(s)>0)throw A.a(A.o9(k+a+'" from "'+s+'".'))
r=A.f8(s,j)
r.dg()
q=A.f8(a,j)
q.dg()
i=r.d
p=i.length
if(p!==0){if(0>=p)return A.b(i,0)
i=i[0]==="."}else i=!1
if(i)return q.t(0)
i=r.b
p=q.b
if(i!=p)i=i==null||p==null||!j.di(i,p)
else i=!1
if(i)return q.t(0)
for(;;){i=r.d
p=i.length
o=!1
if(p!==0){n=q.d
m=n.length
if(m!==0){if(0>=p)return A.b(i,0)
i=i[0]
if(0>=m)return A.b(n,0)
n=j.di(i,n[0])
i=n}else i=o}else i=o
if(!i)break
B.b.bt(r.d,0)
B.b.bt(r.e,1)
B.b.bt(q.d,0)
B.b.bt(q.e,1)}i=r.d
p=i.length
if(p!==0){if(0>=p)return A.b(i,0)
i=i[0]===".."}else i=!1
if(i)throw A.a(A.o9(k+a+'" from "'+s+'".'))
i=t.N
B.b.d8(q.d,0,A.aN(p,"..",!1,i))
B.b.j(q.e,0,"")
B.b.d8(q.e,1,A.aN(r.d.length,j.gbj(),!1,i))
j=q.d
i=j.length
if(i===0)return"."
if(i>1&&B.b.gO(j)==="."){B.b.ez(q.d)
j=q.e
if(0>=j.length)return A.b(j,-1)
j.pop()
if(0>=j.length)return A.b(j,-1)
j.pop()
B.b.q(j,"")}q.b=""
q.eA()
return q.t(0)},
ev(a){var s,r,q=this,p=A.pj(a)
if(p.gar()==="file"&&q.a===$.eF())return p.t(0)
else if(p.gar()!=="file"&&p.gar()!==""&&q.a!==$.eF())return p.t(0)
s=q.b9(q.a.dh(A.pj(p)))
r=q.hQ(s)
return q.bl(0,r).length>q.bl(0,s).length?s:r}}
A.hk.prototype={
$1(a){return A.d(a)!==""},
$S:0}
A.hl.prototype={
$1(a){return A.d(a).length!==0},
$S:0}
A.jw.prototype={
$1(a){A.bo(a)
return a==null?"null":'"'+a+'"'},
$S:38}
A.cV.prototype={
eH(a){var s,r=this.aF(a)
if(r>0)return B.a.u(a,0,r)
if(this.b8(a)){if(0>=a.length)return A.b(a,0)
s=a[0]}else s=null
return s},
di(a,b){return a===b}}
A.hW.prototype={
eA(){var s,r,q=this
for(;;){s=q.d
if(!(s.length!==0&&B.b.gO(s)===""))break
B.b.ez(q.d)
s=q.e
if(0>=s.length)return A.b(s,-1)
s.pop()}s=q.e
r=s.length
if(r!==0)B.b.j(s,r-1,"")},
dg(){var s,r,q,p,o,n,m=this,l=A.c([],t.s)
for(s=m.d,r=s.length,q=0,p=0;p<s.length;s.length===r||(0,A.D)(s),++p){o=s[p]
if(!(o==="."||o===""))if(o===".."){n=l.length
if(n!==0){if(0>=n)return A.b(l,-1)
l.pop()}else ++q}else B.b.q(l,o)}if(m.b==null)B.b.d8(l,0,A.aN(q,"..",!1,t.N))
if(l.length===0&&m.b==null)B.b.q(l,".")
m.d=l
s=m.a
m.e=A.aN(l.length+1,s.gbj(),!0,t.N)
r=m.b
if(r==null||l.length===0||!s.bN(r))B.b.j(m.e,0,"")
r=m.b
if(r!=null&&s===$.ha())m.b=A.S(r,"/","\\")
m.eA()},
t(a){var s,r,q,p,o,n=this.b
n=n!=null?n:""
for(s=this.d,r=s.length,q=this.e,p=q.length,o=0;o<r;++o){if(!(o<p))return A.b(q,o)
n=n+q[o]+s[o]}n+=B.b.gO(q)
return n.charCodeAt(0)==0?n:n},
shL(a){this.d=t.a.a(a)}}
A.f9.prototype={
t(a){return"PathException: "+this.a},
$iaE:1}
A.i8.prototype={
t(a){return this.gdf()}}
A.fb.prototype={
cZ(a){return B.a.p(a,"/")},
b1(a){return a===47},
bN(a){var s,r=a.length
if(r!==0){s=r-1
if(!(s>=0))return A.b(a,s)
s=a.charCodeAt(s)!==47
r=s}else r=!1
return r},
bu(a,b){var s=a.length
if(s!==0){if(0>=s)return A.b(a,0)
s=a.charCodeAt(0)===47}else s=!1
if(s)return 1
return 0},
aF(a){return this.bu(a,!1)},
b8(a){return!1},
dh(a){var s
if(a.gar()===""||a.gar()==="file"){s=a.gaE()
return A.av(s,0,s.length,B.e,!1)}throw A.a(A.a6("Uri "+a.t(0)+" must have scheme 'file:'."))},
gdf(){return"posix"},
gbj(){return"/"}}
A.fs.prototype={
cZ(a){return B.a.p(a,"/")},
b1(a){return a===47},
bN(a){var s,r=a.length
if(r===0)return!1
s=r-1
if(!(s>=0))return A.b(a,s)
if(a.charCodeAt(s)!==47)return!0
return B.a.aC(a,"://")&&this.aF(a)===r},
bu(a,b){var s,r,q,p=a.length
if(p===0)return 0
if(0>=p)return A.b(a,0)
if(a.charCodeAt(0)===47)return 1
for(s=0;s<p;++s){r=a.charCodeAt(s)
if(r===47)return 0
if(r===58){if(s===0)return 0
q=B.a.af(a,"/",B.a.aa(a,"//",s+1)?s+3:s)
if(q<=0)return p
if(!b||p<q+3)return q
if(!B.a.v(a,"file://"))return q
p=A.pE(a,q+1)
return p==null?q:p}}return 0},
aF(a){return this.bu(a,!1)},
b8(a){var s=a.length
if(s!==0){if(0>=s)return A.b(a,0)
s=a.charCodeAt(0)===47}else s=!1
return s},
dh(a){return a.t(0)},
gdf(){return"url"},
gbj(){return"/"}}
A.fu.prototype={
cZ(a){return B.a.p(a,"/")},
b1(a){return a===47||a===92},
bN(a){var s,r=a.length
if(r===0)return!1
s=r-1
if(!(s>=0))return A.b(a,s)
s=a.charCodeAt(s)
return!(s===47||s===92)},
bu(a,b){var s,r,q=a.length
if(q===0)return 0
if(0>=q)return A.b(a,0)
if(a.charCodeAt(0)===47)return 1
if(a.charCodeAt(0)===92){if(q>=2){if(1>=q)return A.b(a,1)
s=a.charCodeAt(1)!==92}else s=!0
if(s)return 1
r=B.a.af(a,"\\",2)
if(r>0){r=B.a.af(a,"\\",r+1)
if(r>0)return r}return q}if(q<3)return 0
if(!A.pN(a.charCodeAt(0)))return 0
if(a.charCodeAt(1)!==58)return 0
q=a.charCodeAt(2)
if(!(q===47||q===92))return 0
return 3},
aF(a){return this.bu(a,!1)},
b8(a){return this.aF(a)===1},
dh(a){var s,r
if(a.gar()!==""&&a.gar()!=="file")throw A.a(A.a6("Uri "+a.t(0)+" must have scheme 'file:'."))
s=a.gaE()
if(a.gaS()===""){if(s.length>=3&&B.a.v(s,"/")&&A.pE(s,1)!=null)s=B.a.dk(s,"/","")}else s="\\\\"+a.gaS()+s
r=A.S(s,"/","\\")
return A.av(r,0,r.length,B.e,!1)},
hr(a,b){var s
if(a===b)return!0
if(a===47)return b===92
if(a===92)return b===47
if((a^b)!==32)return!1
s=a|32
return s>=97&&s<=122},
di(a,b){var s,r,q
if(a===b)return!0
s=a.length
r=b.length
if(s!==r)return!1
for(q=0;q<s;++q){if(!(q<r))return A.b(b,q)
if(!this.hr(a.charCodeAt(q),b.charCodeAt(q)))return!1}return!0},
gdf(){return"windows"},
gbj(){return"\\"}}
A.i5.prototype={
gm(a){return this.c.length},
ghJ(){return this.b.length},
eV(a,b){var s,r,q,p,o,n,m,l,k,j
for(s=this.c,r=s.length,q=a.a,p=q.length,o=s.$flags|0,n=this.b,m=0;m<r;++m){if(!(m<p))return A.b(q,m)
l=q.charCodeAt(m)
o&2&&A.L(s)
s[m]=l
if(l===13){k=m+1
if(k<p){if(!(k<p))return A.b(q,k)
j=q.charCodeAt(k)!==10}else j=!0
if(j)l=10}if(l===10)B.b.q(n,m+1)}},
cm(a,b){return A.ag(this,a,b)},
bw(a){var s,r=this
if(a<0)throw A.a(A.aj("Offset may not be negative, was "+a+"."))
else if(a>r.c.length)throw A.a(A.aj("Offset "+a+u.s+r.gm(0)+"."))
s=r.b
if(a<B.b.gU(s))return-1
if(a>=B.b.gO(s))return s.length-1
if(r.fq(a)){s=r.d
s.toString
return s}return r.d=r.f0(a)-1},
fq(a){var s,r,q,p=this.d
if(p==null)return!1
s=this.b
r=s.length
if(p>>>0!==p||p>=r)return A.b(s,p)
if(a<s[p])return!1
if(!(p>=r-1)){q=p+1
if(!(q<r))return A.b(s,q)
q=a<s[q]}else q=!0
if(q)return!0
if(!(p>=r-2)){q=p+2
if(!(q<r))return A.b(s,q)
q=a<s[q]
s=q}else s=!0
if(s){this.d=p+1
return!0}return!1},
f0(a){var s,r,q=this.b,p=q.length,o=p-1
for(s=0;s<o;){r=s+B.d.al(o-s,2)
if(!(r>=0&&r<p))return A.b(q,r)
if(q[r]>a)o=r
else s=r+1}return o},
cl(a){var s,r,q,p=this
if(a<0)throw A.a(A.aj("Offset may not be negative, was "+a+"."))
else if(a>p.c.length)throw A.a(A.aj("Offset "+a+" must be not be greater than the number of characters in the file, "+p.gm(0)+"."))
s=p.bw(a)
r=p.b
if(!(s>=0&&s<r.length))return A.b(r,s)
q=r[s]
if(q>a)throw A.a(A.aj("Line "+s+" comes after offset "+a+"."))
return a-q},
bT(a){var s,r,q,p
if(a<0)throw A.a(A.aj("Line may not be negative, was "+a+"."))
else{s=this.b
r=s.length
if(a>=r)throw A.a(A.aj("Line "+a+" must be less than the number of lines in the file, "+this.ghJ()+"."))}q=s[a]
if(q<=this.c.length){p=a+1
s=p<r&&q>=s[p]}else s=!0
if(s)throw A.a(A.aj("Line "+a+" doesn't have 0 columns."))
return q}}
A.cT.prototype={
ga_(){return this.a.a},
gab(){return this.a.bw(this.b)},
gad(){return this.a.cl(this.b)},
dq(a,b){var s,r=this.b
if(r<0)throw A.a(A.aj("Offset may not be negative, was "+r+"."))
else{s=this.a
if(r>s.c.length)throw A.a(A.aj("Offset "+r+u.s+s.gm(0)+"."))}},
bO(){var s=this.b
return A.ag(this.a,s,s)},
gP(){return this.b}}
A.bL.prototype={
ga_(){return this.a.a},
gm(a){return this.c-this.b},
gI(){return A.ab(this.a,this.b)},
gK(){return A.ab(this.a,this.c)},
gaq(){return A.e1(B.S.co(this.a.c,this.b,this.c),0,null)},
gaI(){var s=this,r=s.a,q=s.c,p=r.bw(q)
if(r.cl(q)===0&&p!==0){if(q-s.b===0)return p===r.b.length-1?"":A.e1(B.S.co(r.c,r.bT(p),r.bT(p+1)),0,null)}else q=p===r.b.length-1?r.c.length:r.bT(p+1)
return A.e1(B.S.co(r.c,r.bT(r.bw(s.b)),q),0,null)},
cp(a,b,c){var s,r=this.c,q=this.b
if(r<q)throw A.a(A.a6("End "+r+" must come after start "+q+"."))
else{s=this.a
if(r>s.c.length)throw A.a(A.aj("End "+r+u.s+s.gm(0)+"."))
else if(q<0)throw A.a(A.aj("Start may not be negative, was "+q+"."))}},
aw(a,b){var s
t.I.a(b)
if(!(b instanceof A.bL))return this.eQ(0,b)
s=B.d.aw(this.b,b.b)
return s===0?B.d.aw(this.c,b.c):s},
a9(a,b){var s=this
if(b==null)return!1
if(!(b instanceof A.bL))return s.eP(0,b)
return s.b===b.b&&s.c===b.c&&J.j(s.a.a,b.a.a)},
gZ(a){return A.f6(this.b,this.c,this.a.a,B.n)},
aD(a,b){var s,r=this,q=r.a
if(!J.j(q.a,b.a.a))throw A.a(A.a6('Source URLs "'+A.n(r.ga_())+'" and  "'+A.n(b.ga_())+"\" don't match."))
s=Math.min(r.b,b.b)
return A.ag(q,s,Math.max(r.c,b.c))},
$iqS:1,
$ibE:1}
A.hm.prototype={
hB(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a.ef(B.b.gU(a0).c)
s=a.e
r=A.aN(s,null,!1,t.gS)
for(q=a.r,s=s!==0,p=a.b,o=0;o<a0.length;++o){n=a0[o]
if(o>0){m=a0[o-1]
l=n.c
if(!J.j(m.c,l)){a.c7("\u2575")
q.a+="\n"
a.ef(l)}else if(m.b+1!==n.b){a.hh("...")
q.a+="\n"}}for(l=n.d,k=A.z(l).i("ce<1>"),j=new A.ce(l,k),j=new A.ad(j,j.gm(0),k.i("ad<F.E>")),k=k.i("F.E"),i=n.b,h=n.a;j.k();){g=j.d
if(g==null)g=k.a(g)
f=g.a
if(f.gI().gab()!==f.gK().gab()&&f.gI().gab()===i&&a.ft(B.a.u(h,0,f.gI().gad()))){e=B.b.ae(r,null)
if(e<0)A.K(A.a6(A.n(r)+" contains no null elements."))
B.b.j(r,e,g)}}a.hg(i)
q.a+=" "
a.hf(n,r)
if(s)q.a+=" "
d=B.b.bq(l,new A.hH())
if(d===-1)c=null
else{if(!(d>=0&&d<l.length))return A.b(l,d)
c=l[d]}k=c!=null
if(k){j=c.a
g=j.gI().gab()===i?j.gI().gad():0
a.hd(h,g,j.gK().gab()===i?j.gK().gad():h.length,p)}else a.c9(h)
q.a+="\n"
if(k)a.he(n,c,r)
for(l=l.length,b=0;b<l;++b)continue}a.c7("\u2575")
a0=q.a
return a0.charCodeAt(0)==0?a0:a0},
ef(a){var s,r,q=this
if(!q.f||!t.l.b(a))q.c7("\u2577")
else{q.c7("\u250c")
q.aO(new A.hu(q),"\x1b[34m",t.q)
s=q.r
r=" "+$.nJ().ev(a)
s.a+=r}q.r.a+="\n"},
c6(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e={}
t.E.a(b)
e.a=!1
e.b=null
s=c==null
if(s)r=null
else r=f.b
for(q=b.length,p=t.b,o=f.b,s=!s,n=f.r,m=t.q,l=!1,k=0;k<q;++k){j=b[k]
i=j==null
h=i?null:j.a.gI().gab()
g=i?null:j.a.gK().gab()
if(s&&j===c){f.aO(new A.hB(f,h,a),r,p)
l=!0}else if(l)f.aO(new A.hC(f,j),r,p)
else if(i)if(e.a)f.aO(new A.hD(f),e.b,m)
else n.a+=" "
else f.aO(new A.hE(e,f,c,h,a,j,g),o,p)}},
hf(a,b){return this.c6(a,b,null)},
hd(a,b,c,d){var s=this
s.c9(B.a.u(a,0,b))
s.aO(new A.hv(s,a,b,c),d,t.q)
s.c9(B.a.u(a,c,a.length))},
he(a,b,c){var s,r,q,p=this
t.E.a(c)
s=p.b
r=b.a
if(r.gI().gab()===r.gK().gab()){p.cY()
r=p.r
r.a+=" "
p.c6(a,c,b)
if(c.length!==0)r.a+=" "
p.eg(b,c,p.aO(new A.hw(p,a,b),s,t.p))}else{q=a.b
if(r.gI().gab()===q){if(B.b.p(c,b))return
A.vA(c,b,t.C)
p.cY()
r=p.r
r.a+=" "
p.c6(a,c,b)
p.aO(new A.hx(p,a,b),s,t.q)
r.a+="\n"}else if(r.gK().gab()===q){r=r.gK().gad()
if(r===a.a.length){A.pZ(c,b,t.C)
return}p.cY()
p.r.a+=" "
p.c6(a,c,b)
p.eg(b,c,p.aO(new A.hy(p,!1,a,b),s,t.p))
A.pZ(c,b,t.C)}}},
ee(a,b,c){var s=c?0:1,r=this.r
s=B.a.ah("\u2500",1+b+this.cw(B.a.u(a.a,0,b+s))*3)
r.a=(r.a+=s)+"^"},
hc(a,b){return this.ee(a,b,!0)},
eg(a,b,c){t.E.a(b)
this.r.a+="\n"
return},
c9(a){var s,r,q,p
for(s=new A.aW(a),r=t.V,s=new A.ad(s,s.gm(0),r.i("ad<w.E>")),q=this.r,r=r.i("w.E");s.k();){p=s.d
if(p==null)p=r.a(p)
if(p===9)q.a+=B.a.ah(" ",4)
else{p=A.I(p)
q.a+=p}}},
c8(a,b,c){var s={}
s.a=c
if(b!=null)s.a=B.d.t(b+1)
this.aO(new A.hF(s,this,a),"\x1b[34m",t.b)},
c7(a){return this.c8(a,null,null)},
hh(a){return this.c8(null,null,a)},
hg(a){return this.c8(null,a,null)},
cY(){return this.c8(null,null,null)},
cw(a){var s,r,q,p
for(s=new A.aW(a),r=t.V,s=new A.ad(s,s.gm(0),r.i("ad<w.E>")),r=r.i("w.E"),q=0;s.k();){p=s.d
if((p==null?r.a(p):p)===9)++q}return q},
ft(a){var s,r,q
for(s=new A.aW(a),r=t.V,s=new A.ad(s,s.gm(0),r.i("ad<w.E>")),r=r.i("w.E");s.k();){q=s.d
if(q==null)q=r.a(q)
if(q!==32&&q!==9)return!1}return!0},
aO(a,b,c){var s,r
c.i("0()").a(a)
s=this.b!=null
if(s&&b!=null)this.r.a+=b
r=a.$0()
if(s&&b!=null)this.r.a+="\x1b[0m"
return r}}
A.hG.prototype={
$0(){return this.a},
$S:39}
A.ho.prototype={
$1(a){var s=t.bp.a(a).d,r=A.z(s)
return new A.v(s,r.i("o(1)").a(new A.hn()),r.i("v<1>")).gm(0)},
$S:40}
A.hn.prototype={
$1(a){var s=t.C.a(a).a
return s.gI().gab()!==s.gK().gab()},
$S:13}
A.hp.prototype={
$1(a){return t.bp.a(a).c},
$S:43}
A.hr.prototype={
$1(a){var s=t.C.a(a).a.ga_()
return s==null?new A.u():s},
$S:44}
A.hs.prototype={
$2(a,b){var s=t.C
return s.a(a).a.aw(0,s.a(b).a)},
$S:47}
A.ht.prototype={
$1(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
t.aS.a(a0)
s=a0.a
r=a0.b
q=A.c([],t.gK)
for(p=J.a0(r),o=p.gn(r),n=t.cY;o.k();){m=o.gl().a
l=m.gaI()
k=A.kc(l,m.gaq(),m.gI().gad())
k.toString
j=B.a.ca("\n",B.a.u(l,0,k)).gm(0)
i=m.gI().gab()-j
for(m=l.split("\n"),k=m.length,h=0;h<k;++h){g=m[h]
if(q.length===0||i>B.b.gO(q).b)B.b.q(q,new A.aY(g,i,s,A.c([],n)));++i}}f=A.c([],n)
for(o=q.length,n=t.as,e=f.$flags|0,d=0,h=0;h<q.length;q.length===o||(0,A.D)(q),++h){g=q[h]
m=n.a(new A.hq(g))
e&1&&A.L(f,16)
B.b.e0(f,m,!0)
c=f.length
for(m=p.av(r,d),k=m.$ti,m=new A.ad(m,m.gm(0),k.i("ad<F.E>")),b=g.b,k=k.i("F.E");m.k();){a=m.d
if(a==null)a=k.a(a)
if(a.a.gI().gab()>b)break
B.b.q(f,a)}d+=f.length-c
B.b.R(g.d,f)}return q},
$S:49}
A.hq.prototype={
$1(a){return t.C.a(a).a.gK().gab()<this.a.b},
$S:13}
A.hH.prototype={
$1(a){t.C.a(a)
return!0},
$S:13}
A.hu.prototype={
$0(){this.a.r.a+=B.a.ah("\u2500",2)+">"
return null},
$S:7}
A.hB.prototype={
$0(){var s=this.a.r,r=this.b===this.c.b?"\u250c":"\u2514"
s.a+=r},
$S:5}
A.hC.prototype={
$0(){var s=this.a.r,r=this.b==null?"\u2500":"\u253c"
s.a+=r},
$S:5}
A.hD.prototype={
$0(){this.a.r.a+="\u2500"
return null},
$S:7}
A.hE.prototype={
$0(){var s,r,q=this,p=q.a,o=p.a?"\u253c":"\u2502"
if(q.c!=null)q.b.r.a+=o
else{s=q.e
r=s.b
if(q.d===r){s=q.b
s.aO(new A.hz(p,s),p.b,t.b)
p.a=!0
if(p.b==null)p.b=s.b}else{s=q.r===r&&q.f.a.gK().gad()===s.a.length
r=q.b
if(s)r.r.a+="\u2514"
else r.aO(new A.hA(r,o),p.b,t.b)}}},
$S:5}
A.hz.prototype={
$0(){var s=this.b.r,r=this.a.a?"\u252c":"\u250c"
s.a+=r},
$S:5}
A.hA.prototype={
$0(){this.a.r.a+=this.b},
$S:5}
A.hv.prototype={
$0(){var s=this
return s.a.c9(B.a.u(s.b,s.c,s.d))},
$S:7}
A.hw.prototype={
$0(){var s,r,q=this.a,p=q.r,o=p.a,n=this.c.a,m=n.gI().gad(),l=n.gK().gad()
n=this.b.a
s=q.cw(B.a.u(n,0,m))
r=q.cw(B.a.u(n,m,l))
m+=s*3
n=(p.a+=B.a.ah(" ",m))+B.a.ah("^",Math.max(l+(s+r)*3-m,1))
p.a=n
return n.length-o.length},
$S:17}
A.hx.prototype={
$0(){return this.a.hc(this.b,this.c.a.gI().gad())},
$S:7}
A.hy.prototype={
$0(){var s=this,r=s.a,q=r.r,p=q.a
if(s.b)q.a=p+B.a.ah("\u2500",3)
else r.ee(s.c,Math.max(s.d.a.gK().gad()-1,0),!1)
return q.a.length-p.length},
$S:17}
A.hF.prototype={
$0(){var s=this.b,r=s.r,q=this.a.a
if(q==null)q=""
s=B.a.hK(q,s.d)
s=r.a+=s
q=this.c
r.a=s+(q==null?"\u2502":q)},
$S:5}
A.au.prototype={
t(a){var s=this.a
s="primary "+(""+s.gI().gab()+":"+s.gI().gad()+"-"+s.gK().gab()+":"+s.gK().gad())
return s.charCodeAt(0)==0?s:s}}
A.iG.prototype={
$0(){var s,r,q,p,o=this.a
if(!(t.bk.b(o)&&A.kc(o.gaI(),o.gaq(),o.gI().gad())!=null)){s=A.cg(o.gI().gP(),0,0,o.ga_())
r=o.gK().gP()
q=o.ga_()
p=A.uv(o.gaq(),10)
o=A.i6(s,A.cg(r,A.oz(o.gaq()),p,q),o.gaq(),o.gaq())}return A.rI(A.rK(A.rJ(o)))},
$S:55}
A.aY.prototype={
t(a){return""+this.b+': "'+this.a+'" ('+B.b.M(this.d,", ")+")"}}
A.be.prototype={
d0(a){var s=this.a
if(!J.j(s,a.ga_()))throw A.a(A.a6('Source URLs "'+A.n(s)+'" and "'+A.n(a.ga_())+"\" don't match."))
return Math.abs(this.b-a.gP())},
aw(a,b){var s
t.F.a(b)
s=this.a
if(!J.j(s,b.ga_()))throw A.a(A.a6('Source URLs "'+A.n(s)+'" and "'+A.n(b.ga_())+"\" don't match."))
return this.b-b.gP()},
a9(a,b){if(b==null)return!1
return t.F.b(b)&&J.j(this.a,b.ga_())&&this.b===b.gP()},
gZ(a){var s=this.a
s=s==null?null:s.gZ(s)
if(s==null)s=0
return s+this.b},
t(a){var s=this,r=A.ki(s).t(0),q=s.a
return"<"+r+": "+s.b+" "+(A.n(q==null?"unknown source":q)+":"+(s.c+1)+":"+(s.d+1))+">"},
$ial:1,
ga_(){return this.a},
gP(){return this.b},
gab(){return this.c},
gad(){return this.d}}
A.fg.prototype={
d0(a){if(!J.j(this.a.a,a.ga_()))throw A.a(A.a6('Source URLs "'+A.n(this.ga_())+'" and "'+A.n(a.ga_())+"\" don't match."))
return Math.abs(this.b-a.gP())},
aw(a,b){t.F.a(b)
if(!J.j(this.a.a,b.ga_()))throw A.a(A.a6('Source URLs "'+A.n(this.ga_())+'" and "'+A.n(b.ga_())+"\" don't match."))
return this.b-b.gP()},
a9(a,b){if(b==null)return!1
return t.F.b(b)&&J.j(this.a.a,b.ga_())&&this.b===b.gP()},
gZ(a){var s=this.a.a
s=s==null?null:s.gZ(s)
if(s==null)s=0
return s+this.b},
t(a){var s=A.ki(this).t(0),r=this.b,q=this.a,p=q.a
return"<"+s+": "+r+" "+(A.n(p==null?"unknown source":p)+":"+(q.bw(r)+1)+":"+(q.cl(r)+1))+">"},
$ial:1,
$ibe:1}
A.dZ.prototype={
dr(a,b,c){var s,r=this.b,q=this.a
if(!J.j(r.ga_(),q.ga_()))throw A.a(A.a6('Source URLs "'+A.n(q.ga_())+'" and  "'+A.n(r.ga_())+"\" don't match."))
else if(r.gP()<q.gP())throw A.a(A.a6("End "+r.t(0)+" must come after start "+q.t(0)+"."))
else{s=this.c
if(s.length!==q.d0(r))throw A.a(A.a6('Text "'+s+'" must be '+q.d0(r)+" characters long."))}},
gI(){return this.a},
gK(){return this.b},
gaq(){return this.c}}
A.fh.prototype={
geq(){return this.a},
t(a){return"Error on "+this.b.es(this.a,null)},
$iaE:1}
A.fi.prototype={$ik:1}
A.d5.prototype={
ga_(){return this.gI().ga_()},
gm(a){return this.gK().gP()-this.gI().gP()},
aw(a,b){var s
t.I.a(b)
s=this.gI().aw(0,b.gI())
return s===0?this.gK().aw(0,b.gK()):s},
es(a,b){var s,r,q,p=this,o="line "+(p.gI().gab()+1)+", column "+(p.gI().gad()+1)
if(p.ga_()!=null){s=p.ga_()
r=$.nJ()
s.toString
s=o+(" of "+r.ev(s))
o=s}o+=": "+a
q=p.hC(b)
if(q.length!==0)o=o+"\n"+q
return o.charCodeAt(0)==0?o:o},
er(a){return this.es(a,null)},
hC(a){var s=this
if(!t.bk.b(s)&&s.gm(s)===0)return""
return A.qT(s,a).hB()},
a9(a,b){if(b==null)return!1
return b instanceof A.d5&&this.gI().a9(0,b.gI())&&this.gK().a9(0,b.gK())},
gZ(a){return A.f6(this.gI(),this.gK(),B.n,B.n)},
t(a){var s=this
return"<"+A.ki(s).t(0)+": from "+s.gI().t(0)+" to "+s.gK().t(0)+' "'+s.gaq()+'">'},
$ial:1,
$ib0:1}
A.bE.prototype={
gaI(){return this.d}}
A.eO.prototype={
a2(a){var s,r=this
if(a!==10)s=a===13&&r.X()!==10
else s=!0
if(s){++r.as
r.at=0}else{s=r.at
r.at=s+(a>=65536&&a<=1114111?2:1)}},
bU(a){var s,r,q,p,o=this
if(!o.eS(a))return!1
s=o.gdd()
r=s.c
q=o.fE(r)
s=o.as
p=q.length
o.as=s+p
s=r.length
if(p===0)o.at+=s
else o.at=s-B.b.gO(q).gK()
return!0},
fE(a){var s=$.qu().ca(0,a),r=A.q(s,A.l(s).i("h.E"))
if(this.W(-1)===13&&this.X()===10){if(0<0||0>=r.length)return A.b(r,-1)
r.pop()}return r}}
A.aB.prototype={$ir2:1}
A.e0.prototype={}
A.fj.prototype={
gaQ(){var s=A.ab(this.f,this.c),r=s.b
return A.ag(s.a,r,r)},
cn(a,b){var s=b==null?this.c:b.b
return this.f.cm(a.b,s)},
aA(a){return this.cn(a,null)},
aT(a){var s,r,q=this
if(!q.eR(a))return!1
s=q.c
r=q.gdd()
q.f.cm(s,r.a+r.c.length)
return!0},
d3(a,b,c){var s,r,q=this,p=q.b
A.vX(p,null,c,b)
s=c==null&&b==null?q.gdd():null
if(c==null)c=s==null?q.c:s.a
if(b==null)if(s==null)b=0
else{r=s.a
b=r+s.c.length-r}throw A.a(A.rg(a,q.f.cm(c,c+b),p))},
d2(a,b){return this.d3(a,b,null)},
hy(a){return this.d3(a,null,null)}}
A.fl.prototype={
gdd(){var s=this
if(s.c!==s.e)s.d=null
return s.d},
hO(){var s,r=this,q=r.b,p=q.length
if(r.c===p)r.dA("more input")
s=r.c++
if(!(s>=0&&s<p))return A.b(q,s)
return q.charCodeAt(s)},
W(a){var s,r
if(a==null)a=0
s=this.c+a
if(s<0||s>=this.b.length)return null
r=this.b
if(!(s>=0&&s<r.length))return A.b(r,s)
return r.charCodeAt(s)},
X(){return this.W(null)},
ap(){var s,r=this,q=r.a1()
r.a2(q)
if((q&4294966272)!==55296)return q
s=r.X()
if(s==null||s>>>10!==55)return q
r.a2(r.a1())
return 65536+((q&1023)<<10|s&1023)},
bU(a){var s,r=this,q=r.aT(a)
if(q){s=r.d
r.e=r.c=s.a+s.c.length}return q},
ce(a){var s,r
if(this.bU(a))return
s=A.S(a,"\\","\\\\")
r='"'+A.S(s,'"','\\"')+'"'
this.dA(r)},
aT(a){var s=this,r=B.a.bM(a,s.b,s.c)
s.d=r
s.e=s.c
return r!=null},
F(a,b){var s=this.c
return B.a.u(this.b,b,s)},
dA(a){this.d3("expected "+a+".",0,this.c)}}
A.iB.prototype={
d1(a,b){var s,r,q,p,o,n,m,l,k,j=this
a=a
b=b
s=t.m
if(s.b(a))a=a.ga8()
if(s.b(b))b=b.ga8()
for(s=j.a,r=s.length,q=j.b,p=q.length,o=0;o<r;++o){n=a
m=s[o]
l=n==null?m==null:n===m
m=b
if(!(o<p))return A.b(q,o)
n=q[o]
k=m==null?n==null:m===n
if(l&&k)return!0
if(l||k)return!1}B.b.q(s,a)
B.b.q(q,b)
try{r=t.j
if(r.b(a)&&r.b(b)){r=j.fu(a,b)
return r}else{r=t.f
if(r.b(a)&&r.b(b)){r=j.fB(a,b)
return r}else if(typeof a=="number"&&typeof b=="number"){r=j.fF(a,b)
return r}else{r=J.j(a,b)
return r}}}finally{if(0>=s.length)return A.b(s,-1)
s.pop()
if(0>=q.length)return A.b(q,-1)
q.pop()}},
fu(a,b){var s,r=J.C(a),q=J.C(b)
if(r.gm(a)!==q.gm(b))return!1
for(s=0;s<r.gm(a);++s)if(!this.d1(r.h(a,s),q.h(b,s)))return!1
return!0},
fB(a,b){var s,r
if(a.gm(a)!==b.gm(b))return!1
for(s=a.gH(),s=s.gn(s);s.k();){r=s.gl()
if(!b.A(r))return!1
if(!this.d1(a.h(0,r),b.h(0,r)))return!1}return!0},
fF(a,b){if(isNaN(a)&&isNaN(b))return!0
return a===b}}
A.k0.prototype={
$1(a){var s,r,q,p,o=this
if(!o.a.q(0,a))return-1
try{if(t.f.b(a)){s=B.b3
r=a.gH()
q=t.X
r=s.bf(r.aj(r,o,q))
p=a.gac()
q=s.bf(p.aj(p,o,q))
return r^q}else if(t.R.b(a)){r=B.aW.bf(J.aJ(a,o,t.X))
return r}else if(t.m.b(a)){r=J.ar(a.ga8())
return r}else{r=J.ar(a)
return r}}finally{o.a.C(0,a)}},
$S:6}
A.am.prototype={
t(a){return this.a.bA()},
gD(){return this.a},
gB(){return this.b}}
A.dF.prototype={
gD(){return B.b5},
t(a){return"DOCUMENT_START"},
$iam:1,
gB(){return this.a}}
A.cQ.prototype={
gD(){return B.b6},
t(a){return"DOCUMENT_END"},
$iam:1,
gB(){return this.a}}
A.dx.prototype={
gD(){return B.ah},
t(a){return"ALIAS "+this.b},
$iam:1,
gB(){return this.a}}
A.et.prototype={
t(a){var s=this,r=s.gD().t(0)
if(s.gcd()!=null)r+=" &"+A.n(s.gcd())
if(s.gci()!=null)r+=" "+A.n(s.gci())
return r.charCodeAt(0)==0?r:r},
$iam:1}
A.ax.prototype={
gD(){return B.ai},
t(a){return this.eT(0)+' "'+this.d+'"'},
gB(){return this.a},
gcd(){return this.b},
gci(){return this.c}}
A.cf.prototype={
gD(){return B.aj},
gB(){return this.a},
gcd(){return this.b},
gci(){return this.c}}
A.cb.prototype={
gD(){return B.ak},
gB(){return this.a},
gcd(){return this.b},
gci(){return this.c}}
A.b_.prototype={
bA(){return"EventType."+this.b}}
A.hS.prototype={
cf(){var s,r,q=this,p=q.a
if(p.c===B.a9)return null
s=p.b2()
if(s.gD()===B.ag){q.d=q.d.aD(0,s.gB())
return null}t.dg.a(s)
r=q.c1(p.b2())
p=s.a.aD(0,t.gR.a(p.b2()).a)
q.d=q.d.aD(0,p)
q.b.bJ(0)
return new A.e7(r,p)},
c1(a){var s,r,q=this,p=a.gD()
A:{if(B.ah===p){s=q.fv(t.a6.a(a))
break A}if(B.ai===p){t.fy.a(a)
s=a.c
if(s==="!")r=new A.aA(a.d,a.e,a.a)
else if(s!=null)r=q.fH(a)
else{r=q.hb(a)
if(r==null)r=new A.aA(a.d,a.e,a.a)}q.cO(a.b,r)
s=r
break A}if(B.aj===p){s=q.fz(t.fP.a(a))
break A}if(B.ak===p){s=q.fw(t.fY.a(a))
break A}s=A.K(A.bF("Unreachable"))}return s},
cO(a,b){if(a==null)return
this.b.j(0,a,b)},
fv(a){var s=a.b,r=this.b.h(0,s)
if(r!=null){if(this.c.p(0,s))throw A.a(A.O("Self-referential collections are not supported.",a.a))
return r}throw A.a(A.O("Undefined alias.",a.a))},
fz(a){var s,r,q,p,o,n,m,l,k,j=this,i=a.c
if(i!=="!"&&i!=null&&i!=="tag:yaml.org,2002:seq")throw A.a(A.O("Invalid tag for sequence.",a.a))
s=A.c([],t.fT)
i=a.a
m=new A.co(new A.e4(s,t.ga),a.d,i)
l=a.b
j.cO(l,m)
r=null
try{q=l
p=null
if(q!=null){p=q
j.c.q(0,p)}k=j.a
r=k.b2()
while(r.gD()!==B.A){J.M(s,j.c1(r))
r=k.b2()}}finally{o=l
n=null
if(o!=null){n=o
j.c.C(0,n)}}m.a=i.aD(0,r.gB())
return m},
fw(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=a.c
if(g!=="!"&&g!=null&&g!=="tag:yaml.org,2002:map")throw A.a(A.O("Invalid tag for mapping.",a.a))
s=A.bU(A.uD(),A.uE(),t.z,t.T)
g=a.a
k=new A.cp(new A.bn(s,t.gr),a.d,g)
j=a.b
h.cO(j,k)
r=null
try{q=j
p=null
if(q!=null){p=q
h.c.q(0,p)}i=h.a
r=i.b2()
while(r.gD()!==B.B){o=h.c1(r)
n=h.c1(i.b2())
if(s.A(o)){i=A.O("Duplicate mapping key.",o.a)
throw A.a(i)}J.J(s,o,n)
r=i.b2()}}finally{m=j
l=null
if(m!=null){l=m
h.c.C(0,l)}}k.a=g.aD(0,r.gB())
return k},
fH(a){var s,r=this,q=a.c
switch(q){case"tag:yaml.org,2002:null":s=r.dX(a)
if(s!=null)return s
throw A.a(A.O("Invalid null scalar.",a.a))
case"tag:yaml.org,2002:bool":s=r.cL(a)
if(s!=null)return s
throw A.a(A.O("Invalid bool scalar.",a.a))
case"tag:yaml.org,2002:int":s=r.fR(a,!1)
if(s!=null)return s
throw A.a(A.O("Invalid int scalar.",a.a))
case"tag:yaml.org,2002:float":s=r.fS(a,!1)
if(s!=null)return s
throw A.a(A.O("Invalid float scalar.",a.a))
case"tag:yaml.org,2002:str":return new A.aA(a.d,a.e,a.a)
default:throw A.a(A.O("Undefined tag: "+A.n(q)+".",a.a))}},
hb(a){var s,r=this,q=null,p=a.d,o=p.length
if(o===0)return new A.aA(q,a.e,a.a)
if(0>=o)return A.b(p,0)
s=p.charCodeAt(0)
A:{if(46===s||43===s||45===s){p=r.dY(a)
break A}if(110===s||78===s){p=o===4?r.dX(a):q
break A}if(116===s||84===s){p=o===4?r.cL(a):q
break A}if(102===s||70===s){p=o===5?r.cL(a):q
break A}if(126===s){p=o===1?new A.aA(q,a.e,a.a):q
break A}p=s>=48&&s<=57?r.dY(a):q
break A}return p},
dX(a){var s,r=a.d
A:{if(""===r||"null"===r||"Null"===r||"NULL"===r||"~"===r){s=new A.aA(null,a.e,a.a)
break A}s=null
break A}return s},
cL(a){var s,r=a.d
A:{if("true"===r||"True"===r||"TRUE"===r){s=new A.aA(!0,a.e,a.a)
break A}if("false"===r||"False"===r||"FALSE"===r){s=new A.aA(!1,a.e,a.a)
break A}s=null
break A}return s},
cM(a,b,c){var s=this.fT(a.d,b,c)
return s==null?null:new A.aA(s,a.e,a.a)},
dY(a){return this.cM(a,!0,!0)},
fR(a,b){return this.cM(a,b,!0)},
fS(a,b){return this.cM(a,!0,b)},
fT(a,b,c){var s,r,q,p,o,n,m=null,l=a.length
if(0>=l)return A.b(a,0)
s=a.charCodeAt(0)
if(c&&l===1){r=s-48
return r>=0&&r<=9?r:m}if(1>=l)return A.b(a,1)
q=a.charCodeAt(1)
if(c&&s===48){if(q===120)return A.aO(a,m)
if(q===111)return A.aO(B.a.F(a,2),8)}if(!(s>=48&&s<=57))p=(s===43||s===45)&&q>=48&&q<=57
else p=!0
if(p){o=c?A.aO(a,10):m
return b?o==null?A.oc(a):o:o}if(!b)return m
p=s===46
if(!(p&&q>=48&&q<=57))n=(s===45||s===43)&&q===46
else n=!0
if(n){if(l===5)switch(a){case"+.inf":case"+.Inf":case"+.INF":return 1/0
case"-.inf":case"-.Inf":case"-.INF":return-1/0}return A.oc(a)}if(l===4&&p)switch(a){case".inf":case".Inf":case".INF":return 1/0
case".nan":case".NaN":case".NAN":return 0/0}return m}}
A.hX.prototype={
b2(){var s,r,q,p
try{if(this.c===B.a9){q=A.bF("No more events.")
throw A.a(q)}s=this.ha()
return s}catch(p){q=A.br(p)
if(q instanceof A.e0){r=q
throw A.a(A.O(r.a,r.b))}else throw p}},
ha(){var s,r,q,p=this
switch(p.c){case B.aP:s=p.a.a0()
p.c=B.a8
return new A.am(B.b4,s.gB())
case B.a8:return p.fK()
case B.aL:return p.fI()
case B.a7:return p.fJ()
case B.aJ:return p.bC(!0)
case B.fm:return p.bD(!0,!0)
case B.fl:return p.bd()
case B.aK:p.a.a0()
return p.dT()
case B.G:return p.dT()
case B.I:return p.fQ()
case B.aI:p.a.a0()
return p.dS()
case B.E:return p.dS()
case B.F:return p.fG()
case B.aO:return p.dW(!0)
case B.ab:return p.fN()
case B.aQ:return p.fO()
case B.a5:return p.fP()
case B.a6:p.c=B.ab
r=p.a.a3().gB()
r=A.ab(r.a,r.b)
q=r.b
return new A.am(B.B,A.ag(r.a,q,q))
case B.aN:return p.dU(!0)
case B.H:return p.fL()
case B.aa:return p.fM()
case B.aM:return p.dV(!0)
default:throw A.a(A.bF("Unreachable"))}},
fK(){var s,r,q,p=this,o=p.a,n=o.a3()
n.toString
for(s=n;s.gD()===B.a0;s=n){o.a0()
n=o.a3()
n.toString}if(s.gD()!==B.Y&&s.gD()!==B.Z&&s.gD()!==B.a_&&s.gD()!==B.y){p.e_()
B.b.q(p.b,B.a7)
p.c=B.aJ
o=s.gB()
o=A.ab(o.a,o.b)
n=o.b
return A.nZ(A.ag(o.a,n,n),!0,null,null)}if(s.gD()===B.y){p.c=B.a9
o.a0()
return new A.am(B.ag,s.gB())}r=s.gB()
q=p.e_()
s=o.a3()
if(s.gD()!==B.a_)throw A.a(A.O("Expected document start.",s.gB()))
B.b.q(p.b,B.a7)
p.c=B.aL
o.a0()
return A.nZ(r.aD(0,s.gB()),!1,q.b,q.a)},
fI(){var s,r,q=this,p=q.a.a3()
switch(p.gD().a){case 2:case 3:case 4:case 5:case 1:s=q.b
if(0>=s.length)return A.b(s,-1)
q.c=s.pop()
s=p.gB()
s=A.ab(s.a,s.b)
r=s.b
return new A.ax(A.ag(s.a,r,r),null,null,"",B.j)
default:return q.bC(!0)}},
fJ(){var s,r,q
this.d.bJ(0)
this.c=B.a8
s=this.a
r=s.a3()
if(r.gD()===B.a0){s.a0()
return new A.cQ(r.gB(),!1)}else{s=r.gB()
s=A.ab(s.a,s.b)
q=s.b
return new A.cQ(A.ag(s.a,q,q),!0)}},
bD(a,b){var s,r,q,p,o,n=this,m={},l=n.a,k=l.a3()
k.toString
if(k instanceof A.dz){l.a0()
m=n.b
if(0>=m.length)return A.b(m,-1)
n.c=m.pop()
return new A.dx(k.a,k.b)}m.a=m.b=null
s=k.gB()
s=A.ab(s.a,s.b)
r=s.b
m.c=A.ag(s.a,r,r)
r=new A.hY(m,n)
s=new A.hZ(m,n)
if(k instanceof A.bS){q=r.$1(k)
if(q instanceof A.bZ)q=s.$1(q)}else if(k instanceof A.bZ){q=s.$1(k)
if(q instanceof A.bS)q=r.$1(q)}else q=k
k=m.a
if(k!=null){s=k.b
if(s==null)p=k.c
else{o=n.d.h(0,s)
if(o==null)throw A.a(A.O("Undefined tag handle.",m.a.a))
k=o.b
s=m.a
s=s==null?null:s.c
p=k+(s==null?"":s)}}else p=null
if(b&&q.gD()===B.w){n.c=B.I
return new A.cf(m.c.aD(0,q.gB()),m.b,p,B.l)}if(q instanceof A.bW){if(p==null&&q.c!==B.j)p="!"
k=n.b
if(0>=k.length)return A.b(k,-1)
n.c=k.pop()
l.a0()
return new A.ax(m.c.aD(0,q.a),m.b,p,q.b,q.c)}if(q.gD()===B.aG){n.c=B.aO
return new A.cf(m.c.aD(0,q.gB()),m.b,p,B.h)}if(q.gD()===B.aE){n.c=B.aN
return new A.cb(m.c.aD(0,q.gB()),m.b,p,B.h)}if(a&&q.gD()===B.a1){n.c=B.aK
return new A.cf(m.c.aD(0,q.gB()),m.b,p,B.l)}if(a&&q.gD()===B.D){n.c=B.aI
return new A.cb(m.c.aD(0,q.gB()),m.b,p,B.l)}if(m.b!=null||p!=null){l=n.b
if(0>=l.length)return A.b(l,-1)
n.c=l.pop()
return new A.ax(m.c,m.b,p,"",B.j)}throw A.a(A.O("Expected node content.",m.c))},
bC(a){return this.bD(a,!1)},
bd(){return this.bD(!1,!1)},
dT(){var s,r,q=this,p=q.a,o=p.a3()
if(o.gD()===B.w){s=o.gB()
r=A.ab(s.a,s.b)
p.a0()
o=p.a3()
if(o.gD()===B.w||o.gD()===B.q){q.c=B.G
p=r.b
return new A.ax(A.ag(r.a,p,p),null,null,"",B.j)}else{B.b.q(q.b,B.G)
return q.bC(!0)}}if(o.gD()===B.q){p.a0()
p=q.b
if(0>=p.length)return A.b(p,-1)
q.c=p.pop()
return new A.am(B.A,o.gB())}if(o.gD()===B.k){p.a0()
B.b.q(q.b,B.G)
return q.bC(!0)}throw A.a(A.O("While parsing a block collection, expected '-'.",o.gB().gI().bO()))},
fQ(){var s,r,q=this,p=q.a,o=p.a3()
if(o.gD()!==B.w){p=q.b
if(0>=p.length)return A.b(p,-1)
q.c=p.pop()
p=o.gB()
p=A.ab(p.a,p.b)
s=p.b
return new A.am(B.A,A.ag(p.a,s,s))}s=o.gB()
r=A.ab(s.a,s.b)
p.a0()
o=p.a3()
if(o.gD()===B.w||o.gD()===B.k||o.gD()===B.m||o.gD()===B.q){q.c=B.I
p=r.b
return new A.ax(A.ag(r.a,p,p),null,null,"",B.j)}else{B.b.q(q.b,B.I)
return q.bC(!0)}},
dS(){var s,r,q=this,p=null,o=q.a,n=o.a3()
if(n.gD()===B.k){s=n.gB()
r=A.ab(s.a,s.b)
o.a0()
n=o.a3()
if(n.gD()===B.k||n.gD()===B.m||n.gD()===B.q){q.c=B.F
o=r.b
return new A.ax(A.ag(r.a,o,o),p,p,"",B.j)}else{B.b.q(q.b,B.F)
return q.bD(!0,!0)}}if(n.gD()===B.m){q.c=B.F
o=n.gB()
o=A.ab(o.a,o.b)
s=o.b
return new A.ax(A.ag(o.a,s,s),p,p,"",B.j)}if(n.gD()===B.q){o.a0()
o=q.b
if(0>=o.length)return A.b(o,-1)
q.c=o.pop()
return new A.am(B.B,n.gB())}throw A.a(A.O("Expected a key while parsing a block mapping.",n.gB().gI().bO()))},
fG(){var s,r,q=this,p=null,o=q.a,n=o.a3()
if(n.gD()!==B.m){q.c=B.E
o=n.gB()
o=A.ab(o.a,o.b)
s=o.b
return new A.ax(A.ag(o.a,s,s),p,p,"",B.j)}s=n.gB()
r=A.ab(s.a,s.b)
o.a0()
n=o.a3()
if(n.gD()===B.k||n.gD()===B.m||n.gD()===B.q){q.c=B.E
o=r.b
return new A.ax(A.ag(r.a,o,o),p,p,"",B.j)}else{B.b.q(q.b,B.E)
return q.bD(!0,!0)}},
dW(a){var s,r,q,p=this
if(a)p.a.a0()
s=p.a
r=s.a3()
if(r.gD()!==B.u){if(!a){if(r.gD()!==B.p)throw A.a(A.O("While parsing a flow sequence, expected ',' or ']'.",r.gB().gI().bO()))
s.a0()
q=s.a3()
q.toString
r=q}if(r.gD()===B.k){p.c=B.aQ
s.a0()
return new A.cb(r.gB(),null,null,B.h)}else if(r.gD()!==B.u){B.b.q(p.b,B.ab)
return p.bd()}}s.a0()
s=p.b
if(0>=s.length)return A.b(s,-1)
p.c=s.pop()
return new A.am(B.A,r.gB())},
fN(){return this.dW(!1)},
fO(){var s,r,q=this,p=q.a.a3()
if(p.gD()===B.m||p.gD()===B.p||p.gD()===B.u){s=p.gB()
r=A.ab(s.a,s.b)
q.c=B.a5
s=r.b
return new A.ax(A.ag(r.a,s,s),null,null,"",B.j)}else{B.b.q(q.b,B.a5)
return q.bd()}},
fP(){var s,r=this,q=r.a,p=q.a3()
if(p.gD()===B.m){q.a0()
p=q.a3()
if(p.gD()!==B.p&&p.gD()!==B.u){B.b.q(r.b,B.a6)
return r.bd()}}r.c=B.a6
q=p.gB()
q=A.ab(q.a,q.b)
s=q.b
return new A.ax(A.ag(q.a,s,s),null,null,"",B.j)},
dU(a){var s,r,q,p=this
if(a)p.a.a0()
s=p.a
r=s.a3()
if(r.gD()!==B.v){if(!a){if(r.gD()!==B.p)throw A.a(A.O("While parsing a flow mapping, expected ',' or '}'.",r.gB().gI().bO()))
s.a0()
q=s.a3()
q.toString
r=q}if(r.gD()===B.k){s.a0()
r=s.a3()
if(r.gD()!==B.m&&r.gD()!==B.p&&r.gD()!==B.v){B.b.q(p.b,B.aa)
return p.bd()}else{p.c=B.aa
s=r.gB()
s=A.ab(s.a,s.b)
q=s.b
return new A.ax(A.ag(s.a,q,q),null,null,"",B.j)}}else if(r.gD()!==B.v){B.b.q(p.b,B.aM)
return p.bd()}}s.a0()
s=p.b
if(0>=s.length)return A.b(s,-1)
p.c=s.pop()
return new A.am(B.B,r.gB())},
fL(){return this.dU(!1)},
dV(a){var s,r=this,q=null,p=r.a,o=p.a3()
o.toString
if(a){r.c=B.H
p=o.gB()
p=A.ab(p.a,p.b)
o=p.b
return new A.ax(A.ag(p.a,o,o),q,q,"",B.j)}if(o.gD()===B.m){p.a0()
s=p.a3()
if(s.gD()!==B.p&&s.gD()!==B.v){B.b.q(r.b,B.H)
return r.bd()}}else s=o
r.c=B.H
p=s.gB()
p=A.ab(p.a,p.b)
o=p.b
return new A.ax(A.ag(p.a,o,o),q,q,"",B.j)},
fM(){return this.dV(!1)},
e_(){var s,r,q,p,o,n=this,m=n.a,l=m.a3()
l.toString
s=A.c([],t.ef)
r=l
q=null
for(;;){if(!(r.gD()===B.Y||r.gD()===B.Z))break
if(r instanceof A.e6){if(q!=null)throw A.a(A.O("Duplicate %YAML directive.",r.a))
l=r.b
if(l!==1||r.c===0)throw A.a(A.O("Incompatible YAML document. This parser only supports YAML 1.1 and 1.2.",r.a))
else{p=r.c
if(p>2)$.mu().$2("Warning: this parser only supports YAML 1.1 and 1.2.",r.a)}q=new A.ih(l,p)}else if(r instanceof A.e2){o=new A.cj(r.b,r.c)
n.eZ(o,r.a)
B.b.q(s,o)}m.a0()
l=m.a3()
l.toString
r=l}m=r.gB()
m=A.ab(m.a,m.b)
l=m.b
n.cs(new A.cj("!","!"),A.ag(m.a,l,l),!0)
l=r.gB()
l=A.ab(l.a,l.b)
m=l.b
n.cs(new A.cj("!!","tag:yaml.org,2002:"),A.ag(l.a,m,m),!0)
return new A.bi(q,s)},
cs(a,b,c){var s=this.d,r=a.a
if(s.A(r)){if(c)return
throw A.a(A.O("Duplicate %TAG directive.",b))}s.j(0,r,a)},
eZ(a,b){return this.cs(a,b,!1)}}
A.hY.prototype={
$1(a){var s=this.a
s.b=a.b
s.c=s.c.aD(0,a.a)
s=this.b.a
s.a0()
s=s.a3()
s.toString
return s},
$S:57}
A.hZ.prototype={
$1(a){var s=this.a
s.a=a
s.c=s.c.aD(0,a.a)
s=this.b.a
s.a0()
s=s.a3()
s.toString
return s},
$S:59}
A.ah.prototype={
t(a){return this.a}}
A.i1.prototype={
gdO(){var s,r=this.c.X()
if(r==null)return!1
switch(r){case 45:case 59:case 47:case 58:case 64:case 38:case 61:case 43:case 36:case 46:case 126:case 63:case 42:case 39:case 40:case 41:case 37:return!0
default:s=!0
if(!(r>=48&&r<=57))if(!(r>=97&&r<=122))s=r>=65&&r<=90
return s}},
gfn(){if(!this.gdL())return!1
switch(this.c.X()){case 44:case 91:case 93:case 123:case 125:return!1
default:return!0}},
gdK(){var s=this.c.X()
return s!=null&&s>=48&&s<=57},
gfp(){var s,r=this.c.X()
if(r==null)return!1
s=!0
if(!(r>=48&&r<=57))if(!(r>=97&&r<=102))s=r>=65&&r<=70
return s},
gfs(){var s,r=this.c.X()
A:{s=!1
if(r==null)break A
if(10===r||13===r||65279===r)break A
if(9===r||133===r){s=!0
break A}s=this.cH(0)
break A}return s},
gdL(){var s,r=this.c.X()
A:{s=!1
if(r==null)break A
if(10===r||13===r||65279===r||32===r)break A
if(133===r){s=!0
break A}s=this.cH(0)
break A}return s},
a0(){var s,r,q,p=this
if(p.e)throw A.a(A.bF("Out of tokens."))
if(!p.w)p.dH()
s=p.f
r=s.b
if(r===s.c)A.K(A.bF("No element"))
q=J.f(s.a,r)
if(q==null)q=s.$ti.i("a9.E").a(q)
J.J(s.a,s.b,null)
s.b=(s.b+1&J.E(s.a)-1)>>>0
p.w=!1;++p.r
p.e=q.gD()===B.y
return q},
a3(){var s,r=this
if(r.e)return null
if(!r.w)r.dH()
s=r.f
return s.gU(s)},
dH(){var s,r,q=this
for(s=q.f,r=q.z;;){if(!s.gL(s)){q.e6()
if(s.gm(0)===0)A.K(A.a5())
if(s.h(0,s.gm(0)-1).gD()===B.y)break
if(!B.b.N(r,new A.i2(q)))break}q.fi()}q.w=!0},
fi(){var s,r,q,p,o,n,m,l=this
if(!l.d){l.d=!0
s=l.f
r=l.c
r=A.ab(r.f,r.c)
q=r.b
s.aG(s.$ti.i("a9.E").a(new A.aa(B.f9,A.ag(r.a,q,q))))
return}l.h6()
l.e6()
s=l.c
l.c5(s.at)
if(s.c===s.b.length){l.c5(-1)
l.b6()
l.y=!1
r=l.f
s=A.ab(s.f,s.c)
q=s.b
r.aG(r.$ti.i("a9.E").a(new A.aa(B.y,A.ag(s.a,q,q))))
return}if(s.at===0){if(s.X()===37){l.c5(-1)
l.b6()
l.y=!1
p=l.h0()
if(p!=null){s=l.f
s.aG(s.$ti.i("a9.E").a(p))}return}if(l.c0(3)){if(s.aT("---")){l.dD(B.a_)
return}if(s.aT("...")){l.dD(B.a0)
return}}}switch(s.X()){case 91:l.dF(B.aG)
return
case 123:l.dF(B.aE)
return
case 93:l.dE(B.u)
return
case 125:l.dE(B.v)
return
case 44:l.b6()
l.y=!0
l.bb(B.p)
return
case 42:l.dB(!1)
return
case 38:l.ff()
return
case 33:l.bG()
l.y=!1
r=l.f
q=s.c
if(s.W(1)===60){s.a2(s.a1())
s.a2(s.a1())
o=l.e4()
s.ce(">")
n=""}else{n=l.h4()
if(n.length>1&&B.a.v(n,"!")&&B.a.aC(n,"!"))o=l.h5(!1)
else{o=l.cR(!1,n)
if(o.length===0){n=null
o="!"}else n="!"}}r.aG(r.$ti.i("a9.E").a(new A.bZ(s.aA(new A.aB(q)),n,o)))
return
case 39:l.dG(!0)
return
case 34:l.fh()
return
case 124:if(l.z.length!==1)l.c_()
l.dC(!0)
return
case 62:if(l.z.length!==1)l.c_()
l.fg()
return
case 37:case 64:case 96:l.c_()
break
case 45:if(l.bB(1))l.bZ()
else{if(l.z.length===1){if(!l.y)A.K(A.O("Block sequence entries are not allowed here.",s.gaQ()))
l.cQ(s.at,B.a1,A.ab(s.f,s.c))}l.b6()
l.y=!0
l.bb(B.w)}return
case 63:if(l.bB(1))l.bZ()
else{r=l.z
if(r.length===1){if(!l.y)A.K(A.O("Mapping keys are not allowed here.",s.gaQ()))
l.cQ(s.at,B.D,A.ab(s.f,s.c))}l.y=r.length===1
l.bb(B.k)}return
case 58:if(l.z.length!==1){s=l.f
s=!s.gL(s)}else s=!1
if(s){s=l.f
m=s.gO(s)
s=!0
if(m.gD()!==B.u)if(m.gD()!==B.v)if(m.gD()===B.aF){s=t.f2.a(m).c
s=s===B.o||s===B.V}else s=!1
if(s){l.dI()
return}}if(l.bB(1))l.bZ()
else l.dI()
return
default:if(!l.gfs())l.c_()
l.bZ()
return}},
c_(){return this.c.d2("Unexpected character.",1)},
e6(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.z,r=e.c,q=e.f,p=r.f,o=e.x,n=0;m=s.length,n<m;++n){l=s[n]
if(l==null)continue
if(m!==1)continue
if(l.c===r.as)continue
if(l.e){k=B.b.hI(o,new A.i3(l))
if(k>=0){if(!(k<o.length))return A.b(o,k)
j=o[k].b===B.a1}else j=!1
m=j?"Expected ':'. If this is a list entry, it must start with '- '.":"Expected ':'."
i=r.c
new A.cT(p,i).dq(p,i)
h=new A.bL(p,i,i)
h.cp(p,i,i)
A.K(new A.cn(null,m.charCodeAt(0)==0?m:m,h))
m=l.a
i=e.r
h=l.b
g=h.a
h=h.b
f=new A.bL(g,h,h)
f.cp(g,h,h)
q.bg(q,m-i,new A.aa(B.k,f))}B.b.j(s,n,null)}},
bG(){var s,r,q,p,o,n,m=this,l=m.z,k=l.length===1&&B.b.gO(m.x).a===m.c.at
if(!m.y)return
m.b6()
s=l.length
r=m.r
q=m.f.gm(0)
p=m.c
o=p.as
n=p.at
B.b.j(l,s-1,new A.cx(r+q,A.ab(p.f,p.c),o,n,k))},
b6(){var s=this.z,r=B.b.gO(s)
if(r!=null&&r.e)throw A.a(A.O("Could not find expected ':' for simple key.",r.b.bO()))
B.b.j(s,s.length-1,null)},
f8(){var s=this.z,r=s.length
if(r===1)return
if(0>=r)return A.b(s,-1)
s.pop()},
e1(a,b,c,d){var s,r,q=this
if(q.z.length!==1)return
s=q.x
if(B.b.gO(s).a!==-1&&B.b.gO(s).a>=a)return
B.b.q(s,new A.dd(a,b))
s=c.b
r=new A.aa(b,A.ag(c.a,s,s))
s=q.f
if(d==null)s.aG(s.$ti.i("a9.E").a(r))
else s.bg(s,d-q.r,r)},
cQ(a,b,c){return this.e1(a,b,c,null)},
c5(a){var s,r,q,p,o,n,m,l=this
if(l.z.length!==1)return
for(s=l.x,r=l.f,q=l.c,p=q.f,o=r.$ti.i("a9.E");B.b.gO(s).a>a;){n=q.c
new A.cT(p,n).dq(p,n)
m=new A.bL(p,n,n)
m.cp(p,n,n)
r.aG(o.a(new A.aa(B.q,m)))
if(0>=s.length)return A.b(s,-1)
s.pop()}},
dD(a){var s,r,q,p=this
p.c5(-1)
p.b6()
p.y=!1
s=p.c
r=s.c
s.ap()
s.ap()
s.ap()
q=p.f
q.aG(q.$ti.i("a9.E").a(new A.aa(a,s.aA(new A.aB(r)))))},
dF(a){var s=this
s.bG()
B.b.q(s.z,null)
s.y=!0
s.bb(a)},
dE(a){var s=this
s.b6()
s.f8()
s.y=!1
s.bb(a)},
dI(){var s,r,q,p,o,n=this,m=n.z,l=B.b.gO(m)
if(l!=null){s=n.f
r=l.a
q=n.r
p=l.b
o=p.b
s.bg(s,r-q,new A.aa(B.k,A.ag(p.a,o,o)))
n.e1(l.d,B.D,p,r)
B.b.j(m,m.length-1,null)
n.y=!1}else if(m.length===1){if(!n.y)throw A.a(A.O("Mapping values are not allowed here. Did you miss a colon earlier?",n.c.gaQ()))
m=n.c
n.cQ(m.at,B.D,A.ab(m.f,m.c))
n.y=!0}else if(n.y){n.y=!1
n.bb(B.k)}n.bb(B.m)},
bb(a){var s,r=this.c,q=r.c
r.ap()
s=this.f
s.aG(s.$ti.i("a9.E").a(new A.aa(a,r.aA(new A.aB(q)))))},
dB(a){var s,r=this
r.bG()
r.y=!1
s=r.f
s.aG(s.$ti.i("a9.E").a(r.fZ(a)))},
ff(){return this.dB(!0)},
dC(a){var s,r=this
r.b6()
r.y=!0
s=r.f
s.aG(s.$ti.i("a9.E").a(r.h_(a)))},
fg(){return this.dC(!1)},
dG(a){var s,r=this
r.bG()
r.y=!1
s=r.f
s.aG(s.$ti.i("a9.E").a(r.h2(a)))},
fh(){return this.dG(!1)},
bZ(){var s,r=this
r.bG()
r.y=!1
s=r.f
s.aG(s.$ti.i("a9.E").a(r.h3()))},
h6(){var s,r,q,p,o,n,m=this
for(s=m.z,r=m.c,q=!1;;q=!0){if(r.at===0)r.bU("\ufeff")
p=!q
for(;;){if(r.X()!==32)o=(s.length!==1||p)&&r.X()===9
else o=!0
if(!o)break
r.a2(r.a1())}if(r.X()===9)r.d2("Tab characters are not allowed as indentation.",1)
m.cT()
n=r.W(0)
if(n===13||n===10){m.c4()
if(s.length===1)m.y=!0}else break}},
h0(){var s,r,q,p,o,n,m,l,k,j=this,i="Expected whitespace.",h=j.c,g=new A.aB(h.c)
h.a2(h.a1())
s=j.h1()
if(s==="YAML"){j.bH()
r=j.e5()
h.ce(".")
q=j.e5()
p=new A.e6(h.aA(g),r,q)}else if(s==="TAG"){j.bH()
o=j.e3(!0)
if(!j.fo(0))A.K(A.O(i,h.gaQ()))
j.bH()
n=j.e4()
if(!j.c0(0))A.K(A.O(i,h.gaQ()))
p=new A.e2(h.aA(g),o,n)}else{m=h.aA(g)
$.mu().$2("Warning: unknown directive.",m)
m=h.b.length
for(;;){if(h.c!==m){l=h.W(0)
k=l===13||l===10}else k=!0
if(!!k)break
h.ap()}return null}j.bH()
j.cT()
if(!(h.c===h.b.length||j.dJ(0)))throw A.a(A.O("Expected comment or line break after directive.",h.aA(g)))
j.c4()
return p},
h1(){var s,r=this.c,q=r.c
while(this.gdL())r.ap()
s=r.F(0,q)
if(s.length===0)throw A.a(A.O("Expected directive name.",r.gaQ()))
else if(!this.c0(0))throw A.a(A.O("Unexpected character in directive name.",r.gaQ()))
return s},
e5(){var s,r,q=this.c,p=q.c
for(;;){s=q.X()
if(!(s!=null&&s>=48&&s<=57))break
q.a2(q.a1())}r=q.F(0,p)
if(r.length===0)throw A.a(A.O("Expected version number.",q.gaQ()))
return A.cD(r,null,null)},
fZ(a){var s,r,q,p,o=this.c,n=new A.aB(o.c)
o.ap()
s=o.c
while(this.gfn())o.ap()
r=o.F(0,s)
q=o.X()
if(r.length!==0)p=!this.c0(0)&&q!==63&&q!==58&&q!==44&&q!==93&&q!==125&&q!==37&&q!==64&&q!==96
else p=!0
if(p)throw A.a(A.O("Expected alphanumeric character.",o.gaQ()))
if(a)return new A.bS(o.aA(n),r)
else return new A.dz(o.aA(n),r)},
e3(a){var s,r,q,p=this.c
p.ce("!")
s=new A.a8("!")
r=p.c
while(this.gdO())p.a2(p.a1())
q=p.F(0,r)
q=s.a+=q
if(p.X()===33)p=s.a=q+A.I(p.ap())
else{if(a&&(q.charCodeAt(0)==0?q:q)!=="!")p.ce("!")
p=q}return p.charCodeAt(0)==0?p:p},
h4(){return this.e3(!1)},
cR(a,b){var s,r,q,p
if((b==null?0:b.length)>1){b.toString
B.a.F(b,1)}s=this.c
r=s.c
q=s.X()
for(;;){if(!this.gdO())if(a)p=q===44||q===91||q===93
else p=!1
else p=!0
if(!p)break
s.a2(s.a1())
q=s.X()}s=s.F(0,r)
return A.av(s,0,s.length,B.e,!1)},
e4(){return this.cR(!0,null)},
h5(a){return this.cR(a,null)},
h_(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1="0 may not be used as an indentation indicator.",a2=a0.c,a3=new A.aB(a2.c)
a2.ap()
s=a2.X()
r=s===43
q=0
if(r||s===45){p=r?B.a4:B.a3
a2.ap()
if(a0.gdK()){if(a2.X()===48)throw A.a(A.O(a1,a2.aA(a3)))
q=a2.ap()-48}}else if(a0.gdK()){if(a2.X()===48)throw A.a(A.O(a1,a2.aA(a3)))
q=a2.ap()-48
s=a2.X()
r=s===43
if(r||s===45){p=r?B.a4:B.a3
a2.ap()}else p=B.aH}else p=B.aH
a0.bH()
a0.cT()
r=a2.b
o=r.length
if(!(a2.c===o||a0.dJ(0)))throw A.a(A.O("Expected comment or line break.",a2.gaQ()))
a0.c4()
if(q!==0){n=a0.x
m=B.b.gO(n).a>=0?B.b.gO(n).a+q:q}else m=0
l=a0.e2(m)
m=l.a
k=l.b
j=new A.a8("")
i=new A.aB(a2.c)
n=!a4
h=""
g=!1
f=""
for(;;){e=a2.at
if(!(e===m&&a2.c!==o))break
d=!1
if(e===0){s=a2.W(3)
if(s==null||s===32||s===9||s===13||s===10)e=a2.aT("---")||a2.aT("...")
else e=d}else e=d
if(e)break
s=a2.W(0)
c=s===32||s===9
if(n&&h.length!==0&&!g&&!c){if(k.length===0){f+=A.I(32)
j.a=f}}else f=j.a=f+h
j.a=f+k
s=a2.W(0)
g=s===32||s===9
b=a2.c
for(;;){if(a2.c!==o){s=a2.W(0)
f=s===13||s===10}else f=!0
if(!!f)break
a2.ap()}i=a2.c
f=j.a+=B.a.u(r,b,i)
a=new A.aB(i)
h=i!==o?a0.bm():"\n"
l=a0.e2(m)
m=l.a
k=l.b
i=a}if(p!==B.a3){r=f+h
j.a=r}else r=f
if(p===B.a4)r=j.a=r+k
a2=a2.cn(a3,i)
o=a4?B.X:B.W
return new A.bW(a2,r.charCodeAt(0)==0?r:r,o)},
e2(a){var s,r,q,p,o,n,m,l=new A.a8("")
for(s=this.c,r=a===0,q=!r,p=0;;){for(;;){if(!((!q||s.at<a)&&s.X()===32))break
s.a2(s.a1())}o=s.at
if(o>p)p=o
n=s.W(0)
if(!(n===13||n===10))break
m=this.bm()
l.a+=m}if(r){s=this.x
a=p<B.b.gO(s).a+1?B.b.gO(s).a+1:p}s=l.a
return new A.ej(a,s.charCodeAt(0)==0?s:s)},
h2(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.c,c=d.c,b=new A.a8("")
d.a2(d.a1())
for(s=!a,r=d.b.length;;){q=!1
if(d.at===0){p=d.W(3)
if(p==null||p===32||p===9||p===13||p===10)q=d.aT("---")||d.aT("...")}if(q)d.hy("Unexpected document indicator.")
if(d.c===r)throw A.a(A.O("Unexpected end of file.",d.gaQ()))
for(;;){p=d.W(0)
o=!1
if(!!(p==null||p===32||p===9||p===13||p===10))break
p=d.X()
if(a&&p===39&&d.W(1)===39){d.a2(d.a1())
d.a2(d.a1())
q=A.I(39)
b.a+=q}else if(p===(a?39:34))break
else{q=!1
if(s)if(p===92){n=d.W(1)
q=n===13||n===10}if(q){d.a2(d.a1())
e.c4()
o=!0
break}else if(s&&p===92){m=new A.aB(d.c)
l=null
switch(d.W(1)){case 48:q=A.I(0)
b.a+=q
break
case 97:q=A.I(7)
b.a+=q
break
case 98:q=A.I(8)
b.a+=q
break
case 116:case 9:q=A.I(9)
b.a+=q
break
case 110:q=A.I(10)
b.a+=q
break
case 118:q=A.I(11)
b.a+=q
break
case 102:q=A.I(12)
b.a+=q
break
case 114:q=A.I(13)
b.a+=q
break
case 101:q=A.I(27)
b.a+=q
break
case 32:case 34:case 47:case 92:q=d.W(1)
q.toString
q=A.I(q)
b.a+=q
break
case 78:q=A.I(133)
b.a+=q
break
case 95:q=A.I(160)
b.a+=q
break
case 76:q=A.I(8232)
b.a+=q
break
case 80:q=A.I(8233)
b.a+=q
break
case 120:l=2
break
case 117:l=4
break
case 85:l=8
break
default:throw A.a(A.O("Unknown escape character.",d.aA(m)))}d.a2(d.a1())
d.a2(d.a1())
if(l!=null){for(k=0,j=0;j<l;++j){if(!e.gfp()){d.a2(d.a1())
throw A.a(A.O("Expected "+A.n(l)+"-digit hexidecimal number.",d.aA(m)))}i=d.a1()
d.a2(i)
k=(k<<4>>>0)+e.f_(i)}if(k>=55296&&k<=57343||k>1114111)throw A.a(A.O("Invalid Unicode character escape code.",d.aA(m)))
q=A.I(k)
b.a+=q}}else{q=A.I(d.ap())
b.a+=q}}}q=d.X()
if(q===(a?39:34))break
h=new A.a8("")
g=new A.a8("")
f=""
for(;;){p=d.W(0)
if(!(p===32||p===9)){p=d.W(0)
q=p===13||p===10}else q=!0
if(!q)break
p=d.W(0)
if(p===32||p===9)if(!o){i=d.a1()
d.a2(i)
q=A.I(i)
h.a+=q}else d.a2(d.a1())
else if(!o){h.a=""
f=e.bm()
o=!0}else{q=e.bm()
g.a+=q}}if(o)if(f.length!==0&&g.a.length===0){q=A.I(32)
b.a+=q}else b.a+=g.t(0)
else{b.a+=h.t(0)
h.a=""}}d.a2(d.a1())
d=d.aA(new A.aB(c))
c=b.a
s=a?B.o:B.V
return new A.bW(d,c.charCodeAt(0)==0?c:c,s)},
h3(){var s,r,q,p,o,n,m,l,k=this,j=k.c,i=j.c,h=new A.aB(i),g=new A.a8(""),f=new A.a8(""),e=B.b.gO(k.x).a+1
for(s=k.z,r="",q="";;){p=""
o=!1
if(j.at===0){n=j.W(3)
if(n==null||n===32||n===9||n===13||n===10)o=j.aT("---")||j.aT("...")}if(o)break
if(j.X()===35)break
if(k.dM(0))if(r.length!==0){if(q.length===0){o=A.I(32)
g.a+=o}else g.a+=q
r=p
q=""}else{g.a+=f.t(0)
f.a=""}m=j.c
while(k.dM(0))j.ap()
h=j.c
g.a+=B.a.u(j.b,m,h)
h=new A.aB(h)
n=j.W(0)
if(!(n===32||n===9)){n=j.W(0)
o=!(n===13||n===10)}else o=!1
if(o)break
for(;;){n=j.W(0)
if(!(n===32||n===9)){n=j.W(0)
o=n===13||n===10}else o=!0
if(!o)break
n=j.W(0)
if(n===32||n===9){o=r.length===0
if(!o&&j.at<e&&j.X()===9)j.d2("Expected a space but found a tab.",1)
if(o){l=j.a1()
j.a2(l)
o=A.I(l)
f.a+=o}else j.a2(j.a1())}else if(r.length===0){r=k.bm()
f.a=""}else q=k.bm()}if(s.length===1&&j.at<e)break}if(r.length!==0)k.y=!0
j=j.cn(new A.aB(i),h)
i=g.a
return new A.bW(j,i.charCodeAt(0)==0?i:i,B.j)},
c4(){var s=this.c,r=s.X(),q=r===13
if(!q&&r!==10)return
s.a2(s.a1())
if(q&&s.X()===10)s.a2(s.a1())},
bm(){var s=this.c,r=s.X(),q=r===13
if(!q&&r!==10)throw A.a(A.O("Expected newline.",s.gaQ()))
s.a2(s.a1())
if(q&&s.X()===10)s.a2(s.a1())
return"\n"},
fo(a){var s=this.c.W(a)
return s===32||s===9},
dJ(a){var s=this.c.W(a)
return s===13||s===10},
c0(a){var s=this.c.W(a)
return s==null||s===32||s===9||s===13||s===10},
dM(a){var s,r=this.c
switch(r.W(a)){case 58:return this.bB(a+1)
case 35:s=r.W(a-1)
return s!==32&&s!==9
default:return this.bB(a)}},
bB(a){var s,r=this.c.W(a)
A:{s=!1
if(r==null)break A
if(44===r||91===r||93===r||123===r||125===r){s=this.z.length===1
break A}if(32===r||9===r||10===r||13===r||65279===r)break A
if(133===r){s=!0
break A}s=this.cH(a)
break A}return s},
cH(a){var s,r=this.c,q=r.W(a)
if(q==null)return!1
if(q>>>10===54){s=r.W(a+1)
return s!=null&&s>>>10===55}r=!0
if(!(q>=32&&q<=126))if(!(q>=160&&q<=55295))r=q>=57344&&q<=65533
return r},
f_(a){if(a<=57)return a-48
if(a<=70)return 10+a-65
return 10+a-97},
bH(){var s,r=this.c
for(;;){s=r.W(0)
if(!(s===32||s===9))break
r.a2(r.a1())}},
cT(){var s,r,q,p=this.c
if(p.X()!==35)return
s=p.b.length
for(;;){if(p.c!==s){r=p.W(0)
q=r===13||r===10}else q=!0
if(!!q)break
p.a2(p.a1())}}}
A.i2.prototype={
$1(a){t.b2.a(a)
return a!=null&&a.a===this.a.r},
$S:63}
A.i3.prototype={
$1(a){return t.eY.a(a).a===this.a.d},
$S:37}
A.cx.prototype={}
A.ea.prototype={
bA(){return"_Chomping."+this.b}}
A.bV.prototype={
t(a){return this.a}}
A.dB.prototype={
t(a){return this.a}}
A.aa.prototype={
t(a){return this.a.bA()},
gD(){return this.a},
gB(){return this.b}}
A.e6.prototype={
gD(){return B.Y},
t(a){return"VERSION_DIRECTIVE "+this.b+"."+this.c},
$iaa:1,
gB(){return this.a}}
A.e2.prototype={
gD(){return B.Z},
t(a){return"TAG_DIRECTIVE "+this.b+" "+this.c},
$iaa:1,
gB(){return this.a}}
A.bS.prototype={
gD(){return B.fb},
t(a){return"ANCHOR "+this.b},
$iaa:1,
gB(){return this.a}}
A.dz.prototype={
gD(){return B.fa},
t(a){return"ALIAS "+this.b},
$iaa:1,
gB(){return this.a}}
A.bZ.prototype={
gD(){return B.fc},
t(a){return"TAG "+A.n(this.b)+" "+this.c},
$iaa:1,
gB(){return this.a}}
A.bW.prototype={
gD(){return B.aF},
t(a){return"SCALAR "+this.c.t(0)+' "'+this.b+'"'},
$iaa:1,
gB(){return this.a}}
A.ae.prototype={
bA(){return"TokenType."+this.b}}
A.ms.prototype={
$2(a,b){a=b.er(a)
A.vr(a)},
$1(a){return this.$2(a,null)},
$S:19}
A.e7.prototype={
t(a){var s=this.a
return s.t(s)}}
A.ih.prototype={
t(a){return"%YAML "+this.a+"."+this.b}}
A.cj.prototype={
t(a){return"%TAG "+this.a+" "+this.b}}
A.cn.prototype={}
A.a3.prototype={
gB(){return this.a}}
A.cp.prototype={
ga8(){return this},
gH(){var s=this.b.a.gH()
return s.aj(s,new A.ir(),t.z)},
h(a,b){var s=this.b.a.h(0,b)
return s==null?null:s.ga8()},
$it:1,
gT(){return this.b},
ga6(){return this.c}}
A.ir.prototype={
$1(a){return t.T.a(a).ga8()},
$S:3}
A.co.prototype={
ga8(){return this},
gm(a){return J.E(this.b.a)},
sm(a,b){throw A.a(A.Z("Cannot modify an unmodifiable List"))},
h(a,b){return J.du(this.b.a,A.P(b)).ga8()},
j(a,b,c){A.P(b)
throw A.a(A.Z("Cannot modify an unmodifiable List"))},
$iA:1,
$ih:1,
$ip:1,
gT(){return this.b},
ga6(){return this.c}}
A.aA.prototype={
t(a){return J.T(this.b)},
ga8(){return this.b},
ga6(){return this.c}}
A.fR.prototype={}
A.fU.prototype={}
A.fV.prototype={}
A.fv.prototype={
t(a){return this.b},
cG(){var s=t.T
this.d=A.ac(s)
new A.ij(this,A.ac(s)).$1(this.c)},
E(a,b){var s,r,q,p,o,n,m,l,k=this,j=A.aw(b,B.f,B.i)
if(a.length===0){s=k.c.gB().gI().gP()
return k.bE(A.aP(s,A.cC(k.c)-s,A.eE(j,0,A.eA(k.b))),a,j)}r=A.c(a.slice(0),A.z(a))
q=A.bf(r,0,A.h0(a.length-1,"count",t.p),A.z(r).c)
p=B.b.gO(r)
o=k.eb(q,!0)
if(t.h.b(o)){if(!A.b4(p))throw A.a(A.i_(a,a,o))
n=A.q(o.gT(),t.T)
B.b.j(n,p,j)
m=A.aw(n,B.f,B.i)
return k.bE(A.vU(k,o,p,j),q,m)}if(t.S.b(o)){l=A.ny(o,new A.io(p,j))
return k.bE(A.vV(k,o,p,j),q,l)}throw A.a(new A.dU(a,a,null,!1,null,null,"Scalar "+o.t(o)+" does not have key "+A.n(p)))},
C(a,b){var s,r,q,p,o,n,m,l,k=this
t.dP.a(b)
s=A.ow()
r=A.ow()
q=k.eb(b,!0)
if(b.length===0){s.b=A.aP(0,k.b.length,"")
r.b=A.aw(null,B.f,B.i)
k.bE(s.c3(),b,r.c3())
return q}p=A.c(b.slice(0),A.z(b))
o=A.bf(p,0,A.h0(b.length-1,"count",t.p),A.z(p).c)
n=B.b.gO(p)
m=k.ea(o)
if(t.h.b(m)){A.P(n)
s.b=A.vt(k,m,n)
l=A.q(m.gT(),t.T)
B.b.bt(l,n)
r.b=A.aw(l,B.f,B.i)}else if(t.S.b(m)){s.b=A.vu(k,m,n)
r.b=A.ny(m,new A.im(n))}k.bE(s.c3(),o,r.c3())
return q},
cW(a,b,c){var s,r,q,p,o,n,m,l,k=this,j=J.C(a)
if(j.gL(a))return k.c
s=k.c
r=j.aK(a)
for(q=t.S,p=t.h,o=0;o<r.length;++o){n=r[o]
if(b&&k.d.p(0,s))throw A.a(A.hg(a,s))
if(p.b(s)){m=s.gm(s)
if(!(A.b4(n)&&n>=0&&n<m))return k.cN(a,j.a7(a,o+1),s,c)
s=J.f(s.gT(),n)}else{if(q.b(s)){if(!A.nd(s,n))return k.cN(a,j.a7(a,o+1),s,c)
l=A.pH(s,n)
if(b)if(k.d.p(0,l))throw A.a(A.hg(a,l))
m=s.gT().h(0,l)
m.toString}else return k.cN(a,j.a7(a,o+1),s,c)
s=m}}if(b)k.bY(a,s)
return s},
eb(a,b){return this.cW(a,b,null)},
ea(a){return this.cW(a,!1,null)},
cV(a,b){return this.cW(a,!1,b)},
cN(a,b,c,d){var s=A.i_(a,b,c)
throw A.a(s)},
bY(a,b){var s,r,q,p,o,n=this
if(b==null)return n.bY(a,n.ea(a))
if(n.d.p(0,b))throw A.a(A.hg(a,b))
if(t.m.b(b))return
if(t.h.b(b))for(s=t.X,r=0;r<b.gm(b);++r){q=A.q(a,s)
q.push(r)
n.bY(q,J.f(b.gT(),r))}if(t.S.b(b)){p=b.gH().aK(0)
for(s=t.z,r=0;q=b.gH(),r<q.gm(q);++r){q=A.q(a,s)
if(!(r<p.length))return A.b(p,r)
q.push(p[r])
o=n.d
if(!(r<p.length))return A.b(p,r)
if(o.p(0,p[r])){if(!(r<p.length))return A.b(p,r)
throw A.a(A.hg(a,t.T.a(p[r])))}o=b.gT()
if(!(r<p.length))return A.b(p,r)
n.bY(q,o.h(0,p[r]))}}},
bE(a,b,c){var s,r=this,q=r.cA(r.c,b,[],c),p=r.b,o=p,n=a.a,m=B.a.b3(p,n,n+a.b,a.c),l=null
try{l=A.q4(new A.il(m),t.T)}catch(s){if(A.br(s) instanceof A.cn)throw A.a(A.pz("Failed to produce valid YAML after modification.",o,m))
else throw s}if(!A.bM(l,q))throw A.a(A.pz("Modification did not result in expected result.",o,m))
r.b=m
r.c=l
B.b.q(r.a,a)
r.cG()},
cA(a,b,c,d){var s,r,q=J.C(c),p=J.C(b)
A.d4(q.gm(c),0,p.gm(b),null)
if(p.gm(b)===q.gm(c))return d
s=p.V(b,q.gm(c))
if(t.h.b(a)){if(!A.v4(s,a.gm(a)))throw A.a(A.i_(b,c,a))
r=A.q(a.gT(),t.T)
A.P(s)
B.b.j(r,s,this.cA(J.f(a.gT(),s),b,p.a7(b,q.gm(c)+1),d))
return A.aw(r,B.f,B.i)}if(t.S.b(a))return A.ny(a,new A.ii(this,s,b,c,d))
throw A.a(A.i_(b,c,a))}}
A.ij.prototype={
$1(a){var s=this
t.T.a(a)
if(s.b.q(0,a)){if(t.S.b(a))a.gT().ao(0,new A.ik(s))
else if(t.h.b(a))J.qC(a.gT(),s)}else s.a.d.q(0,a)},
$S:87}
A.ik.prototype={
$2(a,b){var s,r=t.T
r.a(b)
s=this.a
s.$1(r.a(a))
s.$1(b)},
$S:88}
A.io.prototype={
$1(a){var s=this.b
a.j(0,this.a,s)
return s},
$S:20}
A.im.prototype={
$1(a){return a.C(0,this.a)},
$S:90}
A.il.prototype={
$0(){return A.dn(this.a,null,!1,null).a},
$S:21}
A.ii.prototype={
$1(a){var s=this,r=s.b,q=s.c
q=s.a.cA(t.T.a(a.h(0,r)),q,J.qJ(q,J.E(s.d)+1),s.e)
a.j(0,r,q)
return q},
$S:20}
A.kV.prototype={
$1(a){var s,r=this.a
if(!A.nd(r.b,a))return!1
s=A.uM(r.b,a)
if(!A.bM(r.a.h(0,a),r.b.h(0,s)))return!1
return!0},
$S:1}
A.kd.prototype={
$1(a){return A.bM(a,this.a)},
$S:1}
A.ke.prototype={
$1(a){return A.bM(a,this.a)},
$S:1}
A.k_.prototype={
$1(a){return A.bM(a,this.a)},
$S:1}
A.dU.prototype={
t(a){var s,r,q=this,p=q.d
if(p==null){p=q.f
s="Failed to traverse to subpath "+A.n(p)+"!"
r=J.C(p)
if(r.ga5(p))s+=" Parent "+A.n(q.r)+" does not contain key or index "+A.n(r.gO(p))
return"Invalid path: "+A.n(q.e)+". "+s+"."}return"Invalid path: "+A.n(q.e)+". "+A.n(p)}}
A.dy.prototype={}
A.fP.prototype={
t(a){var s=this.a
if(s!=null)return"Assertion failed: "+s
return"Assertion failed"}}
A.jo.prototype={
$0(){var s=J.f(this.a.gT(),this.b+1).gB(),r=s.gI().gP(),q=this.c,p=B.a.ag(q,"-",s.gm(s)===0?r:r-1),o=B.a.ag(q,"\n",p)
return new A.de(o,p-(o+1))},
$S:36}
A.jp.prototype={
$0(){var s=this.b.gT().gH(),r=t.T.a(s.V(s,this.a.a+1)).gB().gI()
return new A.de(B.a.ag(this.c,"\n",r.gP()),r.gad())},
$S:36}
A.dY.prototype={
a9(a,b){if(b==null)return!1
if(b instanceof A.dY)return this.a===b.a&&this.b===b.b&&this.c===b.c
return!1},
gZ(a){return B.d.gZ(this.a)^B.d.gZ(this.b)^B.a.gZ(this.c)},
hT(){return A.V(["offset",this.a,"length",this.b,"replacement",this.c],t.N,t.z)},
t(a){return"SourceEdit("+this.a+", "+this.b+', "'+this.c+'")'},
gm(a){return this.b}}
A.jv.prototype={
$3(a,b,c){var s,r,q,p=this
A.d(b)
A.d(c)
if(B.a.J(c).length!==0){s=p.a
r=a-1
if(!(r>=0&&r<s.length))return A.b(s,r)
s=B.a.J(s[r]).length!==0&&!B.a.v(B.a.dk(c,p.b,"")," ")}else s=!1
q=s?p.c+c:c
return b+p.c+q},
$S:41}
A.mr.prototype={
$1(a){t.x.a(a)
return A.bQ(t.T.a(a.a))+": "+A.bQ(a.b)},
$S:23}
A.mp.prototype={
$1(a){var s,r,q
t.T.a(a)
s=this.a
r=A.eE(a,s,this.b)
if(t.f.b(a)||t.j.b(a)){q=A.is(a)
q=q!==B.h}else q=!1
if(q)r=B.a.F(r,s)
return B.a.ah(" ",this.c)+"- "+r},
$S:24}
A.mq.prototype={
$1(a){var s,r,q,p,o
t.x.a(a)
s=a.b
r=A.bQ(t.T.a(a.a))
q=B.a.ah(" ",this.a)+r
p=this.c
o=A.eE(s,this.b,p)
if((t.f.b(s)||t.j.b(s))&&!A.nm(s))return q+":"+p+o
return q+": "+o},
$S:23}
A.kQ.prototype={
$0(){return A.dn(this.a,null,!1,null).a},
$S:21}
A.kf.prototype={
$1(a){return J.T(a)},
$S:8}
A.kg.prototype={
$1(a){return B.a.aw(A.d(a),this.a)>0},
$S:0}
A.fy.prototype={
t(a){return J.T(this.c)},
$ia3:1,
$iaA:1,
ga6(){return this.a},
gB(){return this.b},
ga8(){return this.c}}
A.fx.prototype={
h(a,b){var s=this.b.h(0,b)
return s==null?null:s.ga8()},
gH(){var s=this.b,r=A.l(s).i("X<1>")
return A.hV(new A.X(s,r),r.i("@(h.E)").a(new A.iq()),r.i("h.E"),t.z)},
ga8(){return this},
$it:1,
$ia3:1,
$icp:1,
ga6(){return this.a},
gT(){return this.b},
gB(){return this.c}}
A.iq.prototype={
$1(a){return t.T.a(a).ga8()},
$S:3}
A.fw.prototype={
gm(a){return this.b.length},
sm(a,b){throw A.a(A.Z("Cannot modify an unmodifiable List"))},
h(a,b){var s
A.P(b)
s=this.b
if(!(b>=0&&b<s.length))return A.b(s,b)
return s[b].ga8()},
j(a,b,c){A.P(b)
throw A.a(A.Z("Cannot modify an unmodifiable List"))},
ga8(){return this},
$iA:1,
$ih:1,
$ip:1,
$ia3:1,
$ico:1,
ga6(){return this.a},
gT(){return this.b},
gB(){return this.c}}
A.ip.prototype={
$1(a){return A.aw(a,this.a,this.b)},
$S:45}
A.fQ.prototype={}
A.fS.prototype={}
A.fT.prototype={}
A.jC.prototype={
$1(a){return B.b.bp(A.c(a.split("."),t.s),0,new A.jD(),t.p)},
$S:46}
A.jD.prototype={
$2(a,b){return A.P(a)*256+A.cD(A.d(b),null,null)},
$S:25}
A.jB.prototype={
$1(a){return B.b.M(A.c([B.d.al(a,16777216),B.d.aN(B.d.al(a,65536),256),B.d.aN(B.d.al(a,256),256),B.d.aN(a,256)],t.Z),".")},
$S:48}
A.lN.prototype={
$1(a){return!this.a.A(A.d(a))},
$S:0}
A.lS.prototype={
$1(a){if(a===this.b)this.a.a=!0},
$S:9}
A.me.prototype={
$1(a){return B.a.J(A.d(a)).length===0},
$S:0}
A.jy.prototype={
$1(a){var s,r,q,p=this,o=p.a
if(o.p(0,a))throw A.a(B.bl)
if(!p.b.q(0,a))return
o.q(0,a)
s=p.c.h(0,a)
if(s==null)s=A.c([],t.s)
r=s.length
q=0
for(;q<s.length;s.length===r||(0,A.D)(s),++q)p.$1(s[q])
o.C(0,a)},
$S:9}
A.m5.prototype={
$1(a){return A.d(a)!==this.a},
$S:0}
A.m6.prototype={
$1(a){return J.j(t.P.a(a).h(0,"name"),this.a)},
$S:12}
A.m7.prototype={
$1(a){var s,r
t.a9.a(a)
s=this.a
r=a.a
if(!(r>=0&&r<s.length))return A.b(s,r)
return a.b!==s[r]},
$S:51}
A.m8.prototype={
$1(a){A.d(a)
return!B.b.p(A.h1(this.a),a)},
$S:0}
A.m9.prototype={
$1(a){return A.d(a)==="DIRECT"},
$S:0}
A.ma.prototype={
$1(a){return A.d(a)==="REJECT"},
$S:0}
A.k1.prototype={
$1(a){var s,r
t.P.a(a)
s=this.a
if(!J.j(a.h(0,"name"),s)){r=t.g.a(a.h(0,"proxies"))
s=J.a1(r==null?[]:r,s)||J.j(a.h(0,"mclash-chain-upstream"),s)}else s=!1
return s},
$S:12}
A.k2.prototype={
$1(a){return J.j(J.f(a,"dialer-proxy"),this.a)},
$S:1}
A.k3.prototype={
$1(a){return A.b7(A.d(a))===this.a},
$S:0}
A.k4.prototype={
$1(a){return!J.j(t.P.a(a).h(0,"name"),this.a)},
$S:12}
A.lQ.prototype={
$1(a){return J.a1(this.a,J.f(a,"name"))},
$S:1}
A.lR.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash group-chain-state: ")},
$S:0}
A.kW.prototype={
$1(a){return t.f.b(a)&&a.A("mclash-chain-upstream")},
$S:1}
A.jI.prototype={
$1(a){return t.f.a(a).A("mclash-chain-upstream")},
$S:15}
A.jJ.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash ")},
$S:0}
A.iD.prototype={
eX(a){var s,r=this,q=r.b
q=A.d_(new A.X(q,A.l(q).i("X<1>")),t.N)
s=r.c
q.R(0,new A.X(s,A.l(s).i("X<1>")))
s=r.d
q.R(0,new A.X(s,A.l(s).i("X<1>")))
q.q(0,"GLOBAL")
q.q(0,"DIRECT")
q.q(0,"REJECT")
q.q(0,"REJECT-DROP")
q.q(0,"PASS")
q.q(0,"PASS-RULE")
q.q(0,"COMPATIBLE")
t.cq.a(q)
r.e!==$&&A.vO()
r.e=q
while(q.N(0,new A.iF(r)))r.f="\ud83d\udd17 "+r.f},
cc(a){var s,r=this.f+a,q=r+" (",p=r,o=2
for(;;){s=this.e
s===$&&A.vP()
if(!!s.q(0,p))break
p=q+o+")";++o}return p},
hD(a){return J.j(a.h(0,"include-all"),!0)||J.j(a.h(0,"include-all-proxies"),!0)},
hE(a){return J.j(a.h(0,"include-all"),!0)||J.j(a.h(0,"include-all-providers"),!0)},
dj(a){var s,r
if(this.hE(a)){s=this.d
r=A.l(s).i("X<1>")
s=A.q(new A.X(s,r),r.i("h.E"))
B.b.bV(s)}else s=A.ph(a.h(0,"use"))
return s},
hn(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null,a6="mclash-chain-upstream",a7="include-all",a8="include-all-providers",a9="include-all-proxies",b0="exclude-filter"
for(s=a4.c,r=A.l(s),q=r.i("U<1,2>"),p=new A.U(s,q).gn(0),o=t.N,n=a4.y,m=a4.b;p.k();){l=p.d
k=l.a
j=l.b
i=j.h(0,a6)
if(i==null)continue
h=!0
if(typeof i=="string")if(i!==k)if(i!=="GLOBAL")h=!s.A(i)&&!m.A(i)
if(h)throw A.a(A.B("Invalid upstream for proxy group "+k,a5,a5))
g=new A.iP(a4,k,i,A.m(o,o),A.m(o,o),A.m(o,o))
n.j(0,k,g.dn(j))
if(!g.ghA())throw A.a(A.B("Proxy group "+k+" has no chainable members",a5,a5))}p=t.P
h=A.m(o,p)
for(q=new A.U(s,q).gn(0),f=a4.r,e=a4.x,d=t.z,c=t.s;q.k();){l=q.d
b=l.a
a=n.h(0,b)
if(a==null){a=p.a(l.b)
a0=A.bU(a5,a5,o,d)
a0.R(0,a)
a0.C(0,a6)
if(e.a!==0)a=J.j(a0.h(0,a7),!0)||J.j(a0.h(0,a8),!0)
else a=!1
if(a){a0.j(0,"use",a4.dj(a0))
if(J.j(a0.C(0,a7),!0))a0.j(0,a9,!0)
a0.C(0,a8)}if(f.a!==0)a=J.j(a0.h(0,a7),!0)||J.j(a0.h(0,a9),!0)
else a=!1
if(a){a=A.c([],c)
a1=a0.h(0,b0)
if(typeof a1=="string"){a2=a1.length!==0
a3=a1}else{a3=a5
a2=!1}if(a2)a.push(a3)
a.push("^"+A.ns(a4.f))
a0.j(0,b0,B.b.M(a,"`"))}a=a0}h.j(0,b,a)}q=a4.w
h.R(0,q)
if(!s.A("GLOBAL"))q=f.a!==0||q.a!==0
else q=!1
if(q){q=A.c(["DIRECT","REJECT"],c)
for(n=new A.U(m,A.l(m).i("U<1,2>")).gn(0);n.k();){b=n.d
b.toString
if(!B.b.p(A.c(["pass","pass-rule"],c),b.b.h(0,"type")))q.push(b.a)}B.b.R(q,new A.X(s,r.i("X<1>")))
h.j(0,"GLOBAL",A.V(["name","GLOBAL","type","select","proxies",q],o,d))}s=A.a7(m,o,p)
s.R(0,f)
d=A.a7(a4.d,o,d)
d.R(0,e)
a4.f1(h,s,d)
if(f.a!==0){r=A.l(s).i("aH<2>")
s=A.q(new A.aH(s,r),r.i("h.E"))
a4.a.j(0,"proxies",s)}if(e.a!==0)a4.a.j(0,"proxy-providers",d)
s=h.$ti.i("aH<2>")
s=A.q(new A.aH(h,s),s.i("h.E"))
a4.a.j(0,"proxy-groups",s)},
f1(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1="dialer-proxy",a2=t.bZ
a2.a(a3)
a2.a(a4)
t.P.a(a5)
a2=t.N
s=A.m(a2,t.a)
for(r=new A.U(a4,A.l(a4).i("U<1,2>")).gn(0),q=t.s;r.k();){p=r.d
o=p.b.h(0,a1)
if(typeof o=="string")s.j(0,p.a,A.c([o],q))}for(r=new A.U(a5,A.l(a5).i("U<1,2>")).gn(0),n=t.f,m=t.j;r.k();){p=r.d
l=p.b
if(n.b(l)){k=p.a
j=A.c([],q)
i=l.h(0,"override")
if(n.b(i)){h=i.h(0,a1)
if(typeof h=="string")j.push(h)}g=l.h(0,a1)
if(typeof g=="string")j.push(g)
f=l.h(0,"payload")
if(m.b(f))for(l=J.cK(f,n),e=J.r(l.a),l=l.$ti,d=new A.bJ(e,l.i("bJ<1>")),l=l.c;d.k();){c=l.a(e.gl()).h(0,a1)
if(typeof c=="string")j.push(c)}s.j(0,"\x00"+k,j)}}for(r=new A.U(a3,A.l(a3).i("U<1,2>")).gn(0),n=this.b,l=A.l(n).i("X<1>");r.k();){p=r.d
k=p.a
j=p.b
e=j.h(0,"proxies")
if(m.b(e)){e=J.cK(e,a2)
e=A.q(e,e.$ti.i("h.E"))}else e=A.c([],q)
e=A.q(e,a2)
b=j.h(0,"empty-fallback")
if(typeof b=="string")e.push(b)
if(J.j(j.h(0,"include-all"),!0)||J.j(j.h(0,"include-all-proxies"),!0))B.b.R(e,new A.X(n,l))
for(j=this.dj(j),d=j.length,a=0;a<j.length;j.length===d||(0,A.D)(j),++a)e.push("\x00"+j[a])
s.j(0,k,e)}a0=new A.iE(A.ac(a2),A.ac(a2),s)
for(a2=this.y,a2=new A.an(a2,a2.r,a2.e,A.l(a2).i("an<1>"));a2.k();)a0.$1(a2.d)}}
A.iF.prototype={
$1(a){return B.a.v(A.d(a),this.a.f)},
$S:0}
A.iE.prototype={
$1(a){var s,r,q,p=this,o=p.a
if(o.p(0,a))throw A.a(B.as)
if(!p.b.q(0,a))return
o.q(0,a)
s=p.c.h(0,a)
if(s==null)s=B.x
r=s.length
q=0
for(;q<s.length;s.length===r||(0,A.D)(s),++q)p.$1(s[q])
o.C(0,a)},
$S:9}
A.iP.prototype={
gcB(){var s,r,q,p,o=this,n=o.w
if(n===$){s=o.a.b
r=A.l(s).i("X<1>")
q=r.i("v<h.E>")
p=A.q(new A.v(new A.X(s,r),r.i("o(h.E)").a(new A.iQ(o)),q),q.i("h.E"))
B.b.bV(p)
o.w!==$&&A.h7()
o.w=p
n=p}return n},
ghA(){var s=this,r=!0
if(s.d.a===0)if(s.f.a===0)r=s.r!=null&&B.b.N(s.gcB(),new A.iR(s))
return r},
dn(a){var s,r,q,p,o,n,m,l,k,j,i=this,h="default-selected",g="empty-fallback"
t.P.a(a)
s=A.a7(a,t.N,t.z)
s.C(0,"mclash-chain-upstream")
s.C(0,"include-all")
s.C(0,"include-all-proxies")
s.C(0,"include-all-providers")
r=A.ph(a.h(0,"proxies"))
q=t.s
p=A.c([],q)
o=i.a
if(o.hD(a)&&i.gcB().length!==0){n=i.r
p.push(n==null?i.r=i.fA():n)}for(o=o.dj(a),n=o.length,m=0;m<o.length;o.length===n||(0,A.D)(o),++m)p.push(i.hN(o[m]))
q=A.c([],q)
for(o=r.length,n=i.c,m=0;m<r.length;r.length===o||(0,A.D)(r),++m){l=r[m]
if(l!==n)q.push(i.de(l))}s.j(0,"proxies",q)
if(p.length!==0)s.j(0,"use",p)
else s.C(0,"use")
k=a.h(0,h)
if(typeof k=="string")if(i.d.A(k)||i.e.A(k))s.j(0,h,i.de(k))
j=a.h(0,g)
s.j(0,g,typeof j=="string"&&j.length!==0&&j!==n?i.de(j):"REJECT")
return s},
de(a){var s,r,q,p,o=this,n=o.a,m=n.b.h(0,a),l={}
l.a=null
s=t.f
if(s.b(m)){l.a=m
if(!A.pc(m))return a
return o.d.cg(a,new A.iS(l,o,a))}r=n.c.h(0,a)
if(s.b(r)){l=o.b
if(a===l)throw A.a(B.as)
s=o.e
q=s.h(0,a)
if(typeof q=="string")return q
p=n.cc(a+" \xb7 "+l)
s.j(0,a,p)
l=A.a7(o.dn(r),t.N,t.z)
l.j(0,"name",p)
l.j(0,"hidden",!0)
n.w.j(0,p,l)
return p}return a},
hN(a){return this.f.cg(a,new A.iT(this,a))},
fA(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a,f=g.cc(h.b+" \xb7 Nodes"),e=A.c([],t.t)
for(s=h.gcB(),r=s.length,q=g.b,p=t.s,o=t.N,n=t.z,m=h.c,l=0;l<s.length;s.length===r||(0,A.D)(s),++l){k=s[l]
j=q.h(0,k)
j.toString
i=A.bU(null,null,o,n)
i.R(0,j)
j=q.h(0,k)
j.toString
if(!B.b.p(A.c(["direct","dns","pass","pass-rule","reject","compatible"],p),j.h(0,"type")))i.j(0,"dialer-proxy",m)
e.push(i)}g.x.j(0,f,A.V(["type","inline","payload",e],o,n))
return f}}
A.iQ.prototype={
$1(a){return A.d(a)!==this.a.c},
$S:0}
A.iR.prototype={
$1(a){var s=this.a.a.b.h(0,A.d(a))
s.toString
return A.pc(s)},
$S:0}
A.iS.prototype={
$0(){var s=this.b,r=s.a,q=r.cc(this.c+" \xb7 "+s.b),p=A.a7(this.a.a,t.N,t.z)
p.j(0,"name",q)
p.j(0,"dialer-proxy",s.c)
r.r.j(0,q,p)
return q},
$S:27}
A.iT.prototype={
$0(){var s,r,q,p,o,n="override",m="dialer-proxy",l="override-expr",k=this.a,j=k.a,i=this.b,h=j.d.h(0,i)
if(!t.f.b(h))throw A.a(A.B("Proxy provider "+i+" was not found",null,null))
s=j.cc(i+" \xb7 "+k.b)
i=t.Y.a(h.h(0,n))
if(i==null)i=B.ay
r=t.N
q=t.z
p=A.ai(i,r,q)
k=k.c
p.j(0,m,k)
o=p.h(0,l)
if(t.j.b(o)){i=A.q(o,q)
i.push('."dialer-proxy" = '+B.c.S(k,null))
p.j(0,l,i)}k=A.ai(h,r,q)
k.C(0,m)
q=A.a7(k,r,q)
q.j(0,n,p)
if(J.j(h.h(0,"type"),"http"))q.j(0,"path","proxies/mclash-chain-"+A.tR(s,h.h(0,"url"))+".yaml")
j.x.j(0,s,q)
return s},
$S:27}
A.ld.prototype={
$1(a){return A.ay(a,this.a+1)},
$S:54}
A.l3.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash ")},
$S:0}
A.kj.prototype={
$1(a){return A.b7(A.d(J.f(a,"text")))===this.a},
$S:1}
A.kk.prototype={
$1(a){return A.b7(A.d(a))===this.a},
$S:1}
A.kl.prototype={
$1(a){return A.b7(A.d(a))===this.a},
$S:1}
A.jl.prototype={
$2(a,b){this.b.E(t.i.a(a),A.aw(b,B.f,B.o))
this.a.a=!0},
$S:28}
A.jk.prototype={
$2(a,b){var s,r,q,p,o,n,m
t.i.a(a)
if(!t.j.b(b))return
for(s=J.C(b),r=this.a,q=t.K,p=0;p<s.gm(b);++p){o=s.h(b,p)
if(typeof o!="string")continue
n=A.ew(o)
if(n!==o){m=A.q(a,q)
m.push(p)
r.$2(m,n)}}},
$S:29}
A.jj.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
t.i.a(b)
if(t.f.b(a))for(q=a.gG(),q=q.gn(q),p=t.K;q.k();){o=q.gl()
n=o.b
m=A.q(b,p)
m.push(J.T(o.a))
this.$2(n,m)}else if(t.j.b(a))for(q=J.C(a),p=t.K,l=0;l<q.gm(a);++l){o=q.h(a,l)
n=A.q(b,p)
n.push(l)
this.$2(o,n)}else if(typeof a=="string"){k=B.a.ae(a,"#")
if(k<0)return
q=k+1
j=B.a.F(a,q)
i=B.a.ae(j,"&")
p=i<0
s=p?j:B.a.u(j,0,i)
r=null
try{o=s
r=A.av(o,0,o.length,B.e,!1)}catch(h){r=s}o=r
if(o==="\ud83d\ude80 \u56fd\u5185")g="\ud83d\ude80 Domestic"
else g=o==="\ud83c\udf0d \u56fd\u5916"?"\ud83c\udf0d Foreign":o
if(g!==r){f=J.j(s,r)?g:A.fO(2,g,B.e,!1)
q=B.a.u(a,0,q)
p=p?"":B.a.F(j,i)
this.a.$2(b,q+f+p)}}},
$S:30}
A.kH.prototype={
$1(a){var s,r,q=A.y(A.q_(a)),p=A.m(t.N,t.z),o=t.f
if(o.b(q)){r=t.g.a(q.h(0,"proxies"))
if(r==null)r=[]}else r=[]
r=J.r(r)
while(r.k()){s=r.gl()
if(o.b(s)&&typeof s.h(0,"name")=="string")J.J(p,A.d(s.h(0,"name")),A.ay(s,0))}return p},
$S:58}
A.kn.prototype={
$1(a){var s,r,q,p,o,n,m,l=this
if(t.f.b(a)){p=a.gH()
o=t.N
p=p.bI(p,o)
n=p.aK(p)
B.b.bV(n)
s=n
r=A.m(o,t.X)
for(p=s,o=p.length,m=0;m<p.length;p.length===o||(0,A.D)(p),++m){q=p[m]
J.J(r,q,l.$1(a.h(0,q)))}return r}if(t.j.b(a)){r=J.aJ(a,l,t.X)
r=A.q(r,r.$ti.i("F.E"))
return r}return a},
$S:10}
A.kI.prototype={
$1(a){var s=A.aO(A.n(this.a.h(0,a)),null)
return s!=null&&s>0&&s<=65535?s:null},
$S:60}
A.ko.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash OpenWrt access-rules: ")},
$S:0}
A.kp.prototype={
$1(a){return A.b7(A.d(a))===this.a},
$S:1}
A.kq.prototype={
$1(a){return J.j(this.a.h(0,A.d(a)),this.b)},
$S:0}
A.kz.prototype={
$1(a){t.H.a(a)
return!(a.h(0,"kind")==="Proxy group"&&this.a.p(0,a.h(0,"name")))},
$S:61}
A.kA.prototype={
$1(a){t.H.a(a)
return a.h(0,"name")==null?a.h(0,"kind"):A.n(a.h(0,"kind"))+": "+A.n(a.h(0,"name"))},
$S:62}
A.kB.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash group-direct: ")},
$S:0}
A.kC.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash group-reject: ")},
$S:0}
A.kD.prototype={
$1(a){var s
A.d(a)
if(!A.h6(a,this.a)){s=this.b
s=s!=null&&A.h6(a,s)}else s=!0
return s},
$S:1}
A.kE.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash OpenWrt access-rules: ")},
$S:0}
A.kF.prototype={
$1(a){return A.h6(A.d(a),this.a)},
$S:1}
A.kG.prototype={
$1(a){t.bz.a(a)
return!this.a.p(0,a.a)&&J.b8(t.j.a(a.b),new A.km(this.b))},
$S:32}
A.km.prototype={
$1(a){return A.h6(A.d(a),this.a)},
$S:1}
A.kr.prototype={
$1(a){return A.h6(A.d(t.f.a(a).h(0,"text")),this.a)},
$S:15}
A.ks.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash OpenWrt access-rules: ")},
$S:0}
A.kt.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash OpenWrt access-rules: ")},
$S:0}
A.ku.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash OpenWrt access-rules: ")},
$S:0}
A.kv.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash OpenWrt access-rules: ")},
$S:0}
A.kw.prototype={
$1(a){return B.a.J(A.d(a))==="# Mclash OpenWrt controller: true"},
$S:0}
A.kx.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash OpenWrt capture: ")},
$S:0}
A.ky.prototype={
$1(a){return B.a.J(A.d(a))==="# Mclash OpenWrt controller: true"},
$S:0}
A.kR.prototype={
$3(a,b,c){return A.pL(A.d(a),A.d(b),A.d(c),!1)},
$S:96}
A.lU.prototype={
$1(a){return J.j(J.f(a,"name"),this.a)},
$S:1}
A.lX.prototype={
$1(a){A.d(a)
return a===this.a?this.b:a},
$S:2}
A.lV.prototype={
$1(a){var s,r=this.a
if(A.b7(a)!==r)return a
s=this.b
if(B.a.p(s,","))throw A.a(B.cD)
return A.cG(a,r,s)},
$S:2}
A.lW.prototype={
$2(a,b){var s,r,q,p,o,n,m,l
t.i.a(a)
if(!t.j.b(b))return
for(s=J.C(b),r=this.a,q=this.b,p=t.X,o=0;o<s.gm(b);++o){n=s.h(b,o)
if(typeof n!="string")continue
m=r.$1(n)
if(n!==m){l=A.q(a,p)
l.push(o)
q.E(l,m)}}},
$S:29}
A.kT.prototype={
$2(a,b){if(b!=null)this.a.j(0,a,J.T(b))},
$S:66}
A.kU.prototype={
$1(a){var s=this.a.h(0,a)
s=s==null?null:J.T(s)
return s==null?"":s},
$S:2}
A.ji.prototype={
$1(a){var s,r,q,p,o,n,m="network",l="path",k="grpc-service-name",j=t.z,i=A.a7(t.P.a(a),t.N,j)
if(J.j(i.h(0,m),"tcp"))i.C(0,m)
if(B.b.p(A.c(["http","vmess","vless"],t.s),i.h(0,"type"))&&J.j(i.h(0,"tls"),!1))i.C(0,"tls")
if(J.j(i.h(0,"type"),"vmess")){if(J.j(i.h(0,"alterId"),0))i.C(0,"alterId")
if(J.j(i.h(0,"cipher"),"auto"))i.C(0,"cipher")}s=i.h(0,m)
if(typeof s=="string"){r=s+"-opts"
q=t.Y.a(i.h(0,r))
p=A.a7(q==null?A.m(j,j):q,j,j)
o=p.h(0,"headers")
if(t.f.b(o)&&o.gL(o))p.C(0,"headers")
if(s==="ws"||s==="h2"||s==="xhttp")if(J.j(p.h(0,l),"/"))p.C(0,l)
if(s==="http"){if(J.j(p.h(0,"method"),"GET"))p.C(0,"method")
n=p.h(0,l)
if(t.j.b(n)){j=J.C(n)
j=j.gm(n)===1&&J.j(j.gau(n),"/")}else j=!1
if(j)p.C(0,l)}if(s==="grpc"&&J.j(p.h(0,k),""))p.C(0,k)
if(s==="xhttp"&&J.j(p.h(0,"mode"),"auto"))p.C(0,"mode")
if(p.a===0)i.C(0,r)
else i.j(0,r,p)}return i},
$S:67}
A.l4.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a.a+1
h.a.a=g
if(g>2e5||b>100)throw A.a(B.bG)
j=t.f
if(!j.b(a)&&!t.j.b(a))return a
i=h.b
if(!i.q(0,a==null?A.fW(a):a))throw A.a(B.c9)
try{i=t.j
if(i.b(a)){s=[]
for(j=J.r(a),i=b+1;j.k();){r=j.gl()
J.M(s,h.$2(r,i))}return s}q=j.a(a)
p=A.m(t.N,t.z)
if(q.A("<<")){o=h.$2(J.f(q,"<<"),b+1)
n=i.b(o)?o:[o]
for(s=J.r(n),j=t.P;s.k();){m=s.gl()
if(!j.b(m))throw A.a(B.bM)
for(i=m.gG(),i=i.gn(i);i.k();){l=i.gl()
p.cg(l.a,new A.l5(l))}}}for(s=q.gG(),s=s.gn(s),j=b+1;s.k();){k=s.gl()
if(J.j(k.a,"<<"))continue
if(typeof k.a!="string")throw A.a(B.cN)
J.J(p,A.d(k.a),h.$2(k.b,j))}return p}finally{h.b.C(0,a)}},
$1(a){return this.$2(a,0)},
$S:68}
A.l5.prototype={
$0(){return this.a.b},
$S:14}
A.jT.prototype={
$1(a){var s
if(B.a.J(A.d(a))!=="# Mclash OpenWrt controller: true")return!0
s=this.a
if(s.a)return!1
return s.a=!0},
$S:0}
A.kO.prototype={
$1(a){var s
A.d(a)
s=A.H("^(0|[1-9][0-9]{0,2})$",!0)
return!s.b.test(a)||A.cD(a,null,null)>255},
$S:0}
A.kP.prototype={
$2(a,b){return A.P(a)*256+A.cD(A.d(b),null,null)},
$S:25}
A.mg.prototype={
$1(a){var s
A.d(a)
s=t.s
return a.length===0?A.c([],s):A.c(a.split(":"),s)},
$S:69}
A.mh.prototype={
$1(a){var s
A.d(a)
s=A.H("^[0-9a-fA-F]{1,4}$",!0)
return!s.b.test(a)},
$S:0}
A.jV.prototype={
$1(a){var s
A.d(a)
s=A.H("^[A-Za-z0-9_.-]{1,15}$",!0)
return!s.b.test(a)||B.b.p(A.c(["lo","Mclash"],t.s),a)},
$S:0}
A.jW.prototype={
$1(a){var s
A.d(a)
if(B.a.J(a).length!==0){s=A.H("[\\r\\n]",!0)
s=s.b.test(a)}else s=!0
return s},
$S:0}
A.jX.prototype={
$1(a){return B.a.J(B.b.gU(A.d(a).split(","))).toUpperCase()==="MATCH"},
$S:0}
A.jK.prototype={
$1(a){A.d(a)
return!B.a.v(a,"# Mclash OpenWrt capture: ")&&!B.a.v(a,"# Mclash OpenWrt access-rules: ")&&!B.a.v(a,"# Mclash OpenWrt access-sub-rules: ")},
$S:0}
A.jL.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash OpenWrt access-rules: ")},
$S:0}
A.jG.prototype={
$1(a){var s
A.d(a)
s=A.H("^[0-9]{1,3}$",!0)
return s.b.test(a)&&A.cD(a,null,null)<=255},
$S:0}
A.jH.prototype={
$1(a){return B.a.J(A.d(a))!=="# Mclash OpenWrt controller: true"},
$S:0}
A.l1.prototype={
$1(a){var s,r,q,p,o,n,m=A.cE(a)
if(m!=null)return A.ry(m)
if(!A.mf(a))return null
s=a.split("::")
r=s.length
if(0>=r)return A.b(s,0)
q=s[0]
p=t.s
o=q.length===0?A.c([],p):A.c(q.split(":"),p)
if(r!==1){if(1>=r)return A.b(s,1)
q=s[1].length===0}else q=!0
if(q)n=A.c([],p)
else{if(1>=r)return A.b(s,1)
n=A.c(s[1].split(":"),p)}r=t.N
q=A.q(o,r)
B.b.R(q,A.aN(8-o.length-n.length,"0",!1,r))
B.b.R(q,n)
return B.b.bp(q,$.aV(),new A.l2(),t.B)},
$S:70}
A.l2.prototype={
$2(a,b){var s,r
t.B.a(a)
A.d(b)
s=a.b4(0,16)
r=A.rF(b,16)
if(r==null)A.K(A.B("Could not parse BigInt",b,null))
return s.bS(0,r)},
$S:71}
A.lO.prototype={
$1(a){return A.vj(this.a,A.d(a))},
$S:0}
A.lP.prototype={
$1(a){return A.d(a).toLowerCase()==="host"},
$S:0}
A.kX.prototype={
$1(a){return this.a.p(0,J.f(a,"name"))},
$S:1}
A.kY.prototype={
$1(a){return J.f(a,"name")},
$S:3}
A.kZ.prototype={
$1(a){return!this.a.p(0,J.f(a,"name"))},
$S:1}
A.ml.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash manual-nodes: ")},
$S:0}
A.lc.prototype={
$2(a,b){var s=this.a.a.h(0,a)
s=s==null?null:B.a.J(J.T(s))
return s==null?b:s},
$1(a){return this.$2(a,"")},
$S:72}
A.lb.prototype={
$2$fallback(a,b){var s=this.a.$1(a),r=s.length===0?b:A.aO(s,null)
if(r==null)throw A.a(A.B("VMess "+a+" must be an integer",null,null))
return r},
$1(a){return this.$2$fallback(a,null)},
$S:73}
A.l6.prototype={
$1(a){return B.a.J(A.d(a))},
$S:2}
A.l7.prototype={
$1(a){return A.d(a).length!==0},
$S:0}
A.l8.prototype={
$1(a){return B.a.J(A.d(a))},
$S:2}
A.l9.prototype={
$1(a){return A.d(a).length!==0},
$S:0}
A.la.prototype={
$1(a){return B.a.J(A.d(a))},
$S:2}
A.jF.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash group-filters: ")},
$S:0}
A.k5.prototype={
$1(a){return J.j(J.f(a,"mclash-chain-upstream"),this.a)},
$S:1}
A.k6.prototype={
$1(a){return!J.j(a,this.a)},
$S:1}
A.k7.prototype={
$1(a){return A.d(a)!==this.a},
$S:0}
A.le.prototype={
$2(a,b){var s=t.N
s=A.m(s,s)
s.j(0,"kind",a)
if(b!=null)s.j(0,"name",J.T(b))
return B.b.q(this.a,s)},
$1(a){return this.$2(a,null)},
$S:74}
A.lf.prototype={
$1(a){return J.j(this.a.h(0,A.d(a)),this.b)},
$S:0}
A.lg.prototype={
$1(a){return t.f.b(a)&&J.j(a.h(0,"dialer-proxy"),this.a)},
$S:1}
A.lh.prototype={
$1(a){var s
if(t.f.b(a)){s=a.gac()
return s.N(s,this)}if(t.j.b(a))return J.b8(a,this)
return typeof a=="string"&&A.p7(a)===this.a},
$S:4}
A.lI.prototype={
$2(a,b){return this.a.E(t.i.a(a),A.aw(b,B.f,B.o))},
$S:28}
A.lH.prototype={
$2(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
t.i.a(b)
if(t.f.b(a))for(s=a.gG(),s=s.gn(s),r=t.K;s.k();){q=s.gl()
p=q.b
o=A.q(b,r)
o.push(A.d(q.a))
i.$2(p,o)}else if(t.j.b(a))for(s=J.C(a),r=t.K,n=0;n<s.gm(a);++n){q=s.h(a,n)
p=A.q(b,r)
p.push(n)
i.$2(q,p)}else if(typeof a=="string"&&A.p7(a)===i.a){s=B.a.ae(a,"#")+1
m=B.a.F(a,s)
l=B.a.ae(m,"&")
r=l<0
k=r?m:B.a.u(m,0,l)
if(k===i.a){q=A.H("[&#%+]",!0)
q=!q.b.test(i.b)}else q=!1
j=i.b
j=q?j:A.fO(2,j,B.e,!1)
s=B.a.u(a,0,s)
r=r?"":B.a.F(m,l)
i.c.$2(b,s+j+r)}},
$S:30}
A.lZ.prototype={
$1(a){return A.d(J.f(a,"name"))},
$S:8}
A.ls.prototype={
$1(a){var s,r
A.d(a)
s=this.a
r=s.h(0,"front")
if(!J.a1(r==null?A.c([],t.s):r,a)){s=s.h(0,"back")
s=!J.a1(s==null?A.c([],t.s):s,a)}else s=!1
return s},
$S:0}
A.j7.prototype={
$1(a){A.d(a)
return!B.b.p(this.a,a)&&!B.b.p(this.b,a)},
$S:0}
A.j8.prototype={
$1(a){A.d(a)
return!B.a.v(a,"# Mclash node-chains: ")&&!B.a.v(a,"# Mclash chain-groups: ")&&!B.a.v(a,"# Mclash global-chain: ")},
$S:0}
A.jx.prototype={
$1(a){var s,r,q,p=this,o=p.a
if(o.p(0,a))throw A.a(B.c4)
if(!p.b.q(0,a))return
o.q(0,a)
s=p.c.h(0,a)
if(s==null)s=A.c([],t.s)
r=s.length
q=0
for(;q<s.length;s.length===r||(0,A.D)(s),++q)p.$1(s[q])
o.C(0,a)},
$S:9}
A.jA.prototype={
$1(a){A.d(a)
return!B.a.v(a,"# Mclash node-chains: ")&&!B.a.v(a,"# Mclash chain-groups: ")},
$S:0}
A.jP.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash chain-settings: ")},
$S:0}
A.jQ.prototype={
$1(a){return A.d(J.f(a,"name"))},
$S:8}
A.jR.prototype={
$1(a){return J.f(a,"name")},
$S:3}
A.lz.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash chain-settings: ")},
$S:0}
A.lA.prototype={
$1(a){return A.d(a)===this.a},
$S:0}
A.lB.prototype={
$2(a,b){var s
A.d(a)
A.d(b)
s=this.a
return a===s||b===s},
$S:16}
A.lC.prototype={
$1(a){return A.d(a)===this.a},
$S:0}
A.lD.prototype={
$1(a){return A.d(a)===this.a},
$S:0}
A.lE.prototype={
$2(a,b){A.d(a)
t.a.a(b)
return!B.a.aC(a,"Targets")&&J.c3(b)},
$S:76}
A.lF.prototype={
$1(a){var s,r
A.d(a)
s=this.a
r=s.h(0,"front")
if(!J.a1(r==null?A.c([],t.s):r,a)){s=s.h(0,"back")
s=!J.a1(s==null?A.c([],t.s):s,a)}else s=!1
return s},
$S:0}
A.lG.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash global-chain: ")},
$S:0}
A.lr.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash chain-settings: ")},
$S:0}
A.l0.prototype={
$2(a,b){A.P(a)
A.P(b)
return b>a?b:a},
$S:33}
A.m_.prototype={
$1(a){return t.fk.a(a).a!==this.a},
$S:77}
A.m0.prototype={
$1(a){var s
t.fk.a(a)
s=this.a?"back":"front"
s=a.b.h(0,s)
return s==null?A.c([],t.s):s},
$S:78}
A.j9.prototype={
$1(a){return A.d(J.f(a,"name"))},
$S:8}
A.ja.prototype={
$1(a){A.d(a)
return!B.a.v(a,"# Mclash global-chain: ")&&!B.a.v(a,"# Mclash node-chains: ")&&!B.a.v(a,"# Mclash chain-groups: ")&&!B.a.v(a,"# Mclash chain-settings: ")&&A.pU(a)==null},
$S:0}
A.jb.prototype={
$1(a){var s,r
t.W.a(a)
s=a.h(0,"front")
if(s==null)s=A.c([],t.s)
s=A.q(s,t.N)
r=a.h(0,"back")
B.b.R(s,r==null?A.c([],t.s):r)
return s},
$S:79}
A.jc.prototype={
$1(a){return!this.a.p(0,A.d(a))},
$S:0}
A.lK.prototype={
$1(a){var s
A.d(a)
s=this.a.h(0,a)
return s==null?a:s},
$S:2}
A.lL.prototype={
$1(a){var s,r,q,p
t.H.a(a)
s=t.N
s=A.m(s,s)
for(r=new A.U(a,A.l(a).i("U<1,2>")).gn(0),q=this.a;r.k();){p=r.d
s.j(0,q.$1(p.a),q.$1(p.b))}return s},
$S:80}
A.lM.prototype={
$1(a){var s,r,q,p,o=t.N,n=A.m(o,t.a)
for(s=t.W.a(a).gG(),s=s.gn(s),r=this.a;s.k();){q=s.gl()
p=q.a
q=J.aJ(q.b,r,o)
q=A.q(q,q.$ti.i("F.E"))
n.j(0,p,q)}return n},
$S:81}
A.lJ.prototype={
$1(a){var s,r,q,p,o,n,m,l,k=this,j="# Mclash node-chains: ",i="# Mclash chain-groups: ",h="# Mclash global-chain: "
A.d(a)
for(s=[j,i,h,"# Mclash chain-settings: "],r=0;r<4;++r){q=s[r]
if(!B.a.v(a,q))continue
A:{if(j===q){s=k.a.$1(A.dq(k.b))
break A}if(i===q){s=k.c.$1(A.b6(k.b))
break A}if(h===q){s=k.c.$1(A.h4(k.b))
break A}s=A.m(t.N,t.W)
for(p=A.dp(k.b),p=new A.bz(p,p.r,p.e,A.l(p).i("bz<1,2>")),o=k.c;p.k();){n=p.d
s.j(0,n.a,o.$1(n.b))}break A}return q+B.c.S(s,null)}q=A.pU(a)
if(q==null)return a
m=B.a.af(a,": ",q.length)
if(m<0)return a
s=m+2
p=t.N
l=A.ai(t.f.a(B.c.Y(B.a.F(a,s),null)),p,p)
return B.a.u(a,0,s)+B.c.S(k.a.$1(l),null)},
$S:2}
A.jZ.prototype={
$1(a){var s,r,q
if(t.f.b(a)){s=A.m(t.N,t.z)
for(r=a.gG(),r=r.gn(r);r.k();){q=r.gl()
s.j(0,A.n(q.a),this.$1(q.b))}return s}if(t.j.b(a)){s=J.aJ(a,this,t.z)
s=A.q(s,s.$ti.i("F.E"))
return s}return a},
$S:3}
A.mb.prototype={
$1(a){t.aw.a(a)
return a.a!==this.a&&J.j(a.b.h(0,"path"),this.b)},
$S:82}
A.mc.prototype={
$1(a){return typeof a!="string"||B.a.J(a).length===0},
$S:1}
A.md.prototype={
$1(a){return A.cz(a,this.a.a,this.b,null)},
$S:2}
A.m3.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash rule-state: ")},
$S:0}
A.k9.prototype={
$1(a){return A.d(a).length!==0},
$S:0}
A.jN.prototype={
$1(a){return B.a.J(B.b.gU(A.d(t.f.a(a).h(0,"text")).split(","))).toUpperCase()==="MATCH"},
$S:15}
A.iN.prototype={
aX(a,b,c){var s,r,q,p,o
t.a.a(b)
for(s=J.a0(b),r=s.gn(b),q=this.a,p=null;r.k();){o=q.C(0,r.gl())
if(o==null)continue
if(p!=null&&p!==o)throw A.a(A.B("Conflicting node parameter aliases: "+A.n(s.gU(b)),null,null))
p=o}return p==null?c:p},
a7(a,b){return this.aX(0,b,"")},
ek(a){var s,r
t.a.a(a)
s=this.a7(0,a)
if(s.length===0)return null
r=t.s
if(B.b.p(A.c(["1","true"],r),s.toLowerCase()))return!0
if(B.b.p(A.c(["0","false"],r),s.toLowerCase()))return!1
throw A.a(A.B("Node parameter "+A.n(J.hb(a))+" must be true/false or 1/0",null,null))},
hz(){var s,r,q
for(s=["remarks","group"],r=this.a,q=0;q<2;++q)r.C(0,s[q])
if(r.a!==0)throw A.a(B.bm)}}
A.js.prototype={
$1(a){return B.a.J(A.d(a))},
$S:2}
A.jt.prototype={
$1(a){return A.d(a).length!==0},
$S:0}
A.ju.prototype={
$1(a){return A.d(a).length!==0},
$S:0}
A.jr.prototype={
$1(a){return A.d(a).length!==0},
$S:0}
A.jm.prototype={
$1(a){return J.E(t.a.a(a))>1},
$S:83}
A.jn.prototype={
$1(a){A.je(a)
return a==null||a<1||a>65535},
$S:84}
A.mo.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash OpenWrt subscription-owners: ")},
$S:0}
A.jq.prototype={
$1(a){var s
A.d(a)
if(a.length!==0){s=A.H("^[1-9]\\d*-$",!0)
s=!s.b.test(a)}else s=!1
return s},
$S:0}
A.m4.prototype={
$1(a){var s,r=t.D
r.a(a)
s=A.N("")
s.E([],A.V(["proxies",a],t.N,r))
return s.b},
$S:85}
A.l_.prototype={
$1(a){return t.P.a(a).h(0,"name")},
$S:86}
A.jS.prototype={
$1(a){return B.b.p(this.a,a)||this.b.p(0,a)},
$S:1}
A.jh.prototype={
$1(a){return t.S.b(a)&&J.j(a.h(0,"name"),this.a)},
$S:1}
A.lt.prototype={
$1(a){return J.f(a,"name")},
$S:3}
A.lu.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash group-filters: ")},
$S:0}
A.lv.prototype={
$2(a,b){A.d(a)
A.d(b)
return!this.a.p(0,a)},
$S:16}
A.lw.prototype={
$1(a){return B.a.v(A.d(a),this.a.b)},
$S:0}
A.lx.prototype={
$1(a){var s
A.d(a)
s=this.a
return s!=null&&B.a.v(a,s)},
$S:0}
A.mn.prototype={
$1(a){var s
A.d(a)
s=!1
if(!B.a.v(a,"# Mclash group-filters: "))if(!B.a.v(a,"# Mclash proxy group [")){s=B.Q.gac()
s=!s.N(s,B.a.geI(a))&&a!=="# Mclash default subscription"}return s},
$S:0}
A.lm.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash group-ip-filters: ")},
$S:0}
A.ln.prototype={
$2(a,b){A.d(a)
A.d(b)
return!(b!==""&&b!=="port"&&B.C.A(b)||A.ll(b)!=null)},
$S:16}
A.mj.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash group-ip-filters: ")},
$S:0}
A.li.prototype={
$1(a){return J.f(a,"name")},
$S:3}
A.lj.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash group-direct: ")},
$S:0}
A.lk.prototype={
$2(a,b){A.d(a)
A.jd(b)
return!this.a.p(0,a)},
$S:34}
A.mi.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash group-direct: ")},
$S:0}
A.lo.prototype={
$1(a){return J.f(a,"name")},
$S:3}
A.lp.prototype={
$1(a){return B.a.v(A.d(a),"# Mclash group-reject: ")},
$S:0}
A.lq.prototype={
$2(a,b){A.d(a)
A.jd(b)
return!this.a.p(0,a)},
$S:34}
A.mk.prototype={
$1(a){return!B.a.v(A.d(a),"# Mclash group-reject: ")},
$S:0}
A.m1.prototype={
$2(a,b){return J.T(a).toLowerCase()==="host"},
$S:35}
A.m2.prototype={
$1(a){return J.T(t.bz.a(a).a).toLowerCase()==="host"},
$S:32}
A.ka.prototype={
$1(a){return A.pa(A.d(a))==null},
$S:0};(function aliases(){var s=J.bT.prototype
s.eN=s.t
s=A.aX.prototype
s.eJ=s.em
s.eK=s.en
s.eM=s.ep
s.eL=s.eo
s=A.w.prototype
s.eO=s.ai
s=A.h.prototype
s.bW=s.aY
s=A.d5.prototype
s.eQ=s.aw
s.eP=s.a9
s=A.fl.prototype
s.a1=s.hO
s.eS=s.bU
s.eR=s.aT
s=A.et.prototype
s.eT=s.t})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._instance_1i,q=hunkHelpers.installInstanceTearOff,p=hunkHelpers._static_1,o=hunkHelpers.installStaticTearOff,n=hunkHelpers._static_0
s(J,"tC","r0",26)
r(J.R.prototype,"gam","p",4)
q(J.bw.prototype,"geI",1,1,null,["$2","$1"],["aa","v"],89,0,0)
r(A.bK.prototype,"gam","p",4)
s(A,"ui","tp",11)
p(A,"uj","tq",6)
s(A,"uh","r3",26)
var m
r(m=A.aS.prototype,"gam","p",4)
r(m,"ghl","q",4)
r(A.w.prototype,"gam","p",4)
p(A,"un","tr",3)
p(A,"us","uU",6)
o(A,"ut",1,null,["$3$onError$radix","$1"],["cD",function(a){return A.cD(a,null,null)}],91,0)
o(A,"uu",1,null,["$2$radix","$1"],["pM",function(a){return A.pM(a,null)}],92,0)
s(A,"ur","uT",11)
p(A,"up","rp",2)
p(A,"uo","ro",2)
n(A,"uq","t7",93)
s(A,"py","u1",94)
r(A.h.prototype,"gam","p",4)
s(A,"uD","ux",11)
p(A,"uE","uy",6)
s(A,"uF","bM",35)
p(A,"kb","uz",6)
p(A,"vK","bQ",24)
o(A,"vW",1,null,["$2","$1"],["pb",function(a){return A.pb(a,null)}],19,0)
p(A,"uQ","n5",95)
p(A,"vb","ev",10)
p(A,"vM","fZ",10)
o(A,"vf",2,null,["$1$2","$2"],["pQ",function(a,b){return A.pQ(a,b,t.n)}],64,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.u,null)
q(A.u,[A.mz,J.eV,A.dW,J.bt,A.h,A.dA,A.aD,A.a4,A.w,A.i4,A.ad,A.dQ,A.bI,A.dI,A.e3,A.dX,A.dH,A.bJ,A.c8,A.aL,A.aQ,A.G,A.aT,A.d0,A.dC,A.ct,A.bd,A.i9,A.f5,A.hQ,A.an,A.aG,A.bz,A.bx,A.db,A.fA,A.d6,A.fN,A.fC,A.iW,A.bc,A.fG,A.iU,A.el,A.ec,A.fJ,A.cu,A.ef,A.aC,A.aK,A.eM,A.iu,A.it,A.iK,A.j5,A.j2,A.ap,A.iC,A.f7,A.e_,A.fF,A.k,A.eU,A.a_,A.bB,A.a8,A.eq,A.ib,A.b2,A.eN,A.cW,A.di,A.ei,A.b1,A.hj,A.i8,A.hW,A.f9,A.i5,A.fg,A.d5,A.hm,A.au,A.aY,A.be,A.fh,A.fl,A.aB,A.iB,A.am,A.dF,A.cQ,A.dx,A.et,A.hS,A.hX,A.ah,A.i1,A.cx,A.bV,A.dB,A.aa,A.e6,A.e2,A.bS,A.dz,A.bZ,A.bW,A.e7,A.ih,A.cj,A.a3,A.fv,A.dY,A.fy,A.fS,A.fQ,A.iD,A.iP,A.iN])
q(J.eV,[J.eY,J.dK,J.dL,J.cY,J.cZ,J.cX,J.bw])
q(J.dL,[J.bT,J.R,A.cc,A.dR])
q(J.bT,[J.fa,J.cl,J.by])
r(J.eX,A.dW)
r(J.hK,J.R)
q(J.cX,[J.dJ,J.eZ])
q(A.h,[A.bK,A.A,A.bA,A.v,A.ba,A.ck,A.bD,A.bg,A.bv,A.cs,A.fz,A.fM,A.df])
q(A.bK,[A.c4,A.eu])
r(A.eb,A.c4)
r(A.e9,A.eu)
q(A.aD,[A.eK,A.iy,A.eT,A.eJ,A.fm,A.hM,A.kK,A.kM,A.iM,A.hT,A.iI,A.ix,A.j1,A.hk,A.hl,A.jw,A.ho,A.hn,A.hp,A.hr,A.ht,A.hq,A.hH,A.k0,A.hY,A.hZ,A.i2,A.i3,A.ms,A.ir,A.ij,A.io,A.im,A.ii,A.kV,A.kd,A.ke,A.k_,A.jv,A.mr,A.mp,A.mq,A.kf,A.kg,A.iq,A.ip,A.jC,A.jB,A.lN,A.lS,A.me,A.jy,A.m5,A.m6,A.m7,A.m8,A.m9,A.ma,A.k1,A.k2,A.k3,A.k4,A.lQ,A.lR,A.kW,A.jI,A.jJ,A.iF,A.iE,A.iQ,A.iR,A.ld,A.l3,A.kj,A.kk,A.kl,A.kH,A.kn,A.kI,A.ko,A.kp,A.kq,A.kz,A.kA,A.kB,A.kC,A.kD,A.kE,A.kF,A.kG,A.km,A.kr,A.ks,A.kt,A.ku,A.kv,A.kw,A.kx,A.ky,A.kR,A.lU,A.lX,A.lV,A.kU,A.ji,A.l4,A.jT,A.kO,A.mg,A.mh,A.jV,A.jW,A.jX,A.jK,A.jL,A.jG,A.jH,A.l1,A.lO,A.lP,A.kX,A.kY,A.kZ,A.ml,A.lc,A.lb,A.l6,A.l7,A.l8,A.l9,A.la,A.jF,A.k5,A.k6,A.k7,A.le,A.lf,A.lg,A.lh,A.lZ,A.ls,A.j7,A.j8,A.jx,A.jA,A.jP,A.jQ,A.jR,A.lz,A.lA,A.lC,A.lD,A.lF,A.lG,A.lr,A.m_,A.m0,A.j9,A.ja,A.jb,A.jc,A.lK,A.lL,A.lM,A.lJ,A.jZ,A.mb,A.mc,A.md,A.m3,A.k9,A.jN,A.js,A.jt,A.ju,A.jr,A.jm,A.jn,A.mo,A.jq,A.m4,A.l_,A.jS,A.jh,A.lt,A.lu,A.lw,A.lx,A.mn,A.lm,A.mj,A.li,A.lj,A.mi,A.lo,A.lp,A.mk,A.m2,A.ka])
q(A.eK,[A.iz,A.hL,A.kL,A.hR,A.hU,A.iL,A.iw,A.j_,A.id,A.ic,A.iZ,A.iY,A.hs,A.ik,A.jD,A.jl,A.jk,A.jj,A.lW,A.kT,A.kP,A.l2,A.lI,A.lH,A.lB,A.lE,A.l0,A.lv,A.ln,A.lk,A.lq,A.m1])
r(A.c5,A.e9)
q(A.a4,[A.ca,A.bG,A.f_,A.fo,A.fe,A.fE,A.dN,A.cM,A.b9,A.e5,A.fn,A.ch,A.eL])
r(A.d7,A.w)
q(A.d7,[A.aW,A.e4])
q(A.A,[A.F,A.c7,A.X,A.aH,A.U,A.ee])
q(A.F,[A.ci,A.W,A.fL,A.ce,A.fI])
r(A.c6,A.bA)
r(A.dG,A.ck)
r(A.cS,A.bD)
r(A.cR,A.bv)
q(A.G,[A.d8,A.aX,A.fH])
r(A.dP,A.d8)
q(A.aT,[A.bh,A.dc])
q(A.bh,[A.bi,A.dd,A.cw,A.bj,A.ej,A.de])
r(A.ek,A.dc)
r(A.dh,A.d0)
r(A.bn,A.dh)
r(A.dD,A.bn)
r(A.x,A.dC)
q(A.bd,[A.dE,A.c_])
r(A.cP,A.dE)
r(A.cU,A.eT)
r(A.dT,A.bG)
q(A.fm,[A.fk,A.cO])
q(A.aX,[A.dM,A.ed])
q(A.dR,[A.f2,A.bb])
r(A.eg,A.bb)
r(A.eh,A.eg)
r(A.bm,A.eh)
q(A.bm,[A.f3,A.f4,A.dS,A.cd])
r(A.dg,A.fE)
q(A.c_,[A.cr,A.aS])
r(A.d9,A.cr)
r(A.da,A.aS)
q(A.eJ,[A.j4,A.j3,A.hG,A.hu,A.hB,A.hC,A.hD,A.hE,A.hz,A.hA,A.hv,A.hw,A.hx,A.hy,A.hF,A.iG,A.il,A.jo,A.jp,A.kQ,A.iS,A.iT,A.l5])
q(A.aK,[A.cN,A.eP,A.f0])
q(A.eM,[A.eI,A.hh,A.hO,A.hN,A.ig,A.ie])
r(A.f1,A.dN)
r(A.iJ,A.iK)
r(A.ft,A.eP)
q(A.b9,[A.d3,A.eR,A.dU])
r(A.fD,A.eq)
r(A.cm,A.di)
r(A.a9,A.ei)
r(A.cV,A.i8)
q(A.cV,[A.fb,A.fs,A.fu])
r(A.cT,A.fg)
q(A.d5,[A.bL,A.dZ])
r(A.fi,A.fh)
r(A.bE,A.dZ)
r(A.fj,A.fl)
r(A.eO,A.fj)
q(A.fi,[A.e0,A.cn])
q(A.et,[A.ax,A.cf,A.cb])
q(A.iC,[A.b_,A.ea,A.ae])
q(A.a3,[A.fU,A.fR,A.aA])
r(A.fV,A.fU)
r(A.cp,A.fV)
r(A.co,A.fR)
r(A.dy,A.k)
r(A.fP,A.cM)
r(A.fT,A.fS)
r(A.fx,A.fT)
r(A.fw,A.fQ)
s(A.d7,A.aQ)
s(A.eu,A.w)
s(A.eg,A.w)
s(A.eh,A.aL)
s(A.d8,A.aC)
s(A.dh,A.aC)
s(A.ei,A.w)
s(A.fR,A.w)
s(A.fU,A.G)
s(A.fV,A.b1)
s(A.fQ,A.w)
s(A.fS,A.G)
s(A.fT,A.b1)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{i:"int",pD:"double",aU:"num",e:"String",o:"bool",bB:"Null",p:"List",u:"Object",t:"Map",aF:"JSObject"},mangledNames:{},types:["o(e)","o(@)","e(e)","@(@)","o(u?)","bB()","i(u?)","~()","e(@)","~(e)","u?(u?)","o(u?,u?)","o(t<e,@>)","o(au)","@()","o(t<@,@>)","o(e,e)","i()","@(e)","~(e[b0?])","a3(t<@,@>)","a3()","~(u?,u?)","e(a_<@,a3>)","e(a3)","i(i,e)","i(@,@)","e()","~(p<u>,e)","~(p<u>,u?)","~(u?,p<u>)","~(e,@)","o(a_<@,@>)","i(i,i)","o(e,o)","o(@,@)","+nearestLineEnding,nextNodeColStart(i,i)()","o(+column,type(i,ae?))","e(e?)","e?()","i(aY)","e(i,e,e)","~(@,@)","u(aY)","u(au)","a3(@)","i(e)","i(au,au)","e(i)","p<aY>(a_<u,p<au>>)","i(i)","o(a_<i,e>)","@(@,e)","t<e,e>(t<e,e>,e)","u?(@)","bE()","0&(e,i?)","aa(bS)","t<e,@>(e)","aa(bZ)","i?(e)","o(t<e,e>)","e?(t<e,e>)","o(cx?)","0^(0^,0^)<aU>","~(e,e?)","~(e,u?)","t<e,@>(t<e,@>)","@(@[i])","p<e>(e)","bl?(e)","bl(bl,e)","e(e[e])","i(e{fallback:i?})","~(e[u?])","~(i,i,i)","o(e,p<e>)","o(a_<e,t<e,p<e>>>)","p<e>(a_<e,t<e,p<e>>>)","p<e>(t<e,p<e>>)","t<e,e>(t<e,e>)","t<e,p<e>>(t<e,p<e>>)","o(a_<e,t<e,@>>)","o(p<e>)","o(i?)","e(p<t<e,@>>)","@(t<e,@>)","~(a3)","~(@,a3)","o(d2[i])","@(t<@,@>)","i(e{onError:i(e)?,radix:i?})","i?(e{radix:i?})","p<e>()","p<e>(e,p<e>)","@(u?)","e(e,e,e)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.bi&&a.b(c.a)&&b.b(c.b),"2;column,type":(a,b)=>c=>c instanceof A.dd&&a.b(c.a)&&b.b(c.b),"2;compactCharOffset,lineEndingIndex":(a,b)=>c=>c instanceof A.cw&&a.b(c.a)&&b.b(c.b),"2;end,start":(a,b)=>c=>c instanceof A.bj&&a.b(c.a)&&b.b(c.b),"2;indent,trailingBreaks":(a,b)=>c=>c instanceof A.ej&&a.b(c.a)&&b.b(c.b),"2;nearestLineEnding,nextNodeColStart":(a,b)=>c=>c instanceof A.de&&a.b(c.a)&&b.b(c.b),"3;index,keyNode,valueNode":(a,b,c)=>d=>d instanceof A.ek&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.t0(v.typeUniverse,JSON.parse('{"by":"bT","fa":"bT","cl":"bT","w1":"cc","eY":{"o":[],"ao":[]},"dK":{"bB":[],"ao":[]},"dL":{"aF":[]},"bT":{"aF":[]},"R":{"p":["1"],"A":["1"],"aF":[],"h":["1"]},"eX":{"dW":[]},"hK":{"R":["1"],"p":["1"],"A":["1"],"aF":[],"h":["1"]},"bt":{"Q":["1"]},"cX":{"aU":[],"al":["aU"]},"dJ":{"i":[],"aU":[],"al":["aU"],"ao":[]},"eZ":{"aU":[],"al":["aU"],"ao":[]},"bw":{"e":[],"al":["e"],"d2":[],"ao":[]},"bK":{"h":["2"]},"dA":{"Q":["2"]},"c4":{"bK":["1","2"],"h":["2"],"h.E":"2"},"eb":{"c4":["1","2"],"bK":["1","2"],"A":["2"],"h":["2"],"h.E":"2"},"e9":{"w":["2"],"p":["2"],"bK":["1","2"],"A":["2"],"h":["2"]},"c5":{"e9":["1","2"],"w":["2"],"p":["2"],"bK":["1","2"],"A":["2"],"h":["2"],"w.E":"2","h.E":"2"},"ca":{"a4":[]},"aW":{"w":["i"],"aQ":["i"],"p":["i"],"A":["i"],"h":["i"],"w.E":"i","aQ.E":"i"},"A":{"h":["1"]},"F":{"A":["1"],"h":["1"]},"ci":{"F":["1"],"A":["1"],"h":["1"],"h.E":"1","F.E":"1"},"ad":{"Q":["1"]},"bA":{"h":["2"],"h.E":"2"},"c6":{"bA":["1","2"],"A":["2"],"h":["2"],"h.E":"2"},"dQ":{"Q":["2"]},"W":{"F":["2"],"A":["2"],"h":["2"],"h.E":"2","F.E":"2"},"v":{"h":["1"],"h.E":"1"},"bI":{"Q":["1"]},"ba":{"h":["2"],"h.E":"2"},"dI":{"Q":["2"]},"ck":{"h":["1"],"h.E":"1"},"dG":{"ck":["1"],"A":["1"],"h":["1"],"h.E":"1"},"e3":{"Q":["1"]},"bD":{"h":["1"],"h.E":"1"},"cS":{"bD":["1"],"A":["1"],"h":["1"],"h.E":"1"},"dX":{"Q":["1"]},"c7":{"A":["1"],"h":["1"],"h.E":"1"},"dH":{"Q":["1"]},"bg":{"h":["1"],"h.E":"1"},"bJ":{"Q":["1"]},"bv":{"h":["+(i,1)"],"h.E":"+(i,1)"},"cR":{"bv":["1"],"A":["+(i,1)"],"h":["+(i,1)"],"h.E":"+(i,1)"},"c8":{"Q":["+(i,1)"]},"d7":{"w":["1"],"aQ":["1"],"p":["1"],"A":["1"],"h":["1"]},"fL":{"F":["i"],"A":["i"],"h":["i"],"h.E":"i","F.E":"i"},"dP":{"G":["i","1"],"aC":["i","1"],"t":["i","1"],"G.K":"i","G.V":"1","aC.K":"i","aC.V":"1"},"ce":{"F":["1"],"A":["1"],"h":["1"],"h.E":"1","F.E":"1"},"bi":{"bh":[],"aT":[]},"dd":{"bh":[],"aT":[]},"cw":{"bh":[],"aT":[]},"bj":{"bh":[],"aT":[]},"ej":{"bh":[],"aT":[]},"de":{"bh":[],"aT":[]},"ek":{"dc":[],"aT":[]},"dD":{"bn":["1","2"],"dh":["1","2"],"d0":["1","2"],"aC":["1","2"],"t":["1","2"],"aC.K":"1","aC.V":"2"},"dC":{"t":["1","2"]},"x":{"dC":["1","2"],"t":["1","2"]},"cs":{"h":["1"],"h.E":"1"},"ct":{"Q":["1"]},"dE":{"bd":["1"],"bX":["1"],"A":["1"],"h":["1"]},"cP":{"dE":["1"],"bd":["1"],"bX":["1"],"A":["1"],"h":["1"]},"eT":{"aD":[],"bu":[]},"cU":{"aD":[],"bu":[]},"dT":{"bG":[],"a4":[]},"f_":{"a4":[]},"fo":{"a4":[]},"f5":{"aE":[]},"aD":{"bu":[]},"eJ":{"aD":[],"bu":[]},"eK":{"aD":[],"bu":[]},"fm":{"aD":[],"bu":[]},"fk":{"aD":[],"bu":[]},"cO":{"aD":[],"bu":[]},"fe":{"a4":[]},"aX":{"G":["1","2"],"hP":["1","2"],"t":["1","2"],"G.K":"1","G.V":"2"},"X":{"A":["1"],"h":["1"],"h.E":"1"},"an":{"Q":["1"]},"aH":{"A":["1"],"h":["1"],"h.E":"1"},"aG":{"Q":["1"]},"U":{"A":["a_<1,2>"],"h":["a_<1,2>"],"h.E":"a_<1,2>"},"bz":{"Q":["a_<1,2>"]},"dM":{"aX":["1","2"],"G":["1","2"],"hP":["1","2"],"t":["1","2"],"G.K":"1","G.V":"2"},"bh":{"aT":[]},"dc":{"aT":[]},"bx":{"rb":[],"d2":[]},"db":{"dV":[],"d1":[]},"fz":{"h":["dV"],"h.E":"dV"},"fA":{"Q":["dV"]},"d6":{"d1":[]},"fM":{"h":["d1"],"h.E":"d1"},"fN":{"Q":["d1"]},"cc":{"aF":[],"ao":[]},"dR":{"aF":[]},"f2":{"aF":[],"ao":[]},"bb":{"c9":["1"],"aF":[]},"bm":{"w":["i"],"bb":["i"],"p":["i"],"c9":["i"],"A":["i"],"aF":[],"h":["i"],"aL":["i"]},"f3":{"bm":[],"w":["i"],"bb":["i"],"p":["i"],"c9":["i"],"A":["i"],"aF":[],"h":["i"],"aL":["i"],"ao":[],"w.E":"i","aL.E":"i"},"f4":{"bm":[],"mJ":[],"w":["i"],"bb":["i"],"p":["i"],"c9":["i"],"A":["i"],"aF":[],"h":["i"],"aL":["i"],"ao":[],"w.E":"i","aL.E":"i"},"dS":{"bm":[],"mK":[],"w":["i"],"bb":["i"],"p":["i"],"c9":["i"],"A":["i"],"aF":[],"h":["i"],"aL":["i"],"ao":[],"w.E":"i","aL.E":"i"},"cd":{"bm":[],"mL":[],"w":["i"],"bb":["i"],"p":["i"],"c9":["i"],"A":["i"],"aF":[],"h":["i"],"aL":["i"],"ao":[],"w.E":"i","aL.E":"i"},"fE":{"a4":[]},"dg":{"bG":[],"a4":[]},"el":{"Q":["1"]},"df":{"h":["1"],"h.E":"1"},"ed":{"aX":["1","2"],"G":["1","2"],"hP":["1","2"],"t":["1","2"],"G.K":"1","G.V":"2"},"cr":{"c_":["1"],"bd":["1"],"bX":["1"],"A":["1"],"h":["1"]},"d9":{"cr":["1"],"c_":["1"],"bd":["1"],"bX":["1"],"A":["1"],"h":["1"]},"ec":{"Q":["1"]},"aS":{"c_":["1"],"bd":["1"],"mB":["1"],"bX":["1"],"A":["1"],"h":["1"]},"da":{"aS":["1"],"c_":["1"],"bd":["1"],"mB":["1"],"bX":["1"],"A":["1"],"h":["1"]},"cu":{"Q":["1"]},"e4":{"w":["1"],"aQ":["1"],"p":["1"],"A":["1"],"h":["1"],"w.E":"1","aQ.E":"1"},"w":{"p":["1"],"A":["1"],"h":["1"]},"G":{"t":["1","2"]},"d8":{"G":["1","2"],"aC":["1","2"],"t":["1","2"]},"ee":{"A":["2"],"h":["2"],"h.E":"2"},"ef":{"Q":["2"]},"d0":{"t":["1","2"]},"bn":{"dh":["1","2"],"d0":["1","2"],"aC":["1","2"],"t":["1","2"],"aC.K":"1","aC.V":"2"},"bd":{"bX":["1"],"A":["1"],"h":["1"]},"c_":{"bd":["1"],"bX":["1"],"A":["1"],"h":["1"]},"fH":{"G":["e","@"],"t":["e","@"],"G.K":"e","G.V":"@"},"fI":{"F":["e"],"A":["e"],"h":["e"],"h.E":"e","F.E":"e"},"cN":{"aK":["p<i>","e"],"aK.S":"p<i>"},"eP":{"aK":["e","p<i>"]},"dN":{"a4":[]},"f1":{"a4":[]},"f0":{"aK":["u?","e"],"aK.S":"u?"},"ft":{"aK":["e","p<i>"],"aK.S":"e"},"bl":{"al":["bl"]},"i":{"aU":[],"al":["aU"]},"p":{"A":["1"],"h":["1"]},"aU":{"al":["aU"]},"dV":{"d1":[]},"e":{"al":["e"],"d2":[]},"ap":{"bl":[],"al":["bl"]},"cM":{"a4":[]},"bG":{"a4":[]},"b9":{"a4":[]},"d3":{"a4":[]},"eR":{"a4":[]},"e5":{"a4":[]},"fn":{"a4":[]},"ch":{"a4":[]},"eL":{"a4":[]},"f7":{"a4":[]},"e_":{"a4":[]},"fF":{"aE":[]},"k":{"aE":[]},"eU":{"aE":[],"a4":[]},"a8":{"rh":[]},"eq":{"fp":[]},"b2":{"fp":[]},"fD":{"fp":[]},"cm":{"di":["1","h<1>"],"di.T":"h<1>"},"a9":{"w":["1"],"p":["1"],"A":["1"],"h":["1"],"w.E":"1","a9.E":"1"},"f9":{"aE":[]},"fb":{"cV":[]},"fs":{"cV":[]},"fu":{"cV":[]},"cT":{"be":[],"al":["be"]},"bL":{"qS":[],"bE":[],"b0":[],"al":["b0"]},"be":{"al":["be"]},"fg":{"be":[],"al":["be"]},"b0":{"al":["b0"]},"dZ":{"b0":[],"al":["b0"]},"fh":{"aE":[]},"fi":{"k":[],"aE":[]},"d5":{"b0":[],"al":["b0"]},"bE":{"b0":[],"al":["b0"]},"eO":{"fj":[]},"aB":{"r2":[]},"e0":{"k":[],"aE":[]},"dF":{"am":[]},"cQ":{"am":[]},"dx":{"am":[]},"et":{"am":[]},"ax":{"am":[]},"cf":{"am":[]},"cb":{"am":[]},"bS":{"aa":[]},"bZ":{"aa":[]},"e6":{"aa":[]},"e2":{"aa":[]},"dz":{"aa":[]},"bW":{"aa":[]},"cn":{"k":[],"aE":[]},"cp":{"G":["@","@"],"b1":["@","@"],"a3":[],"t":["@","@"],"G.K":"@","G.V":"@","b1.K":"@","b1.V":"@"},"co":{"w":["@"],"p":["@"],"A":["@"],"a3":[],"h":["@"],"w.E":"@"},"aA":{"a3":[]},"dU":{"a4":[]},"dy":{"k":[],"aE":[]},"fP":{"a4":[]},"fy":{"aA":[],"a3":[]},"fx":{"cp":[],"G":["@","@"],"b1":["@","@"],"t":["@","@"],"a3":[],"G.K":"@","G.V":"@","b1.K":"@","b1.V":"@"},"fw":{"co":[],"w":["@"],"p":["@"],"A":["@"],"h":["@"],"a3":[],"w.E":"@"},"qX":{"p":["i"],"A":["i"],"h":["i"]},"mL":{"p":["i"],"A":["i"],"h":["i"]},"mJ":{"p":["i"],"A":["i"],"h":["i"]},"mK":{"p":["i"],"A":["i"],"h":["i"]}}'))
A.t_(v.typeUniverse,JSON.parse('{"d7":1,"eu":2,"bb":1,"d8":2,"eM":2,"ei":1}'))
var u={v:"\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u03f6\x00\u0404\u03f4 \u03f4\u03f6\u01f6\u01f6\u03f6\u03fc\u01f4\u03ff\u03ff\u0584\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u05d4\u01f4\x00\u01f4\x00\u0504\u05c4\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0400\x00\u0400\u0200\u03f7\u0200\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u03ff\u0200\u0200\u0200\u03f7\x00",s:" must not be greater than the number of characters in the file, ",n:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",l:"Cannot extract a file path from a URI with a fragment component",y:"Cannot extract a file path from a URI with a query component",j:"Cannot extract a non-Windows file path from a file URI with an authority"}
var t=(function rtii(){var s=A.b5
return{a6:s("dx"),o:s("cN"),B:s("bl"),V:s("aW"),J:s("al<@>"),w:s("x<e,e>"),fe:s("cP<e>"),gR:s("cQ"),dg:s("dF"),O:s("A<@>"),bU:s("a4"),g8:s("aE"),f_:s("ba<e,e>"),_:s("k"),c:s("bu"),cs:s("h<e>"),ah:s("h<e>(e)"),R:s("h<@>"),hb:s("h<i>"),dP:s("h<u?>"),gT:s("R<p<t<e,@>>>"),gE:s("R<t<e,e>>"),t:s("R<t<e,@>>"),d:s("R<t<@,@>>"),G:s("R<u>"),a2:s("R<+column,type(i,ae?)>"),r:s("R<+end,start(i,i)>"),c0:s("R<dY>"),s:s("R<e>"),ef:s("R<cj>"),gw:s("R<e7>"),fT:s("R<a3>"),cY:s("R<au>"),gK:s("R<aY>"),aq:s("R<ah>"),gn:s("R<@>"),Z:s("R<i>"),d4:s("R<e?>"),g0:s("R<cx?>"),u:s("dK"),v:s("aF"),cj:s("by"),aU:s("c9<@>"),D:s("p<t<e,@>>"),i:s("p<u>"),a:s("p<e>"),j:s("p<@>"),L:s("p<i>"),E:s("p<au?>"),x:s("a_<@,a3>"),bz:s("a_<@,@>"),a9:s("a_<i,e>"),aS:s("a_<u,p<au>>"),aw:s("a_<e,t<e,@>>"),fk:s("a_<e,t<e,p<e>>>"),h6:s("t<e,u>"),H:s("t<e,e>"),P:s("t<e,@>"),f:s("t<@,@>"),W:s("t<e,p<e>>"),bZ:s("t<e,t<e,@>>"),e:s("W<e,e>"),do:s("W<e,@>"),gh:s("W<t<e,@>,@>"),aC:s("W<e,i?>"),fY:s("cb"),eB:s("bm"),bm:s("cd"),b:s("bB"),K:s("u"),eh:s("d2"),co:s("a9<aa>"),fl:s("w2"),bQ:s("+()"),eY:s("+column,type(i,ae?)"),ei:s("+(u?,u?)"),cz:s("dV"),bJ:s("ce<e>"),fy:s("ax"),f2:s("bW"),fP:s("cf"),cq:s("bX<e>"),F:s("be"),I:s("b0"),bk:s("bE"),N:s("e"),k:s("e(e)"),h7:s("cj"),dm:s("ao"),eK:s("bG"),ak:s("cl"),ga:s("e4<a3>"),dw:s("bn<e,e>"),gr:s("bn<@,a3>"),l:s("fp"),U:s("v<e>"),fj:s("bI<e>"),eJ:s("bg<e>"),h:s("co"),S:s("cp"),T:s("a3"),m:s("aA"),cl:s("ap"),C:s("au"),d_:s("d9<u>"),bp:s("aY"),cR:s("da<u?>"),y:s("o"),Q:s("o(e)"),as:s("o(au)"),A:s("pD"),z:s("@"),dY:s("@(t<e,@>)"),dO:s("@(e)"),p:s("i"),eH:s("o_<bB>?"),an:s("aF?"),g:s("p<@>?"),Y:s("t<@,@>?"),X:s("u?"),dk:s("e?"),fs:s("aa?"),gS:s("au?"),M:s("fJ?"),b2:s("cx?"),fQ:s("o?"),cD:s("pD?"),gs:s("i?"),ck:s("i(e)?"),bR:s("i?(e)"),cg:s("aU?"),n:s("aU"),q:s("~"),cA:s("~(e,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.d4=J.eV.prototype
B.b=J.R.prototype
B.d=J.dJ.prototype
B.av=J.cX.prototype
B.a=J.bw.prototype
B.d5=J.by.prototype
B.d6=J.dL.prototype
B.S=A.dS.prototype
B.T=A.cd.prototype
B.aC=J.fa.prototype
B.a2=J.cl.prototype
B.aR=new A.eI(!1)
B.r=new A.cN(B.aR)
B.aS=new A.eI(!0)
B.J=new A.cN(B.aS)
B.aT=new A.cU(A.vf(),A.b5("cU<i>"))
B.z=new A.hh()
B.fn=new A.eN(A.b5("eN<0&>"))
B.ac=new A.dH(A.b5("dH<0&>"))
B.aU=new A.eU()
B.aV=new A.cW(A.b5("cW<@>"))
B.aW=new A.cW(A.b5("cW<u?>"))
B.ad=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aX=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.b1=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.aY=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.b0=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.b_=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.aZ=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.ae=function(hooks) { return hooks; }

B.c=new A.f0()
B.b2=new A.f7()
B.n=new A.i4()
B.af=new A.cm(A.b5("cm<@>"))
B.b3=new A.cm(A.b5("cm<u?>"))
B.e=new A.ft()
B.t=new A.ig()
B.f=new A.dB("ANY")
B.l=new A.dB("BLOCK")
B.h=new A.dB("FLOW")
B.b4=new A.b_(0,"streamStart")
B.ag=new A.b_(1,"streamEnd")
B.b5=new A.b_(2,"documentStart")
B.b6=new A.b_(3,"documentEnd")
B.ah=new A.b_(4,"alias")
B.ai=new A.b_(5,"scalar")
B.aj=new A.b_(6,"sequenceStart")
B.A=new A.b_(7,"sequenceEnd")
B.ak=new A.b_(8,"mappingStart")
B.B=new A.b_(9,"mappingEnd")
B.b7=new A.k("Select a valid source, behavior and format",null,null)
B.b8=new A.k("HTTP/SOCKS5 node URLs do not support query parameters",null,null)
B.b9=new A.k("Invalid runtime proxy bind address",null,null)
B.ba=new A.k("Name conflicts with an existing node or proxy group",null,null)
B.bb=new A.k("Invalid rule provider name or content",null,null)
B.bc=new A.k("Target nodes must not include front or back nodes",null,null)
B.bd=new A.k("Unsupported SS encryption method",null,null)
B.be=new A.k("Invalid SS plugin boolean parameter",null,null)
B.bf=new A.k("Configuration nesting is too deep",null,null)
B.K=new A.k("Node port must be between 1 and 65535",null,null)
B.bg=new A.k("Capture settings are too large",null,null)
B.bh=new A.k("Proxy group name must not be empty or contain commas or newlines",null,null)
B.bi=new A.k("Invalid subscription index",null,null)
B.bj=new A.k("Invalid download proxy",null,null)
B.bk=new A.k("Enter a local file path",null,null)
B.bl=new A.k("Proxy groups or chains form a cycle",null,null)
B.bm=new A.k("URL contains unsupported parameters; import YAML configuration instead",null,null)
B.bn=new A.k("Invalid SS authentication",null,null)
B.L=new A.k("Invalid node URL format",null,null)
B.bo=new A.k("Source rules must end with one MATCH rule",null,null)
B.al=new A.k("Invalid node UUID format",null,null)
B.bp=new A.k("Runtime configuration has no local proxy port",null,null)
B.bq=new A.k("Invalid rule format",null,null)
B.br=new A.k("Supports VMess, VLESS, Trojan, SS, Hysteria2, TUIC, AnyTLS, SOCKS5 and HTTP/HTTPS node URLs",null,null)
B.bs=new A.k("Unsupported transport camouflage type",null,null)
B.bt=new A.k("Unsupported gRPC mode",null,null)
B.bu=new A.k("",null,null)
B.bv=new A.k("Invalid source rule",null,null)
B.bw=new A.k("Enter a node name",null,null)
B.bx=new A.k("Enter one source rule per line",null,null)
B.by=new A.k("Invalid proxy group members",null,null)
B.bz=new A.k("Domestic and Foreign proxy groups cannot be deleted",null,null)
B.bA=new A.k("Toggles must be boolean",null,null)
B.am=new A.k("Invalid source rules",null,null)
B.bB=new A.k("Domestic and Foreign proxy groups cannot be renamed",null,null)
B.bC=new A.k("Duplicate SS plugin parameter",null,null)
B.an=new A.k("Invalid access-control policies",null,null)
B.bD=new A.k("Access-control node no longer exists; choose another node or Default",null,null)
B.bE=new A.k("Duplicate node names in import; use unique names first",null,null)
B.bF=new A.k("Invalid VMess address, user ID, port or alterId",null,null)
B.bG=new A.k("Node input is too deeply nested or too large after expansion",null,null)
B.ao=new A.k("Configuration has no embedded nodes; update subscriptions first",null,null)
B.bH=new A.k("Boot delay must be an integer between 1 and 3600 seconds",null,null)
B.bI=new A.k("Invalid capture mode",null,null)
B.bJ=new A.k("Invalid TUIC congestion control type",null,null)
B.bK=new A.k("Invalid IP filter or port list",null,null)
B.bL=new A.k("Unsupported configuration operation",null,null)
B.bM=new A.k("YAML merge key << must reference a map or list of maps",null,null)
B.bN=new A.k("SS node port is missing",null,null)
B.ap=new A.k("Rule provider path is already in use",null,null)
B.bO=new A.k("Source rule target does not exist",null,null)
B.bP=new A.k("Each Mihomo node requires a nonempty name and type",null,null)
B.bQ=new A.k("DNS configuration must be a YAML mapping",null,null)
B.bR=new A.k("Unsupported node transport; import YAML configuration instead",null,null)
B.bS=new A.k("Select at least one node on each side",null,null)
B.bT=new A.k("Invalid Reality short-id format",null,null)
B.bU=new A.k("Invalid TUN stack",null,null)
B.bV=new A.k("Enter a valid HTTP / HTTPS download URL",null,null)
B.bW=new A.k("proxies must be a node list",null,null)
B.bX=new A.k("Enter a valid node URL",null,null)
B.bY=new A.k("Node input exceeds 8 MiB",null,null)
B.bZ=new A.k("Enter inline rules, one per line",null,null)
B.c_=new A.k("Proxy group has no nodes; adjust the regex or add a built-in policy",null,null)
B.c0=new A.k("Invalid VLESS UDP encoding",null,null)
B.c1=new A.k("Invalid Hysteria2 bandwidth parameter",null,null)
B.c2=new A.k("Rule target does not exist; select a valid node or proxy group",null,null)
B.c3=new A.k("No Mihomo nodes found",null,null)
B.c4=new A.k("Proxy chain forms a cycle; select other nodes",null,null)
B.aq=new A.k("Enter a Host domain or IP, optionally with a port; do not enter a URL",null,null)
B.M=new A.k("This group is still referenced by rules, groups or chains; update those references first",null,null)
B.c5=new A.k("Entry and exit nodes must be different",null,null)
B.c6=new A.k("Unsupported node security type",null,null)
B.c7=new A.k("Configuration must be a YAML mapping",null,null)
B.c8=new A.k("This provider is still referenced; edit or delete the corresponding RULE-SET rules first",null,null)
B.c9=new A.k("Node YAML contains a circular reference",null,null)
B.ca=new A.k("Invalid access control; enter an IP, CIDR subnet, or IPv4 start-end range",null,null)
B.cb=new A.k("Invalid VMess URL Base64 or JSON encoding",null,null)
B.cc=new A.k("Enter a vmess:// node URL",null,null)
B.cd=new A.k("Original rule provider does not exist",null,null)
B.ce=new A.k("Subscription node is missing a name or type",null,null)
B.cf=new A.k("Invalid Mihomo YAML; include anchor definitions when using aliases",null,null)
B.cg=new A.k("Invalid SS address or authentication",null,null)
B.ar=new A.k("Selected node no longer exists; select it again",null,null)
B.ch=new A.k("Invalid node URL Base64 encoding",null,null)
B.ci=new A.k("Invalid node address or path",null,null)
B.cj=new A.k("Access control supports at most 64 entries",null,null)
B.ck=new A.k("Proxy group members can only be changed through the node matching regex",null,null)
B.cl=new A.k("Only manually added nodes can be deleted",null,null)
B.cm=new A.k("Duplicate subscription node name",null,null)
B.cn=new A.k("SS obfs mode must be http or tls",null,null)
B.co=new A.k("Invalid TUIC UDP mode",null,null)
B.cp=new A.k("Subscription node name conflicts with a default policy",null,null)
B.cq=new A.k("Unsupported SS plugin parameter",null,null)
B.cr=new A.k("Duplicate node URL parameter",null,null)
B.cs=new A.k("SS plugin only supports WebSocket mode",null,null)
B.ct=new A.k("Invalid controller port",null,null)
B.cu=new A.k("Rule provider configuration must be a mapping",null,null)
B.cv=new A.k("Manual node list has changed; reopen the page",null,null)
B.cw=new A.k("Name must not be empty or contain commas, brackets or newlines",null,null)
B.cx=new A.k("Hysteria2 obfuscation password requires an obfs parameter",null,null)
B.cy=new A.k("Enter a valid IP listen address",null,null)
B.cz=new A.k("Invalid Hysteria2 port hopping range",null,null)
B.cA=new A.k("TUIC v5 requires a UUID and password",null,null)
B.cB=new A.k("Keep at least one target node",null,null)
B.cC=new A.k("Invalid Reality public key format",null,null)
B.cD=new A.k("A node name referenced by rules must not contain commas",null,null)
B.cE=new A.k("Keep exactly one MATCH fallback rule",null,null)
B.cF=new A.k("Invalid WebSocket early data size",null,null)
B.cG=new A.k("Vision requires TLS/Reality and TCP transport",null,null)
B.cH=new A.k("Node is still used as an upstream proxy",null,null)
B.cI=new A.k("Node changed; reopen the editor",null,null)
B.cJ=new A.k("Disable referencing rules first",null,null)
B.cK=new A.k("Front and back nodes must be different",null,null)
B.cL=new A.k("Enter a valid LAN interface name; lo and Mclash cannot be selected",null,null)
B.cM=new A.k("Node name conflicts with an existing node, group or built-in policy",null,null)
B.as=new A.k("Upstream creates a proxy group cycle",null,null)
B.cN=new A.k("Node YAML field names must be strings",null,null)
B.N=new A.k("Unable to reliably identify subscription node ownership; re-download all subscriptions; original configuration retained",null,null)
B.cO=new A.k("Controller port must be between 1 and 65535",null,null)
B.cP=new A.k("Rule provider name already exists",null,null)
B.cQ=new A.k("Subscription has no embedded proxies; use a Mihomo subscription containing nodes",null,null)
B.cR=new A.k("Update interval must be a non-negative integer",null,null)
B.cS=new A.k("Enter a subscription URL",null,null)
B.cT=new A.k("MRS only supports HTTP or file providers with domain / ipcidr behavior",null,null)
B.cU=new A.k("Unsupported Hysteria2 obfuscation type",null,null)
B.cV=new A.k("Manual node changed; reopen the editor",null,null)
B.cW=new A.k("AnyTLS only supports TLS and TCP",null,null)
B.cX=new A.k("Invalid XHTTP mode",null,null)
B.cY=new A.k("Select a node protocol",null,null)
B.cZ=new A.k("Proxy group order must contain every existing group exactly once",null,null)
B.d_=new A.k("Enter a valid server address",null,null)
B.at=new A.k("Rule provider is still referenced by DNS; remove the DNS reference first",null,null)
B.d0=new A.k("Unsupported SS plugin; import YAML configuration instead",null,null)
B.d1=new A.k("Unsupported VLESS encryption type",null,null)
B.d2=new A.k("Invalid access-control policy; select a source and a valid node",null,null)
B.au=new A.k("Chain groups are managed by Proxy chains",null,null)
B.d3=new A.k("Select at least one target node",null,null)
B.d7=new A.hN(null)
B.d8=new A.hO(null)
B.d9=s(["dialer-proxy","mclash-chain-upstream","empty-fallback","default-selected"],t.s)
B.da=s(["proxy-providers","rule-providers"],t.s)
B.db=s(["vless","trojan","ss","hysteria2","hy2","tuic","anytls","socks","socks5","http","https"],t.s)
B.aw=s(["proxies","use","include-all","include-all-proxies","include-all-providers","exclude-filter","default-selected","empty-fallback","mclash-chain-upstream"],t.s)
B.dc=s(["DIRECT","REJECT","REJECT-DROP","PASS","COMPATIBLE"],t.s)
B.ax=s(["nameserver-policy","proxy-server-nameserver-policy"],t.s)
B.x=s([],t.s)
B.dd=s(["# Mclash group-filters: ","# Mclash group-ip-filters: ","# Mclash group-direct: ","# Mclash group-reject: "],t.s)
B.e9={addNode:0,host:1,prependProxy:2,groups:3,rules:4}
B.O=new A.x(B.e9,["proxies","proxies","proxies","proxy-groups","rules"],t.w)
B.er={vmess:0,vless:1,ss:2,socks5:3,http:4,trojan:5,hysteria2:6,tuic:7,wireguard:8,anytls:9,masque:10,ssr:11,snell:12,hysteria:13,shadowquic:14,"gost-relay":15,direct:16,dns:17,reject:18,rematch:19,ssh:20,mieru:21,sudoku:22,trusttunnel:23,openvpn:24,tailscale:25,zerotier:26,easytier:27}
B.P=new A.x(B.er,["VmessOption","VlessOption","ShadowSocksOption","Socks5Option","HttpOption","TrojanOption","Hysteria2Option","TuicOption","WireGuardOption","AnyTLSOption","MasqueOption","ShadowSocksROption","SnellOption","HysteriaOption","ShadowQuicOption","GostRelayOption","DirectOption","DnsOption","RejectOption","RematchOption","SshOption","MieruOption","SudokuOption","TrustTunnelOption","OpenVPNOption","TailscaleOption","ZeroTierOption","EasyTierOption"],t.w)
B.aB={"\ud83d\ude80 Domestic":0,"\ud83c\udf0d Foreign":1}
B.Q=new A.x(B.aB,["# Mclash domestic-filter: ","# Mclash foreign-filter: "],t.w)
B.du=new A.x(B.aB,["",""],t.w)
B.U={}
B.az=new A.x(B.U,[],A.b5("x<e,p<e>>"))
B.dU=new A.x(B.U,[],t.w)
B.ay=new A.x(B.U,[],A.b5("x<@,@>"))
B.ej={AmneziaWGOption:0,AnyTLSOption:1,BasicOption:2,BrutalOption:3,DirectOption:4,DnsOption:5,ECHOptions:6,EasyTierOption:7,GostRelayOption:8,GostRelayWSOptions:9,GrpcOptions:10,HTTP2Options:11,HTTPOptions:12,HttpOption:13,Hysteria2Option:14,Hysteria2RealmOption:15,HysteriaOption:16,IPStackOption:17,JLSOptions:18,MKCPOptions:19,MasqueOption:20,MekyaOptions:21,MieruOption:22,OpenVPNOption:23,RealityOptions:24,RejectOption:25,RematchOption:26,RestlsOptions:27,ShadowQuicOption:28,ShadowSocksOption:29,ShadowSocksROption:30,ShadowTLSOptions:31,SingMuxOption:32,SnellOption:33,Socks5Option:34,SshOption:35,SudokuHTTPMaskOptions:36,SudokuOption:37,TLSMirrorConnectionEnrolment:38,TLSMirrorOptions:39,TLSMirrorTimeSpec:40,TLSMirrorTrafficGenerator:41,TLSMirrorTransportLayerPadding:42,TailscaleOption:43,TrojanOption:44,TrojanSSOption:45,TrustTunnelOption:46,TuicOption:47,VlessOption:48,VmessOption:49,WSOptions:50,WireGuardOption:51,WireGuardPeerOption:52,XHTTPDownloadSettings:53,XHTTPOptions:54,XHTTPReuseSettings:55,ZeroTierOption:56}
B.eA={version:0,jc:1,jmin:2,jmax:3,s1:4,s2:5,s3:6,s4:7,h1:8,h2:9,h3:10,h4:11,i1:12,i2:13,i3:14,i4:15,i5:16,j1:17,j2:18,j3:19,itime:20,"header-protection-key":21,"content-padding-addition":22,"rekey-after-time":23,"rekey-timeout":24,"reject-after-time":25,"keepalive-timeout":26,"max-handshake-attempts":27,"random-trailers":28,"disable-cookies":29}
B.dW=new A.x(B.eA,["integer","integer","integer","integer","integer","integer","integer","integer","text","text","text","text","text","text","text","text","text","text","text","text","integer","text","text","text","text","text","text","text","flag","flag"],t.w)
B.ew={name:0,server:1,port:2,password:3,alpn:4,sni:5,"ech-opts":6,"shadow-tls-opts":7,"restls-opts":8,"jls-opts":9,"client-fingerprint":10,"skip-cert-verify":11,"name-cert-verify":12,fingerprint:13,certificate:14,"private-key":15,udp:16,"client-metadata":17,"idle-session-check-interval":18,"idle-session-timeout":19,"min-idle-session":20,"disable-reuse":21}
B.dM=new A.x(B.ew,["text","text","integer","text","list","text","ECHOptions","ShadowTLSOptions","RestlsOptions","JLSOptions","text","flag","text","text","text","text","flag","text","integer","integer","integer","flag"],t.w)
B.el={tfo:0,mptcp:1,"interface-name":2,"routing-mark":3,"ip-version":4,"dialer-proxy":5}
B.dy=new A.x(B.el,["flag","flag","text","integer","text","text"],t.w)
B.en={enabled:0,up:1,down:2}
B.dg=new A.x(B.en,["flag","text","text"],t.w)
B.eS={name:0}
B.R=new A.x(B.eS,["text"],t.w)
B.f5={enable:0,config:1,"query-server-name":2}
B.e7=new A.x(B.f5,["flag","text","text"],t.w)
B.ei={name:0,"network-name":1,"network-secret":2,hostname:3,ipv4:4,dhcp:5,peers:6,listeners:7,"no-listener":8,"mapped-listeners":9,"exit-nodes":10,"proxy-networks":11,"instance-name":12,"state-dir":13,udp:14,"accept-dns":15,"enable-exit-node":16,"enable-encryption":17,"encryption-algorithm":18,"private-mode":19,"latency-first":20,"disable-p2p":21,"enable-kcp-proxy":22,"disable-kcp-input":23,"enable-quic-proxy":24,"disable-quic-input":25,mtu:26,"tld-dns-zone":27,"secure-mode":28,"local-private-key":29,"local-public-key":30}
B.ds=new A.x(B.ei,["text","text","text","text","text","flag","list","list","flag","list","list","list","text","text","flag","flag","flag","flag","text","flag","flag","flag","flag","flag","flag","flag","integer","text","flag","text","text"],t.w)
B.eH={name:0,server:1,port:2,forward:3,udp:4,ws:5,"ws-opts":6,tls:7,mux:8,sni:9,username:10,password:11,"skip-cert-verify":12,"name-cert-verify":13,fingerprint:14,certificate:15,"private-key":16,"client-fingerprint":17}
B.dt=new A.x(B.eH,["text","text","integer","flag","flag","flag","GostRelayWSOptions","flag","flag","text","text","text","flag","text","text","text","text","text"],t.w)
B.eX={path:0,headers:1}
B.e5=new A.x(B.eX,["text","json"],t.w)
B.et={"grpc-service-name":0,"grpc-user-agent":1,"ping-interval":2,"max-connections":3,"min-streams":4,"max-streams":5}
B.e3=new A.x(B.et,["text","text","integer","integer","integer","integer"],t.w)
B.eO={host:0,path:1}
B.dH=new A.x(B.eO,["list","text"],t.w)
B.ee={method:0,path:1,headers:2}
B.dv=new A.x(B.ee,["text","list","json"],t.w)
B.eV={name:0,server:1,port:2,username:3,password:4,tls:5,sni:6,"skip-cert-verify":7,"name-cert-verify":8,fingerprint:9,certificate:10,"private-key":11,headers:12}
B.dA=new A.x(B.eV,["text","text","integer","text","text","flag","text","flag","text","text","text","text","json"],t.w)
B.ep={name:0,server:1,port:2,ports:3,"hop-interval":4,up:5,down:6,password:7,obfs:8,"obfs-password":9,"obfs-min-packet-size":10,"obfs-max-packet-size":11,sni:12,"ech-opts":13,"skip-cert-verify":14,"name-cert-verify":15,fingerprint:16,certificate:17,"private-key":18,alpn:19,cwnd:20,"bbr-profile":21,"udp-mtu":22,"handshake-timeout":23,"realm-opts":24,"initial-stream-receive-window":25,"max-stream-receive-window":26,"initial-connection-receive-window":27,"max-connection-receive-window":28}
B.dq=new A.x(B.ep,["text","text","integer","text","text","text","text","text","text","text","integer","integer","text","ECHOptions","flag","text","text","text","text","list","integer","text","integer","integer","Hysteria2RealmOption","integer","integer","integer","integer"],t.w)
B.eC={enable:0,"server-url":1,token:2,"realm-id":3,"stun-servers":4,sni:5,"skip-cert-verify":6,"name-cert-verify":7,fingerprint:8,certificate:9,"private-key":10,alpn:11}
B.dn=new A.x(B.eC,["flag","text","text","text","list","text","flag","text","text","text","text","list"],t.w)
B.f_={name:0,server:1,port:2,ports:3,protocol:4,"obfs-protocol":5,up:6,"up-speed":7,down:8,"down-speed":9,auth:10,"auth-str":11,obfs:12,sni:13,"ech-opts":14,"skip-cert-verify":15,"name-cert-verify":16,fingerprint:17,certificate:18,"private-key":19,alpn:20,"recv-window-conn":21,"recv-window":22,"disable-mtu-discovery":23,"fast-open":24,"hop-interval":25}
B.dk=new A.x(B.f_,["text","text","integer","text","text","text","text","integer","text","integer","text","text","text","text","ECHOptions","flag","text","text","text","text","list","integer","integer","flag","flag","integer"],t.w)
B.eY={mode:0,"congestion-controller":1}
B.e_=new A.x(B.eY,["text","text"],t.w)
B.f4={username:0,password:1}
B.di=new A.x(B.f4,["text","text"],t.w)
B.f3={mtu:0,tti:1,"uplink-capacity":2,"downlink-capacity":3,congestion:4,"write-buffer":5,"read-buffer":6,seed:7,header:8}
B.de=new A.x(B.f3,["integer","integer","integer","integer","flag","integer","integer","text","text"],t.w)
B.eK={name:0,server:1,port:2,"private-key":3,"public-key":4,ip:5,ipv6:6,uri:7,sni:8,mtu:9,udp:10,"handshake-timeout":11,"skip-cert-verify":12,"name-cert-verify":13,network:14,"congestion-controller":15,cwnd:16,"bbr-profile":17,"ip-stack":18,"remote-dns-resolve":19,dns:20}
B.dK=new A.x(B.eK,["text","text","integer","text","text","text","text","text","text","integer","flag","integer","flag","text","text","text","integer","text","IPStackOption","flag","list"],t.w)
B.eZ={url:0,"h2-pool-size":1,"max-write-delay":2,"max-request-size":3,"polling-interval-initial":4,"max-write-size":5,"max-write-duration-ms":6,"max-simultaneous-write-connection":7,"packet-writing-buffer":8,kcp:9}
B.dY=new A.x(B.eZ,["text","integer","integer","integer","integer","integer","integer","integer","integer","MKCPOptions"],t.w)
B.eD={name:0,server:1,port:2,"port-range":3,transport:4,udp:5,username:6,password:7,multiplexing:8,"handshake-mode":9,"traffic-pattern":10}
B.dX=new A.x(B.eD,["text","text","integer","text","text","flag","text","text","text","text","text"],t.w)
B.eh={name:0,server:1,port:2,proto:3,dev:4,cipher:5,"data-ciphers":6,"data-ciphers-fallback":7,auth:8,"comp-lzo":9,ca:10,cert:11,key:12,"tls-auth":13,"key-direction":14,"tls-crypt":15,"tls-crypt-v2":16,username:17,password:18,"peer-info":19,ping:20,"ping-restart":21,"tran-window":22,"handshake-timeout":23,mtu:24,udp:25,"ip-stack":26,"remote-dns-resolve":27,dns:28}
B.dl=new A.x(B.eh,["text","text","integer","text","text","text","list","text","text","text","text","text","text","text","text","text","text","text","text","json","integer","integer","integer","integer","integer","flag","IPStackOption","flag","list"],t.w)
B.f2={"public-key":0,"short-id":1,"support-x25519mlkem768":2}
B.dF=new A.x(B.f2,["text","text","flag"],t.w)
B.ed={name:0,"target-rematch-name":1,"target-sub-rule":2}
B.dj=new A.x(B.ed,["text","text","text"],t.w)
B.eb={password:0,"version-hint":1,"restls-script":2}
B.dx=new A.x(B.eb,["text","text","text"],t.w)
B.e8={name:0,server:1,port:2,username:3,password:4,sni:5,alpn:6,"quic-versions":7,"udp-over-stream":8,"zero-rtt":9,"keep-alive-interval":10,"congestion-controller":11,up:12,down:13,cwnd:14,"bbr-profile":15,"recv-window-conn":16,"recv-window":17,"disable-mtu-discovery":18,"max-datagram-frame-size":19,"max-open-streams":20}
B.dr=new A.x(B.e8,["text","text","integer","text","text","text","list","list","flag","flag","integer","text","text","text","integer","text","integer","integer","flag","integer","integer"],t.w)
B.eg={name:0,server:1,port:2,password:3,cipher:4,udp:5,plugin:6,"plugin-opts":7,"udp-over-tcp":8,"udp-over-tcp-version":9,"client-fingerprint":10}
B.dZ=new A.x(B.eg,["text","text","integer","text","text","flag","text","json","flag","integer","text"],t.w)
B.eF={name:0,server:1,port:2,password:3,cipher:4,obfs:5,"obfs-param":6,protocol:7,"protocol-param":8,udp:9}
B.dO=new A.x(B.eF,["text","text","integer","text","text","text","text","text","text","flag"],t.w)
B.eW={password:0,version:1}
B.dL=new A.x(B.eW,["text","integer"],t.w)
B.ef={enabled:0,protocol:1,"max-connections":2,"min-streams":3,"max-streams":4,padding:5,statistic:6,"only-tcp":7,"brutal-opts":8}
B.dS=new A.x(B.ef,["flag","text","integer","integer","integer","flag","flag","flag","BrutalOption"],t.w)
B.ec={name:0,server:1,port:2,psk:3,userkey:4,udp:5,version:6,reuse:7,mode:8,"obfs-opts":9,"client-fingerprint":10}
B.dz=new A.x(B.ec,["text","text","integer","text","text","flag","integer","flag","text","json","text"],t.w)
B.es={name:0,server:1,port:2,username:3,password:4,tls:5,udp:6,"skip-cert-verify":7,"name-cert-verify":8,fingerprint:9,certificate:10,"private-key":11}
B.e1=new A.x(B.es,["text","text","integer","text","text","flag","flag","flag","text","text","text","text"],t.w)
B.eJ={name:0,server:1,port:2,username:3,password:4,"private-key":5,"private-key-passphrase":6,"host-key":7,"host-key-algorithms":8}
B.e6=new A.x(B.eJ,["text","text","integer","text","text","text","text","list","list"],t.w)
B.ey={disable:0,mode:1,tls:2,host:3,"path-root":4,multiplex:5}
B.dC=new A.x(B.ey,["flag","text","flag","text","text","text"],t.w)
B.eq={name:0,server:1,port:2,key:3,"aead-method":4,"padding-min":5,"padding-max":6,"table-type":7,"enable-pure-downlink":8,"http-mask":9,"http-mask-mode":10,"http-mask-tls":11,"http-mask-host":12,"path-root":13,multiplex:14,"http-mask-multiplex":15,httpmask:16,"custom-table":17,"custom-tables":18}
B.dm=new A.x(B.eq,["text","text","integer","text","text","integer","integer","text","flag","flag","text","flag","text","text","text","text","SudokuHTTPMaskOptions","text","list"],t.w)
B.eu={"primary-ingress-outbound":0,"primary-egress-outbound":1}
B.dI=new A.x(B.eu,["text","text"],t.w)
B.eN={"primary-key":0,"explicit-nonce-ciphersuites":1,"defer-instance-derived-write-time":2,"transport-layer-padding":3,"connection-enrolment":4,"embedded-traffic-generator":5,"sequence-watermarking-enabled":6}
B.dT=new A.x(B.eN,["text","json","TLSMirrorTimeSpec","TLSMirrorTransportLayerPadding","TLSMirrorConnectionEnrolment","TLSMirrorTrafficGenerator","flag"],t.w)
B.eE={"base-nanoseconds":0,"uniform-random-multiplier-nanoseconds":1}
B.dw=new A.x(B.eE,["integer","integer"],t.w)
B.f1={steps:0}
B.dp=new A.x(B.f1,["json"],t.w)
B.eM={enabled:0}
B.dE=new A.x(B.eM,["flag"],t.w)
B.ez={name:0,hostname:1,"auth-key":2,"control-url":3,"state-dir":4,ephemeral:5,udp:6,"accept-routes":7,"exit-node":8,"exit-node-allow-lan-access":9}
B.dh=new A.x(B.ez,["text","text","text","text","text","flag","flag","flag","text","flag"],t.w)
B.ex={name:0,server:1,port:2,password:3,alpn:4,sni:5,"skip-cert-verify":6,"name-cert-verify":7,fingerprint:8,certificate:9,"private-key":10,udp:11,network:12,"ech-opts":13,"shadow-tls-opts":14,"restls-opts":15,"jls-opts":16,"reality-opts":17,"grpc-opts":18,"ws-opts":19,"ss-opts":20,"client-fingerprint":21}
B.dB=new A.x(B.ex,["text","text","integer","text","list","text","flag","text","text","text","text","flag","text","ECHOptions","ShadowTLSOptions","RestlsOptions","JLSOptions","RealityOptions","GrpcOptions","WSOptions","TrojanSSOption","text"],t.w)
B.ev={enabled:0,method:1,password:2}
B.e0=new A.x(B.ev,["flag","text","text"],t.w)
B.eI={name:0,server:1,port:2,username:3,password:4,alpn:5,sni:6,"ech-opts":7,"client-fingerprint":8,"skip-cert-verify":9,"name-cert-verify":10,fingerprint:11,certificate:12,"private-key":13,udp:14,"health-check":15,quic:16,"congestion-controller":17,cwnd:18,"bbr-profile":19,"max-connections":20,"min-streams":21,"max-streams":22}
B.dP=new A.x(B.eI,["text","text","integer","text","text","list","text","ECHOptions","text","flag","text","text","text","text","flag","flag","flag","text","integer","text","integer","integer","integer"],t.w)
B.eR={name:0,server:1,port:2,token:3,uuid:4,password:5,ip:6,"heartbeat-interval":7,alpn:8,"reduce-rtt":9,"request-timeout":10,"udp-relay-mode":11,"congestion-controller":12,"disable-sni":13,"max-udp-relay-packet-size":14,"fast-open":15,"max-open-streams":16,cwnd:17,"bbr-profile":18,"skip-cert-verify":19,"name-cert-verify":20,fingerprint:21,certificate:22,"private-key":23,"recv-window-conn":24,"recv-window":25,"disable-mtu-discovery":26,"max-datagram-frame-size":27,sni:28,"ech-opts":29,"udp-over-stream":30,"udp-over-stream-version":31}
B.e4=new A.x(B.eR,["text","text","integer","text","text","text","text","integer","list","flag","integer","text","text","flag","integer","flag","integer","integer","text","flag","text","text","text","text","integer","integer","flag","integer","text","ECHOptions","flag","integer"],t.w)
B.ea={name:0,server:1,port:2,uuid:3,flow:4,tls:5,alpn:6,udp:7,"packet-addr":8,xudp:9,"packet-encoding":10,encryption:11,network:12,"ech-opts":13,"shadow-tls-opts":14,"restls-opts":15,"jls-opts":16,"reality-opts":17,"http-opts":18,"h2-opts":19,"grpc-opts":20,"ws-opts":21,"xhttp-opts":22,"ws-headers":23,"skip-cert-verify":24,"name-cert-verify":25,fingerprint:26,certificate:27,"private-key":28,servername:29,"client-fingerprint":30}
B.dD=new A.x(B.ea,["text","text","integer","text","text","flag","list","flag","flag","flag","text","text","text","ECHOptions","ShadowTLSOptions","RestlsOptions","JLSOptions","RealityOptions","HTTPOptions","HTTP2Options","GrpcOptions","WSOptions","XHTTPOptions","json","flag","text","text","text","text","text","text"],t.w)
B.eU={name:0,server:1,port:2,uuid:3,alterId:4,cipher:5,udp:6,network:7,tls:8,alpn:9,"skip-cert-verify":10,"name-cert-verify":11,fingerprint:12,certificate:13,"private-key":14,servername:15,"ech-opts":16,"shadow-tls-opts":17,"restls-opts":18,"jls-opts":19,"reality-opts":20,"tlsmirror-opts":21,"mekya-opts":22,"mkcp-opts":23,"http-opts":24,"h2-opts":25,"grpc-opts":26,"ws-opts":27,"packet-addr":28,xudp:29,"packet-encoding":30,"global-padding":31,"authenticated-length":32,"client-fingerprint":33}
B.dV=new A.x(B.eU,["text","text","integer","text","integer","text","flag","text","flag","list","flag","text","text","text","text","text","ECHOptions","ShadowTLSOptions","RestlsOptions","JLSOptions","RealityOptions","TLSMirrorOptions","MekyaOptions","MKCPOptions","HTTPOptions","HTTP2Options","GrpcOptions","WSOptions","flag","flag","text","flag","flag","text"],t.w)
B.eG={path:0,headers:1,"max-early-data":2,"early-data-header-name":3,"v2ray-http-upgrade":4,"v2ray-http-upgrade-fast-open":5}
B.dR=new A.x(B.eG,["text","json","integer","text","flag","flag"],t.w)
B.em={server:0,port:1,"public-key":2,"pre-shared-key":3,reserved:4,"allowed-ips":5,name:6,ip:7,ipv6:8,"private-key":9,workers:10,mtu:11,udp:12,"persistent-keepalive":13,"ip-stack":14,"amnezia-wg-option":15,peers:16,"remote-dns-resolve":17,dns:18,"refresh-server-ip-interval":19}
B.e2=new A.x(B.em,["text","integer","text","text","json","list","text","text","text","text","integer","integer","flag","integer","IPStackOption","AmneziaWGOption","json","flag","list","integer"],t.w)
B.f0={server:0,port:1,"public-key":2,"pre-shared-key":3,reserved:4,"allowed-ips":5}
B.dQ=new A.x(B.f0,["text","integer","text","text","json","list"],t.w)
B.eo={path:0,host:1,headers:2,"reuse-settings":3,"max-receive-buffer-per-stream":4,server:5,port:6,tls:7,alpn:8,"ech-opts":9,"shadow-tls-opts":10,"restls-opts":11,"jls-opts":12,"reality-opts":13,"skip-cert-verify":14,"name-cert-verify":15,fingerprint:16,certificate:17,"private-key":18,servername:19,"client-fingerprint":20}
B.dJ=new A.x(B.eo,["text","text","json","XHTTPReuseSettings","integer","text","integer","flag","list","ECHOptions","ShadowTLSOptions","RestlsOptions","JLSOptions","RealityOptions","flag","text","text","text","text","text","text"],t.w)
B.eP={path:0,host:1,mode:2,headers:3,"no-grpc-header":4,"x-padding-bytes":5,"x-padding-obfs-mode":6,"x-padding-key":7,"x-padding-header":8,"x-padding-placement":9,"x-padding-method":10,"uplink-http-method":11,"session-placement":12,"session-key":13,"session-table":14,"session-length":15,"seq-placement":16,"seq-key":17,"uplink-data-placement":18,"uplink-data-key":19,"uplink-chunk-size":20,"sc-max-each-post-bytes":21,"sc-min-posts-interval-ms":22,"max-receive-buffer-per-stream":23,"reuse-settings":24,"download-settings":25}
B.dN=new A.x(B.eP,["text","text","text","json","flag","text","flag","text","text","text","text","text","text","text","text","text","text","text","text","text","text","text","text","integer","XHTTPReuseSettings","XHTTPDownloadSettings"],t.w)
B.eQ={"max-concurrency":0,"max-connections":1,"c-max-reuse-times":2,"h-max-request-times":3,"h-max-reusable-secs":4,"h-keep-alive-period":5}
B.df=new A.x(B.eQ,["text","text","text","text","text","integer"],t.w)
B.ek={name:0,network:1,"state-dir":2,"identity-secret":3,planet:4,mtu:5,"ip-stack":6,"physical-mtu":7,udp:8,"remote-dns-resolve":9,dns:10,"low-bandwidth":11,"encrypted-hello":12,"primary-port":13,"secondary-port":14,"tcp-fallback-mode":15,"tcp-fallback-relay":16,orbit:17,"remote-trace-target":18,"remote-trace-level":19}
B.dG=new A.x(B.ek,["text","text","text","text","text","integer","IPStackOption","integer","flag","flag","list","flag","flag","integer","integer","text","text","json","text","integer"],t.w)
B.aA=new A.x(B.ej,[B.dW,B.dM,B.dy,B.dg,B.R,B.R,B.e7,B.ds,B.dt,B.e5,B.e3,B.dH,B.dv,B.dA,B.dq,B.dn,B.dk,B.e_,B.di,B.de,B.dK,B.dY,B.dX,B.dl,B.dF,B.R,B.dj,B.dx,B.dr,B.dZ,B.dO,B.dL,B.dS,B.dz,B.e1,B.e6,B.dC,B.dm,B.dI,B.dT,B.dw,B.dp,B.dE,B.dh,B.dB,B.e0,B.dP,B.e4,B.dD,B.dV,B.dR,B.e2,B.dQ,B.dJ,B.dN,B.df,B.dG],A.b5("x<e,t<e,e>>"))
B.eB={"":0,ipv4:1,ipv6:2,port:3,"xxx.*":4}
B.C=new A.x(B.eB,["off","v4","v6","port","xxx.*"],t.w)
B.f6=new A.cw(-1,-1)
B.f7=new A.dd(-1,null)
B.i=new A.bV("ANY")
B.V=new A.bV("DOUBLE_QUOTED")
B.W=new A.bV("FOLDED")
B.X=new A.bV("LITERAL")
B.j=new A.bV("PLAIN")
B.o=new A.bV("SINGLE_QUOTED")
B.eL={AND:0,OR:1,NOT:2}
B.aD=new A.cP(B.eL,3,t.fe)
B.eT={"aes-128-gcm":0,"aes-192-gcm":1,"aes-256-gcm":2,"chacha20-ietf-poly1305":3,"xchacha20-ietf-poly1305":4,"2022-blake3-aes-128-gcm":5,"2022-blake3-aes-256-gcm":6,"2022-blake3-chacha20-poly1305":7,"aes-128-ctr":8,"aes-192-ctr":9,"aes-256-ctr":10,"aes-128-cfb":11,"aes-192-cfb":12,"aes-256-cfb":13,"chacha20-ietf":14,chacha20:15,xchacha20:16,"rc4-md5":17,none:18,"aes-128-ccm":19,"aes-192-ccm":20,"aes-256-ccm":21,"aes-128-gcm-siv":22,"aes-256-gcm-siv":23,"chacha8-ietf-poly1305":24,"xchacha8-ietf-poly1305":25,"lea-128-gcm":26,"lea-192-gcm":27,"lea-256-gcm":28,"rabbit128-poly1305":29,"aegis-128l":30,"aegis-256":31,"aez-384":32,"deoxys-ii-256-128":33}
B.f8=new A.cP(B.eT,34,t.fe)
B.f9=new A.ae(0,"streamStart")
B.y=new A.ae(1,"streamEnd")
B.u=new A.ae(10,"flowSequenceEnd")
B.aE=new A.ae(11,"flowMappingStart")
B.v=new A.ae(12,"flowMappingEnd")
B.w=new A.ae(13,"blockEntry")
B.p=new A.ae(14,"flowEntry")
B.k=new A.ae(15,"key")
B.m=new A.ae(16,"value")
B.fa=new A.ae(17,"alias")
B.fb=new A.ae(18,"anchor")
B.fc=new A.ae(19,"tag")
B.Y=new A.ae(2,"versionDirective")
B.aF=new A.ae(20,"scalar")
B.Z=new A.ae(3,"tagDirective")
B.a_=new A.ae(4,"documentStart")
B.a0=new A.ae(5,"documentEnd")
B.a1=new A.ae(6,"blockSequenceStart")
B.D=new A.ae(7,"blockMappingStart")
B.q=new A.ae(8,"blockEnd")
B.aG=new A.ae(9,"flowSequenceStart")
B.fd=A.ds("vY")
B.fe=A.ds("vZ")
B.ff=A.ds("qX")
B.fg=A.ds("u")
B.fh=A.ds("mJ")
B.fi=A.ds("mK")
B.fj=A.ds("mL")
B.fk=new A.ie(!1)
B.a3=new A.ea(0,"strip")
B.aH=new A.ea(1,"clip")
B.a4=new A.ea(2,"keep")
B.a5=new A.ah("FLOW_SEQUENCE_ENTRY_MAPPING_VALUE")
B.aI=new A.ah("BLOCK_MAPPING_FIRST_KEY")
B.E=new A.ah("BLOCK_MAPPING_KEY")
B.F=new A.ah("BLOCK_MAPPING_VALUE")
B.aJ=new A.ah("BLOCK_NODE")
B.G=new A.ah("BLOCK_SEQUENCE_ENTRY")
B.aK=new A.ah("BLOCK_SEQUENCE_FIRST_ENTRY")
B.a6=new A.ah("FLOW_SEQUENCE_ENTRY_MAPPING_END")
B.aL=new A.ah("DOCUMENT_CONTENT")
B.a7=new A.ah("DOCUMENT_END")
B.a8=new A.ah("DOCUMENT_START")
B.a9=new A.ah("END")
B.aM=new A.ah("FLOW_MAPPING_EMPTY_VALUE")
B.aN=new A.ah("FLOW_MAPPING_FIRST_KEY")
B.H=new A.ah("FLOW_MAPPING_KEY")
B.aa=new A.ah("FLOW_MAPPING_VALUE")
B.fl=new A.ah("FLOW_NODE")
B.ab=new A.ah("FLOW_SEQUENCE_ENTRY")
B.aO=new A.ah("FLOW_SEQUENCE_FIRST_ENTRY")
B.I=new A.ah("INDENTLESS_SEQUENCE_ENTRY")
B.aP=new A.ah("STREAM_START")
B.fm=new A.ah("BLOCK_NODE_OR_INDENTLESS_SEQUENCE")
B.aQ=new A.ah("FLOW_SEQUENCE_ENTRY_MAPPING_KEY")})();(function staticFields(){$.iH=null
$.aZ=A.c([],t.G)
$.ob=null
$.nT=null
$.nS=null
$.pJ=null
$.pv=null
$.pT=null
$.k8=null
$.kN=null
$.nk=null
$.iO=A.c([],A.b5("R<p<u>?>"))
$.oq=null
$.or=null
$.os=null
$.ot=null
$.mN=A.iA("_lastQuoRemDigits")
$.mO=A.iA("_lastQuoRemUsed")
$.e8=A.iA("_lastRemUsed")
$.mP=A.iA("_lastRem_nsh")
$.ok=""
$.ol=null
$.p5=null
$.jg=null})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"w0","q7",()=>A.pG("_$dart_dartClosure"))
s($,"w_","nC",()=>A.pG("_$dart_dartClosure_dartJSInterop"))
s($,"wD","qx",()=>A.c([new J.eX()],A.b5("R<dW>")))
s($,"w7","q9",()=>A.bH(A.ia({
toString:function(){return"$receiver$"}})))
s($,"w8","qa",()=>A.bH(A.ia({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"w9","qb",()=>A.bH(A.ia(null)))
s($,"wa","qc",()=>A.bH(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"wd","qf",()=>A.bH(A.ia(void 0)))
s($,"we","qg",()=>A.bH(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"wc","qe",()=>A.bH(A.og(null)))
s($,"wb","qd",()=>A.bH(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"wg","qi",()=>A.bH(A.og(void 0)))
s($,"wf","qh",()=>A.bH(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"wu","qr",()=>A.mF(4096))
s($,"ws","qp",()=>new A.j4().$0())
s($,"wt","qq",()=>new A.j3().$0())
s($,"wi","nE",()=>new Int8Array(A.tt(A.c([-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-2,-2,-2,-2,-2,62,-2,62,-2,63,52,53,54,55,56,57,58,59,60,61,-2,-2,-2,-1,-2,-2,-2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-2,-2,-2,-2,63,-2,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-2,-2,-2,-2,-2],t.Z))))
s($,"wh","qj",()=>A.mF(0))
s($,"wp","aV",()=>A.cq(0))
s($,"wn","eG",()=>A.cq(1))
s($,"wo","qm",()=>A.cq(2))
s($,"wl","nG",()=>$.eG().aV(0))
s($,"wj","nF",()=>A.cq(1e4))
r($,"wm","ql",()=>A.H("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1))
s($,"wk","qk",()=>A.mF(8))
s($,"wq","qn",()=>A.H("^[\\-\\.0-9A-Z_a-z~]*$",!0))
s($,"wr","qo",()=>typeof URLSearchParams=="function")
s($,"ww","mt",()=>A.eB(B.fg))
s($,"wE","nJ",()=>new A.hj($.nD()))
s($,"w4","q8",()=>new A.fb(A.H("/",!0),A.H("[^/]$",!0),A.H("^/",!0)))
s($,"w6","ha",()=>new A.fu(A.H("[/\\\\]",!0),A.H("[^/\\\\]$",!0),A.H("^(\\\\\\\\[^\\\\]+\\\\[^\\\\/]+|[a-zA-Z]:[/\\\\])",!0),A.H("^[/\\\\](?![/\\\\])",!0)))
s($,"w5","eF",()=>new A.fs(A.H("/",!0),A.H("(^[a-zA-Z][-+.a-zA-Z\\d]*://|[^/])$",!0),A.H("[a-zA-Z][-+.a-zA-Z\\d]*://[^/]*",!0),A.H("^/",!0)))
s($,"w3","nD",()=>A.rj())
s($,"wz","qu",()=>A.H("\\r\\n?|\\n",!0))
r($,"q6","mu",()=>new A.ms())
s($,"wH","nK",()=>A.V([0,"\\0",7,"\\a",8,"\\b",11,"\\v",12,"\\f",13,"\\r",27,"\\e",133,"\\N",160,"\\_",8232,"\\L",8233,"\\P"],t.p,t.N))
s($,"wG","qy",()=>{var q=A.a7($.nK(),t.p,t.N)
q.j(0,9,"\\t")
q.j(0,10,"\\n")
q.j(0,34,'\\"')
q.j(0,47,"\\/")
q.j(0,92,"\\\\")
return q})
s($,"wA","nI",()=>A.H("[^ \\t]",!0))
s($,"wB","qv",()=>A.H("^[0-9]+$",!0))
s($,"wC","qw",()=>A.H("[,\uff0c]",!0))
s($,"wx","qs",()=>A.H("^(?:(?:0|[1-9][0-9]{0,2})\\.){3}(?:0|[1-9][0-9]{0,2})$",!0))
s($,"wy","qt",()=>A.H("^[a-fA-F0-9:.]+$",!0))
s($,"wv","nH",()=>A.H("^rule-set:",!1))})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.cc,SharedArrayBuffer:A.cc,ArrayBufferView:A.dR,DataView:A.f2,Int8Array:A.f3,Uint16Array:A.f4,Uint32Array:A.dS,Uint8Array:A.cd})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8Array:false})
A.bb.$nativeSuperclassTag="ArrayBufferView"
A.eg.$nativeSuperclassTag="ArrayBufferView"
A.eh.$nativeSuperclassTag="ArrayBufferView"
A.bm.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.v8
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
return baseclass.extend({
  call: function(action, content, payload) {
    var result = JSON.parse(globalThis.mclashOverrideCall(action, content, JSON.stringify(payload || {})));
    if (!result.ok) { var message = result.error.replace(/^FormatException: /, ''); throw new Error(typeof i18n !== 'undefined' ? i18n.translate(message) : message); }
    return typeof i18n !== 'undefined' ? i18n.localizeGroups(result.value) : result.value;
  }
});
