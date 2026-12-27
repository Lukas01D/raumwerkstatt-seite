import{$n as e,Dr as t,Hn as n,Hr as r,Kn as i,S as a,Xn as o,Zn as s,ar as c,bt as l,mn as u,nn as d,tr as f,ur as p,vn as m,w as h,yt as g}from"./index-BRsQxA-a.js";import{$n as _,An as v,Ar as y,At as b,B as x,Bn as S,Bt as C,Cr as w,Ct as T,Dn as E,Dr as D,Dt as O,En as k,Er as A,Et as j,Fr as ee,Ft as M,G as te,Gn as ne,Gt as N,Ht as re,I as P,Ir as F,It as ie,J as ae,K as I,Kn as oe,L as se,Lr as ce,Lt as L,Mn as le,Mr as ue,Mt as de,Nn as fe,Nr as pe,Nt as me,O as he,On as ge,Or as _e,Ot as et,Pr as tt,Pt as nt,Q as rt,Qn as it,R as at,Rn as ot,Rt as st,Sr as R,Tr as ct,Tt as lt,U as ut,Un as dt,Ut as z,V as ft,Vn as B,Vt as V,W as pt,Wn as mt,X as ht,Xt as gt,Y as _t,Yn as en,Yt as tn,Z as nn,Zn as rn,_r as H,_t as an,ar as U,at as on,b as sn,br as cn,bt as ln,cr as un,ct as dn,d as fn,dr as pn,dt as mn,er as hn,et as gn,f as _n,fr as er,ft as tr,g as nr,gr as rr,gt as ir,h as ar,hr as or,ht as sr,i as cr,ir as lr,it as ur,j as dr,jn as fr,jr as pr,jt as mr,kn as hr,kr as gr,kt as W,lr as _r,lt as ei,mr as ti,mt as ni,n as ri,nr as G,nt as K,or as ii,ot as ai,p as oi,pr as si,pt as ci,qn as li,rr as q,rt as ui,sr as di,st as fi,t as pi,tr as J,tt as mi,u as hi,ur as gi,ut as _i,vr as ea,vt as ta,w as na,wt as Y,x as ra,xt as ia,y as aa,yr as oa,yt as sa,z as ca,zn as la,zt as ua}from"./moebel-DBPgjmtA.js";import{r as da}from"./sitzplaetze-BzeDwgbl.js";function fa(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pa(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ma=class extends U{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ai(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ht(5,5,5),i=new B({name:`CubemapFromEquirect`,uniforms:di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new mr(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Y),new ur(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ha=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ur(1,10,null),this._boxMesh=new mr(new ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=to(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eo(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=to(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eo(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ga(e,t,n){return new ma(e,{minFilter:lt,generateMipmaps:t,type:ia,colorSpace:O,depthBuffer:n})}function _a(e,t,n){return new B({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function eo(e){return _a(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function to(e){return _a(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var no=256,ro=256,io=512,ao=class{constructor(e){this._cubeMapGenerator=new ha(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pn(6/i),16),no),o=Math.min(2*a,ro),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ga(a,!1,!1),n.texture.minFilter=Y);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=oo());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pn(n),ro),io);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ga(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function oo(){return _a(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},so={basic:{uniforms:or([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:or([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:or([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:or([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:or([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new K(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:or([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:or([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:or([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:or([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:or([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:or([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:or([Z.common,Z.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:or([Z.lights,Z.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};so.physical={uniforms:or([so.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var co={r:0,b:0,g:0},lo=new b,uo=new W;uo.set(-1,0,0,0,1,0,0,0,1);function fo(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ao(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(co,si(e)),n.buffers.color.setClear(co.r,co.g,co.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new mr(new ht(1,1,1),new B({name:`BackgroundCubeMaterial`,uniforms:di(so.backgroundCube.uniforms),vertexShader:so.backgroundCube.vertexShader,fragmentShader:so.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uo),l.material.toneMapped=ui.getTransfer(i.colorSpace)!==la,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new mr(new z(2,2),new B({name:`BackgroundMaterial`,uniforms:di(so.background.uniforms),vertexShader:so.background.vertexShader,fragmentShader:so.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ui.getTransfer(i.colorSpace)!==la,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function po(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function mo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ho(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function go(e){let t=this,n=null,r=0,i=!1,a=!1,o=new re,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _o=256,es=3,ts=20,ns=256,rs=16,is=3,as=new G,os=new K,ss=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ha(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=as}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(os));let h=new ur(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_o,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_o:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ga(e,!1,!1),n=Math.log2(e)-es;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ga(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cs(),this._integrationMaterial=ls());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-is)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ns*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=us());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function cs(){return _a(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ns}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ls(){return _a(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rs}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function us(){return _a(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ts}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ds(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ma(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ss(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ss(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ea(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ps(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ne:mt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ms(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:gi(`WebGLInfo: Unknown draw mode:`,r)}}}}function gs(e,t,n){let r=new WeakMap,i=new q;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new dn(h,p,m,u);g.type=an,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new J(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _s(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ec={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function tc(e,t,n,r,i,a){let o=new U(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new rt;u.setAttribute(`position`,new ir([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ir([0,2,0,0,2,0],2));let d=new ge({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new mr(u,d),p=new C(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new U(t,n,{type:ia,depthBuffer:!1,stencilBuffer:!1}),c=new U(t,n,{type:ia,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ci(t,n),a===!0&&(l.format=tr,l.type=en)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ui.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ec[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var nc=new dt,rc=new ci(1,1),ic=new on(1),ac=new dn,oc=new fi,sc=new ai,cc=[],lc=[],uc=new Float32Array(16),dc=new Float32Array(9),fc=new Float32Array(4);function pc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cc[i];if(a===void 0&&(a=new Float32Array(i),cc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gc(e,t){let n=lc[t];n===void 0&&(n=new Int32Array(t),lc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _c(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mc(n,t))return;e.uniform2fv(this.addr,t),hc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mc(n,t))return;e.uniform3fv(this.addr,t),hc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mc(n,t))return;e.uniform4fv(this.addr,t),hc(n,t)}}function rl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hc(n,t)}else{if(mc(n,r))return;fc.set(r),e.uniformMatrix2fv(this.addr,!1,fc),hc(n,r)}}function il(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hc(n,t)}else{if(mc(n,r))return;dc.set(r),e.uniformMatrix3fv(this.addr,!1,dc),hc(n,r)}}function al(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hc(n,t)}else{if(mc(n,r))return;uc.set(r),e.uniformMatrix4fv(this.addr,!1,uc),hc(n,r)}}function ol(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mc(n,t))return;e.uniform2iv(this.addr,t),hc(n,t)}}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mc(n,t))return;e.uniform3iv(this.addr,t),hc(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mc(n,t))return;e.uniform4iv(this.addr,t),hc(n,t)}}function ul(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mc(n,t))return;e.uniform2uiv(this.addr,t),hc(n,t)}}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mc(n,t))return;e.uniform3uiv(this.addr,t),hc(n,t)}}function pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mc(n,t))return;e.uniform4uiv(this.addr,t),hc(n,t)}}function ml(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hl(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ml(rc):nc,n.setTexture2D(t||a,i)}function gl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oc,i)}function _l(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ml(ic):sc,n.setTextureCube(t||a,i)}function eu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ac,i)}function tu(e){switch(e){case 5126:return _c;case 35664:return el;case 35665:return tl;case 35666:return nl;case 35674:return rl;case 35675:return il;case 35676:return al;case 5124:case 35670:return ol;case 35667:case 35671:return sl;case 35668:case 35672:return cl;case 35669:case 35673:return ll;case 5125:return ul;case 36294:return dl;case 36295:return fl;case 36296:return pl;case 35678:case 36198:case 36298:case 36306:case 35682:return hl;case 35679:case 36299:case 36307:return gl;case 35680:case 36300:case 36308:case 36293:return _l;case 36289:case 36303:case 36311:case 36292:return eu}}function nu(e,t){e.uniform1fv(this.addr,t)}function ru(e,t){let n=pc(t,this.size,2);e.uniform2fv(this.addr,n)}function iu(e,t){let n=pc(t,this.size,3);e.uniform3fv(this.addr,n)}function au(e,t){let n=pc(t,this.size,4);e.uniform4fv(this.addr,n)}function ou(e,t){let n=pc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function su(e,t){let n=pc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cu(e,t){let n=pc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lu(e,t){e.uniform1iv(this.addr,t)}function uu(e,t){e.uniform2iv(this.addr,t)}function du(e,t){e.uniform3iv(this.addr,t)}function fu(e,t){e.uniform4iv(this.addr,t)}function pu(e,t){e.uniform1uiv(this.addr,t)}function mu(e,t){e.uniform2uiv(this.addr,t)}function hu(e,t){e.uniform3uiv(this.addr,t)}function gu(e,t){e.uniform4uiv(this.addr,t)}function _u(e,t,n){let r=this.cache,i=t.length,a=gc(n,i),o;mc(r,a)||(e.uniform1iv(this.addr,a),hc(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ml(rc):nc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ed(e,t,n){let r=this.cache,i=t.length,a=gc(n,i);mc(r,a)||(e.uniform1iv(this.addr,a),hc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oc,a[e])}function td(e,t,n){let r=this.cache,i=t.length,a=gc(n,i),o;mc(r,a)||(e.uniform1iv(this.addr,a),hc(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ml(ic):sc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function nd(e,t,n){let r=this.cache,i=t.length,a=gc(n,i);mc(r,a)||(e.uniform1iv(this.addr,a),hc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ac,a[e])}function rd(e){switch(e){case 5126:return nu;case 35664:return ru;case 35665:return iu;case 35666:return au;case 35674:return ou;case 35675:return su;case 35676:return cu;case 5124:case 35670:return lu;case 35667:case 35671:return uu;case 35668:case 35672:return du;case 35669:case 35673:return fu;case 5125:return pu;case 36294:return mu;case 36295:return hu;case 36296:return gu;case 35678:case 36198:case 36298:case 36306:case 35682:return _u;case 35679:case 36299:case 36307:return ed;case 35680:case 36300:case 36308:case 36293:return td;case 36289:case 36303:case 36311:case 36292:return nd}}var id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tu(t.type)}},ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rd(t.type)}},od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function cd(e,t){e.seq.push(t),e.map[t.id]=t}function ld(e,t,n){let r=e.name,i=r.length;for(sd.lastIndex=0;;){let a=sd.exec(r),o=sd.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cd(n,l===void 0?new id(s,e,t):new ad(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new od(s),cd(n,e)),n=e}}}var ud=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ld(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dd(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fd=37297,pd=0;function md(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var hd=new W;function gd(e){ui._getMatrix(hd,ui.workingColorSpace,e);let t=`mat3( ${hd.elements.map(e=>e.toFixed(4))} )`;switch(ui.getTransfer(e)){case et:return[t,`LinearTransferOETF`];case la:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _d(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+md(e.getShaderSource(t),r)}return i}var ef={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},tf=new G;function nf(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function rf(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function af(e){return e!==``}function of(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cf=/^[ \t]*#include +<([\w\d./]+)>/gm;function lf(e){return e.replace(cf,uf)}function uf(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return lf(n)}var df=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(e){return e.replace(df,pf)}function pf(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mf(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var hf={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gf={302:`ENVMAP_MODE_REFRACTION`},_f={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ep(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hf[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gf[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_f[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(af).join(`
`),p=nf(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(af).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(af).join(`
`)).length>0&&(g+=`
`)):(h=[mf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(af).join(`
`),g=[mf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ef[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=gd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ui.getLuminanceCoefficients(tf),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tf.x.toFixed(4)}, ${tf.y.toFixed(4)}, ${tf.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(af).join(`
`)),o=lf(o),o=of(o,n),o=sf(o,n),s=lf(s),s=of(s,n),s=sf(s,n),o=ff(o),s=ff(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dd(i,i.VERTEX_SHADER,v),x=dd(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_d(i,b,`vertex`),n=_d(i,x,`fragment`);gi(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ud(i,m),w=rf(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,fd)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pd++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tp=0,np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rp(e),t.set(e,n)),n}},rp=class{constructor(e){this.id=tp++,this.code=e,this.usedTimes=0}};function ip(e,t,n,r,i,a){let o=new T,s=new np,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=so[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,F=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,L=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,et=ue&&!!i.clearcoatMap,tt=ue&&!!i.clearcoatNormalMap,nt=ue&&!!i.clearcoatRoughnessMap,rt=de&&!!i.diffuseRoughnessMap,it=me&&!!i.iridescenceMap,at=me&&!!i.iridescenceThicknessMap,ot=he&&!!i.sheenColorMap,st=he&&!!i.sheenRoughnessMap,R=!!i.specularMap,ct=!!i.specularColorMap,lt=!!i.specularIntensityMap,ut=ge&&!!i.transmissionMap,dt=ge&&!!i.thicknessMap,z=!!i.gradientMap,ft=!!i.alphaMap,B=i.alphaTest>0,V=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ui.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?ht.length-1:null,envMapSize:P?ht[0].width:null,aoMap:F,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:L,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:de,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:it,iridescenceThicknessMap:at,sheen:he,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:R,specularColorMap:ct,specularIntensityMap:lt,transmission:ge,transmissionMap:ut,thicknessMap:dt,gradientMap:z,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ft,alphaTest:B,alphaHash:V,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:F&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:L&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(i.sheenRoughnessMap.channel),specularMapUv:R&&p(i.specularMap.channel),specularColorMapUv:ct&&p(i.specularColorMap.channel),specularIntensityMapUv:lt&&p(i.specularIntensityMap.channel),transmissionMapUv:ut&&p(i.transmissionMap.channel),thicknessMapUv:dt&&p(i.thicknessMap.channel),alphaMapUv:ft&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ft),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ui.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&ui.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=so[t];n=oe.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ep(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ap(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function op(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cp(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||op),r.length>1&&r.sort(t||sp),i.length>1&&i.sort(t||sp)}}}function lp(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cp,e.set(t,[i])):n>=r.length?(i=new cp,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function up(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new K};break;case`SpotLight`:n={position:new G,direction:new G,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function dp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fp=0;function pp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mp(e){let t=new up,n=dp(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new b,o=new b;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(pp);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fp++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hp(e){let t=new mp(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gp(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hp(e),t.set(n,[a])):r>=i.length?(a=new hp(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,em=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tm=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],nm=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],rm=new b,im=new G,am=new G;function om(e,t,n){let r=new ta,i=new J,a=new J,o=new q,s=new me,c=new nt,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new B({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:_p,fragmentShader:em}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute(`position`,new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new mr(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new U(i.x,i.y,{format:k,type:ia,minFilter:Y,magFilter:Y,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ci(i.x,i.y,an),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=mn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L}else l.isPointLight?(d.map=new ma(i.x),d.map.depthTexture=new on(i.x,rn)):(d.map=new U(i.x,i.y),d.map.depthTexture=new ci(i.x,i.y,rn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=mn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Y,d.map.depthTexture.magFilter=Y):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),im.setFromMatrixPosition(l.matrixWorld),e.position.copy(im),am.copy(e.position),am.add(tm[t]),e.up.copy(nm[t]),e.lookAt(am),e.updateMatrixWorld(),n.makeTranslation(-im.x,-im.y,-im.z),rm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(rm,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new U(i.x,i.y,{format:k,type:ia}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sm(e,t){let n=new function(){let t=!1,n=new q,r=null,i=new q(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new q().fromArray(ne),P=new q().fromArray(N);function F(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),L(!1),le(1),ae(e.CULL_FACE),ce(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:gi(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:gi(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:gi(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:gi(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function L(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),L(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){gi(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){gi(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){gi(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){gi(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){gi(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){gi(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){gi(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){gi(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){gi(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){gi(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function cm(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):_r(`canvas`)}function v(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?et:ui.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),ee(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),te(e)}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function te(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ne=0;function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let F={[le]:e.REPEAT,[mi]:e.CLAMP_TO_EDGE,[ie]:e.MIRRORED_REPEAT},ae={[L]:e.NEAREST,[ua]:e.NEAREST_MIPMAP_NEAREST,[st]:e.NEAREST_MIPMAP_LINEAR,[Y]:e.LINEAR,[j]:e.LINEAR_MIPMAP_NEAREST,[lt]:e.LINEAR_MIPMAP_LINEAR},I={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ea(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=L,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ua:L),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,I[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=N(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ui.getPrimaries(ui.workingColorSpace),r=o.colorSpace===``?null:ui.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=rt(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);oe(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===tr,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ue(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=er(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=er(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=it(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=it(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ui.getPrimaries(ui.workingColorSpace),r=o.colorSpace===``?null:ui.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=rt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(oe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===tr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=it(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,tt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);nt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=tt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)nt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function tt(e){return Math.min(i.maxSamples,e.samples)}function nt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ui.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):gi(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ne;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&nt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),oe(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function lm(e,t){return{convert:function(n,r=``){let i,a=ui.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var um=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new B({vertexShader:um,fragmentShader:dm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mr(new z(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pm=class extends ni{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new fm,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new J,C=null,w=null,T=new V;T.viewport=new q;let E=new V;E.viewport=new q;let D=[T,E],O=new ae,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ii,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ii,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ii,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?tr:mn,a=_.stencil?en:rn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new U(d.textureWidth,d.textureHeight,{format:tn,type:li,depthTexture:new ci(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new U(f.framebufferWidth,f.framebufferHeight,{format:tn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=N*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,P=new fa;P.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new V,o.layers.enable(n),o.viewport=new q,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new sr,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},mm=new b,hm=new W;hm.set(-1,0,0,0,1,0,0,0,1);function gm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(mm.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hm),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,si(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function _m(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var eh=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),th=null;function nh(){return th===null&&(th=new ei(eh,16,16,k,ia),th.name=`DFG_LUT`,th.minFilter=Y,th.magFilter=Y,th.wrapS=mi,th.wrapT=mi,th.generateMipmaps=!1,th.needsUpdate=!0),th}var rh=class{constructor(e={}){let{canvas:t=un(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=li}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([gt,E,fr]),g=new Set([li,rn,hn,en,it,_]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,C=null,w=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null,j=null,ee=null,M=null;this._outputColorSpace=ot;let te=0,ne=0,N=null,re=-1,P=null,F=new q,ie=new q,ae=null,I=new K(0),oe=0,se=t.width,ce=t.height,L=1,le=null,ue=null,de=new q(0,0,se,ce),fe=new q(0,0,se,ce),pe=!1,me=new ta,he=new sa,ge=!1,_e=!1,et=new b,tt=new G,nt=new q,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function st(){return N===null?L:1}let R=n;function ct(e,n){return t.getContext(e,n)}let ut,dt,z,ft,B,V,pt,mt,ht,_t,tn,nn,an,on,sn,cn,ln,dn,fn,pn,mn,gn,_n;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,nr,!1),t.addEventListener(`webglcontextrestored`,ir,!1),t.addEventListener(`webglcontextcreationerror`,ar,!1),R===null){let t=`webgl2`;if((R=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}er()}catch(e){throw t.removeEventListener(`webglcontextlost`,nr,!1),t.removeEventListener(`webglcontextrestored`,ir,!1),t.removeEventListener(`webglcontextcreationerror`,ar,!1),gi(`WebGLRenderer: `+e.message),e}function er(){ut=new fs(R),ut.init(),mn=new lm(R,ut),dt=new ho(R,ut,e,mn),z=new sm(R,ut),dt.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),j=R.createFramebuffer(),ee=R.createFramebuffer(),M=R.createFramebuffer(),ft=new hs(R),B=new ap,V=new cm(R,ut,z,B,dt,mn,ft),pt=new ds(O),mt=new pa(R),gn=new po(R,mt),ht=new ps(R,mt,ft,gn),_t=new _s(R,ht,mt,gn,ft),dn=new gs(R,dt,V),sn=new go(B),tn=new ip(O,pt,ut,dt,gn,sn),nn=new gm(O,B),an=new lp,on=new gp(ut),ln=new fo(O,pt,z,_t,p,s),cn=new om(O,_t,dt),_n=new _m(R,ft,dt,z),fn=new mo(R,ut,ft),pn=new ms(R,ut,ft),ft.programs=tn.programs,O.capabilities=dt,O.extensions=ut,O.properties=B,O.renderLists=an,O.shadowMap=cn,O.state=z,O.info=ft}m!==1009&&(D=new tc(m,t.width,t.height,o,r,i));let tr=new pm(O,R);this.xr=tr,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){tr.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*L,ce*L).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)gi(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),z.viewport(F.copy(de).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),z.scissor(ie.copy(fe).multiplyScalar(st()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){z.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(ln.getClearColor())},this.setClearColor=function(){ln.setClearColor(...arguments)},this.getClearAlpha=function(){return ln.getClearAlpha()},this.setClearAlpha=function(){ln.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ln.getClearColor(),r=ln.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferuiv(R.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,R.clearBufferiv(R.COLOR,0,y))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nr,!1),t.removeEventListener(`webglcontextrestored`,ir,!1),t.removeEventListener(`webglcontextcreationerror`,ar,!1),D!==null&&D.dispose(),ln.dispose(),an.dispose(),on.dispose(),V.dispose(),B.dispose(),pt.dispose(),_t.dispose(),ht.dispose(),gn.dispose(),_n.dispose(),tn.dispose(),tr.dispose(),tr.removeEventListener(`sessionstart`,ur),tr.removeEventListener(`sessionend`,dr),pr.stop()};function nr(e){e.preventDefault(),ti(`WebGLRenderer: Context Lost.`),k=!0}function ir(){ti(`WebGLRenderer: Context Restored.`),k=!1;let e=ft.autoReset,t=cn.enabled,n=cn.autoUpdate,r=cn.needsUpdate,i=cn.type;er(),ft.autoReset=e,cn.enabled=t,cn.autoUpdate=n,cn.needsUpdate=r,cn.type=i}function ar(e){gi(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function or(e){let t=e.target;t.removeEventListener(`dispose`,or),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){tn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tn.releaseShaderCache(e)})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=oi(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gn.setup(i,r,s,n,c);let h,g=fn;if(c!==null&&(h=mt.get(c),(g=pn).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*st()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*st()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function sr(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),ge===!0&&sn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ni(e,t,r),e.side=0,e.needsUpdate=!0,ni(e,t,r),e.side=2):ni(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),C=on.get(n),C.init(t),T.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),A!==null&&A.updateLights(C.state.lightsArray),_e=this.localClippingEnabled,(ge=sn.init(this.clippingPlanes,_e))===!0&&sn.setGlobalState(this.clippingPlanes,t),A!==null&&cn.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];sr(o,n,t,e),r.add(o)}else sr(i,n,t,e),r.add(i)}}),C=T.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cr=null;function ur(){pr.stop()}function dr(){pr.start()}let pr=new fa;pr.setAnimationLoop(function(e){cr&&cr(e)}),typeof self<`u`&&pr.setContext(self),this.setAnimationLoop=function(e){cr=e,tr.setAnimationLoop(e),e===null?pr.stop():pr.start()},tr.addEventListener(`sessionstart`,ur),tr.addEventListener(`sessionend`,dr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){gi(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;A!==null&&A.renderStart(e,t);let n=tr.enabled===!0&&tr.isPresenting===!0,r=D!==null&&(N===null||n)&&D.begin(O,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tr.enabled===!0&&tr.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(tr.cameraAutoUpdate===!0&&tr.updateCamera(t),t=tr.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,N),C=on.get(e,T.length),C.init(t),C.state.textureUnits=V.getTextureUnits(),T.push(C),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(et,lr,t.reversedDepth),_e=this.localClippingEnabled,ge=sn.init(this.clippingPlanes,_e),S=an.get(e,w.length),S.init(),w.push(S),this.info.render.frame++,tr.enabled===!0&&tr.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&mr(e,t,-1/0,O.sortObjects)}mr(e,t,0,O.sortObjects),S.finish(),A!==null&&A.updateLights(C.state.lightsArray),O.sortObjects===!0&&S.sort(le,ue),(at=tr.enabled===!1||tr.isPresenting===!1||tr.hasDepthSensing()===!1)&&ln.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&sn.beginShadows();let i=C.state.shadowsArray;if(cn.render(i,e,t),ge===!0&&sn.endShadows(),(r&&D.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gr(n,r,e,i[t]);at&&ln.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hr(S,e,n,n.viewport)}}else r.length>0&&gr(n,r,e,t),at&&ln.render(e),hr(S,e,t)}N!==null&&ne===0&&(V.updateMultisampleRenderTarget(N),V.updateRenderTargetMipmap(N)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),gn.resetDefaultState(),re=-1,P=null,T.pop(),T.length>0?(C=T[T.length-1],V.setTextureUnits(C.state.textureUnits),ge===!0&&sn.setGlobalState(O.clippingPlanes,C.state.camera)):C=null,w.pop(),S=w.length>0?w[w.length-1]:null,A!==null&&A.renderEnd()};function mr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=_t.update(e),a=e.material;a.visible&&S.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,nt.z,s,t)}}else a.visible&&S.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mr(i[e],t,n,r)}function hr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),ge===!0&&sn.setGlobalState(O.clippingPlanes,n),r&&z.viewport(F.copy(r)),i.length>0&&W(i,t,n),a.length>0&&W(a,t,n),o.length>0&&W(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function gr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new U(1,1,{generateMipmaps:!0,type:e?ia:li,minFilter:lt,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ui.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(I),(oe=O.getClearAlpha())<1&&O.setClearColor(0xffffff,.5),O.clear(),at&&ln.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),ge===!0&&sn.setGlobalState(O.clippingPlanes,r),W(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_r(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}O.setRenderTarget(s,c,l),O.setClearColor(I,oe),d!==void 0&&(r.viewport=d),O.toneMapping=u}function W(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_r(o,t,n,s,l,c)}}function _r(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function ei(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ni(e,t,n){t.isScene!==!0&&(t=rt);let r=B.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=tn.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=tn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,or),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ai(e,s),d}else s.uniforms=tn.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,O),d=tn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=sn.uniform),ai(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ei(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ri(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ni(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ii(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ud.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ai(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function oi(e,t,n,r,i){t.isScene!==!0&&(t=rt),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?O.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ui.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=C.state.lights;if(ge===!0&&(_e===!0||e!==P)){let t=e===P&&r.id===re;sn.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==sn.numPlanes||v.numIntersection!==sn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ei(C.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let w=v.currentProgram;(b===!0||S===!0)&&(w=S===!0?ri(r,t,i,s,h):ni(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,w,v));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==re&&(re=r.id,E=!0),T||P!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(R,`projectionMatrix`,e.projectionMatrix),k.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(R,tt.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&k.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(R,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&k.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&k.setValue(R,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&k.setValue(R,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){k.setOptional(R,i,`bindMatrix`),k.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(k.setOptional(R,i,`batchingTexture`),k.setValue(R,`batchingTexture`,i._matricesTexture,V),k.setOptional(R,i,`batchingIdTexture`),k.setValue(R,`batchingIdTexture`,i._indirectTexture,V),k.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&dn.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=nh()),E){if(k.setValue(R,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&si(j,D),a&&r.fog===!0&&nn.refreshFogUniforms(j,a),nn.refreshMaterialUniforms(j,r,L,ce,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}ud.upload(R,ii(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ud.upload(R,ii(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(R,`center`,i.center),k.setValue(R,`modelViewMatrix`,i.modelViewMatrix),k.setValue(R,`normalMatrix`,i.normalMatrix),k.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_n.update(n,w),_n.bind(n,w)}}return w}function si(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,te=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,z.viewport(F),z.scissor(ie),z.setScissorTest(ae),re=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else F.copy(de).multiplyScalar(L).round(),ie.copy(fe).multiplyScalar(L).round(),ae=pe;if(n!==0&&(r=j),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(F),z.scissor(ie),z.setScissorTest(ae),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}re=-1};function ci(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){gi(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=ci(o);if(u.__formatReadable===!1){gi(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){gi(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,mn.convert(c),mn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=ci(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,mn.convert(u),mn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await rr(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mn.convert(t.format),_=mn.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ee),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){te=0,ne=0,N=null,z.reset(),gn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ui._getDrawingBufferColorSpace(e),t.unpackColorSpace=ui._getUnpackColorSpace()}},ih=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,ah=`uniform vec2 uSchritt;
vec3 klein(sampler2D t) { vec3 s = vec3(0.0); for (int i = 0; i < 4; i++) s += min(textureLod(t, vUv + (vec2(float(i & 1), float(i >> 1)) - 0.5) * 2.0 * uSchritt, 0.0).rgb, vec3(4.0)); return s * 0.25; }`,oh=`uniform sampler2D uAnfang; uniform float uAnteil;`;function sh(){return new B({depthTest:!1,depthWrite:!1,uniforms:{uBild:{value:null},uSchritt:{value:new J}},vertexShader:ih,fragmentShader:`varying vec2 vUv; uniform sampler2D uBild; ${ah} void main() { gl_FragColor = vec4(klein(uBild), 1.0); }`})}function ch(){return new B({depthTest:!1,depthWrite:!1,uniforms:{uAnfang:{value:null},uAnteil:{value:1},uFein:{value:null},uVorbild:{value:null},uMarken:{value:null},uSchritt:{value:new J}},vertexShader:ih,fragmentShader:`varying vec2 vUv; uniform sampler2D uFein, uVorbild, uMarken; ${oh} ${ah}
void main() { vec4 m = texelFetch(uMarken, ivec2(gl_FragCoord.xy), 0); gl_FragColor = vec4(clamp((mix(klein(uAnfang), klein(uFein), uAnteil) + 0.02) / (texelFetch(uVorbild, ivec2(gl_FragCoord.xy), 0).rgb + 0.02) * m.rgb, 0.35, 2.8), m.a); }`})}function lh(){return new B({depthTest:!1,depthWrite:!1,uniforms:{uAnfang:{value:null},uAnteil:{value:1},uBild:{value:null}},vertexShader:ih,fragmentShader:`varying vec2 vUv; uniform sampler2D uBild; ${oh} void main() { gl_FragColor = mix(texture2D(uAnfang, vUv), texture2D(uBild, vUv), uAnteil); }`})}function uh(){return new B({depthTest:!1,depthWrite:!1,uniforms:{uAnfang:{value:null},uAnteil:{value:1},uBild:{value:null},uSchritt:{value:new J}},vertexShader:ih,fragmentShader:`
varying vec2 vUv; uniform sampler2D uBild; uniform vec2 uSchritt; ${oh}
void main() {
  vec4 s = vec4(0.0);
  for (int i = 0; i < 4; i++) { vec2 o = vUv + (vec2(float(i & 1), float(i >> 1)) - 0.5) * 2.0 * uSchritt; vec4 c = mix(textureLod(uAnfang, o, 0.0), textureLod(uBild, o, 0.0), uAnteil); s += vec4(min(c.rgb, vec3(10.0)), c.a); }
  gl_FragColor = s * 0.25;
}`})}function dh(){return new B({depthTest:!1,depthWrite:!1,uniforms:{uFertig:{value:null},uZeit:{value:0},uAbend:{value:0},uPunkt:{value:.001},uAusSicht:{value:new b},uAuge:{value:new G},uRaumkreis:{value:new q}},vertexShader:ih,fragmentShader:`
varying vec2 vUv;
uniform sampler2D uFertig; uniform float uZeit, uAbend, uPunkt; uniform mat4 uAusSicht; uniform vec3 uAuge; uniform vec4 uRaumkreis;
const float VOLL = 6.2831853;
vec3 wurf(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
vec3 schneien(vec3 bild, float scheibe) {
  vec4 h = uAusSicht * vec4(vUv * 2.0 - 1.0, 1.0, 1.0); vec3 d = normalize(h.xyz / h.w - uAuge);
  vec2 e = uAuge.xz - uRaumkreis.xy; float aa = max(dot(d.xz, d.xz), 1e-4); float eb = dot(e, d.xz);
  for (int i = 5; i >= 0; i--) { // hinten anfangen
    float k = float(i); float r = uRaumkreis.z + 0.4 + k * k * 0.8; float t = (sqrt(max(0.0, eb * eb - aa * (dot(e, e) - r * r))) - eb) / aa;
    vec3 p = vec3(e.x, uAuge.y, e.y) + d * t; float feld = 0.23 + 0.075 * k; float n = floor(VOLL * r / feld);
    // Wind in Metern: ein ruhiger Zug, darüber zwei langsame Böen. wehen ist seine Geschwindigkeit
    vec2 boe = uZeit * vec2(0.23, 0.71) + k * vec2(0.6, 1.7); float wind = 0.13 * uZeit + 0.55 * sin(boe.x) + 0.15 * sin(boe.y); float wehen = 0.13 + 0.1265 * cos(boe.x) + 0.1065 * cos(boe.y);
    float x = (atan(p.z, p.x) / VOLL + 0.5) * n + wind / feld; float spalte = mod(floor(x), n);
    vec3 v = wurf(vec3(spalte, k * 17.0 + 3.0, 7.0)); float tempo = (0.86 + 0.07 * k) * (0.72 + 0.56 * v.x); // Meter je Sekunde
    float y = (p.y + uZeit * tempo) / feld + v.y * 61.0; float zeile = floor(y);
    vec3 w = wurf(vec3(spalte, zeile, k * 17.0 + 3.0)); if (w.z > 0.86) continue;
    float gross = (0.0115 + 0.0165 * w.z * w.z) * (1.0 + 0.13 * k); float rand = max(gross, 0.62 * uPunkt * t); // kleiner als ein Bildpunkt: dafür blasser
    float phase = uZeit * (0.9 + 1.5 * v.z) + VOLL * w.y; vec2 taumeln = vec2(0.13 * sin(phase), 0.04 * sin(2.0 * phase + VOLL * w.x));
    vec2 o = (vec2(fract(x), fract(y)) - 0.31 - 0.38 * w.xy - taumeln) * feld;
    // Belichtet wird wie mit einer Kamera etwa ein Hundertstel lang. In der Zeit zieht die Flocke einen kurzen Strich, und das Fallen wirkt flüssig
    vec2 strich = vec2(wehen, tempo) * (0.0045 + 0.0008 * k); o -= strich * clamp(dot(o, strich) / dot(strich, strich), -1.0, 1.0);
    float a = (1.0 - smoothstep(0.1, 1.0, length(o) / rand)) * min(1.0, gross * gross / (rand * rand)) * (0.92 - 0.07 * k);
    vec3 weiss = mix(vec3(0.975, 0.985, 1.0), mix(vec3(0.86, 0.83, 0.78), vec3(0.42, 0.45, 0.58), k / 5.0), uAbend); // abends trifft das Licht aus dem Raum nur die vordersten
    bild = mix(bild, weiss, a * scheibe);
  }
  return bild;
}
void main() {
  vec4 b = texelFetch(uFertig, ivec2(gl_FragCoord.xy), 0);
  gl_FragColor = vec4(b.a > 0.004 ? schneien(b.rgb, b.a) : b.rgb, 1.0);
}`})}function fh(){return new B({depthTest:!1,depthWrite:!1,uniforms:{uAnfang:{value:null},uAnteil:{value:1},uBild:{value:null},uSchein:{value:null},uScheinMass:{value:new J(1,1)},uMaske:{value:null},uMass:{value:new J(1,1)},uRahmenbreite:{value:0},uAkzent:{value:new K(`#2f8f68`).convertLinearToSRGB()},uGrundton:{value:new G(.925,.935,.915)},uKorn:{value:0},uBelichtung:{value:new G(1.04,1,.935)},uAngleich:{value:new G(1,1,1)},uKontrast:{value:1.2},uSchwarz:{value:.05},uSaettigung:{value:1.2},uScheiben:{value:0}},vertexShader:ih,fragmentShader:`
varying vec2 vUv;
uniform sampler2D uBild, uSchein, uMaske; ${oh} uniform vec2 uScheinMass, uMass; uniform float uRahmenbreite, uKorn, uKontrast, uSchwarz, uSaettigung, uScheiben; uniform vec3 uAkzent, uGrundton, uBelichtung, uAngleich;
vec4 glatt(sampler2D t, vec2 uv, float lod, vec2 mass) { // B-Spline, damit die groben Stufen nicht zu sehen sind
  vec2 m = max(floor(mass / exp2(lod)), vec2(1.0)); vec2 p = uv * m - 0.5; vec2 i = floor(p); vec2 f = p - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0; vec2 w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0; vec2 w3 = f * f * f / 6.0; vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 g0 = w0 + w1; vec2 g1 = w2 + w3; vec2 a = (i - 0.5 + w1 / g0) / m; vec2 b = (i + 1.5 + w3 / g1) / m;
  return g0.y * (g0.x * textureLod(t, a, lod) + g1.x * textureLod(t, vec2(b.x, a.y), lod)) + g1.y * (g0.x * textureLod(t, vec2(a.x, b.y), lod) + g1.x * textureLod(t, b, lod));
}
vec3 agx(vec3 c) {
  const mat3 ein = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const mat3 aus = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  vec3 x = ein * max(c, vec3(0.0));
  x = clamp((log2(max(x, vec3(1e-10))) + 12.47393) / 16.500, 0.0, 1.0);
  vec3 x2 = x * x; vec3 x4 = x2 * x2;
  x = 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
  // AgX lässt Schwarz grau stehen. Fotos aus dem Handy haben echtes Schwarz und mehr Kraft in der Mitte
  x = max(x - uSchwarz, vec3(0.0)) / (1.0 - uSchwarz);
  x = 0.46 * pow(x / 0.46, vec3(uKontrast));
  float g = dot(x, vec3(0.2126, 0.7152, 0.0722));
  x = g + (x - g) * uSaettigung;
  return clamp(aus * x, 0.0, 1.0);
}
float korn(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uKorn) * 43758.5453); }
void main() {
  vec4 b = mix(texture(uAnfang, vUv), texture(uBild, vUv), uAnteil);
  float da = min(b.a, 1.0); vec3 c = b.rgb / max(da, 1e-3); // über 1 zählt, wie viel davon Scheibe ist
  // Streulicht im Objektiv
  vec3 s = vec3(0.0); float w = 0.0;
  for (int i = 0; i < 5; i++) { float g = 1.0 / (1.0 + float(i) * 0.55); vec4 q = glatt(uSchein, vUv, float(i) + 1.0, uScheinMass); s += g * q.rgb; w += g; }
  c = mix(c, s / w, 0.03);
  vec2 v = (vUv - 0.5) * vec2(1.0, uMass.y / uMass.x);
  c *= 1.0 - 0.22 * dot(v, v);
  vec3 bild = agx(c * uBelichtung * uAngleich);
  bild = mix(uGrundton * (1.0 - 0.05 * (1.0 - vUv.y)), bild, da);
  float scheibe = clamp(b.a - 1.0, 0.0, 1.0);
  if (uRahmenbreite > 0.0) {
    float m = texture(uMaske, vUv).r; float rand = 0.0; float weich = 0.0;
    for (int i = 0; i < 12; i++) { float a = float(i) * 0.5235988; vec2 d = vec2(cos(a), sin(a)) / uMass; rand = max(rand, texture(uMaske, vUv + d * uRahmenbreite).r); weich = max(weich, texture(uMaske, vUv + d * uRahmenbreite * 1.9).r); }
    bild = mix(bild, vec3(1.0), 0.75 * clamp(weich - m, 0.0, 1.0));
    bild = mix(bild, uAkzent, clamp(rand - m, 0.0, 1.0));
    scheibe *= 1.0 - clamp(max(rand, weich) - m, 0.0, 1.0); // vor dem Rahmen fällt nichts
  }
  bild += (korn(gl_FragCoord.xy) + korn(gl_FragCoord.xy + 91.7) - 1.0) * (0.9 / 255.0 + 0.0065 * (1.0 - abs(bild - 0.45)));
  gl_FragColor = vec4(bild, uScheiben > 0.5 ? scheibe : 1.0);
}`})}var ph=[4,3],mh=9,hh=`
float h(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float n(vec3 p) { vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p) { float s = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }`,gh=`
uniform float uAbend, uSchnee, uHuegel; uniform vec3 uSonne;
vec3 himmel(vec3 d) {
  float y = max(d.y, 0.0);
  vec3 q = vec3(d.x, d.z, 0.0) / (y + 0.2);
  float w = fbm(q * 1.05 + 3.0); float fein = fbm(q * 3.2 + 11.0);
  float wolke = smoothstep(0.55 - 0.2 * uSchnee, 0.8, w * 0.8 + fein * 0.26);
  if (uAbend > 0.5) {
    vec3 c = mix(vec3(1.0, 0.66, 0.46), vec3(0.62, 0.58, 0.72), smoothstep(0.0, 0.11, y)); c = mix(c, vec3(0.2, 0.33, 0.72), smoothstep(0.06, 0.55, y));
    float dort = max(0.0, dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(uSonne.x, 0.0, uSonne.z))));
    c *= 0.62 + 0.45 * dort * dort * (1.0 - smoothstep(0.0, 0.4, y));
    return mix(c, mix(vec3(0.95, 0.5, 0.4), vec3(0.3, 0.33, 0.5), smoothstep(0.02, 0.35, y)) * 0.8, wolke * 0.6);
  }
  vec3 c = mix(vec3(0.74, 0.88, 1.02), vec3(0.2, 0.42, 0.9), smoothstep(-0.02, 0.62, y));
  c = mix(c, vec3(0.86, 0.91, 0.99), uSchnee * 0.55);
  float schein = pow(max(0.0, dot(d, uSonne)), 6.0);
  c += vec3(0.22, 0.17, 0.1) * schein;
  return mix(c, vec3(1.12, 1.1, 1.07) * (0.8 + 0.3 * fein + 0.12 * schein), wolke * (0.82 - 0.3 * (1.0 - smoothstep(0.0, 0.12, y))));
}
float strecke(vec2 p, vec2 a, vec2 b) { vec2 q = b - a; return length(p - a - q * clamp(dot(p - a, q) / dot(q, q), 0.0, 1.0)); }
/** Himmel mit Höhenzügen am Horizont */
vec3 ferne(vec3 d) {
  vec3 c = himmel(d); if (uHuegel < 0.5) return c;
  float el = degrees(asin(clamp(d.y, -1.0, 1.0))); vec3 r = vec3(normalize(d.xz), 0.0);
  vec3 dunst = himmel(normalize(vec3(d.x, 0.03, d.z)));
  float hell = mix(1.0, 0.2, uAbend);
  float hinten = 0.75 + 1.7 * fbm(r * 2.6 + 5.0); float vorn = 0.05 + 1.5 * fbm(r * 5.5 + 21.0) + 0.12 * fbm(r * 90.0);
  float weich = fwidth(el) + 0.02;
  c = mix(c, mix(dunst, mix(vec3(0.2, 0.32, 0.42), vec3(0.7, 0.76, 0.84), uSchnee) * hell, 0.5), 1.0 - smoothstep(hinten - weich, hinten + weich, el));
  if (el < 5.0 && el > -0.5) for (int i = 0; i < 7; i++) { // Windräder auf der Hochfläche
    float k = float(i); float az = -2.55 + k * 0.115 + 0.05 * h(vec3(k, 3.0, 1.0)) + (i > 3 ? 1.75 : 0.0);
    vec2 p = vec2(degrees(mod(atan(d.z, d.x) - az + 3.14159265, 6.2831853) - 3.14159265), el); if (abs(p.x) > 1.2) continue;
    float g = 0.75 + 0.4 * h(vec3(k, 8.0, 4.0)); vec2 nabe = vec2(0.0, 1.35 + 0.9 * g); float s = strecke(p, vec2(0.0, 0.8), nabe) - 0.018;
    for (int f = 0; f < 3; f++) { float a = k * 1.7 + float(f) * 2.0944; s = min(s, strecke(p, nabe, nabe + 0.72 * g * vec2(sin(a), cos(a))) - 0.013); }
    c = mix(c, mix(dunst, vec3(0.8) * mix(1.0, 0.35, uAbend), 0.55), 1.0 - smoothstep(0.0, weich, s));
  }
  vec3 wald = mix(vec3(0.1, 0.17, 0.12), vec3(0.42, 0.46, 0.5), uSchnee) * (0.75 + 0.5 * fbm(vec3(r.xy * 60.0, el * 3.0)));
  return mix(c, mix(dunst, wald * hell, 0.62), 1.0 - smoothstep(vorn - weich, vorn + weich, el));
}`,_h=`uniform vec4 uRand; uniform mat3 uDreh;`;function eg(e){return new B({glslVersion:ln,uniforms:e,depthTest:!1,depthWrite:!1,side:2,vertexShader:`out vec2 vOrt; void main() { vOrt = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 1.0, 1.0); }`,fragmentShader:`in vec2 vOrt; layout(location = 0) out vec4 aus; ${_h}
${hh}
${gh}
void main() { vec3 d = normalize(uDreh * vec3(mix(uRand.xz, uRand.yw, vOrt), -1.0)); aus = vec4(ferne(d), 1.0); }`})}function tg(e){return new B({glslVersion:ln,uniforms:e,side:2,vertexShader:`in vec4 aFarbe; in vec4 aMass; out vec3 vOrt; out vec3 vN; out vec3 vFarbe; out vec2 vMass; flat out vec3 vWas;
void main() { vOrt = position; vN = normal; vFarbe = aFarbe.rgb; vMass = aMass.xy; vWas = vec3(aFarbe.w, aMass.z, aMass.w); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`precision highp sampler2DShadow;
in vec3 vOrt; in vec3 vN; in vec3 vFarbe; in vec2 vMass; flat in vec3 vWas; layout(location = 0) out vec4 aus;
uniform sampler2DShadow uSonnenkarte, uProben; uniform mat4 uSonnenlage; uniform mat4 uProbenlage[12]; uniform vec3 uRichtung[12];
uniform vec3 uLampen[${mh}]; uniform int uLampenzahl; uniform float uDunst;
${hh}
${gh}
/** 1 im Streifen von a bis b, mit weichem Rand von einem Bildpunkt */
float band(float x, float a, float b, float w) { return clamp((x - a) / w + 0.5, 0.0, 1.0) * clamp((b - x) / w + 0.5, 0.0, 1.0); }
float band(float x, float a, float b) { return band(x, a, b, fwidth(x) + 1e-5); } // nur für Größen ohne Sprung, nicht nach fract()
/** Linien im Abstand 1, breit ist der Anteil der Linie. Wird aus der Ferne zum Mittelwert statt zu flimmern */
float linien(float x, float breit) { float w = max(fwidth(x), 1e-5); float f = abs(fract(x - 0.5) - 0.5); float l = 1.0 - clamp((f - breit * 0.5) / w + 0.5, 0.0, 1.0); return mix(l, breit, smoothstep(0.35, 0.8, w)); }
float zufall(vec2 p) { return h(vec3(p, 3.7)); }
float sonne(vec3 p) {
  vec3 q = (uSonnenlage * vec4(p, 1.0)).xyz; if (any(lessThan(q, vec3(0.002))) || any(greaterThan(q, vec3(0.998)))) return 1.0;
  float s = 0.0; for (int i = 0; i < 4; i++) s += 0.25 * texture(uSonnenkarte, vec3(q.xy + (vec2(float(i & 1), float(i >> 1)) - 0.5) * 0.0005, q.z)); return s;
}
float frei(vec3 p, vec3 n) {
  float s = 0.0; float g = 0.0;
  for (int i = 0; i < 12; i++) {
    float w = max(0.0, dot(n, uRichtung[i])); if (w <= 0.0) continue; g += w;
    vec3 q = (uProbenlage[i] * vec4(p, 1.0)).xyz; if (any(lessThan(q, vec3(0.004))) || any(greaterThan(q, vec3(0.996)))) { s += w; continue; }
    vec2 feld = vec2(float(i % ${ph[0]}), float(i / ${ph[0]})); s += w * texture(uProben, vec3((q.xy + feld) / vec2(${ph[0]}.0, ${ph[1]}.0), q.z));
  }
  return g > 0.0 ? s / g : 0.6;
}
void main() {
  int art = int(vWas.x + 0.5); float zuf = vWas.y; vec3 v = normalize(vOrt); float weit = length(vOrt);
  vec3 N = normalize(vN); if (art != 6 && dot(N, v) > 0.0) N = -N;
  vec3 c = vFarbe; vec3 leuchten = vec3(0.0); float spiegel = 0.0; vec3 Ns = N; float schneefest = 1.0; vec2 m = vMass;
  float flecken = fbm(vOrt * vec3(0.35, 0.5, 0.35)); float korn = fbm(vOrt * 3.1);
  if (art == 0) c *= 0.86 + 0.28 * flecken;
  else if (art == 1) { // Fensterbänder, ein Stock ist 3,6 m hoch, ein Feld 1,25 m breit
    vec2 g = vec2(m.x / 1.25, m.y / 3.6); vec2 z = floor(g); float y = fract(g.y) * 3.6; float wy = fwidth(m.y) + 1e-5;
    float rand = band(m.x, 0.5, vWas.z - 0.5);
    float glas = band(y, 1.02, 2.92, wy) * rand;
    float rahmen = max(linien(g.x, 0.085), max(band(y, 1.0, 1.09, wy), max(band(y, 2.2, 2.27, wy), band(y, 2.85, 2.93, wy))));
    c *= (0.84 + 0.3 * flecken) * (1.0 - 0.18 * smoothstep(0.55, 0.8, fbm(vec3(m.x * 1.7, m.y * 0.13, zuf * 9.0)))); c = mix(c, c * 0.62, band(y, 2.98, 3.1, wy)); c *= 1.0 - 0.25 * linien(m.x / 2.5, 0.012);
    float gruppe = zufall(vec2(floor(z.x / 3.0) + zuf * 91.0, z.y)); float einzeln = zufall(z + zuf * 37.0);
    float rollo = gruppe < 0.5 ? step(0.55, einzeln) * einzeln * 1.2 : 0.55 + 1.35 * fract(einzeln * 0.35 + gruppe * 5.0);
    float zu = glas * band(y, 2.92 - rollo, 2.95, wy);
    vec3 innen = vec3(0.035, 0.04, 0.045) + 0.05 * zufall(z * 3.1 + 5.0);
    float licht = step(0.52, zufall(vec2(floor(z.x / 4.0) * 1.7 + zuf * 13.0, z.y + 9.0)));
    vec3 lampe = mix(vec3(1.5, 1.12, 0.66), vec3(1.25, 1.2, 1.05), step(0.5, zufall(vec2(floor(z.x / 4.0), z.y * 3.0 + zuf)))) * (0.65 + 0.7 * einzeln);
    vec3 lamellen = vec3(0.7, 0.69, 0.65) * (0.9 + 0.1 * linien(y * 12.0, 0.4));
    c = mix(c, mix(innen, lamellen, zu), glas); c = mix(c, vec3(0.13, 0.12, 0.11), glas * rahmen);
    leuchten = uAbend * licht * glas * (1.0 - rahmen) * lampe * mix(1.0, 0.45, zu) * (0.75 + 0.35 * smoothstep(1.0, 2.9, y));
    spiegel = glas * (1.0 - rahmen) * mix(1.0, 0.35, zu); Ns = normalize(N + 0.025 * (vec3(einzeln, zufall(z + 7.0), zufall(z + 11.0)) - 0.5));
  } else if (art == 2) { // Schieferplatten mit schmalen Fenstern
    vec2 g = vec2(m.x / 0.62, m.y / 2.4); c *= 0.65 + 0.9 * zufall(floor(g) + zuf * 50.0); c *= 1.0 - 0.6 * linien(g.x, 0.09); c *= 1.0 - 0.45 * linien(g.y, 0.02); c += 0.012 * korn; spiegel = 0.22;
    if (zuf > 0.62) { float mitte = vWas.z * 0.5; float f = band(m.x, mitte - 0.55, mitte + 0.55) * band(fract(m.y / 3.6) * 3.6, 0.5, 3.1, fwidth(m.y) + 1e-5); c = mix(c, vec3(0.04, 0.045, 0.05), f); c = mix(c, vec3(0.3), f * linien((m.x - mitte) / 0.55, 0.09)); spiegel = mix(spiegel, 1.0, f); leuchten = uAbend * f * vec3(1.1, 0.95, 0.7) * 0.8; }
  } else if (art == 3) { // Kies mit Moos und Fetthenne
    float moos = smoothstep(0.42, 0.66, fbm(vOrt * vec3(0.16, 0.0, 0.16) + 3.0) * 0.7 + korn * 0.35); c *= 0.6 + 0.85 * fbm(vOrt * 7.0); c = mix(c, mix(vec3(0.24, 0.085, 0.035), vec3(0.14, 0.15, 0.045), smoothstep(0.4, 0.62, flecken)) * (0.7 + 0.6 * korn), moos * 0.8);
  } else if (art == 4) { // Solarmodule 1,1 mal 1,9
    vec2 g = vec2(m.x / 1.1, m.y / 2.05); vec2 z = floor(g); c = mix(vec3(0.02, 0.045, 0.13), vec3(0.09, 0.17, 0.36), zufall(z + zuf * 40.0) * 0.55 + 0.6 * fbm(vec3(m * 4.0, zuf)) - 0.1);
    float zelle = max(linien(m.x / 0.183, 0.06), linien(m.y / 0.171, 0.06)); c = mix(c, vec3(0.3, 0.36, 0.44), zelle * 0.4); c = mix(c, vec3(0.62, 0.64, 0.66), max(linien(g.x, 0.05), linien(g.y, 0.035))); spiegel = 0.75; schneefest = 0.35;
  } else if (art == 5) { c *= (0.7 + 0.6 * korn) * (0.88 + 0.24 * zufall(floor(vec2(m.x / 0.25, m.y / 0.075)))); c = mix(c, vec3(0.42, 0.33, 0.27), 0.5 * linien(m.y / 0.075, 0.16)); }
  else if (art == 6) { c *= (0.75 + 0.5 * zuf) * (0.35 + 1.35 * smoothstep(0.25, 0.75, n(vOrt * 2.3) * 0.55 + n(vOrt * 5.9) * 0.45)); schneefest = 0.55; } // Blattwerk
  else if (art == 7) { // Wiese, weiter draußen Felder
    float g = fbm(vec3(vOrt.xz * 0.6, 1.0)); c = mix(c * 0.62, c * 1.45, g) * (0.75 + 0.5 * fbm(vec3(vOrt.xz * 0.045, 4.0))); vec2 feld = floor(mat2(0.93, 0.37, -0.37, 0.93) * vOrt.xz / vec2(130.0, 85.0)); float f = zufall(feld);
    c = mix(c, f < 0.4 ? vec3(0.3, 0.25, 0.12) : f < 0.7 ? vec3(0.13, 0.19, 0.05) : vec3(0.2, 0.15, 0.1), smoothstep(230.0, 420.0, weit) * 0.75);
  } else if (art == 8) { c *= (0.72 + 0.5 * zufall(floor(vec2(m.x / 0.3 + 0.5 * mod(floor(m.y / 0.34), 2.0), m.y / 0.34)) + zuf * 20.0)) * (0.82 + 0.36 * flecken); c *= 1.0 - 0.5 * linien(m.y / 0.34, 0.2); c *= 1.0 - 0.22 * linien(m.x / 0.3, 0.2); }
  else if (art == 9) { // Wohnhaus
    float hoch = 2.75; vec2 g = vec2((m.x - 0.5 * mod(vWas.z, 2.3)) / 2.3, m.y / hoch); vec2 z = floor(g); vec2 f = vec2(fract(g.x) * 2.3, fract(g.y) * hoch); vec2 w = fwidth(m) + 1e-5; float drin = step(0.0, g.x) * step(g.x, floor(vWas.z / 2.3)) * step(0.02, m.y);
    float aussen = band(f.x, 0.58, 1.72, w.x) * band(f.y, 0.85, 2.3, w.y) * drin; float glas = band(f.x, 0.67, 1.63, w.x) * band(f.y, 0.94, 2.21, w.y) * drin; c *= 0.86 + 0.28 * flecken; float an = step(0.6, zufall(z + zuf * 70.0));
    c = mix(c, vec3(0.7), aussen); c = mix(c, vec3(0.045, 0.05, 0.055) + 0.1 * zufall(z + zuf * 11.0), glas); c = mix(c, vec3(0.7), glas * band(f.x, 1.12, 1.18, w.x)); spiegel = glas * 0.8; leuchten = uAbend * an * glas * vec3(1.45, 0.92, 0.42);
  } else if (art == 10) { c *= 0.86 + 0.24 * flecken; c *= 1.0 - 0.38 * linien(m.x / 0.55, 0.09); spiegel = 0.3; }
  else if (art == 11) { c *= 0.72 + 0.4 * fbm(vec3(vOrt.xz * 0.8, 2.0)) + 0.16 * korn; c *= 1.0 - 0.14 * max(linien(m.x / 1.2, 0.03), linien(m.y / 1.2, 0.03)); }
  else if (art == 12) { float r = max(linien(m.x / 1.3, 0.07), linien(m.y / 1.45, 0.06)); c = mix(c * 0.45, vec3(0.62), r); spiegel = 1.0 - r; leuchten = uAbend * (1.0 - r) * vec3(1.3, 1.02, 0.66) * 0.9; }
  else if (art == 13) { // Meer
    float nah = exp(-weit / 260.0); vec2 q = vOrt.xz; float w1 = fbm(vec3(q.x * 0.05, q.y * 0.16, 0.0)); float w2 = fbm(vec3(q.x * 0.35, q.y * 0.9, 3.0)); float w3 = fbm(vec3(q * 2.1, 5.0));
    Ns = normalize(vec3((w2 - 0.5) * 0.35 * nah + (w3 - 0.5) * 0.3 * nah, 1.0, (w1 - 0.5) * 0.3 + (w2 - 0.5) * 0.75 * (0.25 + nah) + (w3 - 0.5) * 0.5 * nah)); float kante = -47.0 - 9.0 * sin(q.x * 0.021 + 1.0) - 4.0 * sin(q.x * 0.067); float d = kante - q.y;
    c = mix(vec3(0.17, 0.36, 0.33), c, smoothstep(0.0, 46.0, d)); float welle = d + 3.0 * w1 + 1.4 * w2; float schaum = 0.0;
    for (int i = 0; i < 4; i++) { float o = float(i) * 8.5 + 0.6 + 3.0 * n(vec3(q.x * 0.03, float(i), 2.0)); schaum = max(schaum, (1.0 - smoothstep(o + 0.3, o + 2.6 - 0.4 * float(i), welle)) * smoothstep(o - 0.5, o, welle) * smoothstep(0.3 + 0.07 * float(i), 0.62, w3 + 0.35 * w2) * (1.0 - 0.15 * float(i))); }
    if (uHuegel > 0.5) { schaum = 0.0; c = vFarbe; Ns = normalize(vec3((w2 - 0.5) * 0.05, 1.0, (w3 - 0.5) * 0.06)); } // Teich statt Meer
    c = mix(c, vec3(0.8), schaum); spiegel = 1.0 - schaum; schneefest = 0.0;
  } else if (art == 14) { leuchten = mix(vec3(0.0), vec3(7.0, 4.6, 2.2), uAbend); c = vec3(0.7); }
  else if (art == 15) { N = normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.65)); float kante = -47.0 - 9.0 * sin(vOrt.x * 0.021 + 1.0) - 4.0 * sin(vOrt.x * 0.067); c *= 0.8 + 0.4 * fbm(vec3(vOrt.xz * 1.3, 2.0)) - 0.16 * smoothstep(0.5, 0.75, fbm(vec3(vOrt.xz * 4.0, 7.0))); c = mix(c * 0.5, c, smoothstep(kante - 1.0, kante + 6.0, vOrt.z + 2.5 * flecken)); schneefest = 0.0; }
  else if (art == 16) { // Kirchturm: Quader und Reihen kleiner Rundbogenfenster
    c *= (0.78 + 0.4 * flecken) * (0.86 + 0.26 * zufall(floor(vec2(m.x / 1.1 + 0.5 * mod(floor(m.y / 0.55), 2.0), m.y / 0.55)))); vec2 g = vec2((m.x - vWas.z * 0.5) / 2.7 + 0.5, m.y / 8.0); vec2 f = vec2((fract(g.x) - 0.5) * 2.7, fract(g.y) * 8.0 - 2.6);
    float da = step(9.0, m.y) * step(abs((m.x - vWas.z * 0.5) / 2.7), 2.5) * step(4.0, vWas.z); float bogen = (f.y > 2.2 ? length(vec2(f.x, f.y - 2.2)) : f.y < 0.0 ? 9.0 : abs(f.x)); float w = fwidth(m.x) + 1e-4;
    c = mix(c, vec3(0.62, 0.56, 0.45), da * (1.0 - smoothstep(0.86 - w, 0.86 + w, bogen))); float loch = da * (1.0 - smoothstep(0.62 - w, 0.62 + w, bogen)); c = mix(c, vec3(0.035), loch); leuchten = uAbend * loch * vec3(1.2, 0.7, 0.3) * 0.7;
  }
  if (uSchnee > 0.0) { float liegt = smoothstep(0.35, 0.6, N.y + 0.25 * (korn - 0.5)) * schneefest; if (art == 11) liegt *= 0.35 + 0.65 * smoothstep(0.4, 0.6, flecken); if (art == 6) liegt = schneefest * smoothstep(0.25, 0.8, N.y) * step(0.35, zuf); c = mix(c, vec3(0.86, 0.89, 0.95) * (0.94 + 0.1 * korn), liegt * uSchnee); spiegel *= 1.0 - liegt; }
  vec3 p = vOrt + N * (0.06 + weit * 0.0006);
  float offen = frei(p, art == 6 ? normalize(N + vec3(0.0, 0.8, 0.0)) : N); float himmelsteil = 0.5 + 0.5 * N.y; float hin = art == 6 ? clamp(dot(N, uSonne) * 0.65 + 0.4, 0.0, 1.0) : max(0.0, dot(N, uSonne));
  vec3 sonnenlicht = (1.0 - uAbend) * mix(vec3(1.34, 1.18, 0.94), vec3(0.8, 0.77, 0.74), uSchnee) * (hin > 0.0 ? hin * sonne(p) : 0.0);
  vec3 himmelslicht = mix(mix(vec3(0.42, 0.5, 0.63), vec3(0.6, 0.66, 0.74), uSchnee), vec3(0.075, 0.095, 0.17), uAbend) * (0.12 + 0.88 * offen) * (0.35 + 0.65 * himmelsteil);
  vec3 zurueck = mix(vec3(0.17, 0.155, 0.12), vec3(0.03, 0.028, 0.03), uAbend) * (1.0 + 0.9 * uSchnee) * (1.0 - himmelsteil) * (0.4 + 0.6 * offen);
  for (int i = 0; i < uLampenzahl; i++) { vec3 l = uLampen[i] - vOrt; float r2 = dot(l, l); leuchten += uAbend * c * vec3(1.6, 0.95, 0.42) * max(0.15, dot(N, l) / sqrt(r2 + 0.01)) * 5.0 / (r2 + 7.0) * step(r2, 900.0); }
  vec3 raus = c * (sonnenlicht + himmelslicht + zurueck) + leuchten;
  if (spiegel > 0.0) { vec3 r = reflect(v, Ns); float k = 1.0 - abs(dot(v, Ns)); float f = (0.05 + 0.95 * k * k * k * k * k) * spiegel; vec3 s = r.y > 0.0 ? himmel(r) : mix(vec3(0.2, 0.2, 0.17), vec3(0.04, 0.045, 0.07), uAbend); if (art == 13) { s = himmel(normalize(vec3(r.x, abs(r.y) + 0.02, r.z))); f = min(f, 0.62); } raus = mix(raus, s * mix(0.75, 1.0, offen), clamp(f * (art == 1 || art == 9 ? 2.4 : 1.0), 0.0, 0.9)); if (art == 13 || art == 4 || art == 12) raus += (1.0 - uAbend) * vec3(1.5, 1.3, 1.0) * pow(max(0.0, dot(r, uSonne)), art == 13 ? 90.0 : 300.0) * spiegel * 1.4; }
  float dunst = 1.0 - exp(-max(0.0, weit - 25.0) / uDunst); raus = mix(raus, himmel(normalize(vec3(v.x, 0.03, v.z))), dunst);
  aus = vec4(raus, 1.0);
}`})}function ng(){return{uAbend:{value:0},uSchnee:{value:0},uHuegel:{value:1},uSonne:{value:new G(0,1,0)},uDunst:{value:1500},uSonnenkarte:{value:null},uSonnenlage:{value:new b},uProben:{value:null},uProbenlage:{value:Array.from({length:12},()=>new b)},uRichtung:{value:Array.from({length:12},()=>new G(0,1,0))},uLampen:{value:Array.from({length:mh},()=>new G)},uLampenzahl:{value:0},uRand:{value:{x:-1,y:1,z:-1,w:1}},uDreh:{value:null}}}var Q={glatt:0,fassade:1,schiefer:2,kies:3,solar:4,backstein:5,laub:6,wiese:7,ziegel:8,haus:9,blech:10,pflaster:11,glas:12,wasser:13,lampe:14,sand:15,turm:16};function rg(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var ig=class e{x;z;w;y;c;s;constructor(e,t,n=0,r=0){this.x=e,this.z=t,this.w=n,this.y=r,this.c=Math.cos(n),this.s=Math.sin(n)}p(e,t,n){return[this.x+e*this.c+n*this.s,this.y+t,this.z-e*this.s+n*this.c]}ab(t,n,r=0,i=0){let[a,o,s]=this.p(t,i,n);return new e(a,s,this.w+r,o)}},ag=class{ort=[];richtung=[];farbe=[];mass=[];folge=[];z;constructor(e=7){this.z=rg(e)}get dreiecke(){return this.folge.length/3}ecke(e,t,n,r,i,a,o,s){return this.ort.push(e[0],e[1],e[2]),this.richtung.push(t[0],t[1],t[2]),this.farbe.push(n[0],n[1],n[2],r),this.mass.push(i,a,o,s),this.ort.length/3-1}viereck(e,t,n,r,i,a=Q.glatt,o=this.z(),s=0){let[c,l,u]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],[d,f,p]=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],[m,h,g]=[l*p-u*f,u*d-c*p,c*f-l*d],_=Math.hypot(m,h,g)||1,v=[m/_,h/_,g/_],[y,b]=[Math.hypot(c,l,u),Math.hypot(d,f,p)],x=this.ecke(e,v,i,a,0,s,o,y);this.ecke(t,v,i,a,y,s,o,y),this.ecke(n,v,i,a,y,s+b,o,y),this.ecke(r,v,i,a,0,s+b,o,y),this.folge.push(x,x+1,x+2,x,x+2,x+3)}dreieck(e,t,n,r,i=Q.glatt,a,o=this.z()){let s=a;if(!s){let[r,i,a,o,c,l]=[t[0]-e[0],t[1]-e[1],t[2]-e[2],n[0]-e[0],n[1]-e[1],n[2]-e[2]],u=[i*l-a*c,a*o-r*l,r*c-i*o],d=Math.hypot(...u)||1;s=[u[0]/d,u[1]/d,u[2]/d]}let c=this.ecke(e,s,r,i,0,0,o,1);this.ecke(t,s,r,i,1,0,o,1),this.ecke(n,s,r,i,.5,1,o,1),this.folge.push(c,c+1,c+2)}kasten(e,[t,n],[r,i],[a,o],s,c=Q.glatt,l){let u=(t,n,r)=>e.p(t,n,r);this.viereck(u(t,r,o),u(n,r,o),u(n,i,o),u(t,i,o),s,c),this.viereck(u(n,r,o),u(n,r,a),u(n,i,a),u(n,i,o),s,c),this.viereck(u(n,r,a),u(t,r,a),u(t,i,a),u(n,i,a),s,c),this.viereck(u(t,r,a),u(t,r,o),u(t,i,o),u(t,i,a),s,c),l!==null&&this.viereck(u(t,i,o),u(n,i,o),u(n,i,a),u(t,i,a),l?.f??s,l?.art??(c===Q.fassade||c===Q.haus?Q.glatt:c))}saeule(e,t,[n,r],i,a,o=Q.glatt,s=t,c){let l=(t,n,r)=>{let a=(t+.5)/i*Math.PI*2;return e.p(Math.sin(a)*r,n,Math.cos(a)*r)};for(let u=0;u<i;u+=1)s>0?this.viereck(l(u,n,t),l(u+1,n,t),l(u+1,r,s),l(u,r,s),a,o):this.dreieck(l(u,n,t),l(u+1,n,t),e.p(0,r,0),a,o),s>0&&this.dreieck(l(u,r,s),l(u+1,r,s),e.p(0,r,0),c?.f??a,c?.art??Q.glatt)}haus(e,t,n,r,i,a,o=.85,s=0){let[c,l]=[t/2,n/2],u=r+l*o;this.kasten(e,[-c,c],[0,r],[-l,l],i,Q.haus,null);for(let n of[-1,1]){let[d,f]=n>0?[l,-l]:[-l,l];this.dreieck(e.p(n*c,r,d),e.p(n*c,r,f),e.p(n*c,u,0),i);let p=.45,[m,h]=[n*(l+p),r-p*o];this.viereck(e.p(-n*(c+p),h,m),e.p(n*(c+p),h,m),e.p(n*(c+p),u+.12,0),e.p(-n*(c+p),u+.12,0),a,Q.ziegel);for(let c=0;c<s;c+=1){let u=((c+.5)/s-.5)*t*.8,[d,f]=[r+l*o*.3,l*.7];this.kasten(e.ab(u,0),[-.8,.8],[d,d+1.5],n>0?[0,f]:[-f,0],i,Q.haus,{f:a,art:Q.ziegel})}}return this.z()>.25&&this.kasten(e,[c*.3,c*.3+.7],[u-1.2,u+.9],[-.9,-.2],[.3,.2,.16]),u}baum(e,t,n,r,i=170,a=!1){let{z:o}=this,s=t*.6,[c,l]=[n/2,t*.4];if(this.saeule(e,.16+t*.012,[0,t*(a?.7:.45)],5,[.09,.07,.055],Q.glatt,.09),a){for(let n=0;n<i*1.3;n+=1){let n=o()*6.283,r=.25+.6*o(),i=c*(.5+.5*o()),a=e.p(Math.cos(n)*i*.25*o(),t*r*.75,Math.sin(n)*i*.25*o()),s=e.p(Math.cos(n+(o()-.5)*.7)*i*Math.sin(r*2.6+.3),t*(r*.75+.25*o()+.05),Math.sin(n)*i*Math.sin(r*2.6+.3)),l=.05+.06*o();this.dreieck([a[0]-l,a[1],a[2]+l],[a[0]+l,a[1],a[2]-l],s,[.11+.05*o(),.09+.04*o(),.075],Q.laub,[0,.4,.9])}return}let u=Array.from({length:7},(e,t)=>{let n=t*2.4+o(),r=t?.55:0;return[Math.cos(n)*c*r,(o()-.42)*l*1.1,Math.sin(n)*c*r,.5+.2*o()]});if(i<150)this.kugel(e.p(0,s,0),c*.74,l*.8,[r[0]*.5,r[1]*.5,r[2]*.5]);else for(let t of u)this.kugel(e.p(t[0],s+t[1],t[2]),c*t[3]*.86,l*t[3]*.98,[r[0]*.42,r[1]*.42,r[2]*.42]);for(let a=0;a<i;a+=1){let d=u[a%u.length],f=o()*2-1,p=o()*6.283,m=Math.sqrt(1-f*f),h=.72+.28*Math.sqrt(o()),g=[Math.cos(p)*m,f,Math.sin(p)*m],_=[d[0]+g[0]*c*d[3]*h,s+d[1]+g[1]*l*d[3]*1.15*h,d[2]+g[2]*c*d[3]*h],v=(.12+n*.4/Math.sqrt(i))*(.7+.7*o()),y=(.45+.55*Math.max(0,Math.min(1,(_[1]/t-.25)/.6)))*(.6+.55*o())*(.55+.45*(h-.72)/.28),b=t=>e.p(_[0]+Math.cos(t)*v+(o()-.5)*v,_[1]+Math.sin(t)*v,_[2]+Math.cos(t*1.7+p)*v),x=o()*6,[S,C]=[Math.cos(e.w),Math.sin(e.w)];this.dreieck(b(x),b(x+2.1),b(x+4.2),[r[0]*y,r[1]*y,r[2]*y],Q.laub,[g[0]*S+g[2]*C,g[1]*.75+.35,-g[0]*C+g[2]*S])}}kugel(e,t,n,r){let i=(e,t)=>{let[n,r]=[e/7*6.283+t,(t/4-.5)*Math.PI];return[Math.cos(n)*Math.cos(r),Math.sin(r),Math.sin(n)*Math.cos(r)]},a=r=>[e[0]+r[0]*t,e[1]+r[1]*n,e[2]+r[2]*t];for(let e=0;e<4;e+=1)for(let t=0;t<7;t+=1){let[n,o,s,c]=[i(t,e),i(t+1,e),i(t+1,e+1),i(t,e+1)],l=.6+e/3*.5,u=[r[0]*l,r[1]*l,r[2]*l];this.dreieck(a(n),a(o),a(s),u,Q.laub,[n[0],n[1]*.75+.3,n[2]]),this.dreieck(a(n),a(s),a(c),u,Q.laub,[s[0],s[1]*.75+.3,s[2]])}}tanne(e,t,n,r=[.05,.075,.045]){for(let i=0;i<9;i+=1){let a=i/9,o=n/2*(1-a)+.15,s=t*(.1+.86*a);for(let n=0;n<11;n+=1){let a=n/11*6.283+i,c=.7+.6*this.z(),l=o*(.8+.4*this.z());this.dreieck(e.p(Math.cos(a-.34)*l*.8,s-t*.05,Math.sin(a-.34)*l*.8),e.p(Math.cos(a+.34)*l,s-t*.07*this.z(),Math.sin(a+.34)*l),e.p(0,s+t*.17,0),[r[0]*c,r[1]*c,r[2]*c],Q.laub,[Math.cos(a)*.8,.55,-Math.sin(a)*.8])}}}fertig(){let e=new rt;return e.setAttribute(`position`,new nn(new Float32Array(this.ort),3)),e.setAttribute(`normal`,new nn(new Float32Array(this.richtung),3)),e.setAttribute(`aFarbe`,new nn(new Float32Array(this.farbe),4)),e.setAttribute(`aMass`,new nn(new Float32Array(this.mass),4)),e.setIndex(new nn(new Uint32Array(this.folge),1)),e}},og=-58,sg=3.6,cg=[.6,.575,.52],lg=[.74,.73,.69],ug=[.062,.05,.045],dg=[.25,.185,.135],fg=[.36,.115,.055],pg=[.42,.47,.5],mg=[.22,.22,.22],hg={f:dg,art:Q.kies};function gg(e,t,n,r,i,a,o){e.kasten(t,[n,r],[i-.24,i],[a,a+o],cg);for(let s of[.55,1.02])e.kasten(t,[n,r],[i+s,i+s+.05],[a+o-.06,a+o],mg);for(let s=n;s<=r+.01;s+=2.4)e.kasten(t,[s-.03,s+.03],[i,i+1.05],[a+o-.07,a+o-.01],mg)}function _g(e,t,n,r,i,a=1,o=0){let s=i*sg;e.kasten(t,[0,n],[0,s],[-r,0],cg,Q.fassade,hg),e.kasten(t,[-.15,n+.15],[s-.1,s+.75],[-.35,.15],lg),e.kasten(t,[-.15,n+.15],[s-.1,s+.75],[-r-.15,-r+.2],lg);for(let i of[-.15,n-.2])e.kasten(t,[i,i+.35],[s-.1,s+.75],[-r,0],lg);for(let r=a;r<i;r+=1)gg(e,t,0,n,r*sg+.1,0,1.25);if(a<i)for(let r=7.2;r<n;r+=7.2)e.kasten(t,[r-.18,r+.18],[a*sg,s],[0,.45],cg);if(o){let i=t.ab(0,0,0,s);e.kasten(i,[4,n-o],[0,sg],[-r+2.5,-3.2],lg,Q.fassade,hg),e.kasten(i,[3.6,n-o+.4],[sg,3.95],[-r+2.1,-2.7],lg,Q.glatt,hg),gg(e,i,0,n,.7,-.4,.4)}}function e_(e,t,n,r,i,a=0){let o=new ig(t,n,a,-25);e.saeule(o,r,[0,i],8,ug,Q.schiefer,r,hg),e.saeule(o,r+.14,[i-.5,i+.35],8,[.1,.09,.085],Q.glatt,r+.14,hg)}function t_(e,t,n,r){for(let i=-r+3.4;i<-2.4;i+=4.3)for(let r=2+(e.z()>.5?0:1.1);r+11<n;r+=12.6){e.viereck(t.p(r,.42,i+.85),t.p(r+11,.42,i+.85),t.p(r+11,1.55,i-.85),t.p(r,1.55,i-.85),[.03,.06,.16],Q.solar),e.viereck(t.p(r+11,.36,i+.85),t.p(r,.36,i+.85),t.p(r,1.49,i-.85),t.p(r+11,1.49,i-.85),[.2,.2,.2]);for(let n=0;n<=11;n+=2.2)e.kasten(t,[r+n-.3,r+n+.3],[0,.22],[i-1.15,i+1.05],[.42,.4,.36])}for(let i of[-r*.36,-r*.7])e.kasten(t,[0,n],[0,.12],[i,i+.35],lg)}function n_(e,t,n,r,i,a){let{z:o}=e,s=[[.75,.72,.66],[.7,.62,.48],[.62,.6,.57],[.78,.77,.74],[.45,.26,.18]],c=[[.42,.115,.05],[.36,.13,.07],[.28,.1,.06],[.13,.1,.09],[.46,.16,.08]];for(let l=0;l<i;l+=1){let i=o()*6.283,l=n+(r-n)*Math.sqrt(o()),[u,d]=[Math.round(Math.cos(i)*l/17)*17+o()*4,Math.round(Math.sin(i)*l/21)*21+o()*4];Math.hypot(u,d)<n||a(u,d)||e.haus(new ig(u,d,(o()>.5?0:1.571)+.35+o()*.12,t),10+o()*5,8.5+o()*2,4+(o()>.55?2.8:0),s[Math.floor(o()*5)],c[Math.floor(o()*5)],.75+o()*.3,+(l<260&&o()>.5))}}var r_=[[.17,.235,.06],[.13,.19,.055],[.22,.26,.075],[.105,.155,.06]];function i_(e,t,n,r,i,a,o){let{z:s}=e;for(let c=0;c<n;c+=1){let n=s()*6.283,c=r+(i-r)*s(),[l,u]=[Math.cos(n)*c,Math.sin(n)*c],[d,f]=[7+s()*8,s()];if(a(l,u))continue;let p=new ig(l,u,s()*6,t);f<.16?e.tanne(p,d*1.2,5+s()*2):e.baum(p,d,d*(.6+.25*s()),r_[Math.floor(s()*4)],Math.round(c<90?520:c<170?240:80),o)}}function a_(e){let t=new ag(21),n=(e,t,n)=>new ig(e,t,n,-25),r=(e,t,n)=>new ig(e,t+og,n,-25);_g(t,r(13,-86,.17),82,16,6,2,16),_g(t,r(12,-80.5,.17),84,6,2,2),t.kasten(r(12,-80.5,.17),[-.4,84.4],[2*sg-.2,8.55],[-5.6,.6],lg,Q.glatt,hg),_g(t,r(-19,-92,.17),20,18,8,3),_g(t,r(-15,-97,.17),14,12,9,9),e_(t,5.6,-150,6.2,37.5,.17),e_(t,13.2,-142.5,5.2,28.5,.17),e_(t,20,-148,4.6,28,.17),e_(t,-20.5,-161,4.6,35.5,.17),e_(t,-5,-141,5.6,20.5,.17),t.kasten(r(-4,-100,.17),[0,3.4],[9*sg,34.8],[-2,0],[.5,.52,.52]);for(let[e,n,i]of[[5,-92,45],[8,-93,42],[21,-91,35],[-19,-103,41]])t.kasten(r(e,n,0),[-.07,.07],[i-9,i],[-.07,.07],[.5,.5,.5]);let i=r(-52,-45,.78);_g(t,i,58,15,3,1),t.kasten(i.ab(0,0,0,3*sg),[15,38],[0,3.9],[-13,-2.6],lg,Q.glatt,hg),t.kasten(i.ab(0,0,0,3*sg),[14.7,38.3],[3.9,4.35],[-13.3,-2.3],lg,Q.glatt,hg);for(let e=17;e<37;e+=2.6)t.kasten(i.ab(e,-2.6,0,3*sg),[0,.07],[0,sg],[0,.05],[.4,.4,.38]);let a=r(5,-68,.12);t.kasten(a,[-10,9],[0,4],[-9,-2.5],[.35,.37,.38],Q.glas);let o=e=>4.7+1.15*Math.sin((e+11)*.16)+.02*e;for(let e=-13;e<12;e+=1)t.viereck(a.p(e,o(e),1.8),a.p(e+1,o(e+1),1.8),a.p(e+1,o(e+1)+.7,-9),a.p(e,o(e)+.7,-9),pg,Q.blech,.5),t.viereck(a.p(e,o(e)-.45,1.8),a.p(e+1,o(e+1)-.45,1.8),a.p(e+1,o(e+1),1.8),a.p(e,o(e),1.8),lg);for(let e of[-9,-3,3,8])t.saeule(a.ab(e,.6),.16,[0,o(e)-.4],8,[.6,.6,.6]);t.kasten(r(-9,-63,.78),[-5,6],[0,4.6],[-7,0],fg,Q.backstein,hg),t.kasten(r(-9,-63,.78),[-5.2,6.2],[4.6,5.2],[-7.2,.2],lg,Q.glatt,hg),t.saeule(r(31,-58,.3),14.5,[0,5.4],6,fg,Q.backstein,14.5,hg),t.saeule(r(31,-58,.3),14.8,[5.4,6.1],6,lg,Q.glatt,14.8,hg);for(let e of[-3.4,0,3.4])t.saeule(r(24.4+e*.9,-46.3-e*.5,.3),1.5,[2,3.6],6,[.2,.15,.09],Q.glas,1.5);let s=new ig(-43,-15,-.1,-7.2);t.kasten(s,[0,34],[-18,0],[-23,0],cg,Q.fassade,hg),t.kasten(s,[-.3,34.3],[-.2,.45],[-23.3,-22.7],lg),t.kasten(s,[33.7,34.3],[-.2,.45],[-23,0],lg),t_(t,s,34,23);let c=new ig(13,-13,.14,-9.5);t.kasten(c,[0,62],[-16,0],[-21,0],cg,Q.fassade,hg),t.kasten(c,[-.3,62.3],[-.2,.45],[-21.3,-20.7],lg),t.kasten(c,[-.3,.3],[-.2,.45],[-21,0],lg),t_(t,c,62,21),t.kasten(r(-86,-76,.2),[0,44],[0,4.6],[-22,0],lg,Q.glatt,{f:[.2,.25,.07],art:Q.wiese}),t.kasten(r(-104,-104,.2),[0,26],[0,9],[-18,0],[.7,.71,.7],Q.blech,hg),t.kasten(r(-74,-108,.2),[0,32],[0,8],[-15,0],lg,Q.glatt,hg);for(let e=3;e<28;e+=5)t.kasten(r(-74,-108,.2),[e,e+2.4],[8,9.6],[-9,-6],[.55,.56,.56]);let l=r(-62,-84,.2);t.kasten(l,[0,15],[4.6,6.6],[-8,0],[.4,.5,.48],Q.glas,null),t.viereck(l.p(0,6.6,0),l.p(15,6.6,0),l.p(15,9,-8),l.p(0,9,-8),[.4,.5,.48],Q.glas),_g(t,n(58,34,-1.5),62,14,5,1,10),e_(t,60,-30,5.4,27,.1),_g(t,n(-70,12,1.25),44,13,3,1),_g(t,n(34,78,3),70,14,4,1);let u=(e,n)=>e.slice(1).forEach(([r,i],a)=>{let[o,s]=e[a],c=Math.hypot(r-o,i-s),l=new ig(o,s,Math.atan2(-(i-s),r-o),-24.96+a*.004);t.viereck(l.p(-1,0,n/2),l.p(c+1,0,n/2),l.p(c+1,0,-n/2),l.p(-1,0,-n/2),[.4,.375,.34],Q.pflaster)});u([[4,-122],[3,-70],[2,40]],9),u([[3,-78],[-40,-92],[-90,-98],[-150,-108]],5),u([[4,-108],[18,-100]],14),u([[3,-64],[48,-74],[110,-70]],5),u([[-30,8],[-60,40],[-140,60]],5),u([[2,40],[60,58],[140,60]],7),t.viereck([-900,-25,900],[900,-25,900],[900,-25,-900],[-900,-25,-900],[.125,.16,.055],Q.wiese);for(let[e,r]of[[-3,-114],[10,-115],[-3,-96],[9,-94],[-3,-74],[9,-58],[-26,-91],[-58,-98],[30,-74],[-58,36],[-40,14],[24,50],[46,56]])t.saeule(n(e,r,0),.07,[0,4],6,mg),t.kasten(n(e,r,0),[-.26,.26],[4,4.26],[-.26,.26],[1,.8,.5],Q.lampe);for(let e=0;e<26;e+=1){let[r,i]=e<16?[-12+e*.7,-110.5]:[12+(e-16)*.7,-108];t.kasten(n(r,i,1.4+t.z()*.2),[-.8,.8],[.3,.95],[-.03,.03],[[.4,.05,.04],[.04,.1,.25],[.05,.05,.05],[.4,.4,.4]][e%4])}let d=(e,t)=>e>-26&&e<104&&t<-108&&t>-186||e>-112&&e<-26&&t<-126&&t>-188||e>-50&&e<82&&t>-42&&t<0||Math.abs(e)<26&&Math.abs(t)<30||e>48&&e<82&&t>-40&&t<44||e>-86&&e<-44&&t>-38&&t<18||e>-44&&e<44&&t>70&&t<100||Math.abs(e-3)<8&&t>-124&&t<44||e>-64&&e<-4&&t>-142&&t<-100;for(let[r,i,a]of[[-4.5,-117,7.5],[16,-124,6],[-14,-108,8],[-27,-102,9],[-40,-98,7.5],[-6,-100,7],[12,-100,7],[-6,-87,7.5],[12,-87,7.5],[-6,-74,7],[12,-74,7.5],[-7,-61,8],[13,-61,7]])t.baum(n(r,i,r),a,a*.8,r_[Math.abs(Math.round(r))%4],900,e);return i_(t,-25,270,46,200,d,e),i_(t,-25,620,160,620,d,e),n_(t,-25,190,640,640,d),t}var o_={mitte:[2,-14,-92],weit:135,grund:-25,lampen:[[-3,-21,-114],[10,-21,-115],[-3,-21,-96],[9,-21,-94],[-3,-21,-74],[9,-21,-58],[-26,-21,-91],[5,-22,-125],[30,-21,-74]]},s_=-23,c_=[.5,.45,.36],l_=[.17,.19,.2];function u_(e){let t=new ig(14,-128,.3,s_),n=9.5;e.kasten(t,[-9.5,n],[0,47],[-9.5,n],c_,Q.turm,null);for(let n of[14,24,32,40])e.kasten(t,[-9.8,9.8],[n,n+.5],[-9.8,9.8],[.56,.51,.42]);let[r,i]=[58,84];for(let a=0;a<4;a+=1){let o=new ig(t.x,t.z,t.w+a*Math.PI/2,t.y);e.dreieck(o.p(-9.5,47,n),o.p(n,47,n),o.p(0,r,n),c_),e.dreieck(o.p(0,r,n),o.p(n,47,n),o.p(0,i,0),l_,Q.blech),e.dreieck(o.p(-9.5,47,n),o.p(0,r,n),o.p(0,i,0),l_,Q.blech)}e.kasten(t,[-.09,.09],[i-.5,i+4.5],[-.09,.09],[.6,.45,.12]),e.kasten(t,[-.9,.9],[i+2.8,i+3],[-.09,.09],[.6,.45,.12]);for(let n of[-1,1]){let r=t.ab(n*11.1,-6.5);e.saeule(r,3,[0,31],14,c_,Q.turm),e.saeule(r,3.3,[31,39],14,l_,Q.blech,0)}let a=t.ab(-34,-30,0);e.haus(t.ab(38,-2),58,24,19,c_,l_,1.15);for(let n=0;n<4;n+=1)e.haus(t.ab(20+n*12.5,9,Math.PI/2),12,10,17,c_,l_,1.2);e.haus(a,22,11,9,c_,[.2,.11,.08],1.1,2)}function d_(e){let t=new ag(5),{z:n}=t;u_(t);let r=[[.76,.73,.66],[.68,.57,.4],[.72,.6,.52],[.8,.79,.76],[.55,.57,.56],[.6,.38,.27]],i=[[.43,.13,.06],[.37,.12,.065],[.3,.1,.06],[.48,.17,.085],[.17,.12,.1],[.4,.15,.08]],a=(e,t)=>Math.hypot(e,t)<19||e>-34&&e<78&&t>-160&&t<-98;for(let e=-17;e<=17;e+=1)for(let o=-17;o<=17;o+=1){let s=Math.sin(e*.5)*4+Math.cos(o*.45)*5,[c,l]=[e*16.5+s+n()*2.5,o*15.5+Math.sin(e*.8+2)*5+n()*2.5],u=n()>.45,[d,f,p,m]=[12.5+n()*4,10+n()*2.5,9+n()*6.5,r[Math.floor(n()*6)]],h=i[Math.floor(n()*6)],[g,_]=[.95+n()*.35,Math.floor(n()*4)];a(c,l)||n()>.95||t.haus(new ig(c,l,(u?1.571:0)+.12*Math.sin(e+o),s_),d,f,Math.hypot(c,l)<42?Math.min(p,10):p,m,h,g,Math.hypot(c,l)<160?_:0)}return t.viereck([-900,s_,900],[900,s_,900],[900,s_,-900],[-900,s_,-900],[.17,.16,.15],Q.pflaster),i_(t,s_,210,22,280,(e,t)=>a(e,t)&&!(t>-112&&t<-98),e),i_(t,s_,260,270,600,()=>!1,e),n_(t,s_,285,640,420,()=>!1),t}var f_={mitte:[5,-8,-78],weit:125,grund:s_,lampen:[[-2,-18,-44],[14,-18,-88],[-26,-18,-70],[34,-18,-60],[6,-9,-112]]},p_=-9;function m_(){let e=new ag(11),{z:t}=e;e.viereck([-4e3,p_,900],[4e3,p_,900],[4e3,p_,-6e3],[-4e3,p_,-6e3],[.02,.075,.09],Q.wasser);let n=e=>-47-9*Math.sin(e*.021+1)-4*Math.sin(e*.067),r=(e,t)=>{let r=t-n(e);return p_+Math.min(3.6,r*.075)+(r>24?Math.min(1,(r-24)/12)*(1+1.1*Math.sin(e*.11+t*.06)+.7*Math.sin(e*.31-t*.17)):0)};for(let t=-300;t<300;t+=5)for(let i=-1;i<24;i+=1){let[a,o]=[i*5,(i+1)*5],s=(e,t)=>{let i=n(e)+t;return[e,r(e,i),i]};e.viereck(s(t,o),s(t+5,o),s(t+5,a),s(t,a),[.47,.385,.26],Q.sand,.5)}for(let i=0;i<15e3;i+=1){let i=(t()-.5)*200,a=n(i)+25+t()*60;if(Math.sin(i*.13)+Math.sin(a*.21+i*.05)+t()<.5||Math.hypot(i,a)<10)continue;let o=r(i,a),[s,c,l]=[t()*6.283,.5+t()*.7,.7+.6*t()];e.dreieck([i,o-.1,a],[i+.09,o-.1,a+.03],[i+Math.cos(s)*.5*c,o+c,a+Math.sin(s)*.5*c],[.24*l,.25*l,.09*l],Q.laub,[0,.9,.3])}for(let[t,n,i]of[[-13,-39,.4],[-8.5,-37,.2],[17,-41,-.3],[22,-38,-.1],[-34,-36,.5]]){let a=new ig(t,n,i+3.1,r(t,n)),o=t>0?[.1,.22,.4]:[.55,.12,.09];e.kasten(a,[-.75,.75],[0,.95],[-.6,.6],[.66,.62,.55]),e.kasten(a,[-.75,.75],[.95,1.75],[-.62,.05],o),e.kasten(a,[-.66,.66],[.98,1.6],[.05,.1],o)}let i=new ig(74,-128,0,p_);for(let n=0;n<46;n+=1)e.kasten(new ig(122-n*1.2+t(),-95-n*.78+t(),t()*3,p_),[-1.6,1.6],[-1,1+t()*.9],[-1.5,1.5],[.17,.165,.16]);e.saeule(i,5.5,[-1,2.2],12,[.3,.29,.27]);for(let t=0;t<6;t+=1)e.saeule(i,2.9-t*.2,[2.2+t*3.1,5.3+t*3.1],20,t%2?[.78,.77,.74]:[.55,.045,.035],Q.glatt,2.7-t*.2);e.saeule(i,2.5,[20.8,21.1],16,[.12,.12,.12]),e.saeule(i,1.25,[21.1,23.3],10,[1,.8,.5],Q.lampe),e.saeule(i,1.6,[23.3,24.9],14,[.42,.04,.03],Q.glatt,0);for(let[t,n,r,i]of[[-62,-190,1,.3],[-20,-330,1.3,-.5],[38,-260,1.1,.8],[-140,-300,1.2,.1],[150,-420,1.5,.4],[6,-620,1.8,-.2]]){let a=new ig(t,n,i,p_),o=[.86,.85,.82];e.kasten(a,[-3.6*r,3.2*r],[-.3,.9*r],[-1*r,+r],t===38?[.05,.12,.25]:o),e.kasten(a,[.2,.32],[0,10.4*r],[-.06,.06],[.4,.4,.4]);for(let t of[1,-1]){let n=t*.03,i=t>0?[[-3.4*r,1.7*r],[.1,1.7*r],[.15,10.1*r]]:[[.1,1.7*r],[-3.4*r,1.7*r],[.15,10.1*r]];e.dreieck(a.p(i[0][0],i[0][1],.5+n),a.p(i[1][0],i[1][1],n),a.p(i[2][0],i[2][1],n),o);let s=t>0?[[.5,1.5*r],[3.4*r,1.2*r]]:[[3.4*r,1.2*r],[.5,1.5*r]];e.dreieck(a.p(s[0][0],s[0][1],.35+n),a.p(s[1][0],s[1][1],n),a.p(.4,9.2*r,n),o)}}return e}var h_={mitte:[10,-6,-50],weit:105,grund:p_,lampen:[[74,14,-128]]},g_=-7.5;function __(){let e=new ag(33),{z:t}=e;e.viereck([-900,g_,900],[900,g_,900],[900,g_,-900],[-900,g_,-900],[.125,.165,.05],Q.wiese);let n=e=>[-8+Math.cos(e)*(25+5*Math.sin(e*2+1)),-52+Math.sin(e)*(12+2.5*Math.cos(e*3))];for(let r=0;r<40;r+=1){let[i,a]=[n(r/40*6.2832),n((r+1)/40*6.2832)];e.dreieck([-8,-7.45,-52],[a[0],-7.45,a[1]],[i[0],-7.45,i[1]],[.03,.055,.045],Q.wasser,[0,1,0]);for(let n=0;n<26;n+=1){if(r%13<4)continue;let[n,o]=[i[0]+(a[0]-i[0])*t()+t()*.9,i[1]+(a[1]-i[1])*t()+t()*.9],[s,c,l]=[t()*6.283,.7+t()*1.1,.7+.6*t()];e.dreieck([n,g_,o],[n+.08,g_,o],[n+Math.cos(s)*.25*c,g_+c,o+Math.sin(s)*.25*c],[.16*l,.2*l,.06*l],Q.laub,[0,.9,.4])}}for(let[t,n]of[[[[34,20],[27,-22],[25,-58],[8,-82],[-30,-92],[-90,-88]],2.6],[[[27,-22],[70,-44],[130,-50]],2.2]])for(let r=1;r<t.length;r+=1){let[[i,a],[o,s]]=[t[r-1],t[r]],c=Math.hypot(o-i,s-a),l=new ig(i,a,Math.atan2(-(s-a),o-i),-7.47+r*.004);e.viereck(l.p(-.8,0,n/2),l.p(c+.8,0,n/2),l.p(c+.8,0,-n/2),l.p(-.8,0,-n/2),[.4,.34,.25],Q.pflaster)}for(let[t,n,r]of[[29.5,-40,-1.4],[12,-77,-.5],[-42,-90,.1]]){let i=new ig(t,n,r,g_);e.kasten(i,[-.9,.9],[.42,.5],[-.25,.25],[.3,.17,.08]),e.kasten(i,[-.9,.9],[.6,1],[-.3,-.24],[.3,.17,.08]);for(let t of[-.8,.75])e.kasten(i,[t,t+.06],[0,1],[-.28,.2],[.1,.1,.1])}for(let n=0;n<2600;n+=1){let[r,i]=[(t()-.5)*110,-8-t()*75];if(Math.hypot((r+8)/33,(i+52)/17)<1||Math.sin(r*.2)+Math.sin(i*.17+r*.08)<.35)continue;let a=n%3?[.8,.8,.74]:n%2?[.75,.55,.06]:[.5,.16,.3];e.dreieck([r,-7.2,i],[r+.14,-7.2,i+.05],[r+.07,-7.08,i],a,Q.laub,[0,1,.2])}for(let[t,n,r,i]of[[-24,-31,13,0],[22,-76,14,1],[-47,-62,15,2],[46,-36,12.5,3],[1,-101,15,0],[62,-84,16,1],[-15,-88,11,2],[40,-99,13,0],[-72,-36,14,3],[33,34,13,1],[-36,32,14,0]])e.baum(new ig(t,n,t,g_),r,r*.86,r_[i],1300);let r=(e,t)=>Math.hypot(e,t)<108||e>20&&e<90&&t<-100&&t>-230;return i_(e,g_,520,108,210,r,!1),i_(e,g_,420,230,620,r,!1),n_(e,g_,330,640,130,()=>!1),e}var e1={mitte:[0,-3,-48],weit:100,grund:g_,lampen:[[26,-3.5,-36],[16,-3.5,-74],[-30,-3.5,-92]]},t1=2.5,n1=Math.sinh(t1),r1=e=>.5+.5*Math.asinh(e/70*n1)/t1,i1={campus:145,schnee:145,daecher:110,meer:170,gruen:80},a1={campus:{dunst:2100,huegel:1,schnee:0,sonne:[104,38],bauen:()=>a_(!1),ort:o_},schnee:{dunst:1500,huegel:1,schnee:1,sonne:[84,21],bauen:()=>a_(!0),ort:o_},daecher:{dunst:1800,huegel:1,schnee:0,sonne:[98,34],bauen:()=>d_(!1),ort:f_},meer:{dunst:3200,huegel:0,schnee:0,sonne:[52,40],bauen:()=>m_(),ort:h_},gruen:{dunst:1500,huegel:1,schnee:0,sonne:[82,40],bauen:()=>__(),ort:e1}},o1=[[-70,-36],[-36,-9],[-9,34],[34,70]],s1=new b().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),c1=(e,t,n=new G)=>n.set(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t));function l1(e,t){let n=new U(e,t,{format:v,type:li,minFilter:L,magFilter:L,generateMipmaps:!1});return n.depthTexture=new ci(e,t,rn),n.depthTexture.compareFunction=515,n.depthTexture.minFilter=Y,n.depthTexture.magFilter=Y,n.scissorTest=!0,n}var u1=class{r;werte=ng();stoff=tg(this.werte);himmel=eg(this.werte);tiefe=new de({side:2,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:4});voll=new rt().setAttribute(`position`,new nn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));dreh=new W;uebertragen=new B({glslVersion:ln,depthTest:!1,depthWrite:!1,blending:0,uniforms:{uKachel:{value:null},uRand:{value:new q},uMass:{value:new J},uBereich:{value:new J},uMitte:{value:0}},vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`layout(location = 0) out vec4 aus; uniform sampler2D uKachel; uniform vec4 uRand; uniform vec2 uMass, uBereich; uniform float uMitte;
void main() {
  vec4 s = vec4(0.0);
  for (int i = 0; i < 4; i++) {
    vec2 uv = (gl_FragCoord.xy + (vec2(float(i & 1), float(i >> 1)) - 0.5) * 0.5) / uMass;
    float az = uBereich.x + uv.x * uBereich.y - uMitte; float el = radians(70.0 * sinh((uv.y * 2.0 - 1.0) * ${t1.toFixed(2)}) / ${n1.toFixed(6)});
    vec2 t = vec2(tan(az), tan(el) / cos(az)); s += 0.25 * texture(uKachel, (t - uRand.xz) / (uRand.yw - uRand.xz));
  }
  aus = s;
}`});constructor(e){this.r=e,this.werte.uDreh.value=this.dreh}async zeichnen(e,t,n,r,i,a,o){let{bauen:s,ort:c,...l}=a1[e],u=s().fertig(),d=this.werte;d.uAbend.value=+(t===`abend`),d.uSchnee.value=l.schnee,d.uHuegel.value=l.huegel,d.uDunst.value=l.dunst,c1(l.sonne[0]*Math.PI/180,l.sonne[1]*Math.PI/180,d.uSonne.value),d.uLampenzahl.value=Math.min(c.lampen.length,9),c.lampen.slice(0,9).forEach((e,t)=>d.uLampen.value[t].set(...e));let[f,p]=[new S,new S],m=(e,t,n,r=0)=>{let i=new mr(t,n);i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.renderOrder=r,e.add(i)};m(f,this.voll,this.himmel,-1),m(f,u,this.stoff),m(p,u,this.tiefe);let h=new S;m(h,this.voll,this.uebertragen);let[g,_]=[l1(r.schatten*2,r.schatten*2),l1(r.schatten/2*ph[0],r.schatten/2*ph[1])],v=this.r.capabilities.maxTextureSize,y=n.spanne>4?r.dichte*.78:r.dichte,b=Math.min(v,Math.round(n.spanne*180*y/Math.PI)),x=Math.round(y*56),w=new U(b,x,{type:ia,depthBuffer:!1,minFilter:lt,magFilter:Y,generateMipmaps:!1});w.scissorTest=!0;let T=new U(r.kachel,r.kachel,{type:ia,samples:r.msaa,generateMipmaps:!1,minFilter:Y,magFilter:Y}),E=()=>{u.dispose();for(let e of[g,_,T])e.depthTexture?.dispose(),e.dispose()};try{if(d.uSonnenkarte.value=null,d.uProben.value=null,await o(f),await o(p),await o(h),!i())return w.dispose(),null;if(this.r.info.programs?.some(e=>e.diagnostics?.runnable===!1))throw Error(`Shader abgelehnt`);let e=this.r.getContext();for(let t of[g,_,T,w])if(this.r.setRenderTarget(t),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE&&!e.isContextLost())throw Error(`Grafikspeicher: ${t.width} × ${t.height}`);let t=new C(-c.weit,c.weit,c.weit,-c.weit,1,900),s=new G(...c.mitte),l=(e,n,r,i)=>{t.position.copy(s).addScaledVector(e,420),t.up.set(0,Math.abs(e.y)>.95?0:1,+(Math.abs(e.y)>.95)),t.lookAt(s),t.updateMatrixWorld(!0),i.copy(s1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),n.viewport.copy(r),n.scissor.copy(r),this.r.setRenderTarget(n),this.r.clear(!1,!0,!1),this.r.render(p,t)};l(d.uSonne.value,g,new q(0,0,r.schatten*2,r.schatten*2),d.uSonnenlage.value);let u=r.schatten/2;for(let e=0;e<12;e+=1){let t=(e+.7)/12,n=e*2.39996+.4;d.uRichtung.value[e].set(Math.cos(n)*Math.sqrt(1-t*t),t,Math.sin(n)*Math.sqrt(1-t*t)),l(d.uRichtung.value[e],_,new q(e%ph[0]*u,Math.floor(e/ph[0])*u,u,u),d.uProbenlage.value[e])}d.uSonnenkarte.value=g.depthTexture,d.uProben.value=_.depthTexture,await a();let v=Math.max(1,Math.round(n.spanne/(Math.PI/4))),y=n.spanne/v,E=this.uebertragen.uniforms,D=new gn,O=new gn,k=new S;m(k,this.voll,this.uebertragen),E.uMass.value.set(b,x),E.uBereich.value.set(n.von,n.spanne),E.uKachel.value=T.texture;let A=Math.PI/180;for(let e=0;e<v;e+=1)for(let[t,[r,o]]of o1.entries()){if(!i())return w.dispose(),null;let s=n.von+(e+.5)*y,[c,l,u]=[Math.tan(y/2+.6*A),Math.tan((r-.6)*A),Math.tan((o+.6)*A)],p=1/Math.cos(y/2+.6*A),m=[-c,c,l*(l<0?p:1),u*(u>0?p:1)],h=.8;D.projectionMatrix.makePerspective(m[0]*h,m[1]*h,m[3]*h,m[2]*h,h,7e3),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.rotation.set(0,-s,0),D.updateMatrixWorld(!0),this.dreh.setFromMatrix4(D.matrixWorld),Object.assign(d.uRand.value,{x:m[0],y:m[1],z:m[2],w:m[3]}),this.r.setRenderTarget(T),this.r.clear(!0,!0,!1),this.r.render(f,D);let[g,_,S,C]=[Math.round(e/v*b),Math.round((e+1)/v*b),Math.round(r1(r)*x),Math.round(r1(o)*x)];w.viewport.set(0,0,b,x),w.scissor.set(g,S,_-g,C-S),E.uRand.value.set(...m),E.uMitte.value=s,w.texture.generateMipmaps=e===v-1&&t===o1.length-1,this.r.setRenderTarget(w),this.r.render(k,O),await a()}return w}catch(e){throw w.dispose(),e}finally{E(),this.r.setRenderTarget(null),d.uSonnenkarte.value=null,d.uProben.value=null,this.uebertragen.uniforms.uKachel.value=null}}entsorgen(){for(let e of[this.stoff,this.himmel,this.tiefe,this.uebertragen])e.dispose();this.voll.dispose()}},d1=e=>({value:e});function f1(){return{uBelag:d1(0),uKachel:d1(new J(1,1)),uFugen:d1(new q(1,1,0,0)),uFugenton:d1(new G(.1,.1,.1)),uGrundton:d1(new G(1,1,1)),uGlanz:d1(0),uHoch:d1(0),uKraft:d1(1),uWandmass:d1(new J(1,1)),uRahmen:d1(0),uMusterAn:d1(0),uMuster:d1(null),uMusterMass:d1(new J(1,1)),uTon:d1([new G,new G,new G]),uSchriftAn:d1(0),uSchrift:d1(null),uSchriftMass:d1(new J(1,1)),uSchriftPlatz:d1(new q(0,0,1,1)),uSchriftfarbe:d1(new G)}}var p1=`
#ifdef WAND
{
  diffuseColor.rgb = wandfarbe();
  float wr = wandrahmen();
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.02, 0.24, 0.13), wr);
  totalEmissiveRadiance += wr * vec3(0.03, 0.42, 0.22);
}
#endif
`,m1=`
#ifdef WAND
normal = normalize(normal * max(wNeigung.z, 0.0) + mat3(viewMatrix) * (wT * wNeigung.x + wB * wNeigung.y));
#endif
`,h1=8,g1=(e,t)=>Array.from({length:e},t),$=e=>({value:e});function _1(){return{uRaum:$(new q),uRaummass:$(new J),uWandzahl:$(0),uWaende:$(g1(40,()=>new q)),uWandlauf:$(g1(40,()=>new G)),uWandplatz:$(g1(40,()=>new q)),uBodenplatz:$(new q),uDeckenplatz:$(new q),uSperren:$(g1(h1,()=>new q)),uSperrzahl:$(0),uGrob:$(null),uLichtkarte:$(null),uLichtmass:$(new J(1,1)),uHimmel:$(new G),uHorizont:$(new G),uGrund:$(new G),uAusblick:$(null),uAusblickHell:$(new G(1,1,1)),uAusblickMitte:$(new G),uAusblickLage:$(new q(0,2*Math.PI,1,0)),uSonneZu:$(new G(0,1,0)),uSonneFarbe:$(new G),uSonneMatrix:$(new b),uSonneKarte:$(null),uSonneRadius:$(new J(.002,.002)),uLeuchten:$(new G),uFlur:$(new G),uLampen:$(g1(12,()=>new q)),uLampenzahl:$(0),uLampenfarbe:$(new G),uSchatten:$(null),uLichtmatrix:$(g1(4,()=>new b)),uLicht:$(g1(4,()=>new q)),uFenster:$(new q),uFrei:$(null),uVolumen:$(null),uVolAb:$(new G),uVolJe:$(new G(1,1,1)),uVolGitter:$(new G(2,2,2)),uSonde:$(null),uSondeOrt:$(new G),uKisteMin:$(new G),uKisteMax:$(new G),uSpiegel:$(null),uSpiegelMatrix:$(new b),uSpiegelMass:$(new G(1,1,0)),uSpiegelAn:$(0),uAuge:$(new G),uVerfeinern:$(0),uBild:$(0),uDeckkraft:$(g1(42,()=>1)),uAbstandAusgeben:$(0),uHellstens:$(14),uGemerkt:$(null),uGemerktMatrix:$(new b),uGemerktAuge:$(new q),uGemerktMass:$(new J(1,1))}}var e0=`
uniform float uBild;
// Verteilt über die Bildpunkte, und von Bild zu Bild um einen festen Bruchteil weiter: So füllt jeder Bildpunkt mit der Zeit alles gleichmäßig
float streu(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float korn(vec2 p) { return fract(streu(p) + uBild * 0.6180339887); }
vec2 korn2(vec2 p) { return fract(vec2(streu(p), streu(p.yx + 47.0)) + uBild * vec2(0.7548776662, 0.5698402910)); }
`,t0=`
uniform vec3 uHimmel, uHorizont, uGrund;
vec3 draussen(float y) {
  return mix(mix(uGrund, uHorizont, smoothstep(-0.06, 0.03, y)), uHimmel * (0.82 + 0.36 * max(0.0, y)), smoothstep(0.08, 0.3, y));
}
`,n0=`
uniform highp sampler2D uGrob;
uniform highp sampler2DShadow uSchatten;
uniform vec4 uRaum;
uniform vec2 uRaummass;
uniform int uWandzahl;
#ifndef WAENDE
#define WAENDE 12
#endif
uniform vec4 uWaende[WAENDE];
uniform vec3 uWandlauf[WAENDE];
uniform vec4 uWandplatz[WAENDE];
uniform vec4 uBodenplatz, uDeckenplatz;
uniform vec4 uSperren[${h1}];
uniform int uSperrzahl;
uniform mat4 uLichtmatrix[4];
uniform vec4 uLicht[4];
uniform vec4 uFenster;

/** Leuchtdichte der Raumfläche, auf die ein Strahl trifft */
vec3 raumstrahl(vec3 p, vec3 d) {
  float t = d.y > 0.0 ? max(uRaum.z - p.y, 0.0) / max(d.y, 1e-4) : max(p.y, 0.0) / max(-d.y, 1e-4);
  int wand = -1;
  float s = 0.0;
  for (int i = 0; i < uWandzahl; i++) {
    vec4 w = uWaende[i];
    float n = dot(d.xz, w.zw);
    if (n > -1e-4) continue;
    float ti = dot(w.xy - p.xz, w.zw) / n;
    if (ti < -0.05 || ti >= t) continue;
    float si = dot(p.xz + d.xz * ti - w.xy, uWandlauf[i].xy);
    if (si < -0.02 || si > uWandlauf[i].z + 0.02) continue;
    t = max(ti, 0.0); wand = i; s = si;
  }
  vec2 uv;
  if (wand < 0) {
    vec4 platz = d.y > 0.0 ? uDeckenplatz : uBodenplatz;
    uv = platz.xy + clamp(p.xz + d.xz * t - uRaum.xy, vec2(0.0), uRaummass) * platz.zw;
  } else uv = uWandplatz[wand].xy + vec2(clamp(s, 0.0, uWandlauf[wand].z), clamp(p.y + d.y * t, 0.0, uRaum.z)) * uWandplatz[wand].zw;
  return textureLod(uGrob, uv, 0.0).rgb;
}

/** Versperrt eine einspringende Ecke des Raums die Sicht? */
float sicht(vec2 a, vec2 b) {
  for (int i = 0; i < uSperrzahl; i++) {
    vec2 p = uSperren[i].xy; vec2 r = uSperren[i].zw - p; vec2 q = b - a;
    float s1 = r.x * (a.y - p.y) - r.y * (a.x - p.x);
    float s2 = r.x * (b.y - p.y) - r.y * (b.x - p.x);
    if (s1 * s2 >= 0.0) continue;
    float s3 = q.x * (p.y - a.y) - q.y * (p.x - a.x);
    float s4 = q.x * (p.y + r.y - a.y) - q.y * (p.x + r.x - a.x);
    if (s3 * s4 < 0.0) return 0.0;
  }
  return 1.0;
}

float schatten(int i, vec3 p) {
  vec4 q = uLichtmatrix[i] * vec4(p, 1.0);
  if (q.w <= 0.0) return 1.0;
  vec3 c = q.xyz / q.w;
  if (any(lessThan(c.xy, vec2(0.003))) || any(greaterThan(c.xy, vec2(0.997)))) return 1.0;
  return texture(uSchatten, vec3((c.xy + vec2(float(i & 1), float(i >> 1))) * 0.5, clamp(c.z, 0.0, 1.0)));
}

void lichtgruppe(vec3 p, vec3 n, out vec3 mit, out vec3 ohne) {
  mit = vec3(0.0); ohne = vec3(0.0);
  if (uFenster.w > 0.0) {
    vec3 d = uLicht[0].xyz - p;
    float r2 = dot(d, d);
    d *= inversesqrt(r2);
    float c = max(dot(n, d), 0.0) * max(-dot(d, uFenster.xyz), 0.0);
    if (c > 0.0) {
      ohne = draussen(d.y) * (c * uFenster.w / (r2 + 0.12)) * sicht(p.xz, uLicht[0].xz + uFenster.xz * 0.2);
      mit = ohne * schatten(0, p);
    }
  }
  for (int i = 1; i < 4; i++) {
    float c = dot(n, uLicht[i].xyz);
    if (c <= 0.0) continue;
    vec3 e = raumstrahl(p, uLicht[i].xyz) * (c * uLicht[i].w);
    ohne += e;
    mit += e * schatten(i, p);
  }
}
`,r0=`
uniform highp sampler2D uVolumen;
uniform vec3 uVolAb, uVolJe, uVolGitter;
vec4 gitterseite(vec3 g, float f) {
  float y0 = min(floor(g.y), uVolGitter.y - 2.0);
  vec2 m = vec2(uVolGitter.x * 6.0, uVolGitter.z * uVolGitter.y);
  vec2 uv = vec2(g.x + 0.5 + uVolGitter.x * f, g.z + 0.5 + uVolGitter.z * y0);
  return mix(textureLod(uVolumen, uv / m, 0.0), textureLod(uVolumen, (uv + vec2(0.0, uVolGitter.z)) / m, 0.0), g.y - y0);
}
vec3 gitterlicht(vec3 p, vec3 n) {
  vec3 g = clamp((p - uVolAb) * uVolJe, vec3(0.0), uVolGitter - 1.0);
  vec3 q = n * n;
  vec4 s = q.x * gitterseite(g, n.x > 0.0 ? 0.0 : 1.0) + q.y * gitterseite(g, n.y > 0.0 ? 2.0 : 3.0) + q.z * gitterseite(g, n.z > 0.0 ? 4.0 : 5.0);
  return s.rgb / max(s.a, 1e-3);
}
`,i0=`
uniform highp samplerCube uSonde;
uniform vec3 uSondeOrt, uKisteMin, uKisteMax;
float stufe(float rau) { return 5.0 * rau * (2.0 - rau); }

/** Spiegelung des Raums aus der Umgebungskarte. Dort, wo wenig Licht hinkommt, spiegelt sich auch weniger. */
vec3 raumspiegel(vec3 p, vec3 r, vec3 n, float rau) {
  r = normalize(mix(r, n, rau * rau * rau * rau));
  vec3 rs = vec3(abs(r.x) < 1e-4 ? 1e-4 : r.x, abs(r.y) < 1e-4 ? 1e-4 : r.y, abs(r.z) < 1e-4 ? 1e-4 : r.z);
  vec3 t = max((uKisteMax - p) / rs, (uKisteMin - p) / rs);
  vec3 b = p + r * max(min(min(t.x, t.y), t.z), 0.05) - uSondeOrt;
  vec3 hier = gitterlicht(p + r * 0.2, r);
  vec3 dort = textureLod(uSonde, r, 5.0).rgb * PI;
  vec3 anteil = clamp((hier + 0.05) / (dort + 0.05), 0.0, 1.15);
  return textureLod(uSonde, b, stufe(rau)).rgb * anteil;
}
`,a0=`
centroid varying vec3 vWelt; // sonst läge der Punkt am Rand einer Fläche einen Hauch daneben, außerhalb des Raums, und dort scheint die Sonne
varying vec3 vNormaleWelt;
varying float vDeck;
uniform vec3 uAuge;
uniform float uVerfeinern, uAbstandAusgeben, uHellstens;
uniform highp sampler2D uGemerkt;
uniform mat4 uGemerktMatrix;
uniform vec4 uGemerktAuge;
uniform vec2 uGemerktMass;
/** Um wie viel war diese Stelle in Ruhe heller als im schnellen Bild? 1, wenn sie dort nicht zu sehen war. */
vec3 gemerkt(vec3 p) {
  vec4 q = uGemerktMatrix * vec4(p, 1.0);
  if (uGemerktAuge.w <= 0.0 || q.w < 0.05) return vec3(1.0);
  vec2 uv = q.xy / q.w;
  vec2 rand = smoothstep(vec2(0.0), vec2(0.03), uv) * smoothstep(vec2(1.0), vec2(0.97), uv);
  if (rand.x * rand.y <= 0.0) return vec3(1.0);
  float weit = length(p - uGemerktAuge.xyz);
  vec2 px = uv * uGemerktMass - 0.5; vec2 i = floor(px); vec2 f = px - i;
  vec3 summe = vec3(0.0); float gewicht = 0.0;
  for (int k = 0; k < 4; k++) {
    vec2 o = vec2(float(k & 1), float(k >> 1));
    vec4 t = texelFetch(uGemerkt, ivec2(clamp(i + o, vec2(0.0), uGemerktMass - 1.0)), 0);
    vec2 w = mix(1.0 - f, f, o);
    float g = w.x * w.y * smoothstep(0.07, 0.02, abs(t.a - weit) / weit); // liegt dort etwas anderes davor, zählt es nicht
    summe += t.rgb * g; gewicht += g;
  }
  return mix(vec3(1.0), summe / max(gewicht, 1e-4), smoothstep(0.02, 0.3, gewicht) * rand.x * rand.y * uGemerktAuge.w);
}
uniform vec3 uSonneZu, uSonneFarbe;
uniform mat4 uSonneMatrix;
uniform vec2 uSonneRadius;
uniform highp sampler2DShadow uSonneKarte;
${e0}
${r0}
uniform vec4 uLampen[12];
uniform int uLampenzahl;
uniform vec3 uLampenfarbe;
/** Licht der Lampen, die im Raum hängen oder stehen: nach unten, mit weichem Rand */
vec3 lampenlicht(vec3 p, vec3 n) {
  float s = 0.0;
  for (int i = 0; i < uLampenzahl; i++) {
    vec3 d = uLampen[i].xyz - p; float r2 = dot(d, d) + 0.08; d *= inversesqrt(r2);
    s += uLampen[i].w * max(dot(n, d), 0.0) * smoothstep(0.12, 0.85, d.y) / r2;
  }
  return s * uLampenfarbe;
}
#ifndef RAUMFLAECHE
${t0}
${n0}
#else
uniform highp sampler2D uLichtkarte, uFrei;
uniform vec2 uLichtmass;
// centroid: Am Rand einer Fläche läse die Kantenglättung sonst neben dem Lichtbild, das ergibt gepunktete helle Linien
centroid varying vec2 vLicht, vFein;
/** weich ablesen (B-Spline), sonst sieht man das grobe Raster */
vec3 lichtkarte(vec2 uv) {
  vec2 p = uv * uLichtmass - 0.5; vec2 i = floor(p); vec2 f = p - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0; vec2 w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0; vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 g0 = w0 + w1; vec2 g1 = w2 + w3;
  vec2 a = (i - 0.5 + w1 / g0) / uLichtmass; vec2 b = (i + 1.5 + w3 / g1) / uLichtmass;
  return g0.y * (g0.x * texture(uLichtkarte, a).rgb + g1.x * texture(uLichtkarte, vec2(b.x, a.y)).rgb) + g1.y * (g0.x * texture(uLichtkarte, vec2(a.x, b.y)).rgb + g1.x * texture(uLichtkarte, b).rgb);
}
#endif
#ifdef HELL
varying float vHell;
#ifdef RAUMFLAECHE
${t0}
#endif
#endif
#ifdef FLUR
uniform vec3 uFlur;
#endif
#ifdef SPIEGELBODEN
uniform highp sampler2D uSpiegel;
uniform mat4 uSpiegelMatrix;
uniform vec3 uSpiegelMass;
uniform float uSpiegelAn;
#endif
#ifdef FUGEN
varying vec2 vMeter;
#endif

float sonnenanteil(vec3 p) {
  vec3 q = (uSonneMatrix * vec4(p, 1.0)).xyz;
  if (any(lessThan(q.xy, vec2(0.0))) || any(greaterThan(q.xy, vec2(1.0)))) return 0.0;
  float dreh = uVerfeinern > 0.5 ? 6.2831853 * korn(gl_FragCoord.xy) : 0.7; // in Bewegung für alle Bildpunkte gleich, sonst flimmert der Rand der Sonnenflecken
  float s = 0.0;
  for (int i = 0; i < 9; i++) {
    float r = sqrt((float(i) + 0.5) / 9.0); float a = float(i) * 2.39996323 + dreh;
    s += texture(uSonneKarte, vec3(q.xy + r * vec2(cos(a), sin(a)) * uSonneRadius, q.z));
  }
  return s / 9.0;
}

${i0}
#ifdef SPIEGELBODEN
vec4 imSpiegel(vec3 p) { return uSpiegelMatrix * vec4(p, 1.0); }
/**
 * Beim Gehen: Gewürfelt wird nur in Ruhe, wo sich viele Bilder mitteln. Einzeln sähe man helle Punkte, die in jedem Bild woanders sitzen.
 * Hier schauen alle Bildpunkte in dieselben sechs Richtungen und lesen dort entsprechend unscharf ab. Die Entfernung ist für alle gleich, sonst entstehen Sterne.
 */
vec3 bodenspiegelSchnell(vec3 p, vec3 v, float a, float dx, vec3 ersatz) {
  vec3 r0 = vec3(-v.x, max(v.y, 0.02), -v.z);
  float d = 1.2;
  for (int k = 0; k < 2; k++) {
    vec4 q = imSpiegel(p + r0 * d);
    d = clamp(textureLod(uSpiegel, clamp(q.xy / q.w, vec2(0.002), vec2(0.998)), min(4.0, uSpiegelMass.z)).a - dx, 0.3, 30.0);
  }
  float lod = clamp(log2(max(a * d / (dx + d) * uSpiegelMass.y * 1.5, 1.0)), min(2.6, uSpiegelMass.z), uSpiegelMass.z); // nie scharf, auch dicht über dem Boden nicht
  vec3 summe = vec3(0.0); float gewicht = 0.0;
  for (int i = 0; i < 6; i++) {
    float e2 = (float(i) + 0.5) / 7.0; float phi = float(i) * 2.39996323 + 0.6;
    float c2 = (1.0 - e2) / (1.0 + (a * a - 1.0) * e2); float s = sqrt(max(0.0, 1.0 - c2));
    vec3 h = vec3(s * cos(phi), sqrt(c2), s * sin(phi));
    float vh = dot(v, h);
    vec3 r = 2.0 * vh * h - v;
    if (vh <= 0.0 || r.y <= 0.01) continue;
    float w = min(vh / max(h.y * v.y, 0.05), 4.0);
    vec4 q = imSpiegel(p + r * d);
    vec2 uv = q.xy / q.w;
    vec4 f = textureLod(uSpiegel, clamp(uv, vec2(0.002), vec2(0.998)), lod);
    vec2 rand = smoothstep(vec2(-0.08), vec2(0.02), uv) * smoothstep(vec2(1.08), vec2(0.98), uv);
    summe += w * mix(ersatz, min(f.rgb, vec3(12.0)), rand.x * rand.y * step(0.01, f.a) * step(0.0, q.w)); gewicht += w;
  }
  return gewicht > 0.0 ? summe / gewicht : ersatz;
}
/** Der Boden spiegelt die Möbel und Fenster unscharf: Aus vielen kleinen Neigungen der Oberfläche entsteht der matte Glanz. */
vec3 bodenspiegel(vec3 p, vec3 v, float rau, vec3 ersatz) {
  float a = rau * rau;
  float dx = length(p - uAuge);
  if (uVerfeinern < 0.5) return bodenspiegelSchnell(p, v, a, dx, ersatz);
  vec3 summe = vec3(0.0); float gewicht = 0.0;
  const int n = 2;
  vec2 zufall = korn2(gl_FragCoord.xy + 17.0);
  for (int i = 0; i < n; i++) {
    float e1 = fract(zufall.x + float(i) * 0.618034); float e2 = (float(i) + zufall.y) / float(n);
    float c2 = (1.0 - e2) / (1.0 + (a * a - 1.0) * e2); float s = sqrt(max(0.0, 1.0 - c2)); float phi = 6.2831853 * e1;
    vec3 h = vec3(s * cos(phi), sqrt(c2), s * sin(phi));
    float vh = dot(v, h);
    if (vh <= 0.0) continue;
    vec3 r = 2.0 * vh * h - v;
    if (r.y <= 0.01) continue;
    float w = min(vh / max(h.y * v.y, 0.05), 4.0); // Gewicht der Neigung
    // Zwei Schritte: erst raten, wie weit das Gespiegelte entfernt ist, dann dort nachsehen
    vec4 q = uSpiegelMatrix * vec4(p + r * 0.5, 1.0);
    float d = clamp(textureLod(uSpiegel, clamp(q.xy / q.w, vec2(0.002), vec2(0.998)), 1.0).a - dx, 0.02, 30.0);
    vec2 uv = vec2(0.5); vec4 f = vec4(0.0);
    for (int k = 0; k < 2; k++) {
      q = uSpiegelMatrix * vec4(p + r * d, 1.0);
      vec2 ort = q.xy / q.w;
      vec4 g = textureLod(uSpiegel, clamp(ort, vec2(0.002), vec2(0.998)), 0.0);
      // Streift der Strahl einen nahen Gegenstand, gilt der. Sonst sähe man an ihm vorbei etwas Fernes, und zwar gestochen scharf.
      if (k > 0 && f.a > 0.0 && g.a - dx > 2.0 * d + 0.25) break;
      f = g; uv = ort;
      if (f.a > 0.0) d = clamp(f.a - dx, 0.02, 30.0);
    }
    vec2 rand = smoothstep(vec2(-0.08), vec2(0.02), uv) * smoothstep(vec2(1.08), vec2(0.98), uv);
    float da = rand.x * rand.y * step(0.01, f.a) * step(0.0, q.w);
    summe += w * mix(ersatz, min(f.rgb, vec3(12.0)), da); gewicht += w;
  }
  return gewicht > 0.0 ? summe / gewicht : ersatz;
}
#endif

#ifdef WAND
#ifndef FUGEN
varying vec2 vMeter;
#endif
uniform int uBelag;
uniform vec2 uKachel, uWandmass, uMusterMass, uSchriftMass;
uniform vec4 uFugen, uSchriftPlatz;
uniform vec3 uFugenton, uGrundton, uTon[3], uSchriftfarbe;
uniform float uGlanz, uHoch, uKraft, uRahmen, uMusterAn, uSchriftAn;
uniform sampler2D uMuster, uSchrift;
// Was der Belag für das Licht hinterlässt
float wAo = 1.0; float wSonne = 1.0; float wRau = 1.0;
vec3 wNeigung = vec3(0.0, 0.0, 1.0);
vec3 wT = vec3(1.0, 0.0, 0.0); vec3 wB = vec3(0.0, 1.0, 0.0);

float wZufall(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float wRausch(vec2 p) { vec2 i = floor(p); vec2 f = p - i; f = f * f * (3.0 - 2.0 * f); return mix(mix(wZufall(i), wZufall(i + vec2(1.0, 0.0)), f.x), mix(wZufall(i + vec2(0.0, 1.0)), wZufall(i + vec2(1.0, 1.0)), f.x), f.y); }
float wWolken(vec2 p) { return 0.5 * wRausch(p) + 0.3 * wRausch(p * 2.3 + 7.0) + 0.2 * wRausch(p * 5.1 + 19.0); }
float wLicht(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
/** Anteil eines Bildpunkts der Breite w, den ein Stab bedeckt, der sich alle p wiederholt und b breit ist */
float wStab(float x, float w, float p, float b) { vec2 a = vec2(x - 0.5 * w, x + 0.5 * w) / p; vec2 i = floor(a) * b + min(fract(a) * p, vec2(b)); return clamp((i.y - i.x) / w, 0.0, 1.0); }

/** Achsen der Fläche im Raum, aus der Lage der UV-Koordinaten */
void wAchsen(vec3 n) {
  vec3 px = dFdx(vWelt); vec3 py = dFdy(vWelt); vec2 mx = dFdx(vMeter); vec2 my = dFdy(vMeter);
  float d = mx.x * my.y - my.x * mx.y;
  if (abs(d) < 1e-14) return;
  wT = (px * my.y - py * mx.y) / d; wB = (py * mx.x - px * my.x) / d;
  wT = normalize(wT - n * dot(wT, n)); wB = normalize(wB - n * dot(wB, n));
}

/** Farbe der Fläche. deck: Anteil, der sich bemalen lässt (vorn). Der Rest ist Tiefe und kommt als tief zurück. */
vec3 wBelag(vec3 n, out float deck, out vec3 tief) {
  deck = 1.0; tief = vec3(0.0);
  vec2 m = vMeter;
  vec2 w = max(fwidth(m), vec2(1e-5));
  vec2 gx = dFdx(m); vec2 gy = dFdy(m);
  vec3 v = normalize(uAuge - vWelt);
  vec3 blick = vec3(dot(v, wT), dot(v, wB), max(dot(v, n), 0.02));
  vec3 zu = vec3(dot(uSonneZu, wT), dot(uSonneZu, wB), max(dot(uSonneZu, n), 1e-3));

  if (uBelag == 1) {
    // Senkrechte Leisten, 27 mm breit und 21 mm tief, dazwischen 13 mm Luft vor dunklem Filz
    const float P = 0.04; const float L = 0.027; const float G = P - L; const float TIEF = 0.021;
    float nr = floor(m.x / P); float f = m.x - nr * P;
    deck = wStab(m.x, w.x, P, L);
    // In der Lücke: Wohin trifft der Blick, auf die Flanke oder auf den Filz?
    float g = clamp(f - L, 0.0, G); float lauf = -blick.x / blick.z;
    float grob = smoothstep(0.004, 0.014, w.x);
    g = mix(g, G * 0.5, grob);
    float bis = lauf > 0.0 ? (G - g) / max(lauf, 1e-4) : g / max(-lauf, 1e-4);
    bool flanke = bis < TIEF;
    float z = min(bis, TIEF) / TIEF;
    float leiste = nr + (flanke && lauf > 0.0 ? 1.0 : 0.0);
    // Jede Leiste ist aus einer anderen Stelle des Furniers geschnitten, die Maserung läuft senkrecht
    vec2 ort = vec2(m.y + 3.7 * wZufall(vec2(leiste, 3.0)), wZufall(vec2(leiste, 9.0)) * 3.0 + min(f, L));
    vec3 holz = diffuse * textureGrad(map, ort * uKachel, vec2(gx.y, gx.x) * uKachel, vec2(gy.y, gy.x) * uKachel).rgb * (0.86 + 0.28 * wZufall(vec2(leiste, 21.0)));
    tief = flanke ? holz * mix(0.62, 0.14, sqrt(z)) : uFugenton * 0.32;
    // Gebrochene Kanten
    float kante = min(f, L - f); float rund = (1.0 - smoothstep(0.0, 0.0022, kante)) * (1.0 - grob) * step(f, L);
    wNeigung = normalize(vec3((f < 0.5 * L ? -0.8 : 0.8) * rund, 0.0, 1.0));
    if (deck < 0.5) wNeigung = flanke ? vec3(lauf > 0.0 ? -0.96 : 0.96, 0.0, 0.28) : vec3(0.0, 0.0, 1.0);
    // Die Sonne kommt schräg in die Lücke und erreicht nur einen Teil
    float schraeg = abs(zu.x) / zu.z * TIEF;
    wSonne = mix(clamp(1.0 - schraeg * z / G, 0.0, 1.0) * (flanke ? step(0.0, (lauf > 0.0 ? -1.0 : 1.0) * zu.x) : 1.0), 1.0, deck);
    return holz;
  }

  if (uBelag == 2) {
    // Normalformat im Läuferverband: 24 x 7,1 cm, Fugen gut 1 cm. uFugen.z: wie bunt die Steine sind
    const vec2 M = vec2(0.25, 0.083333); const vec2 H = vec2(0.1185, 0.0348);
    float reihe = floor(m.y / M.y); float x = m.x + 0.5 * M.x * mod(reihe, 2.0) + 0.004 * (wZufall(vec2(reihe, 5.0)) - 0.5);
    float stein = floor(x / M.x); vec2 id = vec2(stein, reihe);
    vec2 p = vec2(fract(x / M.x), fract(m.y / M.y)) * M - 0.5 * M;
    float br = max(w.x, w.y); float nah = 1.0 - smoothstep(0.0022, 0.007, br);
    // Von fern: Lager- und Stoßfugen einzeln über die Breite eines Bildpunkts mitteln. So bleiben die langen Fugen auch im flachen Blick stehen
    float fern = 1.0 - wStab(x - 0.5 * M.x + H.x, w.x, M.x, 2.0 * H.x) * wStab(m.y - 0.5 * M.y + H.y, w.y, M.y, 2.0 * H.y);
    // Von nah: jeder Stein sitzt etwas anders, mit unruhigen Kanten
    p += (vec2(wZufall(id), wZufall(id + 31.0)) - 0.5) * vec2(0.003, 0.0022);
    p.y += p.x * (wZufall(id + 77.0) - 0.5) * 0.012;
    float rau = wRausch(m * 95.0) * 0.6 + wRausch(m * 260.0) * 0.4 - 0.5;
    vec2 q = abs(p) - H + 0.005;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.005 + rau * 0.0034;
    float fuge = mix(fern, smoothstep(-0.0009 - 0.5 * br, 0.0009 + 0.5 * br, d), nah);
    vec2 rand = q.x > q.y ? vec2(sign(p.x), 0.0) : vec2(0.0, sign(p.y));
    float hang = smoothstep(-0.0055, -0.0005, d) * (1.0 - smoothstep(0.0005, 0.0045, d)) * nah;
    wNeigung = normalize(vec3(rand * hang * 1.15 + (vec2(wZufall(id + 11.0), wZufall(id + 12.0)) - 0.5) * 0.05 * nah, 1.0));
    wAo = 1.0 - fuge * mix(0.24, 0.36, nah);
    // Ein Stein ist nie wie der andere: heller, dunkler, manche fast schwarz gebrannt
    float einzeln = (1.0 - smoothstep(0.08, 0.3, w.x)) * (1.0 - smoothstep(0.025, 0.09, w.y));
    float ton = mix(0.5, wZufall(id + 3.0), einzeln); float brand = smoothstep(0.88, 1.0, wZufall(id + 55.0)) * einzeln;
    vec3 c = diffuse * textureGrad(map, m * uKachel + id * 0.37, gx * uKachel, gy * uKachel).rgb;
    float spiel = uFugen.z;
    c *= mix(1.0, (0.76 + 0.48 * ton) * (1.0 - 0.42 * brand), spiel);
    c = mix(c, c * vec3(1.04, 0.95, 0.9), spiel * (wZufall(id + 8.0) - 0.3) * einzeln);
    c *= 1.0 + 0.16 * (wWolken(m * 21.0 + id) - 0.5) * (0.4 + 0.6 * spiel) * nah;
    vec3 mo = uFugenton * (0.88 + 0.24 * mix(0.5, wRausch(m * 130.0), nah));
    return mix(c, mo, fuge);
  }

  if (uBelag == 3) {
    // Platten mit Fuge: uFugen = Breite, Höhe, Fugenbreite, Versatz jeder zweiten Reihe
    float reihe = floor(m.y / uFugen.y); float x = m.x + uFugen.w * uFugen.x * mod(reihe, 2.0);
    vec2 id = vec2(floor(x / uFugen.x), reihe);
    vec2 p = vec2(x - id.x * uFugen.x, m.y - reihe * uFugen.y); vec2 r = min(p, uFugen.xy - p);
    float halb = 0.5 * uFugen.z;
    vec2 je = (1.0 - smoothstep(halb - 0.5 * w, halb + 0.5 * w + 1e-5, r)) * min(vec2(1.0), uFugen.z / w);
    float fuge = max(je.x, je.y);
    // Die Kanten der Platten sind leicht gebrochen
    vec2 fase = (1.0 - smoothstep(vec2(halb), vec2(halb + 0.0035), r)) * (1.0 - smoothstep(0.002, 0.006, w));
    wNeigung = normalize(vec3((p.x < 0.5 * uFugen.x ? -1.0 : 1.0) * fase.x * 0.5, (p.y < 0.5 * uFugen.y ? -1.0 : 1.0) * fase.y * 0.5, 1.0));
    wAo = 1.0 - 0.75 * fuge;
    vec2 versatz = vec2(wZufall(id + 2.0), wZufall(id + 40.0)) * 5.0;
    vec3 c = uHoch > 0.5 ? textureGrad(map, (m.yx + versatz) * uKachel, gx.yx * uKachel, gy.yx * uKachel).rgb : textureGrad(map, (m + versatz) * uKachel, gx * uKachel, gy * uKachel).rgb;
    c = max(uGrundton + (c * diffuse - uGrundton) * uKraft, vec3(0.0)) * (0.955 + 0.09 * wZufall(id + 17.0));
    return mix(c, uFugenton, fuge * 0.85);
  }

  if (uBelag == 4) {
    // Polster: grobe Wölbung, darauf die feine Struktur aus dem Bild. Tiefes ist dunkel, Spitzen sind hell
    vec2 ort = m * uKachel; const float E = 0.004;
    vec3 b = texture2D(map, ort).rgb;
    float h0 = wLicht(b); float hx = wLicht(texture2D(map, ort + vec2(E, 0.0) * uKachel).rgb); float hy = wLicht(texture2D(map, ort + vec2(0.0, E) * uKachel).rgb);
    float nah = 1.0 - smoothstep(0.004, 0.016, max(w.x, w.y));
    vec2 gr = m * 5.5; float w0 = wWolken(gr); vec2 welle = vec2(wWolken(gr + vec2(0.12, 0.0)) - w0, wWolken(gr + vec2(0.0, 0.12)) - w0) / 0.12;
    wNeigung = normalize(vec3(-vec2(hx - h0, hy - h0) * 5.0 * nah - welle * 0.95, 1.0));
    float mittel = max(wLicht(uGrundton), 0.02);
    wAo = clamp(0.42 + 0.62 * h0 / mittel, 0.35, 1.25) * mix(0.72, 1.12, smoothstep(0.25, 0.7, w0));
    float sorte = wWolken(m * 2.1 + 30.0);
    vec3 c = diffuse * b * mix(vec3(0.86, 0.92, 0.85), vec3(1.08, 1.07, 0.95), smoothstep(0.3, 0.68, sorte));
    return c;
  }

  if (uBelag == 5) {
    // Gewischte Kreide: ein zarter grauer Schleier in weiten Bögen, dazwischen sauberer Lack
    vec2 bogen = m + 0.35 * vec2(wRausch(m * 0.8), wRausch(m * 0.8 + 9.0));
    vec2 s = mat2(0.97, 0.24, -0.24, 0.97) * bogen;
    float wisch = wWolken(vec2(s.x * 0.7, s.y * 2.6)) * 0.75 + wWolken(vec2(s.x * 2.2, s.y * 11.0) + 5.0) * 0.25;
    float fleck = smoothstep(0.35, 0.8, wWolken(m * 0.6 + 11.0));
    return mix(diffuse, vec3(0.40, 0.41, 0.41), 0.03 + 0.11 * smoothstep(0.3, 0.8, wisch) * fleck);
  }

  return diffuse * texture2D(map, m * uKachel).rgb;
}

/** Kanten einer Auflage nachschärfen: Aus der Nähe soll der Übergang einen Bildpunkt breit sein, nicht einen Punkt der Auflage */
vec4 wScharf(vec4 a, vec2 ort, vec2 mass) {
  vec2 g = fwidth(ort) * mass; float k = clamp(1.0 / max(max(g.x, g.y), 1e-3), 1.0, 8.0);
  a = clamp((a - 0.5) * k + 0.5, 0.0, 1.0);
  return a / max(a.x + a.y + a.z + a.w, 1e-3);
}

/** Belag, Muster und Schrift zusammen. Ersetzt die Farbe des Materials. */
vec3 wandfarbe() {
  vec3 n = normalize(vNormaleWelt);
  #ifdef DOUBLE_SIDED
  n *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  wAchsen(n);
  float deck; vec3 tief;
  vec3 c = wBelag(n, deck, tief);
  #ifdef RAUMFLAECHE
    float spiel = clamp(wLicht(c) / max(wLicht(uGrundton), 0.004), 0.45, 1.6); // Struktur des Untergrunds bleibt unter der Farbe zu sehen
    vec2 ort = vec2(vMeter.x / uWandmass.x, 1.0 - vMeter.y / uWandmass.y);
    if (uMusterAn > 0.5) {
      vec3 b = texture2D(uMuster, ort).rgb;
      vec4 a = wScharf(vec4(b, max(0.0, 1.0 - b.r - b.g - b.b)), ort, uMusterMass);
      c = c * a.w + (uTon[0] * a.x + uTon[1] * a.y + uTon[2] * a.z) * mix(1.0, spiel, 0.8);
    }
    if (uSchriftAn > 0.5) {
      vec2 s = vec2(vMeter.x - uSchriftPlatz.x, uSchriftPlatz.y - vMeter.y) / uSchriftPlatz.zw;
      vec2 innen = step(vec2(0.0), s) * step(s, vec2(1.0));
      float b = textureGrad(uSchrift, s, dFdx(s), dFdy(s)).r;
      c = mix(c, uSchriftfarbe * mix(1.0, spiel, 0.7), wScharf(vec4(b, 1.0 - b, 0.0, 0.0), s, uSchriftMass).x * innen.x * innen.y);
    }
  #endif
  return mix(tief, c, deck);
}

/** Feiner Rahmen um die gewählte Wand, 1 auf der Linie */
float wandrahmen() {
  #ifdef RAUMFLAECHE
    if (uRahmen < 0.5) return 0.0;
    vec2 r = min(vMeter, uWandmass - vMeter); vec2 w = fwidth(vMeter); vec2 breit = max(vec2(0.014), 2.2 * w);
    vec2 l = 1.0 - smoothstep(breit - w, breit, r);
    return max(l.x, l.y);
  #else
    return 0.0;
  #endif
}
#endif

`,o0=`
{
  vec3 nW = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix);
  vec3 gN = normalize(vNormaleWelt);
  #ifdef DOUBLE_SIDED
  gN *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  vec3 vW = normalize(uAuge - vWelt);
  #if defined( RAUMFLAECHE )
    vec3 frei = texture(uFrei, vFein).rgb;
    // Etwas kräftiger als gemessen, wie es die Kamera eines Handys auch macht. Ganz leer sind Schatten im Raum nie, und leicht warm
    frei = mix(pow(frei, vec3(1.6)), vec3(1.0), vec3(0.035, 0.031, 0.026));
    vec3 grundlicht = lichtkarte(vLicht) * frei;
    #ifdef USE_NORMALMAP
      #ifdef WAND
      const float WENIG = 0.35; const float VIEL = 1.8; // Flanken von Lamellen und Steinen drehen sich weit aus der Wand
      #else
      const float WENIG = 0.6; const float VIEL = 1.5;
      #endif
      grundlicht *= clamp((gitterlicht(vWelt + gN * 0.15, nW) + 0.02) / (gitterlicht(vWelt + gN * 0.15, gN) + 0.02), WENIG, VIEL);
    #endif
    irradiance += grundlicht + lampenlicht(vWelt, nW) * frei * frei;
  #elif defined( SCHNITT )
    irradiance += vec3(4.0) * (0.82 + 0.18 * abs(nW.y)); // aufgeschnittene Wand: überall gleich hell, wie bei einem Modell
  #elif defined( FLUR )
    // Flur hinter Tür und Durchgang: Leuchten in Abständen, unten dunkler, in der Tiefe verliert es sich
    float lampen = 0.5 + 0.5 * sin((vWelt.x + vWelt.z) * 1.9);
    float hoch = clamp(vWelt.y / uRaum.z, 0.0, 1.0);
    irradiance += uFlur * (nW.y > 0.5 ? 0.62 + 0.3 * lampen : nW.y < -0.5 ? 0.5 + 0.2 * lampen : (0.4 + 0.42 * hoch) * (0.72 + 0.42 * lampen));
  #else
    vec3 schnell = gitterlicht(vWelt + gN * 0.24, nW);
    // Ein Zehntel dazu: Licht, das die Möbel einander zuwerfen
    if (uVerfeinern > 0.5) { vec3 mit; vec3 ohne; lichtgruppe(vWelt + gN * 0.012, nW, mit, ohne); irradiance += mit + 0.1 * schnell; }
    else irradiance += 1.1 * schnell;
    irradiance += lampenlicht(vWelt, nW);
  #endif
  #ifdef HELL
    // Am Rand schmaler Flächen rechnet die Kantenglättung über die Ecke hinaus, dort käme weniger als nichts heraus: schwarze und rote Striche an den Fensterrahmen
    float hell = clamp(vHell, 0.0, 0.5);
    #ifdef WAND
    irradiance += hell * PI * 0.36 * draussen(0.25); // sonst bleicht der Belag in der Laibung aus
    #else
    irradiance += hell * PI * 0.82 * draussen(0.25);
    #endif
  #endif
  #ifdef WAND
    irradiance *= wAo;
  #endif

  #if defined( FLUR ) || defined( SCHNITT )
  float sonne = 0.0;
  #else
  float sonne = dot(gN, uSonneZu) > 0.0 && uSonneFarbe.g > 0.0 ? sonnenanteil(vWelt + gN * 0.014) : 0.0;
  #endif
  #ifdef WAND
  sonne *= wSonne;
  #endif
  if (sonne > 0.0) {
    material.multiScatteringCompensation = 1.0 + material.specularColorBlended * (1.0 / max(material.dfg.x + material.dfg.y, 1e-3) - 1.0);
    directLight.direction = normalize((viewMatrix * vec4(uSonneZu, 0.0)).xyz);
    directLight.color = uSonneFarbe * sonne;
    directLight.visible = true;
    #ifdef USE_SHEEN
      // Stoff: Die Fasern streuen das Licht. Kein Glanzlicht und ein weicher Übergang in den Schatten, sonst sieht er aus wie Satin
      float flach = clamp((dot(geometryNormal, directLight.direction) + 0.5) / 1.5, 0.0, 1.0) * smoothstep(0.0, 0.4, dot(gN, uSonneZu));
      reflectedLight.directDiffuse += directLight.color * (0.62 * flach) * BRDF_Lambert(material.diffuseContribution);
    #else
      RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
    #endif
  }

  vec3 rW = reflect(-vW, nW);
  #if defined( SPIEGELBODEN )
    float glatt = max(material.roughness, 0.3); // ein benutzter Boden spiegelt Leuchten nie gestochen scharf
    vec3 ersatz = raumspiegel(vWelt, rW, nW, glatt);
    radiance += uSpiegelAn > 0.5 ? bodenspiegel(vWelt, vW, glatt, ersatz) : ersatz;
  #elif defined( WAND )
    radiance += uGlanz > 0.5 ? raumspiegel(vWelt + gN * 0.02, rW, nW, material.roughness) * wAo : irradiance * RECIPROCAL_PI;
  #elif defined( MATT ) || defined( USE_SHEEN ) // Stoff spiegelt nichts
    radiance += irradiance * RECIPROCAL_PI;
  #else
    radiance += raumspiegel(vWelt + gN * 0.02, rW, nW, material.roughness);
  #endif
  #ifdef USE_CLEARCOAT
    vec3 nK = transformNormalByInverseViewMatrix(geometryClearcoatNormal, viewMatrix);
    clearcoatRadiance += raumspiegel(vWelt + gN * 0.02, reflect(-vW, nK), nK, material.clearcoatRoughness);
  #endif
}
`,s0=`
#ifdef FUGEN
{
  // Akustikplatten: dunkle Fuge, leichte Fase, jede Platte einen Hauch anders
  vec2 platte = vec2(1.25, 0.625);
  vec2 f = vMeter / platte; vec2 nr = floor(f);
  vec2 rand = min(fract(f), 1.0 - fract(f)) * platte;
  vec2 w = max(fwidth(vMeter), vec2(1e-4));
  vec2 fuge = 1.0 - smoothstep(vec2(0.0022) - w * 0.5, vec2(0.0022) + w * 0.9, rand);
  vec2 fase = 1.0 - smoothstep(vec2(0.0022), vec2(0.007) + w, rand);
  float deck = clamp(0.0044 / max(w.x, w.y), 0.0, 1.0);
  float ton = fract(sin(dot(nr, vec2(12.9898, 78.233))) * 43758.5453);
  diffuseColor.rgb *= 1.0 - 0.035 * ton;
  diffuseColor.rgb *= (1.0 - 0.72 * max(fuge.x, fuge.y) * max(deck, 0.35)) * (1.0 - 0.1 * max(fase.x, fase.y));
}
#endif
`;function c0(e,t){Object.assign(e.uniforms,t);let n=(e,t,n)=>{if(!e.includes(t))throw Error(`Shader-Baustein fehlt: ${t}`);return e.replace(t,n)},r=e.vertexShader;r=n(r,`#include <common>`,`#include <common>
centroid varying vec3 vWelt;
varying vec3 vNormaleWelt;
varying float vDeck;
uniform float uDeckkraft[42];
#ifdef GRUPPE
attribute float gruppe;
#endif
#ifdef SCHNITT
uniform int uWandzahl;
float eckstueck(int nr) { int vor = nr == 0 ? uWandzahl - 1 : nr - 1; return min(uDeckkraft[nr + 2], uDeckkraft[vor + 2]); }
#endif
#ifdef RAUMFLAECHE
attribute vec2 licht; attribute vec2 fein;
// centroid: Am Rand einer Fläche läse die Kantenglättung sonst neben dem Lichtbild, das ergibt gepunktete helle Linien
centroid varying vec2 vLicht, vFein;
#endif
#ifdef HELL
attribute float hell; varying float vHell;
#endif
#if defined( FUGEN ) || defined( WAND )
varying vec2 vMeter;
#endif`),r=n(r,`#include <worldpos_vertex>`,`#include <worldpos_vertex>
{
  vec4 ort = vec4(transformed, 1.0);
  vec3 nl = objectNormal;
  #ifdef USE_INSTANCING
    ort = instanceMatrix * ort;
    nl = mat3(instanceMatrix) * nl;
  #endif
  vWelt = (modelMatrix * ort).xyz;
  vNormaleWelt = mat3(modelMatrix) * nl;
  vDeck = 1.0;
  #ifdef GRUPPE
    #ifdef SCHNITT
    vDeck = gruppe > 63.5 ? eckstueck(int(gruppe - 64.0 + 0.5)) : uDeckkraft[int(gruppe + 0.5)];
    #else
    vDeck = uDeckkraft[int(gruppe + 0.5)];
    #endif
    if (vDeck < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  #endif
  #ifdef RAUMFLAECHE
    vLicht = licht; vFein = fein;
  #endif
  #ifdef HELL
    vHell = hell;
  #endif
  #if defined( FUGEN ) || defined( WAND )
    vMeter = uv;
  #endif
}`),e.vertexShader=r;let i=e.fragmentShader;i=n(i,`#include <clipping_planes_pars_fragment>`,`#include <clipping_planes_pars_fragment>
${a0}`),i=n(i,`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
  if (vDeck < 0.999 && korn(gl_FragCoord.xy) >= vDeck) discard;`),i=n(i,`#include <color_fragment>`,`#include <color_fragment>
${p1}
${s0}`),i=n(i,`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${m1}`),i=n(i,`#include <lights_fragment_maps>`,o0),i=n(i,`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor.rgb = clamp(gl_FragColor.rgb, vec3(0.0), vec3(uHellstens));
  if (uAbstandAusgeben > 0.5) gl_FragColor.a = length(vViewPosition);
  if (uAbstandAusgeben > 1.5) gl_FragColor.rgb = gemerkt(vWelt); else if (uVerfeinern < 0.5 && uAbstandAusgeben < 0.5) gl_FragColor.rgb *= gemerkt(vWelt);`),e.fragmentShader=i}var l0=3072,u0=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function d0(){return new B({depthTest:!1,depthWrite:!1,uniforms:{uAbend:{value:0}},vertexShader:u0,fragmentShader:`
varying vec2 vUv; uniform float uAbend;
${hh}
void main() {
  float az = vUv.x * 6.2831853; float grad = 70.0 * sinh((vUv.y * 2.0 - 1.0) * ${t1.toFixed(2)}) / sinh(${t1.toFixed(2)}); float el = radians(grad); // um den Horizont feiner, dort schaut man hin
  vec3 d = vec3(cos(az) * cos(el), sin(el), sin(az) * cos(el));
  vec3 rund = vec3(cos(az), sin(az), 0.0);
  // Himmel
  float y = max(d.y, 0.0);
  vec3 himmel = mix(vec3(0.96, 1.0, 1.04), vec3(0.55, 0.74, 1.06), smoothstep(0.02, 0.85, y));
  vec3 q = vec3(d.x, d.z, 0.0) / (y + 0.22);
  float w = fbm(q * 1.15 + 3.0); float feiner = fbm(q * 3.4 + 11.0);
  float wolke = smoothstep(0.42, 0.72, w * 0.78 + feiner * 0.26);
  himmel = mix(himmel, vec3(1.12, 1.1, 1.08) * (0.86 + 0.24 * feiner), wolke * 0.85);
  vec3 c = himmel;
  // Häuser in der Ferne
  for (int i = 0; i < 6; i++) {
    float k = float(i); float mitte = k * 1.047 + 0.7 * h(vec3(k, 2.0, 5.0)); float breit = 0.11 + 0.13 * h(vec3(k, 7.0, 1.0)); float hoch = 1.6 + 3.6 * h(vec3(k, 3.0, 9.0));
    float a = mod(az - mitte + 3.1415927, 6.2831853) - 3.1415927;
    if (abs(a) < breit && grad < hoch && grad > -4.0) {
      float art = h(vec3(k, 1.0, 1.0));
      vec3 putz = art < 0.4 ? vec3(0.62, 0.59, 0.53) : art < 0.7 ? vec3(0.45, 0.32, 0.26) : vec3(0.52, 0.53, 0.53);
      putz *= a > breit * 0.35 ? 0.72 : 1.0;
      vec2 g = vec2(a * 57.3 / 0.95, grad / 1.15); vec2 f = fract(g);
      float glas = step(0.26, f.x) * step(f.x, 0.74) * step(0.24, f.y) * step(f.y, 0.76) * step(grad, hoch - 0.6);
      float an = step(0.62, h(vec3(floor(g), k)));
      vec3 scheibe = vec3(0.2, 0.25, 0.3) + uAbend * an * vec3(9.0, 5.6, 2.2);
      c = mix(putz, scheibe, glas);
      if (grad > hoch - 0.25) c = putz * 0.7;
    }
  }
  // Bäume: zwei Reihen mit unruhigem Rand
  for (int r = 0; r < 2; r++) {
    float k = float(r); vec3 s = rund * (2.3 + k * 1.2) + k * 9.0;
    float krone = mix(5.4, 2.6, k) * smoothstep(0.34, 0.66, fbm(s * 1.6)) + 1.5 * fbm(s * 7.0) + 2.6 * (fbm(vec3(rund.xy * 44.0, grad * 0.5) + k * 4.0) - 0.5) - 1.6 + 0.9 * k;
    if (grad < krone && grad > -7.0) {
      float laub = fbm(vec3(rund.xy * 58.0, grad * 1.05) + k * 3.0); float gross = fbm(vec3(rund.xy * 15.0, grad * 0.3) + k * 5.0);
      vec3 gruen = mix(vec3(0.075, 0.095, 0.05), vec3(0.36, 0.40, 0.19), smoothstep(0.28, 0.72, laub * 0.55 + gross * 0.5));
      gruen = mix(gruen, vec3(0.42, 0.37, 0.17), 0.45 * smoothstep(0.5, 0.75, gross));
      gruen *= 0.6 + 0.7 * smoothstep(-5.0, krone, grad);
      float luecke = smoothstep(0.58, 0.7, fbm(vec3(rund.xy * 70.0, grad * 1.5) + 17.0)) * smoothstep(krone * 0.2 - 1.0, krone, grad);
      c = mix(mix(gruen, vec3(0.62, 0.70, 0.76), 0.34 - 0.2 * k), c, luecke * 0.85); // Dunst
    }
  }
  // Wiese und Weg
  if (grad < -2.0) {
    float g = fbm(vec3(rund.xy * 20.0 / max(0.1, -d.y * 4.0), 1.0));
    vec3 wiese = mix(vec3(0.10, 0.16, 0.045), vec3(0.26, 0.33, 0.12), g);
    float weg = smoothstep(-13.5, -12.6, grad) * (1.0 - smoothstep(-10.0, -9.2, grad));
    wiese = mix(wiese, vec3(0.44, 0.42, 0.38), weg);
    c = mix(c, wiese, 1.0 - smoothstep(-6.4, -4.2, grad));
  }
  if (uAbend > 0.5) { // Dämmerung: alles dunkel und blau, am Horizont ein Rest Licht
    float hell = dot(c, vec3(0.3, 0.6, 0.1));
    vec3 lampen = max(c - 1.6, 0.0);
    vec3 abend = mix(vec3(0.95, 0.74, 0.66), vec3(0.30, 0.47, 0.98), smoothstep(-1.5, 6.5, grad)) * (0.55 + 0.45 * hell);
    float istHimmel = smoothstep(0.5, 0.8, hell);
    c = mix(vec3(0.10, 0.13, 0.17) * (0.4 + hell), abend, istHimmel) + lampen;
  }
  gl_FragColor = vec4(c, 1.0);
}`})}function f0(e){return new B({uniforms:e,vertexShader:`
attribute float gruppe; varying vec3 vWelt; varying vec3 vN; varying float vDeck; varying float vWeit; uniform float uDeckkraft[42];
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0); vWelt = w.xyz; vN = mat3(modelMatrix) * normal; vDeck = uDeckkraft[int(gruppe + 0.5)];
  vec4 mv = viewMatrix * w; vWeit = length(mv.xyz);
  gl_Position = vDeck < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,fragmentShader:`
#include <common>
varying vec3 vWelt; varying vec3 vN; varying float vDeck; varying float vWeit;
uniform vec3 uAuge, uAusblickHell, uAusblickMitte; uniform vec4 uAusblickLage; uniform sampler2D uAusblick; uniform float uAbstandAusgeben;
${e0}
${r0}
${i0}
float zelle(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float rauschen(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(zelle(i), zelle(i + vec2(1.0, 0.0)), f.x), mix(zelle(i + vec2(0.0, 1.0)), zelle(i + vec2(1.0, 1.0)), f.x), f.y); }
/** Stelle im Rundbild für eine Richtung. uAusblickLage: Anfang und Spanne im Bogenmaß */
vec2 ort(vec3 d) {
  float a = mod(atan(d.z, d.x) - uAusblickLage.x, 6.2831853); if (a > uAusblickLage.y) a = a - uAusblickLage.y > 0.5 * (6.2831853 - uAusblickLage.y) ? 0.0 : uAusblickLage.y;
  float grad = clamp(degrees(asin(clamp(d.y, -1.0, 1.0))), -70.0, 70.0);
  return vec2(a / uAusblickLage.y, clamp(0.5 + 0.5 * asinh(grad / 70.0 * sinh(${t1.toFixed(2)})) / ${t1.toFixed(2)}, 0.002, 0.998));
}
void main() {
  if (vDeck < 0.999 && korn(gl_FragCoord.xy) >= vDeck) discard;
  vec3 v = normalize(vWelt - uAuge); vec3 n = normalize(vN);
  vec3 c; vec2 grob = vec2(textureSize(uAusblick, 0));
  if (uAusblickLage.w > 0.5) { // Modell: scharf. Wer durch den Raum geht, sieht es wandern, als stünde es im Abstand w. Senkrechte bleiben senkrecht
    vec3 e = uAuge - uAusblickMitte; float aa = max(dot(v.xz, v.xz), 1e-4); float eb = dot(e.xz, v.xz);
    vec3 d = normalize(e + v * ((sqrt(max(0.0, eb * eb - aa * (dot(e.xz, e.xz) - uAusblickLage.w * uAusblickLage.w))) - eb) / aa));
    float fein = length(fwidth(v)) * 0.7 * grob.x / uAusblickLage.y; // Bildpunkte des Rundbilds je Bildpunkt hier
    c = textureLod(uAusblick, ort(d), max(0.0, log2(fein) + 0.15)).rgb;
    c = max(vec3(0.0), mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.22)); // die helle Scheibe nimmt sonst alle Farbe
  } else {
    // Das Rundbild ist grob. Feines Rauschen zerfranst die Ränder der Bäume und gibt dem Laub Struktur
    vec2 uv = ort(v);
    vec2 fein = vec2(atan(v.z, v.x), asin(clamp(v.y, -1.0, 1.0))) * 57.29578;
    vec2 zaus = vec2(rauschen(fein * 3.1), rauschen(fein * 3.1 + 40.0)) + 0.6 * vec2(rauschen(fein * 7.3 + 11.0), rauschen(fein * 7.3 + 71.0)) - 0.8;
    uv += zaus * vec2(0.0026, 0.011);
    c = vec3(0.0); // etwas verwischt
    for (int i = 0; i < 4; i++) c += 0.25 * textureLod(uAusblick, uv + (vec2(float(i & 1), float(i >> 1)) - 0.5) * 1.4 / grob, 0.6).rgb;
    float laub = smoothstep(0.03, 0.14, c.g - c.b);
    c *= mix(1.0, 0.42 + 0.62 * rauschen(fein * 4.7) + 0.5 * rauschen(fein * 11.0 + 5.0), laub);
  }
  float k = min(1.0, abs(dot(v, n))); float f = 0.04 + 0.96 * pow(1.0 - k, 5.0); f = 2.0 * f / (1.0 + f);
  c = c * uAusblickHell * uAusblickLage.z * (1.0 - f) + f * raumspiegel(vWelt, reflect(v, n), n, 0.06);
  gl_FragColor = vec4(min(c, vec3(14.0)), uAbstandAusgeben > 1.5 ? 0.0 : uAbstandAusgeben > 0.5 ? vWeit : 2.0); // 2 heißt: Hier ist eine Scheibe, dahinter kann es schneien (ausgabe.ts)
}`})}function p0(e,t){return new B({uniforms:{...e,uStaerke:{value:t}},vertexShader:`
attribute float gruppe; varying vec3 vN; varying float vDeck; varying float vWeit; uniform float uDeckkraft[42];
void main() {
  vN = mat3(modelMatrix) * normal; vDeck = uDeckkraft[int(gruppe + 0.5)];
  vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = length(mv.xyz);
  gl_Position = vDeck < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,fragmentShader:`
varying vec3 vN; varying float vDeck; varying float vWeit; uniform vec3 uLeuchten, uStaerke; uniform float uAbstandAusgeben;
${e0}
void main() {
  if (vDeck < 0.999 && korn(gl_FragCoord.xy) >= vDeck) discard;
  float unten = clamp(-normalize(vN).y, 0.0, 1.0);
  gl_FragColor = vec4(min(uLeuchten * mix(uStaerke.x, uStaerke.y, unten), vec3(14.0)), uAbstandAusgeben > 1.5 ? 0.0 : uAbstandAusgeben > 0.5 ? vWeit : 1.0);
}`})}function m0(e){return new B({uniforms:e,vertexShader:`
attribute float gruppe; varying vec2 vUv; varying float vDeck; varying float vWeit; uniform float uDeckkraft[42];
void main() { vUv = uv; vDeck = uDeckkraft[int(gruppe + 0.5)]; vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = length(mv.xyz); gl_Position = vDeck < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv; }`,fragmentShader:`
varying vec2 vUv; varying float vDeck; varying float vWeit; uniform float uAbstandAusgeben;
${e0}
float strich(vec2 p, vec2 a, vec2 b) { vec2 q = b - a; return length(p - a - q * clamp(dot(p - a, q) / dot(q, q), 0.0, 1.0)); }
void main() {
  if (vDeck < 0.999 && korn(gl_FragCoord.xy) >= vDeck) discard;
  vec2 p = vec2(vUv.x * 2.0, vUv.y);
  float s = max(abs(p.x - 1.55) - 0.2, abs(p.y - 0.5) - 0.36); // Tür
  float mann = length(p - vec2(1.27, 0.76)) - 0.058;
  mann = min(mann, strich(p, vec2(1.24, 0.64), vec2(1.18, 0.44)) - 0.05);
  mann = min(mann, strich(p, vec2(1.24, 0.62), vec2(1.40, 0.54)) - 0.026); mann = min(mann, strich(p, vec2(1.22, 0.62), vec2(1.07, 0.55)) - 0.026);
  mann = min(mann, strich(p, vec2(1.18, 0.43), vec2(1.33, 0.32)) - 0.032); mann = min(mann, strich(p, vec2(1.33, 0.32), vec2(1.29, 0.16)) - 0.028);
  mann = min(mann, strich(p, vec2(1.17, 0.42), vec2(1.10, 0.26)) - 0.032); mann = min(mann, strich(p, vec2(1.10, 0.26), vec2(0.95, 0.22)) - 0.028);
  s = min(s, mann);
  s = min(s, max(abs(p.y - 0.5) - 0.045, abs(p.x - 0.42) - 0.24));
  s = min(s, min(strich(p, vec2(0.68, 0.5), vec2(0.5, 0.68)), strich(p, vec2(0.68, 0.5), vec2(0.5, 0.32))) - 0.045);
  float w = fwidth(s) + 1e-4;
  vec3 c = mix(vec3(0.94, 0.98, 0.93), vec3(0.0, 0.34, 0.14), smoothstep(-w, w, s)) * 0.62;
  gl_FragColor = vec4(c, uAbstandAusgeben > 1.5 ? 0.0 : uAbstandAusgeben > 0.5 ? vWeit : 1.0);
}`})}var h0={hoch:{dichte:20,msaa:4,schatten:1536,kachel:1024},mittel:{dichte:14,msaa:4,schatten:1024,kachel:768},niedrig:{dichte:8,msaa:0,schatten:768,kachel:512}};function g0(e){let t=e.filter(e=>e.loecher.some(e=>e.art===`fenster`));if(!t.length)return null;let n=ct(e),r=t.map(e=>{let t=Math.atan2(-e.innen[1],-e.innen[0])-Math.atan2(-n.innen[1],-n.innen[0]);return Math.atan2(Math.sin(t),Math.cos(t))}),i=Math.PI/4,a=Math.floor((Math.min(...r)-Math.PI/2)/i+1e-6)*i,o=Math.ceil((Math.max(...r)+Math.PI/2)/i-1e-6)*i;return o-a>6*i+1e-6?{von:-Math.PI,spanne:2*Math.PI}:{von:a,spanne:o-a}}function _0(e){return e.waende.flatMap(e=>e.loecher.filter(e=>e.art===`fenster`).map(t=>{let n=t.bis-t.von;return{ecke:[e.a[0]+e.entlang[0]*t.von-e.innen[0]*oa,t.unten,e.a[1]+e.entlang[1]*t.von-e.innen[1]*oa],breit:[e.entlang[0]*n,0,e.entlang[1]*n],hoch:t.oben-t.unten,normale:[e.innen[0],0,e.innen[1]],flaeche:n*(t.oben-t.unten)}}))}function ev(e,t){return e.some(({ecke:e,breit:n,hoch:r,normale:i})=>{if((t.position.x-e[0])*i[0]+(t.position.z-e[2])*i[2]<=0)return!1;let a=[[0,0],[1,0],[0,1],[1,1]].map(([i,a])=>new q(e[0]+n[0]*i,e[1]+r*a,e[2]+n[2]*i,1).applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)),o=e=>a.every(e);return!(o(e=>e.w<=0)||o(e=>e.x<-e.w)||o(e=>e.x>e.w)||o(e=>e.y<-e.w)||o(e=>e.y>e.w))})}function tv(e,t=0){return[(.5+t+e*.7548776662466927)%1,(.5+t*1.7+e*.5698402909980532)%1]}function nv(e,t,n){let r=t*e.reduce((e,t)=>e+t.flaeche,0),i=e[e.length-1];for(let t of e){if(r<t.flaeche){i=t;break}r-=t.flaeche}let a=Math.max(.01,Math.min(.99,r/i.flaeche));return{ort:[i.ecke[0]+i.breit[0]*a,i.ecke[1]+i.hoch*(.02+.96*n),i.ecke[2]+i.breit[2]*a],normale:i.normale}}function rv(e,t,n){let r=Math.max(.02,e),i=Math.sqrt(Math.max(0,1-r*r)),a=2*Math.PI*t;return[i*Math.cos(a),n?r:-r,i*Math.sin(a)]}var iv=new G(0,1,0),av=new G(1,0,0),[ov,sv,cv,lv]=[new G,new G,new G,new G],uv=new b,dv=new b,fv=new b().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function pv(e){cv.copy(e).normalize(),ov.crossVectors(Math.abs(cv.y)>.95?av:iv,cv).normalize(),sv.crossVectors(cv,ov)}function mv(e){uv.set(ov.x,ov.y,ov.z,-ov.dot(e),sv.x,sv.y,sv.z,-sv.dot(e),cv.x,cv.y,cv.z,-cv.dot(e),0,0,0,1)}var hv=function*(e){for(let t=0;t<8;t+=1)yield lv.set(t&1?e.max.x:e.min.x,t&2?e.max.y:e.min.y,t&4?e.max.z:e.min.z)},gv=()=>({ansicht:new b,linse:new b,karte:new b});function _v(e,t,n){pv(lv.set(...e).clone()),mv(new G(0,0,0));let[r,i]=[new G(1/0,1/0,1/0),new G(-1/0,-1/0,-1/0)];for(let e of hv(t))e.applyMatrix4(uv),r.min(e),i.max(e);let a=.03;dv.makeOrthographic(r.x-a,i.x+a,i.y+a,r.y-a,-i.z-a,-r.z+a),n.ansicht.copy(uv),n.linse.copy(dv),n.karte.multiplyMatrices(dv,uv).premultiply(fv)}function ey(e,t,n,r){pv(lv.set(-t[0],-t[1],-t[2]).clone()),mv(new G(...e));let i=4.2,[a,o,s,c,l]=[i,-4.2,i,-4.2,.5];for(let e of hv(n)){e.applyMatrix4(uv);let t=-e.z;l=Math.max(l,t),t<.2?(a=Math.min(a,e.x<0?-4.2:a),o=Math.max(o,e.x>0?i:o),s=Math.min(s,e.y<0?-4.2:s),c=Math.max(c,e.y>0?i:c)):(a=Math.min(a,e.x/t),o=Math.max(o,e.x/t),s=Math.min(s,e.y/t),c=Math.max(c,e.y/t))}let u=e=>Math.max(-4.2,Math.min(i,e));[a,o,s,c]=[u(a-.03),u(o+.03),u(s-.03),u(c+.03)],o-a<.05&&(a-=.05,o+=.05),c-s<.05&&(s-=.05,c+=.05);let d=.12;dv.makePerspective(a*d,o*d,c*d,s*d,d,l+.1),r.ansicht.copy(uv),r.linse.copy(dv),r.karte.multiplyMatrices(dv,uv).premultiply(fv)}var ty=()=>({matrizen:[gv(),gv(),gv(),gv()],lichter:[new q,new q,new q,new q],fenster:new q});function ny(e,t,n,r,i){if(t.length){let{ort:a,normale:o}=nv(t,...tv(e));ey(a,o,r,i.matrizen[0]),i.lichter[0].set(...a,1),i.fenster.set(...o,t.reduce((e,t)=>e+t.flaeche,0)*n)}else i.fenster.set(0,1,0,0),i.lichter[0].set(0,1,0,1),ey([0,1,0],[0,0,1],r,i.matrizen[0]);for(let t of[1,2,3]){let n=t<3,a=rv(...n?tv(e*2+t-1,.13):tv(e,.37),n);_v(a,r,i.matrizen[t]),i.lichter[t].set(...a,n?Math.PI:2*Math.PI)}}var ry=e=>e.startsWith(`leute-`),iy=60,ay=42,oy=new Map;function sy(e,t){let n=Math.max(1,Math.round(t/4)*4),r=`leute-${e}-${n}`,i=oy.get(r);return i||(i={...m(r),name:`Person`,rezept:`leute_${e}`,kategorie:`massstab`,masse_cm:{b:50,t:60,h:n}},oy.set(r,i)),i}function cy(e,t){return e.haltung===`liegen`?null:e.steht?e.flaeche_cm>40?sy(`hoch`,e.flaeche_cm):sy(t%3==1?`zeigend`:`stehend`,e.flaeche_cm):e.haltung===`bodennah`||e.flaeche_cm<33?sy(`boden`,e.flaeche_cm):e.flaeche_cm>=58?sy(`hoch`,e.flaeche_cm):e.haltung===`zuruecklehnen`?sy(`zurueck`,e.flaeche_cm):sy(t%4==1?`redend`:`aufrecht`,e.flaeche_cm)}function ly(t,r,a,o){let{raum:l}=t,u=l.ecken_cm,d=l.oeffnungen.filter(n),f=d.find(e=>e.fluchtweg)??d[0],p=i(l),m=[(p.x1+p.x2)/2,p.y2-90],h=(e,t)=>!1;if(f){let e=s(l,f.wand),t=f.abstand_cm+f.breite_cm/2;m=[e.a[0]+e.entlang[0]*t+e.innen[0]*110,e.a[1]+e.entlang[1]*t+e.innen[1]*110],h=(n,r)=>{let[i,a]=[n-e.a[0],r-e.a[1]];return Math.abs(i*e.entlang[0]+a*e.entlang[1]-t)<f.breite_cm/2+45&&i*e.innen[0]+a*e.innen[1]<330}}let g=u.reduce((e,t)=>Math.hypot(t[0]-m[0],t[1]-m[1])<Math.hypot(e[0]-m[0],e[1]-m[1])?t:e),_=[];for(let e=p.x1+35;e<=p.x2-35;e+=27)for(let t=p.y1+35;t<=p.y2-35;t+=27)_.push([e,t]);let v=([t,n])=>Math.hypot(t-m[0],n-m[1])+2.5*Math.max(0,e(t,n,u)-60),y=new Map(_.map(e=>[e,v(e)]));_.sort((e,t)=>y.get(e)-y.get(t));let b=[];for(let[t,n]of _){if(b.length>=o)break;!c(t,n,u)||e(t,n,u)<32||h(t,n)||Math.hypot(t-g[0],n-g[1])<230||r.some(r=>c(t,n,r)||e(t,n,r)<22)||[...a,...b.map(([e,t])=>({x:e,y:t}))].some(e=>Math.hypot(e.x-t,e.y-n)<62)||b.push([t,n])}return b}function uy(e,t,n,r=e.raum.personen_soll){let a=(e.szenen[t]?.objekte??[]).map(t=>({o:t,m:u(t,e,n)})),o=Math.min(r,iy),s=a.filter(({m:e})=>e.montage===`boden`&&!e.begehbar).map(({o:e,m:t})=>({id:e.id,form:p(e,t)})),l=a.flatMap(({o:t,m:n})=>da(t,n).filter(n=>cy(n,0)&&c(n.x,n.y,e.raum.ecken_cm)&&!(n.steht&&s.some(e=>e.id!==t.id&&c(n.x,n.y,e.form))))),d=[];for(let e of[...l.filter(e=>!e.steht),...l.filter(e=>e.steht)])d.some(t=>Math.hypot(e.x-t.x,e.y-t.y)<ay)||d.push(e);let m=(d.length<=o?d:Array.from({length:o},(e,t)=>d[Math.floor((t+.5)*d.length/o)])).map((e,t)=>({id:`leute-${t+1}`,figur:cy(e,t),x:e.x,y:e.y,drehung:e.richtung,steht:e.steht})),h=i(e.raum),[g,_]=[(h.x1+h.x2)/2,(h.y1+h.y2)/2];return ly(e,s.map(e=>e.form),m,o-m.length).forEach(([e,t],n)=>{let r=m.length+1;m.push({id:`leute-${r}`,figur:sy(n%3==1?`zeigend`:`stehend`,0),x:e,y:t,drehung:f(g-e,_-t)+n*47%60-30,steht:!0})}),m}function dy(e,t,n,r){let i=r.hoehe*100;return uy(e,t,n).map(({id:e,figur:t,x:n,y:r,drehung:a})=>({id:e,schluessel:ft(t,{},i),angaben:t,teile:()=>x(t,{},i),x:n/100,z:r/100,grad:a,gruppe:0}))}var fy=(e,t)=>e/Math.max(1,Math.round(e/t)),py=e=>({art:3,fugen:(e,t)=>[fy(e,.6),fy(t,1.2),.005,0],fugenton:e}),my={"lamellen-eiche":{art:1,fugenton:`#3a3836`},"lamellen-dunkel":{art:1,fugenton:`#2c2a29`},"platten-birke":{art:3,fugen:(e,t)=>[fy(e,1.22),fy(t,2.5),.005,0],fugenton:`#4c3d2b`,hoch:!0,kraft:1.5},kork:{art:3,fugen:()=>[.9,.6,.0012,.5],fugenton:`#80603f`,kraft:2.2},"filz-grau":py(`#4f5253`),"filz-gruen":py(`#3d4733`),"filz-blau":py(`#2a3643`),"ziegel-weiss":{art:2,fugen:()=>[1,1,.1,0],fugenton:`#d5d0c6`},"ziegel-rot":{art:2,fugen:()=>[1,1,1,0],fugenton:`#b1a89c`},moos:{art:4},beschreibbar:{art:0,glanz:!0},tafellack:{art:5},"tafellack-gruen":{art:5}},hy=class{anisotropie;bild;neu;seiten=[];constructor(e,t,n){this.anisotropie=e,this.bild=t,this.neu=n}seite(e){for(;this.seiten.length<=e;){let e=f1();this.seiten.push({werte:e,belag:``,muster:``,schrift:``,bilder:{muster:null,schrift:null},flaeche:this.neu({RAUMFLAECHE:``,GRUPPE:``,WAND:``},e),laibung:this.neu({GRUPPE:``,HELL:``,WAND:``},e)})}return this.seiten[e]}material(e,t){let n=this.seite(e);return t?n.laibung:n.flaeche}auflegen(e,t){if(!e)return null;let n=new dt(e.bild);return n.format=t,n.colorSpace=``,n.flipY=!1,n.minFilter=lt,n.magFilter=Y,n.generateMipmaps=!0,n.anisotropy=this.anisotropie,n.needsUpdate=!0,n}setzen(e){let t=!1,n=e.hoehe_cm/100;for(let{nr:r,laenge:i}of o(e)){let[o,s,c,l]=[this.seite(r),i/100,a(e,r),h(e,r)],u=o.werte;u.uWandmass.value.set(s,n);let d=`${l.id}|${s}|${n}`;if(o.belag!==d){o.belag=d,t=!0;let e=I(l.id),r=my[l.id]??{art:0};for(let t of[o.flaeche,o.laibung])t.color.copy(e.color),t.roughness=e.roughness,t.map=this.bild(e.map),t.normalMap=this.bild(e.normalMap),t.normalScale.copy(e.normalScale);u.uBelag.value=r.art,u.uKachel.value.copy(e.map.repeat),u.uFugen.value.set(...r.fugen?.(s,n)??[1,1,0,0]),u.uFugenton.value.setFromColor(new K(r.fugenton??`#303030`)),u.uGrundton.value.setFromColor(new K(l.farbe)),u.uGlanz.value=+!!r.glanz,u.uHoch.value=+!!r.hoch,u.uKraft.value=r.kraft??1}let f=JSON.stringify([e.ecken_cm,e.hoehe_cm,e.oeffnungen,e.festes]),p=c?.muster?`${c.muster.art}|${f}`:``;if(o.muster!==p){o.muster=p,t=!0,o.bilder.muster?.dispose();let n=pe(e,r,s);o.bilder.muster=this.auflegen(n,tn),u.uMuster.value=o.bilder.muster,u.uMusterAn.value=+!!n,n&&u.uMusterMass.value.set(n.bild.width,n.bild.height)}ce(e,r)?.forEach((e,n)=>{let r=new K(e),i=u.uTon.value[n];(i.x!==r.r||i.y!==r.g||i.z!==r.b)&&(i.setFromColor(r),t=!0)});let m=c?.schrift?`${c.schrift.text}|${c.schrift.groesse}|${f}`:``;if(o.schrift!==m){o.schrift=m,t=!0,o.bilder.schrift?.dispose();let n=ee(e,r);o.bilder.schrift=this.auflegen(n,v),u.uSchrift.value=o.bilder.schrift,u.uSchriftAn.value=+!!n,n&&(u.uSchriftMass.value.set(n.bild.width,n.bild.height),u.uSchriftPlatz.value.set(...n.platz))}let g=new K(F(e,r));c?.schrift&&!u.uSchriftfarbe.value.equals({x:g.r,y:g.g,z:g.b})&&(u.uSchriftfarbe.value.setFromColor(g),t=!0)}return t}rahmen(e){this.seiten.forEach((t,n)=>{t.werte.uRahmen.value=+(n===e)})}entsorgen(){for(let e of this.seiten)e.bilder.muster?.dispose(),e.bilder.schrift?.dispose();this.seiten.length=0}},gy={schnitt:{color:`#aeb0aa`,roughness:.95},sockel:{color:`#6d6f6d`,roughness:.5},rahmen:{color:`#dddcd6`,roughness:.42},dichtung:{color:`#1b1c1c`,roughness:.8},fensterbank:{color:`#cfcdc6`,roughness:.36},griff:{color:`#b9bcbe`,roughness:.34,metalness:1},zarge:{color:`#777c7d`,roughness:.48},tuerblatt:{color:`#c9b08a`,roughness:.46},heizung:{color:`#e4e3dd`,roughness:.38},dunkel:{color:`#1f2021`,roughness:.75},tafelflaeche:{color:`#22453a`,roughness:.72},alu:{color:`#b5b8b9`,roughness:.4,metalness:1},kreide:{color:`#efeee8`,roughness:1},weiss:{color:`#e6e5df`,roughness:.46},linse:{color:`#0c0d10`,roughness:.08},stuetze:{color:`#b5b3ac`,roughness:.85},schwamm:{color:`#c9a24a`,roughness:1},"flur-boden":{color:`#7b7d7a`,roughness:.6},"flur-wand":{color:`#d9d7cf`,roughness:1},"flur-decke":{color:`#cfcdc5`,roughness:1}},_y={weiss:gy.rahmen,dunkelbraun:{color:`#35261d`,roughness:.5},anthrazit:{color:`#44484b`,roughness:.45}},e2=new Set([`schnitt`,`kreide`,`schwamm`,`stuetze`,`flur-boden`,`flur-wand`,`flur-decke`,`dichtung`]),t2=new Set([`rahmen`,`dichtung`,`fensterbank`]),n2=[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`emissiveMap`,`alphaMap`,`aoMap`,`bumpMap`],r2=class{werte;anisotropie;bilder=new Map;fertig=new Map;vieleWaende=!1;waende;constructor(e,t){this.werte=e,this.anisotropie=t,this.waende=new hy(t,e=>this.bild(e),(e,t)=>{let n=this.beleuchtet(I(`weiss`),e,t);return this.fertig.set(n,n),n})}waendeSetzen(e){return this.waende.setzen(e)}bild(e){let t=this.bilder.get(e);if(!t){let n=e.clone();n.anisotropy=Math.min(this.anisotropie,Math.max(1,e.anisotropy)),n.needsUpdate=!0,t={kopie:n,stand:e.source.version},this.bilder.set(e,t)}return t.kopie}auffrischen(){let e=!1;for(let[t,n]of this.bilder)t.source.version!==n.stand&&(n.stand=t.source.version,n.kopie.dispose(),n.kopie.needsUpdate=!0,e=!0);return e}beleuchtet(e,t,n={}){let r=e.clone(),i=r;for(let e of n2){let t=i[e];t instanceof dt&&(i[e]=this.bild(t))}r.defines={...r.defines,...t,...this.vieleWaende?{WAENDE:40}:{}};let[a,o]=[e.onBeforeCompile,e.customProgramCacheKey];return r.onBeforeCompile=(t,r)=>{a.call(e,t,r),c0(t,this.werte),Object.assign(t.uniforms,n)},r.customProgramCacheKey=()=>`raum|${o.call(e)}`,r}platzFuerWaende(e){if(e!==this.vieleWaende){this.vieleWaende=e;for(let t of this.fertig.values())t.defines&&(e?t.defines.WAENDE=40:delete t.defines.WAENDE,t.needsUpdate=!0)}}einmal(e,t){let n=this.fertig.get(e);return n||(n=t(),this.fertig.set(e,n)),n}moebel(e){return this.einmal(e,()=>this.beleuchtet(e,{GRUPPE:``}))}raum(e,t){return this.einmal(`${e}/${t}`,()=>{if(e===`decke`&&t===`glatt`)return this.beleuchtet(new M({color:`#ebeae5`,roughness:1}),{RAUMFLAECHE:``,GRUPPE:``,MATT:``});if(e===`decke`)return this.beleuchtet(pt(),{RAUMFLAECHE:``,GRUPPE:``,MATT:``,FUGEN:``});let n=ut(t);return this.beleuchtet(n,{RAUMFLAECHE:``,...n.roughness<.99?{SPIEGELBODEN:``}:{MATT:``}})})}einbau(e,t=`weiss`){return this.einmal(e===`rahmen`?`einbau/rahmen/${t}`:`einbau/${e}`,()=>{if(e===`scheibe`)return f0(this.werte);if(e===`schild`)return m0(this.werte);if(e===`leuchtfeld`)return p0(this.werte,new G(.62,.8,0));if(e===`roehre`)return p0(this.werte,new G(1.5,1.5,0));if(e===`raster`)return p0(this.werte,new G(.34,.2,0));let n=e.startsWith(`flur`),r=new M(e===`rahmen`?_y[t]:gy[e]??{color:`#cccccc`}),i=this.beleuchtet(r,{GRUPPE:``,...e2.has(e)?{MATT:``}:{},...n?{FLUR:``}:{},...e===`schnitt`?{SCHNITT:``}:{},...t2.has(e)?{HELL:``}:{}});return(n||e===`schnitt`)&&(i.side=2),i})}entsorgen(){for(let e of this.fertig.values())e.dispose();for(let{kopie:e}of this.bilder.values())e.dispose();this.waende.entsorgen(),this.fertig.clear(),this.bilder.clear()}},i2=.74,a2=.82,o2=i2*a2,s2=[.78,.765,.735],c2=(e,t)=>[t[0]*e,t[1]*e,t[2]*e],l2=(e,t=0)=>.2126*e[t]+.7152*e[t+1]+.0722*e[t+2],u2=(e,t)=>{let n=l2(e);return[n+(e[0]-n)*t,n+(e[1]-n)*t,n+(e[2]-n)*t]},d2={boden:.45,wand:.9,decke:.5},f2=.45,p2=1.24;function m2(e,t){return t===`abend`?{zeit:t,himmel:c2(26,[.4,.62,1.2]),horizont:c2(9,[.62,.72,1]),grund:c2(4,[.8,.85,1]),sonne:null,leuchten:c2(430,[1.13,.98,.72])}:{zeit:t,himmel:c2(4300,[.9,.98,1.1]),horizont:c2(1500,[.86,1,.74]),grund:c2(950,[.95,1,.86]),sonne:{zu:h2(e),farbe:c2(7e3,[1.1,1,.84])},leuchten:c2(e.waende.some(e=>e.loecher.some(e=>e.art===`fenster`))?180:330,[1.13,.98,.74])}}function h2(e){let t=ct(e.waende),n=38*Math.PI/180,r=37*Math.PI/180,[i,a]=[-t.innen[0],-t.innen[1]],[o,s]=[Math.cos(n),Math.sin(n)];return[(i*o-a*s)*Math.cos(r),Math.sin(r),(i*s+a*o)*Math.cos(r)]}var g2=.25,_2=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function e4(e,t,n){let r=_2(-.06,.03,t),i=_2(.08,.3,t),a=.82+.36*Math.max(0,t);for(let t=0;t<3;t+=1){let o=e.grund[t]+(e.horizont[t]-e.grund[t])*r;n[t]=o+(e.himmel[t]*a-o)*i}return n}function t4(e,t,n,r,i){for(let a of e.waende){let o=t[0]*a.innen[0]+t[2]*a.innen[1];if(o>-1e-4||!a.loecher.length)continue;let s=-((n-a.a[0])*a.innen[0]+(i-a.a[1])*a.innen[1]+oa)/o;if(s<=0)continue;let[c,l,u]=[n+t[0]*s,r+t[1]*s,i+t[2]*s],d=(c-a.a[0])*a.entlang[0]+(u-a.a[1])*a.entlang[1];for(let t of a.loecher)if(t.art===`fenster`&&d>t.von&&d<t.bis&&l>t.unten&&l<t.oben)return e.konvex||y(e,n,i,c+a.innen[0]*.2,u+a.innen[1]*.2)?1:0}return 0}function n4(e){let t=()=>new Float64Array(e);return{n:0,x:t(),y:t(),z:t(),nx:t(),ny:t(),nz:t(),a:t(),ecken:new Float64Array(e*12),farbe:new Float64Array(e*3)}}function r4(e,t,n,r,i,a,o){let s=e.n;e.x[s]=t[0],e.y[s]=t[1],e.z[s]=t[2],e.nx[s]=i[0],e.ny[s]=i[1],e.nz[s]=i[2],e.a[s]=4*Math.hypot(n[0],n[1],n[2])*Math.hypot(r[0],r[1],r[2])*a,[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([i,a],o)=>{for(let c=0;c<3;c+=1)e.ecken[s*12+o*3+c]=t[c]+n[c]*i+r[c]*a});for(let t=0;t<3;t+=1)e.farbe[s*3+t]=o[t];e.n+=1}function i4(e,t,n,r,i,a,o,s){let c=0,l=o[s+9]-e,u=o[s+10]-t,d=o[s+11]-n,f=Math.sqrt(l*l+u*u+d*d);for(let p=0;p<12;p+=3){let m=o[s+p]-e,h=o[s+p+1]-t,g=o[s+p+2]-n,_=Math.sqrt(m*m+h*h+g*g),v=u*g-d*h,y=d*m-l*g,b=l*h-u*m,x=Math.sqrt(v*v+y*y+b*b);if(x>1e-12&&f>1e-9&&_>1e-9){let e=(l*m+u*h+d*g)/(f*_);c+=Math.acos(e>1?1:e<-1?-1:e)*(v*r+y*i+b*a)/x}l=m,u=h,d=g,f=_}return Math.abs(c)/(2*Math.PI)}function a4(e,t,n,r,i,a,o,s){let c=e.x[t]-n,l=e.y[t]-r,u=e.z[t]-i,d=c*a+l*o+u*s;if(d<=0)return 0;let f=-(c*e.nx[t]+l*e.ny[t]+u*e.nz[t]);if(f<=0)return 0;let p=c*c+l*l+u*u,m=e.a[t];if(p<5*m){let c=t*12;for(let t=0;t<12;t+=3)if((e.ecken[c+t]-n)*a+(e.ecken[c+t+1]-r)*o+(e.ecken[c+t+2]-i)*s<-.02)return d*f*m/(p*(Math.PI*p+m));return i4(n,r,i,a,o,s,e.ecken,c)}return d*f*m/(p*(Math.PI*p+m))}var o4={tag:.5,abend:.38};function*s4(e,t,n=1){let{x1:r,x2:i,z1:a,z2:o}=e.rahmen,{hoehe:s}=e,c=e.waende.reduce((e,t)=>e+t.laenge,0),l=2*e.flaeche+c*s,u=Math.max(.3,Math.sqrt(l/(1100*n))),[d,f]=[Math.max(2,Math.round((i-r)/u)),Math.max(2,Math.round((o-a)/u))],p=Math.max(3,Math.round(s/u)),m=e.waende.map(e=>Math.max(1,Math.round(e.laenge/u))),h=n4(2*d*f+m.reduce((e,t)=>e+t,0)*p),[g,_]=[(i-r)/d,(o-a)/f],v=c2(.95,u2(e.farben.boden,d2.boden));for(let t=0;t<d;t+=1)for(let n=0;n<f;n+=1){let i=0;for(let o=0;o<5;o+=1)for(let s=0;s<5;s+=1)A(e,r+(t+(o+.5)/5)*g,a+(n+(s+.5)/5)*_)&&(i+=.04);if(i<.03)continue;let[o,c]=i>.99?[r+(t+.5)*g,a+(n+.5)*_]:D(e,r+(t+.5)*g,a+(n+.5)*_,.05);r4(h,[o,0,c],[g/2,0,0],[0,0,_/2],[0,1,0],i,v),r4(h,[o,s,c],[g/2,0,0],[0,0,_/2],[0,-1,0],i,s2)}let b=h.n;e.waende.forEach((t,n)=>{let[r,i]=[t.laenge/m[n],s/p];for(let a=0;a<m[n];a+=1)for(let n=0;n<p;n+=1){let[o,s]=[(a+.5)*r,(n+.5)*i],c=c2(.93,u2(ue(t.farben,o-r/2,o+r/2,s-i/2,s+i/2),d2.wand)),l=(e,t)=>{let n=Math.max(0,Math.min(o+r/2,e.bis)-Math.max(o-r/2,e.von))/r*(Math.max(0,Math.min(s+i/2,e.oben)-Math.max(s-i/2,e.unten))/i);for(let e=0;e<3;e+=1)c[e]+=(t[e]-c[e])*n};for(let e of t.loecher)l(e,e.art===`fenster`?[.16,.17,.18]:[.5,.48,.45]);for(let n of e.wandteile)n.wand===t.nr&&n.typ===`tafel`&&l(n,[.05,.12,.085]);r4(h,[t.a[0]+t.entlang[0]*o,s,t.a[1]+t.entlang[1]*o],[t.entlang[0]*r/2,0,t.entlang[1]*r/2],[0,i/2,0],[t.innen[0],0,t.innen[1]],1,c)}}),yield;let x=e.waende.flatMap(e=>e.loecher.filter(e=>e.art===`fenster`).map(t=>({w:e,l:t}))),S=x.map(({l:e})=>[Math.max(1,Math.round((e.bis-e.von)/.55)),Math.max(1,Math.round((e.oben-e.unten)/.5))]),C=n4(S.reduce((e,[t,n])=>e+t*n,0));x.forEach(({w:e,l:t},n)=>{let[r,i]=S[n],[a,o]=[(t.bis-t.von)/r,(t.oben-t.unten)/i];for(let n=0;n<r;n+=1)for(let r=0;r<i;r+=1){let[i,s]=[t.von+(n+.5)*a,t.unten+(r+.5)*o];r4(C,[e.a[0]+e.entlang[0]*i-e.innen[0]*oa,s,e.a[1]+e.entlang[1]*i-e.innen[1]*oa],[e.entlang[0]*a/2,0,e.entlang[1]*a/2],[0,o/2,0],[e.innen[0],0,e.innen[1]],i2*a2,[1,1,1])}});let w=n4(e.leuchten.length);for(let t of e.leuchten)r4(w,[t.x,t.unten-.005,t.z],[t.entlang[0]*t.laenge/2,0,t.entlang[1]*t.laenge/2],[-t.entlang[1]*t.breite/2,0,t.entlang[0]*t.breite/2],[0,-1,0],1,[1,1,1]);let T=n4(e.leuchten.length);for(let t of e.leuchten)t.unten<s-.07-.01&&r4(T,[t.x,t.unten+cn,t.z],[t.entlang[0]*t.laenge/2,0,t.entlang[1]*t.laenge/2],[-t.entlang[1]*t.breite/2,0,t.entlang[0]*t.breite/2],[0,1,0],1,[1,1,1]);let E=w.a.reduce((e,t)=>e+t,0)+g2*T.a.reduce((e,t)=>e+t,0),O=c2(e.flaeche/(Math.PI*E*.56),t.leuchten),k=e.konvex?null:e,j=[0,0,0],ee=(e,n,r,i,a,o,s,c)=>{let[l,u,d]=[0,0,0];for(let s=0;s<C.n;s+=1){let c=a4(C,s,e,n,r,i,a,o);if(c<=0||k&&!y(k,e,r,C.x[s]+C.nx[s]*.2,C.z[s]+C.nz[s]*.2))continue;let f=C.y[s]-n;e4(t,f/Math.sqrt((C.x[s]-e)**2+f*f+(C.z[s]-r)**2),j);let p=c*Math.PI*i2*a2*(C.a[s]>0);l+=j[0]*p,u+=j[1]*p,d+=j[2]*p}for(let t=0;t<w.n;t+=1){let s=w.y[t]-n,c=a4(w,t,e,n,r,i,a,o)*Math.PI*_2(.1,.55,s/Math.sqrt((w.x[t]-e)**2+s*s+(w.z[t]-r)**2));c<=0||k&&!y(k,e,r,w.x[t],w.z[t])||(l+=O[0]*c,u+=O[1]*c,d+=O[2]*c)}for(let t=0;t<T.n;t+=1){let s=a4(T,t,e,n,r,i,a,o)*Math.PI*g2;s<=0||k&&!y(k,e,r,T.x[t],T.z[t])||(l+=O[0]*s,u+=O[1]*s,d+=O[2]*s)}s[c]=l,s[c+1]=u,s[c+2]=d};for(let e=0;e<C.n;e+=1)C.a[e]/=i2*a2;let M=h.n,te=new Float64Array(M*3);for(let n=0;n<M;n+=1){if(ee(h.x[n]+h.nx[n]*.01,h.y[n]+h.ny[n]*.01,h.z[n]+h.nz[n]*.01,h.nx[n],h.ny[n],h.nz[n],te,n*3),t.sonne){let r=t.sonne.zu,i=h.nx[n]*r[0]+h.ny[n]*r[1]+h.nz[n]*r[2];if(i>0){let a=0;for(let t=0;t<4;t+=1)for(let i=0;i<4;i+=1){let[o,s]=[(t+.5)/4,(i+.5)/4],c=n*12,l=e=>h.ecken[c+e]+(h.ecken[c+3+e]-h.ecken[c+e])*o+(h.ecken[c+9+e]-h.ecken[c+e])*s;a+=t4(e,r,l(0),l(1),l(2))/16}for(let e=0;e<3;e+=1)te[n*3+e]+=t.sonne.farbe[e]*i*a*i2*a2}}n%60==59&&(yield)}let ne=new Float32Array(M*M);for(let e=0;e<M;e+=1){let[t,n,r]=[h.x[e]+h.nx[e]*.01,h.y[e]+h.ny[e]*.01,h.z[e]+h.nz[e]*.01];for(let i=0;i<M;i+=1){if(e===i)continue;let a=a4(h,i,t,n,r,h.nx[e],h.ny[e],h.nz[e]);a>0&&(!k||y(k,t,r,h.x[i]+h.nx[i]*.01,h.z[i]+h.nz[i]*.01))&&(ne[e*M+i]=a)}e%40==39&&(yield)}let N=new Float64Array(M*3);for(let e=0;e<M*3;e+=1)N[e]=te[e]*h.farbe[e];for(let e=0;e<5;e+=1){let e=new Float64Array(M*3);for(let t=0;t<M;t+=1){let[n,r,i,a]=[0,0,0,0],o=t*M;for(let e=0;e<M;e+=1){let t=ne[o+e];a+=t,n+=t*N[e*3],r+=t*N[e*3+1],i+=t*N[e*3+2]}let s=a>1.02?1/a:1;e[t*3]=h.farbe[t*3]*(te[t*3]+n*s),e[t*3+1]=h.farbe[t*3+1]*(te[t*3+1]+r*s),e[t*3+2]=h.farbe[t*3+2]*(te[t*3+2]+i*s)}N.set(e),yield}let re=Math.max(.16,Math.sqrt(l/(8200*n))),P=R(e,{boden:re*.85,decke:re*1.25,wand:re}),F=new Float32Array(P.breite*P.hoehe*4),ie=0,ae=function*(e,t,n){for(let r=0;r<e.h;r+=1)for(let i=0;i<e.b;i+=1){let a=t(i/(e.b-1),r/(e.h-1)),[o,s,c]=[a[0]+n[0]*.004,a[1]+n[1]*.004,a[2]+n[2]*.004],l=((e.y+r)*P.breite+e.x+i)*4;ee(o,s,c,n[0],n[1],n[2],F,l);let[u,d,f,p]=[0,0,0,0];for(let e=0;e<M;e+=1){let t=a4(h,e,o,s,c,n[0],n[1],n[2]);t<=0||k&&!y(k,o,c,h.x[e]+h.nx[e]*.01,h.z[e]+h.nz[e]*.01)||(p+=t,u+=t*N[e*3],d+=t*N[e*3+1],f+=t*N[e*3+2])}let m=p>1.02?1/p:1;F[l]+=u*m,F[l+1]+=d*m,F[l+2]+=f*m,F[l+3]=1,(ie+=1)%80==0&&(yield)}},I=(t,n,s)=>{let[c,l]=[r+Math.max(.015,Math.min(i-r-.015,t*(i-r))),a+Math.max(.015,Math.min(o-a-.015,n*(o-a)))],u=D(e,c,l,.015);return[u[0],s,u[1]]};yield*ae(P.boden,(e,t)=>I(e,t,0),[0,1,0]),yield*ae(P.decke,(e,t)=>I(e,t,s),[0,-1,0]);for(let[t,n]of e.waende.entries())yield*ae(P.waende[t],(e,t)=>{let r=Math.max(.015,Math.min(n.laenge-.015,e*n.laenge));return[n.a[0]+n.entlang[0]*r,Math.max(.015,Math.min(s-.015,t*s)),n.a[1]+n.entlang[1]*r]},[n.innen[0],0,n.innen[1]]);let[oe,se]=[0,0],ce=[0,0,0];for(let e=0;e<M;e+=1){let t=h.a[e]*(e<b?.8:1),[n,r]=[Math.max(.02,l2(h.farbe,e*3)),l2(N,e*3)];oe+=Math.log(Math.max(1e-4,r/n*.62*(n/.62)**.22))*t,se+=t;for(let n=0;n<3;n+=1)ce[n]+=N[e*3+n]/Math.max(1e-6,h.farbe[e*3+n])*t}let L=l2(ce),le=ce.map(e=>(L/Math.max(1e-9,e))**(t.zeit===`abend`?.58:.72)),de=o4[t.zeit]*Math.PI/Math.exp(oe/se)/Math.PI,fe=le.map(e=>e*de*Math.PI);for(let e=0;e<F.length;e+=4)F[e]*=fe[0],F[e+1]*=fe[1],F[e+2]*=fe[2];for(let e=0;e<P.decke.h;e+=1)for(let t=0;t<P.decke.b;t+=1){let n=((P.decke.y+e)*P.breite+P.decke.x+t)*4,r=c2(p2,u2([F[n],F[n+1],F[n+2]],d2.decke));for(let e=0;e<3;e+=1)F[n+e]=r[e]}for(let e of P.waende)for(let t=0;t<e.h;t+=1)for(let n=0;n<e.b;n+=1){let r=((e.y+t)*P.breite+e.x+n)*4,i=u2([F[r],F[r+1],F[r+2]],f2);for(let e=0;e<3;e+=1)F[r+e]=i[e]}_e(P,F);let pe=e=>[e[0]*fe[0],e[1]*fe[1],e[2]*fe[2]],me=R(e,{boden:Math.max(.35,u),decke:Math.max(.35,u),wand:Math.max(.3,u*.8)}),he=new Float32Array(me.breite*me.hoehe*4),ge=(e,t,n,r,i,a)=>{for(let o=0;o<e.h;o+=1)for(let s=0;s<e.b;s+=1){let c=i(s/(e.b-1),o/(e.h-1)),l=[0,0,0],d=0;for(let e=t;e<n;e+=r){let t=(h.x[e]-c[0])**2+(h.y[e]-c[1])**2+(h.z[e]-c[2])**2,n=Math.exp(-t/(.5*u*u))+1e-9;d+=n;for(let t=0;t<3;t+=1)l[t]+=n*N[e*3+t]}let f=l.map(e=>e/d/Math.PI);a?.(c,f);let p=((e.y+o)*me.breite+e.x+s)*4;for(let e=0;e<3;e+=1)he[p+e]=f[e]*fe[e];he[p+3]=1}},et=.42;ge(me.boden,0,b,2,(e,t)=>I(e,t,0)),ge(me.decke,1,b,2,(e,t)=>I(e,t,s),(e,t)=>{for(let n=0;n<w.n;n+=1){let r=w.a[n]*Math.exp(-((w.x[n]-e[0])**2+(w.z[n]-e[2])**2)/(2*et*et))/(2*Math.PI*et*et);for(let e=0;e<3;e+=1)t[e]+=O[e]*r}});let tt=b;for(let[t,n]of e.waende.entries()){let e=tt+m[t]*p;ge(me.waende[t],tt,e,1,(e,t)=>[n.a[0]+n.entlang[0]*e*n.laenge,t*s,n.a[1]+n.entlang[1]*e*n.laenge]),tt=e}_e(me,he);let nt=0;for(let e=0;e<M;e+=1)nt+=l2([0,1,2].map(t=>N[e*3+t]/Math.max(1e-6,h.farbe[e*3+t])*fe[t]))*h.a[e]/l;return{lage:{...t,himmel:pe(t.himmel),horizont:pe(t.horizont),grund:pe(t.grund),leuchten:pe(t.leuchten),sonne:t.sonne&&{zu:t.sonne.zu,farbe:c2(a2,pe(t.sonne.farbe))}},atlas:P,karte:F,grob:me,leuchtdichte:he,leuchten:pe(O),mittel:nt,faktor:fe}}async function c4(e,t,n,r=()=>!1,i=10){let a=s4(e,t);for(;;){let e=performance.now()+i;for(;performance.now()<e;){let e=a.next();if(e.done)return e.value}do if(await new Promise(e=>{setTimeout(e,r()?30:0)}),!n())return null;while(r())}}var l4={hoch:{punkte:23e5,msaa:4,schatten:1024,gruppen:180,durchgaenge:96,spiegel:.5},mittel:{punkte:13e5,msaa:4,schatten:1024,gruppen:110,durchgaenge:64,spiegel:.4},niedrig:{punkte:7e5,msaa:0,schatten:512,gruppen:60,durchgaenge:40,spiegel:0}},u4=[30,46,63],d4=64,f4=.2,p4=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,m4=(e=0)=>new Promise(t=>{setTimeout(t,e)}),h4=class{r;form=new rt;netz;kamera=new gn;constructor(e){this.r=e,this.form.setAttribute(`position`,new nn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.form.setAttribute(`uv`,new nn(new Float32Array([0,0,2,0,0,2]),2)),this.netz=new mr(this.form),this.netz.frustumCulled=!1}zeichnen(e,t){this.netz.material=e,this.r.setRenderTarget(t),this.r.render(this.netz,this.kamera)}probe(e){return new mr(this.form,e)}entsorgen(){this.form.dispose()}},g4=e=>{let t=new Uint16Array(e.length);for(let n=0;n<e.length;n+=1)t[n]=_i.toHalfFloat(Math.min(6e4,e[n]));return t};function _4(e,t){let n=new ei(g4(t),e.breite,e.hoehe,tn,ia);return n.minFilter=Y,n.magFilter=Y,n.needsUpdate=!0,n}var e3={blending:5,blendEquation:100,blendSrc:213,blendDst:214,blendSrcAlpha:213,blendDstAlpha:214,transparent:!0,depthTest:!1,depthWrite:!1},t3=160,n3=new Map,r3=new Map;async function i3(e,t,n,r,i=()=>!1){let a=`${n}|${JSON.stringify([e.ecken_cm,e.hoehe_cm,e.oeffnungen,e.festes,e.oberflaechen])}`,o=n3.get(a);if(o)return o;let s=r3.get(a);if(s)s.warter.push({weiter:r,ruht:i});else{let e=[{weiter:r,ruht:i}];s={warter:e,licht:c4(t,m2(t,n),()=>e.some(e=>e.weiter()),()=>e.every(e=>!e.weiter()||e.ruht())).finally(()=>r3.delete(a))},r3.set(a,s)}let c=await s.licht;return c?(n3.set(a,c),n3.size>8&&n3.delete(n3.keys().next().value),r()?c:null):r()?i3(e,t,n,r,i):null}var a3=class{werte=_1();r;form=null;licht=null;stand=null;guete;rahmenZeigen=!0;bericht={aussichtMs:0,lichtMs:0,bilder:0,gruppen:0};szene=new S;schattenszene=new S;auswahlszene=new S;stoffe;moebel;lauf;kamera=new V(50,1,.06,160);spiegelkamera=new V(50,1,.06,160);lichtkamera=new V;gruppe=ty();sonne=gv();schattenstoff=new de({side:2,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3});auswahlstoff=new de({color:0xffffff,side:2});sucher=new hr;suchnetz=new mr(void 0,this.auswahlstoff);raumteile=[];boden=null;felder=[];feste=new _t;kiste=new _t;schattenbild;sonnenbild;feinbild=null;glatt=null;gittersumme=null;gittergrund=null;gitterfertig=null;orte=null;bild=null;summe=null;anfangsbild=null;spiegel=null;vorbild=null;marken=null;gemerkt=null;markenmatrix=new b;markenauge=new G;kleinstoff=sh();merkstoff=ch();blendestoff=lh();markiert=!1;schein=null;maske=null;ausblick;modell=null;maler=null;sonde=null;weichzeichner=null;schwarz=new ai;lichttexturen=[];feinflaeche=null;feinstoff;glattstoff;gitterstoff;gitterschluss;mischstoff;scheinstoff=uh();ausgabestoff=fh();flockenstoff=dh();ausblickstoff=d0();flachkamera=new gn;breite=1;hoehe=1;gruppenNr=0;lichtstand=0;ersterStand=!0;durchgang=0;bildAlt=!0;rahmenAlt=!1;lichtVeraltet=!1;ruhtSeit=0;letzterTakt=0;gezeichneterStand=null;fahrt=null;deck=new Float32Array(42).fill(1);tempo=3;gearbeitet=!1;auswahl=[];entsorgt=!1;constructor(e,t=`hoch`){this.guete=t,this.r=new rh({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`}),this.r.autoClear=!1,this.r.outputColorSpace=O,this.r.toneMapping=0,this.r.setPixelRatio(1),this.lauf=new h4(this.r),this.stoffe=new r2(this.werte,Math.min(8,this.r.capabilities.getMaxAnisotropy())),this.moebel=new pi(this.szene,this.schattenszene,this.stoffe,this.schattenstoff),this.schattenbild=this.tiefenbild(l4[t].schatten*2),this.sonnenbild=this.tiefenbild(2048),this.ausblick=new U(l0,512,{type:ia,depthBuffer:!1,minFilter:lt,magFilter:Y,generateMipmaps:!0,wrapS:le,wrapT:mi});let n={...this.werte,uOrte:{value:null},uVolHoehe:{value:new J},uOhneSchatten:{value:0}};this.feinstoff=new B({glslVersion:ln,uniforms:n,...e3,vertexShader:`in vec3 ort; in vec3 richtung; out vec3 vOrt; flat out vec3 vRichtung; void main() { vOrt = ort; vRichtung = richtung; gl_Position = vec4(position, 1.0); }`,fragmentShader:`precision highp sampler2DShadow; in vec3 vOrt; flat in vec3 vRichtung; layout(location = 0) out vec4 aMit; layout(location = 1) out vec4 aOhne;
${t0}
${n0}
void main() { vec3 mit; vec3 ohne; lichtgruppe(vOrt + vRichtung * 0.012, vRichtung, mit, ohne); aMit = vec4(mit, 1.0); aOhne = vec4(ohne, 1.0); }`}),this.glattstoff=new B({glslVersion:ln,uniforms:{uMit:{value:null},uOhne:{value:null},uMass:{value:new J(1,1)},uZweiter:{value:0}},...e3,vertexShader:`in vec4 blatt; in float weit; flat out vec4 vBlatt; flat out float vWeit; void main() { vBlatt = blatt; vWeit = weit; gl_Position = vec4(position, 1.0); }`,fragmentShader:`flat in vec4 vBlatt; flat in float vWeit; layout(location = 0) out vec4 aus; uniform sampler2D uMit, uOhne; uniform vec2 uMass; uniform float uZweiter;
vec3 anteil(vec2 px) { vec2 uv = clamp(px, vBlatt.xy, vBlatt.zw) / uMass; vec3 m = textureLod(uMit, uv, 0.0).rgb; return uZweiter > 0.5 ? m : clamp((m + 1e-3) / (textureLod(uOhne, uv, 0.0).rgb + 1e-3), 0.0, 1.0); }
void main() {
  vec3 hier = anteil(gl_FragCoord.xy); vec3 summe = hier; float gewicht = 1.0;
  float weit = uZweiter > 0.5 ? vWeit : vWeit * 0.36; float kante = uZweiter > 0.5 ? 0.075 : 0.14;
  for (int i = 0; i < 24; i++) {
    float r = sqrt((float(i) + 0.5) / 24.0); float a = float(i) * 2.39996323 + uZweiter * 1.1;
    vec3 da = anteil(gl_FragCoord.xy + weit * r * vec2(cos(a), sin(a)));
    float d = (da.g - hier.g) / kante; float w = exp(-d * d - 1.2 * r * r);
    summe += da * w; gewicht += w;
  }
  aus = vec4(summe / gewicht, 1.0);
}`}),this.gitterstoff=new B({glslVersion:ln,uniforms:n,...e3,vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp sampler2DShadow; layout(location = 0) out vec4 aMit; layout(location = 1) out vec4 aOhne;
uniform highp sampler2D uOrte; uniform vec3 uVolGitter; uniform vec2 uVolHoehe; uniform float uOhneSchatten;
${t0}
${n0}
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy); ivec3 g = ivec3(uVolGitter + 0.5);
  int f = px.x / g.x; ivec3 c = ivec3(px.x - f * g.x, px.y / g.z, px.y % g.z);
  vec2 xz = texelFetch(uOrte, ivec2(c.x, c.z), 0).xy;
  vec3 p = vec3(xz.x, uVolHoehe.x + uVolHoehe.y * float(c.y), xz.y);
  vec3 n = f == 0 ? vec3(1.0, 0.0, 0.0) : f == 1 ? vec3(-1.0, 0.0, 0.0) : f == 2 ? vec3(0.0, 1.0, 0.0) : f == 3 ? vec3(0.0, -1.0, 0.0) : f == 4 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 0.0, -1.0);
  vec3 mit; vec3 ohne; lichtgruppe(p, n, mit, ohne);
  // Anteil der Richtungen, in die der Punkt frei sieht. Fast null heißt: Er steckt in einem Möbel
  float frei = uOhneSchatten > 0.5 ? 1.0 : 0.25 * (schatten(0, p) + schatten(1, p) + schatten(2, p) + schatten(3, p));
  aMit = vec4(uOhneSchatten > 0.5 ? ohne : mit, frei); aOhne = vec4(ohne, 1.0);
}`}),this.gitterschluss=new B({uniforms:{uMit:{value:null},uOhne:{value:null},uGrundgitter:{value:null}},vertexShader:p4,...e3,fragmentShader:`varying vec2 vUv; uniform sampler2D uMit, uOhne, uGrundgitter;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy); vec4 m = texelFetch(uMit, p, 0); vec3 o = texelFetch(uOhne, p, 0).rgb; vec3 g = texelFetch(uGrundgitter, p, 0).rgb;
  float v = smoothstep(0.015, 0.16, m.a) + 0.002;
  gl_FragColor = vec4(g * clamp((m.rgb + 1e-3) / (o + 1e-3), 0.0, 1.0) * v, v);
}`}),this.mischstoff=new B({uniforms:{uBild:{value:null}},vertexShader:p4,fragmentShader:`varying vec2 vUv; uniform sampler2D uBild; void main() { gl_FragColor = texture2D(uBild, vUv); }`,...e3})}leeren(e){this.r.setRenderTarget(e),this.r.clear(!1,!0,!1)}tiefenbild(e){let t=new U(e,e,{format:v,type:li,minFilter:L,magFilter:L,generateMipmaps:!1}),n=new ci(e,e,rn);return n.compareFunction=515,n.minFilter=Y,n.magFilter=Y,t.depthTexture=n,this.leeren(t),t}async raumBauen(e,t,n=()=>!0,r=!1){let i=gr(e);this.gestaltungNr+=1;let a=performance.now(),o=await i3(e,i,t,()=>n()&&!this.entsorgt);if(!o||!n()||this.entsorgt)return!1;this.bericht.lichtMs=performance.now()-a,e.oberflaechen?.je_wand?.some(e=>e.schrift)&&await tt();let s=r?null:await this.modellHolen(i,t,n);return!n()||this.entsorgt?(s!==this.modell&&s?.bild.dispose(),!1):(this.modellSetzen(s),this.stoffe.waendeSetzen(e),this.aufbauen(i,o),this.aussichtEinsetzen(i),this.aussichtFehlt=r&&!this.einfach&&g0(i.waende)!==null,this.aussichtFehlt&&(this.werte.uAusblickLage.value.z=t===`abend`?.15:3),!this.form&&(await this.uebersetzen([this.szene,this.schattenszene,this.proben()]),!n()||this.entsorgt)?!1:(this.form=i,this.licht=o,this.belichten(i),!0))}einfach=!1;ausblickGuete=null;aussichtFehlt=!1;hell=1;modellHolen(e,t,n){let r=this.malt.then(()=>n()&&!this.entsorgt?this.modellMalen(e,t,n):null);return this.malt=r.catch(()=>null),r}malt=Promise.resolve();async modellMalen(e,t,n){let r=g(),i=g0(e.waende);if(!i||this.einfach)return null;let a=this.ausblickGuete??this.guete,o=[r,t,a,i.von.toFixed(2),i.spanne.toFixed(2)].join(`|`);if(this.modell?.schluessel===o)return this.modell;try{this.maler??=new u1(this.r);let e=performance.now(),s=await this.maler.zeichnen(r,t,i,h0[a],()=>n()&&!this.entsorgt,()=>this.aufgeholt(),e=>this.uebersetzen([e]));return this.bericht.aussichtMs=performance.now()-e,s&&{schluessel:o,art:r,bereich:i,bild:s}}catch(e){return console.warn(`Aussicht`,e),null}}modellSetzen(e){e!==this.modell&&(this.modell?.bild.dispose(),this.modell=e)}aussichtEinsetzen(e){let[t,n]=[this.werte,this.modell];t.uAusblick.value=(n?.bild??this.ausblick).texture;let[r,i]=ct(e.waende).innen;n?t.uAusblickLage.value.set(Math.atan2(-i,-r)+n.bereich.von,n.bereich.spanne,1,i1[n.art]):t.uAusblickLage.value.set(0,2*Math.PI,1,0),t.uAusblickMitte.value.set(e.mitte[0],1.45,e.mitte[1]),this.hell=t.uAusblickLage.value.z=n?n.schluessel.includes(`|abend|`)?1.9:n.art===`schnee`?.27:.33:1}async aussichtWechseln(e){let[t,n]=[this.form,this.licht?.lage.zeit];if(!t||!n)return!1;let r=await this.modellHolen(t,n,e);if(!e()||this.entsorgt||this.form?.waende.length!==t.waende.length)return r!==this.modell&&r?.bild.dispose(),!1;this.modellSetzen(r);let i=this.werte.uAusblickLage.value.z;return this.aussichtEinsetzen(this.form),this.sondeAufnehmen(this.form),this.messungAbschliessen(),this.aussichtFehlt&&(this.werte.uAusblickLage.value.z=i),this.aussichtFehlt=!1,this.neuZeichnen(),!0}proben(){let e=new S;for(let t of[this.ausblickstoff,this.gitterstoff,this.gitterschluss,this.mischstoff,this.scheinstoff,this.ausgabestoff,this.flockenstoff,this.kleinstoff,this.merkstoff,this.blendestoff])e.add(this.lauf.probe(t));for(let t of[this.feinstoff,this.glattstoff])e.add(new mr(this.feinflaeche.geometry,t));return e}uebersetzt=new WeakSet;async uebersetzen(e){let t=performance.now()+2e4;for(let t of e)this.r.compile(t,this.kamera);await this.aufgeholt(t);for(let e of[...this.r.info.programs??[]])if(!this.uebersetzt.has(e)){for(this.uebersetzt.add(e);!this.entsorgt&&!e.isReady()&&performance.now()<t;)await m4(8);if(this.entsorgt)return;e.getUniforms(),await m4()}}aufbauen(e,t){let n=this.werte;for(let e of this.raumteile)e.removeFromParent(),e.geometry.dispose();this.raumteile=[],this.lichttexturen.forEach(e=>e.dispose());let r=ca(e,t.atlas),{rahmen:i,hoehe:a}=e,[o,s]=[i.x2-i.x1,i.z2-i.z1];n.uRaum.value.set(i.x1,i.z1,a,0),n.uRaummass.value.set(o,s);let c=e.waende.length>12;this.stoffe.platzFuerWaende(c);for(let e of[this.feinstoff,this.gitterstoff])!!e.defines.WAENDE!==c&&(e.defines=c?{WAENDE:40}:{},e.needsUpdate=!0);n.uWandzahl.value=Math.min(e.waende.length,40),e.waende.slice(0,40).forEach((e,r)=>{n.uWaende.value[r].set(e.a[0],e.a[1],e.innen[0],e.innen[1]),n.uWandlauf.value[r].set(e.entlang[0],e.entlang[1],e.laenge),n.uWandplatz.value[r].set(...w(t.grob,t.grob.waende[r],e.laenge,a))}),n.uBodenplatz.value.set(...w(t.grob,t.grob.boden,o,s)),n.uDeckenplatz.value.set(...w(t.grob,t.grob.decke,o,s));let l=e.sperren.slice(0,n.uSperren.value.length);l.forEach(({a:e,b:t},r)=>n.uSperren.value[r].set(e[0],e[1],t[0],t[1])),n.uSperrzahl.value=l.length,this.lichttexturen=this.lichtbilder(t),this.lichtEinsetzen(t,this.lichttexturen),n.uLichtmass.value.set(t.atlas.breite,t.atlas.hoehe);let{lage:u}=t;this.ausblickstoff.uniforms.uAbend.value=+(u.zeit===`abend`),n.uKisteMin.value.set(i.x1,0,i.z1),n.uKisteMax.value.set(i.x2,a,i.z2);let d=(e,t)=>{let n=new mr(e,t);return n.frustumCulled=!1,n.matrixAutoUpdate=!1,this.raumteile.push(n),n};this.feste.makeEmpty();for(let t of r.flaechen){let n=d(t.geometrie,t.rolle===`wand`?this.stoffe.waende.material(t.wand,!1):this.stoffe.raum(t.rolle,t.rolle===`decke`?e.ausbau.decke:e.boden));this.szene.add(n),t.rolle===`boden`&&(this.boden=n)}for(let t of r.teile){if(this.szene.add(d(t.geometrie,t.stoff===`laibung`?this.stoffe.waende.material(t.wand,!0):this.stoffe.einbau(t.stoff,e.ausbau.fensterrahmen))),!t.wirft)continue;let n=d(t.geometrie,this.schattenstoff);n.layers.set(+(t.stoff===`rahmen`)),this.schattenszene.add(n),t.stoff!==`rahmen`&&(t.geometrie.computeBoundingBox(),this.feste.union(t.geometrie.boundingBox))}let f=d(r.sonnenhuelle,this.schattenstoff);if(f.layers.set(1),this.schattenszene.add(f),this.felder=_0(e),u.sonne){n.uSonneZu.value.set(...u.sonne.zu),_v(u.sonne.zu,new _t(new G(i.x1-.4,-.1,i.z1-.4),new G(i.x2+.4,a+.1,i.z2+.4)),this.sonne),n.uSonneMatrix.value.copy(this.sonne.karte);let e=this.sonne.linse.elements;n.uSonneRadius.value.set(.021*e[0]/2,.021*e[5]/2)}n.uSonneKarte.value=this.sonnenbild.depthTexture,n.uSchatten.value=this.schattenbild.depthTexture,this.lichtbilderAnlegen(e,r.fein);for(let e=0;e<42;e+=1)this.deck[e]=1,n.uDeckkraft.value[e]=1;this.moebel.setzen([])}lichtbilder(e){return[_4(e.grob,e.leuchtdichte),_4(e.atlas,e.karte)]}lichtEinsetzen(e,[t,n]){let[r,{lage:i,faktor:a}]=[this.werte,e];r.uGrob.value=t,r.uLichtkarte.value=n,r.uHimmel.value.set(...i.himmel),r.uHorizont.value.set(...i.horizont),r.uGrund.value.set(...i.grund),r.uLeuchten.value.set(...e.leuchten),r.uFlur.value.setScalar(e.mittel*.8),r.uLampenfarbe.value.set(1.12*a[0],.98*a[1],.76*a[2]).multiplyScalar(s3);let o=i.zeit===`abend`;r.uAusblickHell.value.set(...a).multiplyScalar((o?26*2.6:1634)*o2),i.sonne?r.uSonneFarbe.value.set(...i.sonne.farbe).multiplyScalar(o3):r.uSonneFarbe.value.set(0,0,0)}gestaltungNr=0;angleich=null;async gestalten(e){if(!this.form)return;this.gestaltungNr+=1;let t=this.gestaltungNr;if(e.oberflaechen?.je_wand?.some(e=>e.schrift)&&await tt(),t!==this.gestaltungNr||this.entsorgt)return;let n=gr(e);this.form=n,this.stoffe.waendeSetzen(e)&&this.neuZeichnen();let r=this.stoffe.raum(`boden`,n.boden);if(!this.boden||this.boden.material===r)return;let i=new S;i.add(new mr(this.boden.geometry,r)),await this.uebersetzen([i]),t!==this.gestaltungNr||this.entsorgt||(this.boden.material=r,this.neuZeichnen())}async lichtNachziehen(e,t,n){let r=()=>n()&&!this.entsorgt,i=gr(e),a=await i3(e,i,t,r),o=this.licht;if(!a||!r()||!o||!this.gittergrund||a===o)return!1;let s=this.lichtbilder(a),c=new U(this.gittergrund.width,this.gittergrund.height,{count:2,type:ia,depthBuffer:!1,generateMipmaps:!1,minFilter:L,magFilter:L});for(let e=0;e<t3;e+=20)if(this.lichtEinsetzen(a,s),this.gitterProben(c,e,e+20),this.lichtEinsetzen(o,this.lichttexturen),await this.aufgeholt(),!r())return c.dispose(),s.forEach(e=>e.dispose()),!1;this.lichttexturen.forEach(e=>e.dispose()),this.gittergrund.dispose(),this.gittergrund=c,this.gitterschluss.uniforms.uGrundgitter.value=c.textures[1],this.lichttexturen=s,this.licht=a,this.lichtEinsetzen(a,s),this.sondeAufnehmen(i),this.messungAbschliessen(),this.lichtstand=Math.min(this.lichtstand,3);let l=e=>Math.max(.5,Math.min(2,o.faktor[e]/a.faktor[e]));return this.angleich={von:new G(l(0),l(1),l(2)),seit:-1},this.neuZeichnen(),!0}belichten(e){this.lauf.zeichnen(this.ausblickstoff,this.ausblick),this.gitterGrundlage(),this.sondeAufnehmen(e),this.sonnenschatten(),this.ersterStand=!0,this.lichtstand=0,this.neuZeichnen()}lichtbilderAnlegen(e,t){for(let e of[this.feinbild,...this.glatt??[],this.gittersumme,this.gittergrund,this.gitterfertig])e?.dispose();this.orte?.dispose(),this.feinflaeche?.geometry.dispose();let n=this.werte,r={count:2,type:ia,depthBuffer:!1,generateMipmaps:!1,minFilter:Y,magFilter:Y};this.feinbild=new U(t.breite,t.hoehe,r);let i=()=>new U(t.breite,t.hoehe,{...r,count:1});this.glatt=[i(),i()],n.uFrei.value=this.glatt[1].texture;let[a,o,s,c,l,u]=[[],[],[],[],[],[]],{x1:d,x2:f,z1:p,z2:m}=e.rahmen,h=(e,n,r,i,d,f)=>{let p=a.length/3,m=Math.max(1.5,Math.min(60,f*(e.b-1)/n));for(let[c,f]of[[-1,-1],[e.b+1,-1],[e.b+1,e.h+1],[-1,e.h+1]]){a.push((e.x+c)/t.breite*2-1,(e.y+f)/t.hoehe*2-1,0);let[p,h]=[(c-.5)/(e.b-1)*n,(f-.5)/(e.h-1)*r];o.push(...i(p,h)),s.push(...d),l.push(e.x+.5,e.y+.5,e.x+e.b-.5,e.y+e.h-.5),u.push(m)}c.push(p,p+1,p+2,p,p+2,p+3)};h(t.boden,f-d,m-p,(e,t)=>[d+e,0,p+t],[0,1,0],.2),h(t.decke,f-d,m-p,(t,n)=>[d+t,e.hoehe,p+n],[0,-1,0],.8),e.waende.forEach((n,r)=>h(t.waende[r],n.laenge,e.hoehe,(e,t)=>[n.a[0]+n.entlang[0]*e,t,n.a[1]+n.entlang[1]*e],[n.innen[0],0,n.innen[1]],.55));let g=new rt;g.setAttribute(`position`,new nn(new Float32Array(a),3)),g.setAttribute(`ort`,new nn(new Float32Array(o),3)),g.setAttribute(`richtung`,new nn(new Float32Array(s),3)),g.setAttribute(`blatt`,new nn(new Float32Array(l),4)),g.setAttribute(`weit`,new nn(new Float32Array(u),1)),g.setIndex(c),this.feinflaeche=new mr(g,this.feinstoff),this.feinflaeche.frustumCulled=!1;let[_,v,y]=[f-d,m-p,e.hoehe],b=Math.max(.24,Math.cbrt(_*v*y/14e3)),x=(e,t)=>Math.max(3,Math.min(t,Math.round(e/b)+1)),[S,C,w]=[x(_,72),x(y,24),x(v,72)],T=.07,[E,O]=[(e,t)=>(e-2*T)/(t-1),T],k=new Float32Array(S*w*4);for(let t=0;t<S;t+=1)for(let n=0;n<w;n+=1){let[r,i]=D(e,d+O+t*E(_,S),p+O+n*E(v,w),.05);k.set([r,i,0,1],(n*S+t)*4)}this.orte=new ei(k,S,w,tn,an),this.orte.needsUpdate=!0,n.uVolGitter.value.set(S,C,w),n.uVolAb.value.set(d+O,O,p+O),n.uVolJe.value.set(1/E(_,S),1/E(y,C),1/E(v,w)),this.gitterstoff.uniforms.uOrte.value=this.orte,this.gitterstoff.uniforms.uVolHoehe.value.set(O,E(y,C));let A={...r,minFilter:L,magFilter:L};this.gittersumme=new U(S*6,C*w,A),this.gittergrund=new U(S*6,C*w,A),this.gitterfertig=new U(S*6,C*w,{...r,count:1}),n.uVolumen.value=this.gitterfertig.texture}gitterProben(e,t,n){let{rahmen:r,hoehe:i}=this.form;this.kiste.set(new G(r.x1,0,r.z1),new G(r.x2,i,r.z2)),this.gitterstoff.uniforms.uOhneSchatten.value=1;for(let r=t;r<n;r+=1)this.gruppeSetzen(r),this.gitterstoff.blendAlpha=1/(r+1),this.lauf.zeichnen(this.gitterstoff,e);this.gitterstoff.uniforms.uOhneSchatten.value=0}gitterGrundlage(){if(this.gitterschluss.blendAlpha=1,!this.gittergrund||!this.gittersumme||!this.gitterfertig||!this.form)return;this.gitterProben(this.gittergrund,0,t3);let e=this.gitterschluss.uniforms;e.uGrundgitter.value=this.gittergrund.textures[1],e.uMit.value=this.gittergrund.textures[0],e.uOhne.value=this.gittergrund.textures[1],this.lauf.zeichnen(this.gitterschluss,this.gitterfertig),e.uMit.value=this.gittersumme.textures[0],e.uOhne.value=this.gittersumme.textures[1]}sondeAufnehmen(e){let t=this.werte,n=t.uAusblickLage.value.z;t.uAusblickLage.value.z=this.hell,t.uGemerktAuge.value.w=0,t.uDeckkraft.value.fill(1),this.sonde?.dispose(),this.sonde=null,t.uSonde.value=this.schwarz,this.r.setRenderTarget(this.glatt[1]),this.r.setClearColor(0xffffff,1),this.r.clear(!0,!1,!1),this.r.setClearColor(0,0),this.r.setRenderTarget(this.sonnenbild),this.r.clear(!1,!0,!1);let r=D(e,e.mitte[0],e.mitte[1],.5);t.uSondeOrt.value.set(r[0],Math.min(1.35,e.hoehe*.45),r[1]),t.uAuge.value.copy(t.uSondeOrt.value),t.uSpiegelAn.value=0,t.uVerfeinern.value=0,t.uAbstandAusgeben.value=0,this.sonnenschatten(),this.moebel.zeigen(!1),this.weichzeichner??=new ss(this.r),this.sonde=this.weichzeichner.fromScene(this.szene,0,.05,160,{size:256,position:t.uSondeOrt.value}),this.moebel.zeigen(!0),t.uSonde.value=this.sonde.texture,this.r.autoClear=!1,t.uAusblickLage.value.z=n,this.deck.forEach((e,n)=>{t.uDeckkraft.value[n]=e})}leute=!1;get leutezahl(){return this.moebel.kennungen().filter(ry).length}frei=null;stellen(e,n){let r=ri(e,e.szenen[n],this.form);return this.leute?[...r,...dy(e,n,t,this.form).filter(e=>!this.frei||Math.hypot(e.x-this.frei.x,e.z-this.frei.z)>.4)]:r}async moebelVorbauen(e,t,n=()=>!0){if(!this.form)return;let r=new Set,i=performance.now()+12;for(let a of this.stellen(e,t))if(!r.has(a.schluessel)&&(r.add(a.schluessel),a.teile(),!(performance.now()<i))){if(await m4(),!n()||this.entsorgt)return;i=performance.now()+12}}moebelSetzen(e,t){if(!this.form)return;let{geaendert:n,neu:r}=this.moebel.setzen(this.stellen(e,t));if(!n)return;r&&this.stoffe.auffrischen(),this.lampenSetzen();let i=this.werte.uGemerktAuge.value;this.sonnenschatten(),this.auswahlBauen(),this.neuZeichnen(!0),i.w=Math.max(0,i.w-.04),this.lichtstand=this.ersterStand?0:Math.min(this.lichtstand,3),this.lichtVeraltet=!this.ersterStand}lampenSetzen(){let[e,t]=[this.werte,this.moebel.lampen().slice(0,12)];t.forEach((t,n)=>e.uLampen.value[n].set(t.ort.x,t.ort.y,t.ort.z,t.staerke)),e.uLampenzahl.value=t.length}waehlen(e){e!==this.auswahl&&(this.auswahl=e,this.auswahlBauen(),this.rahmenAlt=!0)}auswahlBauen(){this.auswahlszene.clear();for(let e of this.auswahl){let[t,n]=[this.moebel.get(e),this.moebel.umriss(e)];if(!t||!n)continue;let r=new mr(n,this.auswahlstoff);r.matrixAutoUpdate=!1,r.frustumCulled=!1,cr(t,r.matrix),this.auswahlszene.add(r)}}oberflaechenNeu(){this.stoffe.auffrischen()&&this.neuZeichnen(!0)}dinge(){return this.moebel.kennungen().filter(e=>!ry(e)).flatMap(e=>{let[t,n]=[this.moebel.get(e),this.moebel.umriss(e)],r=n?.boundingBox;return t&&r?[{id:e,x:t.x,z:t.z,grad:t.grad,min:[r.min.x,r.min.y,r.min.z],max:[r.max.x,r.max.y,r.max.z]}]:[]})}zielen(e,t){hi(this.stand,this.kamera,this.breite,this.hoehe);let{ray:n}=this.sucher;return n.origin.copy(this.kamera.position),n.direction.set(e*2-1,1-t*2,.5).unproject(this.kamera).sub(n.origin).normalize(),n}treffen(e,t,n=0,r=null){if(!this.form||!this.stand)return null;for(let i=0;i<=(n>0?8:0);i+=1){let a=i*Math.PI/4,o=this.zielen(e+(i?Math.cos(a)*n/this.seite:0),t+(i?Math.sin(a)*n:0)),s=(this.wandAufStrahl(o)?.weit??200)+.05,c=null;for(let e of r??this.moebel.kennungen()){let[t,n]=[this.moebel.get(e),this.moebel.umriss(e)];if(!t||!n||this.deck[t.gruppe]<.5||ry(e))continue;this.suchnetz.geometry=n,cr(t,this.suchnetz.matrixWorld);let[r]=this.sucher.intersectObject(this.suchnetz,!1);r&&r.distance<s&&(s=r.distance,c={id:e,ort:r.point.clone()})}if(c)return c}return null}wandAufStrahl({origin:e,direction:t}){return pr(this.form,[e.x,e.y,e.z],[t.x,t.y,t.z],e=>this.deck[at(e)]>=.5)}treffenWand(e,t){return!this.form||!this.stand?null:this.wandAufStrahl(this.zielen(e,t))?.nr??null}wand=null;wandRahmen(e){e!==this.wand&&(this.wand=e,this.stoffe.waende.rahmen(e),this.neuZeichnen(!0))}siehtWand(e){return!!(this.form&&this.stand)&&he(this.form,this.stand,e,this.seite)}blickAufWand(e){return oi(P(this.form,e,this.seite),this.form)}aufHoehe(e,t,n){if(!this.stand)return null;let{origin:r,direction:i}=this.zielen(e,t),a=(n-r.y)/i.y;return Number.isFinite(a)&&a>0&&a<120?r.clone().addScaledVector(i,a):null}gruppeSetzen(e){ny(e,this.felder,o2,this.kiste,this.gruppe);let t=this.werte;for(let e=0;e<4;e+=1)t.uLichtmatrix.value[e].copy(this.gruppe.matrizen[e].karte),t.uLicht.value[e].copy(this.gruppe.lichter[e]);t.uFenster.value.copy(this.gruppe.fenster)}lichtgruppeRechnen(e){if(!this.feinbild||!this.gittersumme||!this.gitterfertig||!this.feinflaeche)return;let{grenzen:t}=this.moebel;this.kiste.copy(this.feste),t.leer||this.kiste.union(new _t(t.min,t.max));let n=this.kiste.isEmpty();n&&this.kiste.set(new G(-.1,-.1,-.1),new G(0,0,0)),this.gruppeSetzen(this.gruppenNr),this.gruppenNr+=1;let[r,i,a]=[this.r,this.schattenbild,this.lichtkamera],o=i.width/2;a.layers.set(0);for(let e=0;e<4;e+=1)i.viewport.set((e&1)*o,(e>>1)*o,o,o),i.scissor.copy(i.viewport),i.scissorTest=!0,r.setRenderTarget(i),r.clear(!1,!0,!1),n||e===0&&!this.felder.length||(this.lichtkameraStellen(this.gruppe.matrizen[e].ansicht,this.gruppe.matrizen[e].linse),r.render(this.schattenszene,a));if(this.bericht.gruppen+=1,!e)return;let s=this.lichtstand,c=this.ersterStand?1/(s+1):2.2/(s+9);this.feinstoff.blendAlpha=c,this.gitterstoff.blendAlpha=c,r.setRenderTarget(this.feinbild),r.render(this.feinflaeche,this.flachkamera),this.lauf.zeichnen(this.gitterstoff,this.gittersumme),this.lichtstand+=1}glaetten(e){if(!this.feinbild||!this.glatt||!this.feinflaeche)return;let t=this.glattstoff.uniforms;t.uMass.value.set(this.feinbild.width,this.feinbild.height),this.feinflaeche.material=this.glattstoff;for(let[n,r]of this.glatt.entries())t.uZweiter.value=n,t.uMit.value=n?this.glatt[0].texture:this.feinbild.textures[0],t.uOhne.value=n?null:this.feinbild.textures[1],this.glattstoff.blendAlpha=n?e:1,this.r.setRenderTarget(r),this.r.render(this.feinflaeche,this.flachkamera);this.feinflaeche.material=this.feinstoff}lichtkameraStellen(e,t){let n=this.lichtkamera;n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorldInverse.copy(e),n.matrixWorld.copy(e).invert(),n.projectionMatrix.copy(t),n.projectionMatrixInverse.copy(t).invert()}messungAbschliessen(e=1){this.gitterschluss.blendAlpha=e,this.gitterfertig&&this.lauf.zeichnen(this.gitterschluss,this.gitterfertig),this.glaetten(e)}sonnenschatten(){let e=this.sonnenbild;this.r.setRenderTarget(e),this.r.clear(!1,!0,!1),this.licht?.lage.sonne&&(this.lichtkameraStellen(this.sonne.ansicht,this.sonne.linse),this.lichtkamera.layers.enable(1),this.lichtkamera.layers.enable(0),this.r.render(this.schattenszene,this.lichtkamera),this.lichtkamera.layers.set(0))}groesse(e,t,n,r=!1){let i=l4[this.guete],a=r?1:Math.min(n,Math.sqrt(i.punkte/Math.max(1,e*t)),2),[o,s]=[Math.max(2,Math.round(e*a)),Math.max(2,Math.round(t*a))];if(this.bild&&o===this.breite&&s===this.hoehe)return;this.breite=o,this.hoehe=s,this.r.setSize(o,s,!1);for(let e of[this.bild,this.summe,this.anfangsbild,this.spiegel,this.schein,this.maske,this.fertig,this.vorbild,this.marken,this.gemerkt])e?.dispose();let c={type:ia,generateMipmaps:!1,minFilter:Y,magFilter:Y};this.bild=new U(o,s,{...c,samples:r?0:i.msaa}),this.summe=new U(o,s,{...c,depthBuffer:!1}),this.anfangsbild=r?null:new U(o,s,{...c,depthBuffer:!1});let[l,u]=[Math.max(2,Math.round(o/4)),Math.max(2,Math.round(s/4))];this.schein=new U(l,u,{...c,depthBuffer:!1,generateMipmaps:!0,minFilter:lt});let d=e=>r?null:new U(l,u,{...c,depthBuffer:e,minFilter:L,magFilter:L});if([this.vorbild,this.marken,this.gemerkt]=[d(!1),d(!0),d(!1)],this.maske=null,this.fertig=null,this.spiegel=null,i.spiegel>0){let[e,t]=[Math.max(2,Math.round(o*i.spiegel)),Math.max(2,Math.round(s*i.spiegel))];this.spiegel=new U(e,t,{...c,generateMipmaps:!0,minFilter:lt})}this.neuZeichnen()}get seite(){return this.breite/this.hoehe}get mass(){return[this.breite,this.hoehe]}neuZeichnen(e=!1){e?this.merken():this.werte.uGemerktAuge.value.w=0,this.bildAlt=!0,this.durchgang=0,this.markiert=!1,this.ruhtSeit=this.letzterTakt}markieren(){if(!this.vorbild||!this.marken)return;let e=this.werte;this.kleinstoff.uniforms.uBild.value=this.bild.texture,this.kleinstoff.uniforms.uSchritt.value.set(1/this.breite,1/this.hoehe),this.lauf.zeichnen(this.kleinstoff,this.vorbild),hi(this.stand,this.kamera,this.breite,this.hoehe),e.uVerfeinern.value=0,e.uAbstandAusgeben.value=2,e.uAuge.value.copy(this.kamera.position),this.r.setRenderTarget(this.marken),this.r.clear(!0,!0,!1),this.r.render(this.szene,this.kamera),e.uAbstandAusgeben.value=0,this.markenmatrix.multiplyMatrices(this.kamera.projectionMatrix,this.kamera.matrixWorldInverse).premultiply(c3),this.markenauge.copy(this.kamera.position)}nachmarkieren(){if(this.zeichnen(!1,0,0),this.markieren(),!this.lichtVeraltet||!this.anfangsbild)return;this.lichtVeraltet=!1;let e=this.blendestoff.uniforms;e.uAnfang.value=this.anfangsbild.texture,e.uBild.value=this.summe.texture,e.uAnteil.value=this.feinanteil(),this.lauf.zeichnen(this.blendestoff,this.bild),this.durchgang=0,this.markiert=!0}merken(){if(this.durchgang===0||!this.gemerkt||this.lichtVeraltet)return;let[e,t]=[this.werte,this.merkstoff.uniforms];t.uFein.value=this.summe.texture,t.uAnfang.value=this.anfangsbild.texture,t.uAnteil.value=this.feinanteil(),t.uVorbild.value=this.vorbild.texture,t.uMarken.value=this.marken.texture,t.uSchritt.value.set(1/this.breite,1/this.hoehe),this.lauf.zeichnen(this.merkstoff,this.gemerkt),e.uGemerkt.value=this.gemerkt.texture,e.uGemerktMatrix.value.copy(this.markenmatrix),e.uGemerktMass.value.set(this.gemerkt.width,this.gemerkt.height),e.uGemerktAuge.value.set(this.markenauge.x,this.markenauge.y,this.markenauge.z,1)}deckZiel(e,t){let n=this.form;if(e===1)return t.y>n.hoehe-.02?0:1;let r=n.waende[e-at(0)];return r&&(t.x-r.a[0])*r.innen[0]+(t.z-r.a[1])*r.innen[1]<.015?0:1}blenden(e){let t=fn(this.stand),n=!1,r=this.werte.uAusblickLage.value;if(r.z!==this.hell&&!this.aussichtFehlt){let[t,i]=[Math.log(this.hell/r.z),e/420];r.z=e===1/0||Math.abs(t)<=i?this.hell:r.z*Math.exp(Math.sign(t)*i),n=!0}for(let r=1;r<at(this.form.waende.length)&&r<42;r+=1){let i=this.deckZiel(r,t);if(this.deck[r]===i)continue;let a=e/220;this.deck[r]=this.ersterStand||e===1/0?i:i>this.deck[r]?Math.min(i,this.deck[r]+a):Math.max(i,this.deck[r]-a),this.werte.uDeckkraft.value[r]=this.deck[r],n=!0}return n}zeichnen(e,t,n){let[r,i,a]=[this.werte,this.r,this.bild];if(hi(this.stand,this.kamera,this.breite,this.hoehe,t,n),r.uVerfeinern.value=+!!e,this.spiegel&&this.boden){aa(this.kamera,this.spiegelkamera),r.uAuge.value.copy(this.spiegelkamera.position),r.uAbstandAusgeben.value=1,r.uVerfeinern.value=0;let t=r.uDeckkraft.value[1];r.uDeckkraft.value[1]=1,this.boden.visible=!1,i.setRenderTarget(this.spiegel),i.clear(!0,!0,!1),i.render(this.szene,this.spiegelkamera),this.boden.visible=!0,r.uDeckkraft.value[1]=t,r.uAbstandAusgeben.value=0,r.uVerfeinern.value=+!!e,r.uSpiegel.value=this.spiegel.texture,r.uSpiegelMatrix.value.multiplyMatrices(this.spiegelkamera.projectionMatrix,this.spiegelkamera.matrixWorldInverse).premultiply(c3);let[,n]=ar(this.stand.weite,this.breite/this.hoehe);r.uSpiegelMass.value.set(this.spiegel.width,this.spiegel.height/(2*n),Math.floor(Math.log2(Math.max(this.spiegel.width,this.spiegel.height)))-2)}r.uSpiegelAn.value=+!!this.spiegel,r.uAuge.value.copy(this.kamera.position),r.uHellstens.value=e?14:3,i.setRenderTarget(a),i.clear(!0,!0,!1),i.render(this.szene,this.kamera),r.uHellstens.value=14,r.uBild.value=(r.uBild.value+1)%1024,this.bericht.bilder+=1}faellt=!1;flockenWarten=!1;flockenSeit=0;flockenzeit=40;fertig=null;flockenpause=u4[0];get schnee(){return this.modell?.art===`schnee`}get rieselt(){return this.schnee&&this.faellt&&!this.flockenWarten&&ev(this.felder,this.kamera)}flockenSeltener(){let e=u4.findIndex(e=>e>this.flockenpause);return e>0&&(this.flockenpause=u4[e]),e>0}flockenOefter(e=!1){this.flockenpause=u4[e?0:Math.max(0,u4.findIndex(e=>e===this.flockenpause)-1)]}flockenWeiter(e){!this.rieselt||!this.fertig||!this.stand||e-this.flockenSeit<=this.flockenpause||!this.kommtNach(e)||(this.letzterTakt=e,this.flocken(),this.losgeschickt(e))}flocken(){let[e,t,n]=[this.kamera,this.form.rahmen,this.flockenstoff.uniforms];hi(this.stand,e,this.breite,this.hoehe),n.uFertig.value=this.fertig.texture,n.uAusSicht.value.copy(e.projectionMatrix).invert().premultiply(e.matrixWorld),n.uAuge.value.copy(e.position),n.uRaumkreis.value.set((t.x1+t.x2)/2,(t.z1+t.z2)/2,Math.hypot(t.x2-t.x1,t.z2-t.z1)/2,0),n.uPunkt.value=2*ar(this.stand.weite,this.breite/this.hoehe)[1]/this.hoehe,n.uAbend.value=+(this.licht?.lage.zeit===`abend`),this.flockenWarten||(this.flockenzeit=(this.flockenzeit+Math.min(100,Math.max(0,this.letzterTakt-this.flockenSeit))/1e3)%3600),this.flockenSeit=this.letzterTakt,n.uZeit.value=this.faellt?this.flockenzeit:40,this.lauf.zeichnen(this.flockenstoff,null)}get misst(){return this.lichtstand<l4[this.guete].gruppen&&!this.lichtVeraltet}feinanteil(){let e=Math.min(1,this.durchgang/(.65*l4[this.guete].durchgaenge));return e*e*(3-2*e)}ausgeben(e){let[t,n]=[this.r,this.ausgabestoff.uniforms];this.rahmenAlt=!1;let r=e===this.summe&&this.anfangsbild!==null;for(let t of[n,this.scheinstoff.uniforms])t.uAnfang.value=(r?this.anfangsbild:e).texture,t.uAnteil.value=r?this.feinanteil():1;this.scheinstoff.uniforms.uBild.value=e.texture,this.scheinstoff.uniforms.uSchritt.value.set(1/this.breite,1/this.hoehe),this.lauf.zeichnen(this.scheinstoff,this.schein);let i=this.rahmenZeigen&&this.auswahlszene.children.length>0;i&&(this.maske??=new U(this.breite,this.hoehe,{format:v,type:li,generateMipmaps:!1,minFilter:Y,magFilter:Y}),t.setRenderTarget(this.maske),t.clear(!0,!0,!1),t.render(this.auswahlszene,this.kamera),n.uMaske.value=this.maske.texture),n.uRahmenbreite.value=i?Math.max(1.6,this.hoehe/520):0,n.uBild.value=e.texture,n.uSchein.value=this.schein.texture,n.uScheinMass.value.set(this.schein.width,this.schein.height),n.uMass.value.set(this.breite,this.hoehe),n.uAngleich.value.copy(this.angleichen()),n.uScheiben.value=+!!this.schnee,this.schnee?(this.fertig??=new U(this.breite,this.hoehe,{type:li,depthBuffer:!1,generateMipmaps:!1,minFilter:L,magFilter:L}),this.lauf.zeichnen(this.ausgabestoff,this.fertig),this.flocken()):(this.fertig?.dispose(),this.fertig=null,this.lauf.zeichnen(this.ausgabestoff,null))}eins=new G(1,1,1);angleichen(){if(!this.angleich)return this.eins;this.angleich.seit<0&&(this.angleich.seit=this.letzterTakt);let e=Math.min(1,(this.letzterTakt-this.angleich.seit)/600),t=this.angleich.von.clone().lerp(this.eins,e*e*(3-2*e));return e>=1&&(this.angleich=null),t}schnell(){this.zeichnen(!1,0,0),this.durchgang=0,this.bildAlt=!1,this.ausgeben(this.bild)}verfeinern(e,t=!1){this.durchgang===0&&(this.mischstoff.uniforms.uBild.value=this.bild.texture,this.mischstoff.blendAlpha=1,this.lauf.zeichnen(this.mischstoff,t?this.summe:this.anfangsbild),!t&&!this.markiert&&this.markieren(),this.markiert=!1),this.lichtgruppeRechnen(e);let[n,r]=tv(this.durchgang+1,.21),i=e=>e<.5?Math.sqrt(2*e)-1:1-Math.sqrt(2-2*e);this.zeichnen(!0,i(n)*.95,i(r)*.95),this.mischstoff.uniforms.uBild.value=this.bild.texture,this.mischstoff.blendAlpha=t?2/(this.durchgang+15):1/(this.durchgang+1),this.lauf.zeichnen(this.mischstoff,this.summe),this.durchgang+=1}blick(e,t=this.seite){return oi(nr(e,this.form,this.dinge(),t).stand,this.form)}besterBlick(){return dr(this.form,this.dinge(),this.seite)}blickAuf(e){return ra(this.form,this.fahrt?.nach??this.stand,this.dinge().filter(t=>e.includes(t.id)),this.seite)}fahren(e,t){!this.stand||t<=0?(this.stand=na(e),this.fahrt=null):this.fahrt={von:na(this.stand),nach:na(e),seit:-1,dauer:t},this.neuZeichnen(!0)}anhalten(){this.fahrt=null}get faehrt(){return this.fahrt!==null}get ziel(){return this.fahrt?.nach??this.stand}unterwegs=[];wartet=!1;kommtNach(e){let t=this.r.getContext();for(;this.unterwegs.length;){let{marke:n,seit:r}=this.unterwegs[0];if(e-r<3e3&&t.clientWaitSync(n,0,0)===t.TIMEOUT_EXPIRED)break;t.deleteSync(n),this.unterwegs.shift()}return this.unterwegs.length<2}losgeschickt(e){let t=this.r.getContext(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),n&&this.unterwegs.push({marke:n,seit:e})}takt(e){if(!this.form||!this.stand||!this.bild)return!1;if(this.wartet=!this.kommtNach(e),this.wartet)return!0;let t=e-this.letzterTakt,n=Math.min(60,t);if(this.letzterTakt=e,t<400&&this.gearbeitet&&(t>38?this.tempo=Math.max(1,this.tempo-1):t<21&&(this.tempo=Math.min(6,this.tempo+.25))),this.gearbeitet=!1,this.fahrt){let t=this.fahrt;t.seit<0&&(t.seit=e);let n=Math.min(1,(e-t.seit)/t.dauer);this.stand=n>=1?na(t.nach):se(t.von,t.nach,n*n*n*(n*(n*6-15)+10)),n>=1&&(this.fahrt=null)}let r=!this.gezeichneterStand||!sn(this.gezeichneterStand,this.stand)||this.fahrt!==null,i=this.blenden(n);if(r||i){this.merken(),this.ruhtSeit=e,this.durchgang=0,this.markiert=!1,this.bildAlt=!0;let t=this.werte.uGemerktAuge.value;t.w=Math.max(0,t.w-n/5e3)}this.gezeichneterStand=na(this.stand);let a=l4[this.guete],o=Math.max(1,Math.floor(this.tempo)),s=!r&&!i&&e-this.ruhtSeit>130&&this.lichtstand>=Math.min(20,a.gruppen),c=()=>Math.max(f4,o/(Math.max(0,a.gruppen-this.lichtstand)+o)),l=()=>this.durchgang<a.durchgaenge||this.lichtstand<a.gruppen;if(s&&l()&&!this.bildAlt){this.gearbeitet=!0;let t=this.lichtstand<a.gruppen;for(let e=0;e<o&&l();e+=1)this.verfeinern(this.lichtstand<a.gruppen);t&&this.messungAbschliessen(c()),t&&this.lichtstand>=a.gruppen&&this.nachmarkieren(),this.ausgeben(this.durchgang>0?this.summe:this.bild),this.losgeschickt(e)}else if(this.bildAlt||this.lichtstand<a.gruppen){if(this.gearbeitet=!0,this.lichtstand<a.gruppen){for(let e=0;e<o&&this.lichtstand<a.gruppen;e+=1)this.lichtgruppeRechnen(!0);let e=this.ersterStand;this.lichtstand>=20&&(this.ersterStand=!1),this.messungAbschliessen(e?1:c()),this.lichtstand>=a.gruppen&&(this.lichtVeraltet=!1)}this.schnell(),this.losgeschickt(e)}else this.angleich||this.rahmenAlt?this.nochmal():this.rieselt&&e-this.flockenSeit>this.flockenpause&&(this.fertig?this.flocken():this.nochmal(),this.losgeschickt(e));return this.lichtstand<a.gruppen||this.durchgang<a.durchgaenge||this.fahrt!==null||i||this.angleich!==null}async aufgeholt(e=performance.now()+3e3){let t=this.r.getContext(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(t.flush(),n){for(let r=0;!this.entsorgt&&performance.now()<e&&(await m4(r?4:0),t.clientWaitSync(n,0,0)===t.TIMEOUT_EXPIRED);r+=1);t.deleteSync(n)}}async standbild(e,t,n,r=12e3){if(!this.form||!this.stand||!this.bild)return!1;this.blenden(1/0),this.gruppenNr=0,this.werte.uBild.value=0;let i=performance.now(),a=i+24,o=async e=>performance.now()<a||(await this.aufgeholt(),a=performance.now()+24,n(e)&&!this.entsorgt),s=e=>performance.now()-i>r*e;for(;this.lichtstand<e&&!(s(.35)&&this.lichtstand>=24);)if(this.lichtgruppeRechnen(!0),!await o(this.lichtstand/e*.3))return!1;for(this.ersterStand=!1,this.messungAbschliessen(),this.zeichnen(!1,0,0),this.durchgang=0;this.durchgang<t&&!(s(1)&&this.durchgang>=8);)if(this.verfeinern(!1,!0),!await o(.3+.7*(this.durchgang/t)))return!1;return this.ausgeben(this.summe),!0}nochmal(){this.summe&&this.durchgang>0?this.ausgeben(this.summe):this.bild&&this.ausgeben(this.bild)}async anfangen(e=()=>!0,t=900){if(!this.form||!this.stand||!this.ersterStand)return;let n=Math.min(d4,l4[this.guete].gruppen),r=performance.now();for(;this.lichtstand<n&&performance.now()-r<t;){for(let e=0;e<4&&this.lichtstand<n;e+=1)this.lichtgruppeRechnen(!0);if(await this.aufgeholt(),!e()||this.entsorgt||!this.form)return}this.blenden(1/0),this.lichtstand>=20&&(this.ersterStand=!1),this.messungAbschliessen()}async vorbereiten(){this.stand&&(hi(this.stand,this.kamera,Math.max(2,this.breite),Math.max(2,this.hoehe)),await this.uebersetzen([this.szene]))}gueteSetzen(e,t,n,r){e!==this.guete&&(this.guete=e,this.schattenbild.setSize(l4[e].schatten*2,l4[e].schatten*2),this.leeren(this.schattenbild),this.bild?.dispose(),this.bild=null,this.groesse(t,n,r))}entsorgen(){if(!this.entsorgt){this.entsorgt=!0,this.moebel.entsorgen();for(let e of this.raumteile)e.geometry.dispose();this.stoffe.entsorgen();for(let e of[this.schattenbild,this.sonnenbild,this.feinbild,...this.glatt??[],this.gittersumme,this.gittergrund,this.gitterfertig,this.bild,this.summe,this.anfangsbild,this.spiegel,this.schein,this.maske,this.fertig,this.vorbild,this.marken,this.gemerkt,this.ausblick,this.modell?.bild,this.sonde])e?.dispose();this.lichttexturen.forEach(e=>e.dispose()),this.weichzeichner?.dispose(),this.orte?.dispose();for(let e of[this.feinstoff,this.glattstoff,this.gitterstoff,this.gitterschluss,this.mischstoff,this.scheinstoff,this.ausgabestoff,this.flockenstoff,this.ausblickstoff,this.schattenstoff,this.auswahlstoff,this.kleinstoff,this.merkstoff,this.blendestoff])e.dispose();this.maler?.entsorgen(),this.lauf.entsorgen(),this.r.dispose()}}},o3=.58,s3=780,c3=new b().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l3=r({raumfoto:()=>e6});function u3(){try{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return!1;let t=!!(e.getExtension(`EXT_color_buffer_float`)??e.getExtension(`EXT_color_buffer_half_float`));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),t}catch{return!1}}function d3(e){let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return/swiftshader|llvmpipe|software|basic render/i.test(n)}var f3=null,p3,m3=Promise.resolve();function h3(){f3?.entsorgen(),f3?.r.forceContextLoss(),f3=null}function g3(){return typeof document>`u`||!f3&&!u3()?null:(clearTimeout(p3),f3?.r.getContext().isContextLost()&&h3(),f3??=new a3(document.createElement(`canvas`),`hoch`))}function _3(){return new Promise(e=>{m3=m3.then(()=>new Promise(t=>{let n=null;try{n=g3()}catch(e){console.warn(`3D`,e)}n?e({buehne:n,zurueck:()=>{p3=setTimeout(h3,2e4),t()}}):(e(null),t())}))})}function e6(e,t){let n=m3.then(()=>n6(e,t));return m3=n.catch(()=>null),n.catch(e=>(console.warn(`Raumfoto`,e),h3(),null))}function t6(e){let t=document.createElement(`canvas`);[t.width,t.height]=[16,9];let n=t.getContext(`2d`);if(!n)return!1;n.drawImage(e,0,0,16,9);let{data:r}=n.getImageData(0,0,16,9),i=Array.from({length:144},(e,t)=>(r[t*4]+r[t*4+1]+r[t*4+2])/3),[a,o]=[Math.min(...i),Math.max(...i)];return o<12||o-a<3}async function n6(e,t){let n=g3();if(!n)return null;let r=d3(n.r.getContext()),i=t.szene??d(e),a=e.szenen[i],o=t.stand??(!t.blick&&e.titelbild?.szene===a.id?_n(e.titelbild):null);n.einfach=r&&!l(),n.ausblickGuete=matchMedia(`(pointer: coarse)`).matches?`mittel`:null,r?n.guete=`niedrig`:n.gueteSetzen(`hoch`,16,16,1);try{let s=()=>t.fortschritt?.(0)??!0;if(!await n.raumBauen(e.raum,t.zeit??a.licht??`tag`,s)||(n.leute=t.leute??!1,n.frei=t.frei??null,n.faellt=!1,await n.moebelVorbauen(e,i,s),!s()))return null;n.moebelSetzen(e,i),await te(),n.oberflaechenNeu(),n.rahmenZeigen=!1;let c=n.r.capabilities.maxTextureSize;return n.groesse(Math.max(16,Math.min(c,Math.round(t.breite))),Math.max(16,Math.min(c,Math.round(t.hoehe))),1,!0),n.fahren(o??n.blick(t.blick??n.besterBlick()),0),await n.vorbereiten(),!await n.standbild(r?14:128,r?8:96,t.fortschritt??(()=>!0))||(n.nochmal(),t6(n.r.domElement))?null:await new Promise(e=>{n.nochmal(),n.r.domElement.toBlob(e,t.art??`image/jpeg`,t.guete??.9)})}finally{p3=setTimeout(h3,2e4)}}export{e6 as a,d3 as i,l3 as n,a3 as o,u3 as r,i3 as s,_3 as t};