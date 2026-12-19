import { $i as e, Bi as t, Di as n, E as r, Ei as i, Hn as a, I as o, Jn as s, Kt as c, M as l, N as u, Ni as d, Nr as f, O as p, Or as m, Ot as h, Sr as g, Ti as _, Un as v, X as y, Xi as b, Yr as ee, _t as te, at as x, dt as S, ht as ne, j as C, kt as w, na as T, ot as E, ra as D, rt as O, ta as k, tn as re, xt as ie, yi as ae } from "./dist-Di5OaxMT.js";
import { Mt as oe, ct as se, ft as ce, r as le, t as ue, vt as de, xt as et } from "./backend_util-wAk0jKKw.js";
var A = /* @__PURE__ */ x({ matMul_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/mat_mul.js
function(e, t, n = !1, r = !1) {
	let i = E(e, "a", "matMul"), a = E(t, "b", "matMul");
	[i, a] = ne(i, a);
	let o = {
		a: i,
		b: a
	}, s = {
		transposeA: n,
		transposeB: r
	};
	return S.runKernel(c, o, s);
} }), tt = /* @__PURE__ */ x({ slice_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/slice.js
function(e, t, n) {
	let r = E(e, "x", "slice", "string_or_numeric");
	if (r.rank === 0) throw Error("Slicing scalar is not possible");
	let i = { x: r }, a = {
		begin: t,
		size: n
	};
	return S.runKernel(ee, i, a);
} }), nt = /* @__PURE__ */ x({ imag_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/imag.js
function(e) {
	let t = { input: E(e, "input", "imag") };
	return S.runKernel(v, t);
} }), rt = /* @__PURE__ */ x({ neg_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/neg.js
function(e) {
	let t = { x: E(e, "x", "neg") };
	return S.runKernel("Neg", t);
} }), it = /* @__PURE__ */ x({ real_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/real.js
function(e) {
	let t = { input: E(e, "input", "real") };
	return S.runKernel(m, t);
} }), j = /* @__PURE__ */ x({ transpose_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/transpose.js
function(e, t, r) {
	let i = E(e, "x", "transpose");
	if (t ??= i.shape.map((e, t) => t).reverse(), n(i.rank === t.length, () => `Error in transpose: rank of input ${i.rank} must match length of perm ${t}.`), t.forEach((e) => {
		n(e >= 0 && e < i.rank, () => `All entries in 'perm' must be between 0 and ${i.rank - 1} but got ${t}`);
	}), i.rank <= 1) return i.clone();
	let a = { x: i }, o = { perm: t };
	return i.dtype === "complex64" ? O(() => {
		let e = it(i), t = nt(i);
		return e = S.runKernel(ae, { x: e }, o), t = S.runKernel(ae, { x: t }, o), r && (t = rt(t)), oe(e, t);
	}) : S.runKernel(ae, a, o);
} }), M = {}, N = {
	alpha: !1,
	antialias: !1,
	premultipliedAlpha: !1,
	preserveDrawingBuffer: !1,
	depth: !1,
	stencil: !1,
	failIfMajorPerformanceCaveat: !0
};
function at(e, t) {
	M[e] = t;
}
function P(e, t) {
	if (!(e in M) || t != null) {
		let n = st(e, t);
		if (n !== null) M[e] = n;
		else return console.log("Could not get context for WebGL version", e), null;
	}
	let n = M[e];
	return n == null || n.isContextLost() ? (delete M[e], P(e)) : (n.disable(n.DEPTH_TEST), n.disable(n.STENCIL_TEST), n.disable(n.BLEND), n.disable(n.DITHER), n.disable(n.POLYGON_OFFSET_FILL), n.disable(n.SAMPLE_COVERAGE), n.enable(n.SCISSOR_TEST), n.enable(n.CULL_FACE), n.cullFace(n.BACK), M[e]);
}
function ot(e) {
	if (!_().getBool("IS_SAFARI") && typeof OffscreenCanvas < "u" && e === 2) return new OffscreenCanvas(300, 150);
	if (typeof document < "u") return document.createElement("canvas");
	throw Error("Cannot create a canvas in this context");
}
function st(e, t) {
	if (e !== 1 && e !== 2) throw Error("Cannot get WebGL rendering context, WebGL is disabled.");
	let n = t ?? ot(e);
	return n.addEventListener("webglcontextlost", (t) => {
		t.preventDefault(), delete M[e];
	}, !1), _().getBool("SOFTWARE_WEBGL_ENABLED") && (N.failIfMajorPerformanceCaveat = !1), e === 1 ? n.getContext("webgl", N) || n.getContext("experimental-webgl", N) : n.getContext("webgl2", N);
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/tex_util.js
var ct;
{
	let e = ct ||= {};
	e[e.DENSE = 0] = "DENSE", e[e.SHARED_BATCH = 1] = "SHARED_BATCH";
}
var lt;
{
	let e = lt ||= {};
	e[e.RENDER = 0] = "RENDER", e[e.UPLOAD = 1] = "UPLOAD", e[e.PIXELS = 2] = "PIXELS", e[e.DOWNLOAD = 3] = "DOWNLOAD";
}
var ut;
{
	let e = ut ||= {};
	e[e.UNPACKED_FLOAT16 = 0] = "UNPACKED_FLOAT16", e[e.UNPACKED_FLOAT32 = 1] = "UNPACKED_FLOAT32", e[e.PACKED_4X1_UNSIGNED_BYTE = 2] = "PACKED_4X1_UNSIGNED_BYTE", e[e.PACKED_2X2_FLOAT32 = 3] = "PACKED_2X2_FLOAT32", e[e.PACKED_2X2_FLOAT16 = 4] = "PACKED_2X2_FLOAT16";
}
function dt(e, t) {
	return [t, e];
}
function en(e, t) {
	return e * t;
}
function tn(e) {
	let t = k(e), n = Math.ceil(t / 4);
	return T(n);
}
function nn(e, t) {
	return [Math.max(1, Math.ceil(t / 2)), Math.max(1, Math.ceil(e / 2))];
}
function rn(e, t) {
	let [n, r] = nn(e, t);
	return n * r * 4;
}
function an(e, t) {
	let n = e, r, i, a, o, s, c, l, u, d, f;
	return _().getNumber("WEBGL_VERSION") === 2 ? (r = n.R32F, i = n.R16F, a = n.RGBA16F, o = n.RGBA32F, s = n.RED, l = 4, u = 1, d = n.HALF_FLOAT, f = n.FLOAT, c = n.RGBA8) : (r = e.RGBA, i = e.RGBA, a = e.RGBA, o = n.RGBA, s = e.RGBA, u = l = 4, d = t == null ? null : t.HALF_FLOAT_OES, f = e.FLOAT, c = e.RGBA), {
		internalFormatFloat: r,
		internalFormatHalfFloat: i,
		internalFormatPackedHalfFloat: a,
		internalFormatPackedFloat: o,
		textureFormatFloat: s,
		downloadTextureFormat: c,
		downloadUnpackNumChannels: l,
		defaultNumChannels: u,
		textureTypeHalfFloat: d,
		textureTypeFloat: f
	};
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/webgl_util.js
function F(e, t) {
	let n = t();
	return _().getBool("DEBUG") && function(e) {
		let t = e.getError();
		if (t !== e.NO_ERROR) throw Error("WebGL Error: " + ln(e, t));
	}(e), n;
}
var on = 5.96e-8, sn = 65504;
function cn(e) {
	return !!(_().getBool("WEBGL_RENDER_FLOAT32_ENABLED") || e === 0 || on < Math.abs(e) && Math.abs(e) < sn);
}
function ln(e, t) {
	switch (t) {
		case e.NO_ERROR: return "NO_ERROR";
		case e.INVALID_ENUM: return "INVALID_ENUM";
		case e.INVALID_VALUE: return "INVALID_VALUE";
		case e.INVALID_OPERATION: return "INVALID_OPERATION";
		case e.INVALID_FRAMEBUFFER_OPERATION: return "INVALID_FRAMEBUFFER_OPERATION";
		case e.OUT_OF_MEMORY: return "OUT_OF_MEMORY";
		case e.CONTEXT_LOST_WEBGL: return "CONTEXT_LOST_WEBGL";
		default: return `Unknown error code ${t}`;
	}
}
function un(e, t) {
	return I(e, () => e.getExtension(t), "Extension \"" + t + "\" not supported on this browser.");
}
function dn(e, t) {
	let n = I(e, () => e.createShader(e.VERTEX_SHADER), "Unable to create vertex WebGLShader.");
	if (F(e, () => e.shaderSource(n, t)), F(e, () => e.compileShader(n)), e.getShaderParameter(n, e.COMPILE_STATUS) === !1) throw console.log(e.getShaderInfoLog(n)), Error("Failed to compile vertex shader.");
	return n;
}
function er(e, t) {
	let n = I(e, () => e.createShader(e.FRAGMENT_SHADER), "Unable to create fragment WebGLShader.");
	if (F(e, () => e.shaderSource(n, t)), F(e, () => e.compileShader(n)), _().get("ENGINE_COMPILE_ONLY")) return n;
	if (e.getShaderParameter(n, e.COMPILE_STATUS) === !1) throw nr(t, e.getShaderInfoLog(n)), Error("Failed to compile fragment shader.");
	return n;
}
var tr = /ERROR: [0-9]+:([0-9]+):/g;
function nr(t, n) {
	let r = tr.exec(n);
	if (r == null) {
		console.log(`Couldn't parse line number in error: ${n}`), console.log(t);
		return;
	}
	let i = +r[1], a = t.split("\n"), o = a.length.toString().length + 2, s = a.map((t, n) => e((n + 1).toString(), o) + t), c = 0;
	for (let e = 0; e < s.length; e++) c = Math.max(s[e].length, c);
	let l = s.slice(0, i - 1), u = s.slice(i - 1, i), d = s.slice(i);
	console.log(l.join("\n")), console.log(n.split("\n")[0]), console.log(`%c ${e(u[0], c)}`, "border:1px solid red; background-color:#e3d2d2; color:#a61717"), console.log(d.join("\n"));
}
function rr(e) {
	return I(e, () => e.createProgram(), "Unable to create WebGLProgram.");
}
function ir(e, t) {
	if (F(e, () => e.linkProgram(t)), !_().get("ENGINE_COMPILE_ONLY") && e.getProgramParameter(t, e.LINK_STATUS) === !1) throw console.log(e.getProgramInfoLog(t)), Error("Failed to link vertex and fragment shaders.");
}
function ar(e, t) {
	if (F(e, () => e.validateProgram(t)), e.getProgramParameter(t, e.VALIDATE_STATUS) === !1) throw console.log(e.getProgramInfoLog(t)), Error("Shader program validation failed.");
}
function or(e, t) {
	let n = I(e, () => e.createBuffer(), "Unable to create WebGLBuffer");
	return F(e, () => e.bindBuffer(e.ARRAY_BUFFER, n)), F(e, () => e.bufferData(e.ARRAY_BUFFER, t, e.STATIC_DRAW)), n;
}
function sr(e, t) {
	let n = I(e, () => e.createBuffer(), "Unable to create WebGLBuffer");
	return F(e, () => e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, n)), F(e, () => e.bufferData(e.ELEMENT_ARRAY_BUFFER, t, e.STATIC_DRAW)), n;
}
function cr(e) {
	return I(e, () => e.createTexture(), "Unable to create WebGLTexture.");
}
function lr(e, t) {
	let n = _().getNumber("WEBGL_MAX_TEXTURE_SIZE");
	if (e <= 0 || t <= 0) {
		let n = `[${e}x${t}]`;
		throw Error("Requested texture size " + n + " is invalid.");
	}
	if (e > n || t > n) {
		let r = `[${e}x${t}]`, i = `[${n}x${n}]`;
		throw Error("Requested texture size " + r + " greater than WebGL maximum on this browser / GPU " + i + ".");
	}
}
function ur(e) {
	return I(e, () => e.createFramebuffer(), "Unable to create WebGLFramebuffer.");
}
function dr(e, t, n, r, i, a, o) {
	let s = e.getAttribLocation(t, n);
	return s !== -1 && (F(e, () => e.bindBuffer(e.ARRAY_BUFFER, r)), F(e, () => e.vertexAttribPointer(s, i, e.FLOAT, !1, a, o)), F(e, () => e.enableVertexAttribArray(s)), !0);
}
function ei(e, t, n) {
	return I(e, () => e.getUniformLocation(t, n), "uniform \"" + n + "\" not present in program.");
}
function ti(e, t, n) {
	return e.getUniformLocation(t, n);
}
function ni(e, t, n, r) {
	F(e, () => function(e, t, n) {
		si(e, n), F(e, () => e.activeTexture(e.TEXTURE0 + n)), F(e, () => e.bindTexture(e.TEXTURE_2D, t));
	}(e, t, r)), F(e, () => e.uniform1i(n, r));
}
function ri(e, t, n) {
	F(e, () => e.bindFramebuffer(e.FRAMEBUFFER, n)), F(e, () => e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, t, 0));
}
function ii(e, t) {
	F(e, () => e.bindFramebuffer(e.FRAMEBUFFER, t)), F(e, () => e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, null, 0));
}
function ai(e) {
	let t = e.checkFramebufferStatus(e.FRAMEBUFFER);
	if (t !== e.FRAMEBUFFER_COMPLETE) throw Error("Error binding framebuffer: " + oi(e, t));
}
function oi(e, t) {
	switch (t) {
		case e.FRAMEBUFFER_INCOMPLETE_ATTACHMENT: return "FRAMEBUFFER_INCOMPLETE_ATTACHMENT";
		case e.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT: return "FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";
		case e.FRAMEBUFFER_INCOMPLETE_DIMENSIONS: return "FRAMEBUFFER_INCOMPLETE_DIMENSIONS";
		case e.FRAMEBUFFER_UNSUPPORTED: return "FRAMEBUFFER_UNSUPPORTED";
		default: return `unknown error ${t}`;
	}
}
function I(e, t, n) {
	let r = F(e, () => t());
	if (r == null) throw Error(n);
	return r;
}
function si(e, t) {
	let n = e.MAX_COMBINED_TEXTURE_IMAGE_UNITS - 1, r = t + e.TEXTURE0;
	if (r < e.TEXTURE0 || r > n) {
		let e = `[gl.TEXTURE0, gl.TEXTURE${n}]`;
		throw Error(`textureUnit must be in ${e}.`);
	}
}
function L(e, t = 2) {
	return k(e.slice(0, e.length - t));
}
function R(e) {
	if (e.length === 0) throw Error("Cannot get rows and columns of an empty shape array.");
	return [e.length > 1 ? e[e.length - 2] : 1, e[e.length - 1]];
}
function ci(e) {
	let t = [
		1,
		1,
		1
	];
	return e.length === 0 || e.length === 1 && e[0] === 1 || (t = [L(e), ...R(e)]), t;
}
function li(e, t = !1) {
	let n = _().getNumber("WEBGL_MAX_TEXTURE_SIZE"), r = _().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");
	r === 1e400 && _().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE") && (r = n / 2), t && (n *= 2, r *= 2, (e = e.map((t, n) => n >= e.length - 2 ? b(e[n]) : e[n])).length === 1 && (e = [2, e[0]])), e.length !== 2 && (e = D(e).newShape);
	let i = k(e), a = null;
	e.length <= 1 && i <= n ? a = [1, i] : e.length === 2 && e[0] <= n && e[1] <= n ? a = e : e.length === 3 && e[0] * e[1] <= n && e[2] <= n ? a = [e[0] * e[1], e[2]] : e.length === 3 && e[0] <= n && e[1] * e[2] <= n ? a = [e[0], e[1] * e[2]] : e.length === 4 && e[0] * e[1] * e[2] <= n && e[3] <= n ? a = [e[0] * e[1] * e[2], e[3]] : e.length === 4 && e[0] <= n && e[1] * e[2] * e[3] <= n && (a = [e[0], e[1] * e[2] * e[3]]);
	let o = a != null && Math.max(...a) > r && Math.min(...a) <= (t ? 2 : 1) && Math.min(...a) > 0;
	if (a == null || o) {
		if (t) {
			let t = L(e), n = 2, r = 2;
			e.length && ([n, r] = R(e)), i = n / 2 * t * (r / 2), a = T(i).map((e) => e * 2);
		} else a = T(i);
	}
	return a;
}
function ui(e) {
	return e % 2 == 0;
}
function di(e, t) {
	if (e = e.slice(-2), t = t.slice(-2), i(e, t) || !e.length || !t.length || e[0] === 0 || e[1] === 0 || t[0] === 0 || t[1] === 0) return !0;
	if (e.length !== t.length) {
		let n = e[e.length - 1], r = t[t.length - 1];
		if (n === r || ui(n) && ui(r) && (e[0] === 1 || t[0] === 1)) return !0;
	}
	return e[1] === t[1] && ui(e[0]) && ui(t[0]);
}
var ea, ta;
function na(e) {
	if (ea == null) {
		let t = P(e);
		ea = t.getParameter(t.MAX_TEXTURE_SIZE);
	}
	return ea;
}
function ra(e) {
	if (ta == null) {
		let t = P(e);
		ta = t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS);
	}
	return Math.min(16, ta);
}
function ia(e) {
	if (e === 0) return 0;
	let t = P(e);
	return z(t, "EXT_disjoint_timer_query_webgl2") && e === 2 ? 2 : +!!z(t, "EXT_disjoint_timer_query");
}
function z(e, t) {
	return e.getExtension(t) != null;
}
function aa(e) {
	try {
		if (P(e) != null) return !0;
	} catch (e) {
		return console.log("Error when getting WebGL context: ", e), !1;
	}
	return !1;
}
function oa(e) {
	if (e === 0) return !1;
	let t = P(e);
	if (e === 1) {
		if (!z(t, "OES_texture_float")) return !1;
	} else if (!z(t, "EXT_color_buffer_float")) return !1;
	return ca(t);
}
function sa(e) {
	if (e === 0) return !1;
	let t = P(e);
	if (e === 1) {
		if (!z(t, "OES_texture_float") || !z(t, "WEBGL_color_buffer_float")) return !1;
	} else {
		if (z(t, "EXT_color_buffer_float")) return ca(t);
		let e = "EXT_color_buffer_half_float";
		return z(t, e) ? la(t, t.getExtension(e)) : !1;
	}
	return ca(t);
}
function ca(e) {
	let t = an(e), n = e.createTexture();
	e.bindTexture(e.TEXTURE_2D, n), e.texImage2D(e.TEXTURE_2D, 0, t.internalFormatFloat, 1, 1, 0, t.textureFormatFloat, t.textureTypeFloat, null);
	let r = e.createFramebuffer();
	e.bindFramebuffer(e.FRAMEBUFFER, r), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, n, 0);
	let i = e.checkFramebufferStatus(e.FRAMEBUFFER) === e.FRAMEBUFFER_COMPLETE;
	return e.bindTexture(e.TEXTURE_2D, null), e.bindFramebuffer(e.FRAMEBUFFER, null), e.deleteTexture(n), e.deleteFramebuffer(r), i;
}
function la(e, t) {
	let n = an(e, t), r = e.createTexture();
	e.bindTexture(e.TEXTURE_2D, r), e.texImage2D(e.TEXTURE_2D, 0, n.internalFormatHalfFloat, 1, 1, 0, n.textureFormatFloat, n.textureTypeHalfFloat, null);
	let i = e.createFramebuffer();
	e.bindFramebuffer(e.FRAMEBUFFER, i), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, r, 0);
	let a = e.checkFramebufferStatus(e.FRAMEBUFFER) === e.FRAMEBUFFER_COMPLETE;
	return e.bindTexture(e.TEXTURE_2D, null), e.bindFramebuffer(e.FRAMEBUFFER, null), e.deleteTexture(r), e.deleteFramebuffer(i), a;
}
function ua(e) {
	return e === 2 && P(e).fenceSync != null;
}
function da(e, t) {
	Array.isArray(e) || (e = [e]), e.forEach((e) => {
		e != null && n(e.dtype !== "complex64", () => `${t} does not support complex64 tensors in the WebGL backend.`);
	});
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/glsl_version.js
function B() {
	let e, t, n, r, i, a, o, s, c, l;
	return _().getNumber("WEBGL_VERSION") === 2 ? (e = "#version 300 es", t = "in", n = "out", r = "in", i = "texture", a = "outputColor", o = "out vec4 outputColor;", s = _().getBool("WEBGL2_ISNAN_CUSTOM") ? "\n      bool isnan_custom(float val) {\n        uint floatToUint = floatBitsToUint(val);\n        return (floatToUint & 0x7fffffffu) > 0x7f800000u;\n      }\n\n      bvec4 isnan_custom(vec4 val) {\n        return bvec4(isnan_custom(val.x),\n          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));\n      }\n\n      #define isnan(value) isnan_custom(value)\n    " : "", c = "", l = "\n      #define round(value) newRound(value)\n      int newRound(float value) {\n        return int(floor(value + 0.5));\n      }\n\n      ivec4 newRound(vec4 value) {\n        return ivec4(floor(value + vec4(0.5)));\n      }\n    ") : (e = "", t = "attribute", r = n = "varying", i = "texture2D", a = "gl_FragColor", o = "", s = "\n      #define isnan(value) isnan_custom(value)\n      bool isnan_custom(float val) {\n        return (val > 0. || val < 1. || val == 0.) ? false : true;\n      }\n      bvec4 isnan_custom(vec4 val) {\n        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));\n      }\n    ", c = "\n      uniform float INFINITY;\n\n      bool isinf(float val) {\n        return abs(val) == INFINITY;\n      }\n      bvec4 isinf(vec4 val) {\n        return equal(abs(val), vec4(INFINITY));\n      }\n    ", l = "\n      int round(float value) {\n        return int(floor(value + 0.5));\n      }\n\n      ivec4 round(vec4 value) {\n        return ivec4(floor(value + vec4(0.5)));\n      }\n    "), {
		version: e,
		attribute: t,
		varyingVs: n,
		varyingFs: r,
		texture2D: i,
		output: a,
		defineOutput: o,
		defineSpecialNaN: s,
		defineSpecialInf: c,
		defineRound: l
	};
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js
function V(e, t, n = "index") {
	let r = d(t);
	return r.map((t, i) => `int ${e[i]} = ${n} / ${t}; ${i === r.length - 1 ? `int ${e[i + 1]} = ${n} - ${e[i]} * ${t}` : `index -= ${e[i]} * ${t}`};`).join("");
}
function eo(e, t, n = "index") {
	let r = d(t);
	return r.map((t, i) => `int ${e[i]} = ${n} / outShapeStrides[${i}]; ${i === r.length - 1 ? `int ${e[i + 1]} = ${n} - ${e[i]} * outShapeStrides[${i}]` : `index -= ${e[i]} * outShapeStrides[${i}]`};`).join("");
}
function to(e, t) {
	let n = e.length, r = e.map((e) => `${t}[${e}]`), i = Array(n - 1);
	i[n - 2] = r[n - 1];
	for (let e = n - 3; e >= 0; --e) i[e] = `(${i[e + 1]} * ${r[e + 1]})`;
	return i;
}
function no(e, t, n = "index") {
	let r = to(e.map((e, t) => t), t);
	return r.map((t, i) => `int ${e[i]} = ${n} / ${r[i]}; ${i === r.length - 1 ? `int ${e[i + 1]} = ${n} - ${e[i]} * ${r[i]}` : `index -= ${e[i]} * ${r[i]}`};`).join("");
}
function ro(e) {
	let t = d(e).map((e) => e.toString());
	return `
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`;
}
function io() {
	return "\n  int getFlatIndex(ivec3 coords) {\n    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;\n  }\n";
}
var ao = "\n  const float FLOAT_MAX = 1.70141184e38;\n  const float FLOAT_MIN = 1.17549435e-38;\n\n  lowp vec4 encode_float(highp float v) {\n    if (isnan(v)) {\n      return vec4(255, 255, 255, 255);\n    }\n\n    highp float av = abs(v);\n\n    if(av < FLOAT_MIN) {\n      return vec4(0.0, 0.0, 0.0, 0.0);\n    } else if(v > FLOAT_MAX) {\n      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;\n    } else if(v < -FLOAT_MAX) {\n      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;\n    }\n\n    highp vec4 c = vec4(0,0,0,0);\n\n    highp float e = floor(log2(av));\n    highp float m = exp2(fract(log2(av))) - 1.0;\n\n    c[2] = floor(128.0 * m);\n    m -= c[2] / 128.0;\n    c[1] = floor(32768.0 * m);\n    m -= c[1] / 32768.0;\n    c[0] = floor(8388608.0 * m);\n\n    highp float ebias = e + 127.0;\n    c[3] = floor(ebias / 2.0);\n    ebias -= c[3] * 2.0;\n    c[2] += floor(ebias) * 128.0;\n\n    c[3] += 128.0 * step(0.0, -v);\n\n    return c / 255.0;\n  }\n", { getBroadcastDims: oo } = ue;
function so(e, t, n) {
	let r = [];
	if (e.forEach((e) => {
		let t = k(e.shapeInfo.logicalShape);
		if (e.shapeInfo.isUniform ? r.push(`uniform float ${e.name}${t > 1 ? `[${t}]` : ""};`) : (r.push(`uniform sampler2D ${e.name};`), r.push(`uniform int offset${e.name};`)), n.enableShapeUniforms) {
			let { uniformShape: t } = ol(n.packedInputs, e.shapeInfo.logicalShape, e.shapeInfo.texShape);
			switch (t.length) {
				case 1:
					r.push(`uniform int ${e.name}Shape;`);
					break;
				case 2:
					r.push(`uniform ivec2 ${e.name}Shape;`);
					break;
				case 3:
					r.push(`uniform ivec3 ${e.name}Shape;`);
					break;
				case 4: r.push(`uniform ivec4 ${e.name}Shape;`);
			}
			r.push(`uniform ivec2 ${e.name}TexShape;`);
		}
	}), n.enableShapeUniforms) {
		switch (t.logicalShape.length) {
			case 1:
				r.push("uniform int outShape;");
				break;
			case 2:
				r.push("uniform ivec2 outShape;"), r.push("uniform int outShapeStrides;");
				break;
			case 3:
				r.push("uniform ivec3 outShape;"), r.push("uniform ivec2 outShapeStrides;");
				break;
			case 4: r.push("uniform ivec4 outShape;"), r.push("uniform ivec3 outShapeStrides;");
		}
		r.push("uniform ivec2 outTexShape;");
	}
	n.customUniforms && n.customUniforms.forEach((e) => {
		r.push(`uniform ${e.type} ${e.name}${e.arrayIndex ? `[${e.arrayIndex}]` : ""};`);
	});
	let i = r.join("\n"), a = e.map((e) => lo(e, t, n.packedInputs, n.enableShapeUniforms)).join("\n"), o = t.texShape, s = B(), c = function(e) {
		return `
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${e.texture2D}(textureSampler, uv).r;
    }
  `;
	}(s), l, u, d = `${s.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${s.varyingFs} vec2 resultUV;
    ${s.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${s.defineSpecialNaN}
    ${s.defineSpecialInf}
    ${s.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${ts}
    ${ns}
    ${rs}
  `;
	return t.isPacked ? (l = uo(t.logicalShape, o, n.enableShapeUniforms), u = function(e) {
		return `
    void setOutput(vec4 val) {
      ${e.output} = val;
    }
  `;
	}(s)) : (l = es(t.logicalShape, o, n.enableShapeUniforms), u = function(e) {
		return `
    void setOutput(float val) {
      ${e.output} = vec4(val, 0, 0, 0);
    }
  `;
	}(s)), n.packedInputs && (d += is), [
		d,
		c,
		u,
		i,
		l,
		a,
		n.userCode
	].join("\n");
}
function H(e, t = !1) {
	let n = e.shapeInfo.logicalShape;
	switch (n.length) {
		case 0: return ac(e, t);
		case 1: return sc(e, t);
		case 2: return lc(e, t);
		case 3: return dc(e, t);
		case 4: return tl(e, t);
		case 5: return nl(e);
		case 6: return rl(e);
		default: throw Error(`${n.length}-D input sampling is not yet supported`);
	}
}
function co(e, t) {
	switch (e.shapeInfo.logicalShape.length) {
		case 0: return ic(e);
		case 1: return oc(e, t);
		case 2: return cc(e, t);
		case 3: return uc(e, t);
		default: return el(e, t);
	}
}
function lo(e, t, n = !1, r) {
	let i = "";
	i += n ? co(e, r) : H(e, r);
	let a = e.shapeInfo.logicalShape, o = t.logicalShape;
	return a.length <= o.length && (i += n ? il(e, t) : al(e, t)), i;
}
function uo(e, t, n) {
	switch (e.length) {
		case 0: return as();
		case 1: return os(e, t, n);
		case 2: return nc(e, t, n);
		case 3: return cs(e, t, n);
		default: return us(e, t, n);
	}
}
function es(e, t, n) {
	switch (e.length) {
		case 0: return as();
		case 1: return ss(e, t, n);
		case 2: return rc(e, t, n);
		case 3: return ls(e, t, n);
		case 4: return ds(e, t, n);
		case 5: return ec(e, t);
		case 6: return tc(e, t);
		default: throw Error(`${e.length}-D output sampling is not yet supported`);
	}
}
var ts = "\nvec2 uvFromFlat(int texNumR, int texNumC, int index) {\n  int texR = index / texNumC;\n  int texC = index - texR * texNumC;\n  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);\n}\nvec2 packedUVfrom1D(int texNumR, int texNumC, int index) {\n  int texelIndex = index / 2;\n  int texR = texelIndex / texNumC;\n  int texC = texelIndex - texR * texNumC;\n  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);\n}\n", ns = "\nvec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,\n  int texNumC, int row, int col) {\n  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);\n  int texR = texelIndex / texNumC;\n  int texC = texelIndex - texR * texNumC;\n  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);\n}\n", rs = "\nvec2 packedUVfrom3D(int texNumR, int texNumC,\n    int texelsInBatch, int texelsInLogicalRow, int b,\n    int row, int col) {\n  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);\n  int texR = index / texNumC;\n  int texC = index - texR * texNumC;\n  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);\n}\n", is = "\n  float getChannel(vec4 frag, vec2 innerDims) {\n    vec2 modCoord = mod(innerDims, 2.);\n    return modCoord.x == 0. ?\n      (modCoord.y == 0. ? frag.r : frag.g) :\n      (modCoord.y == 0. ? frag.b : frag.a);\n  }\n  float getChannel(vec4 frag, int dim) {\n    float modCoord = mod(float(dim), 2.);\n    return modCoord == 0. ? frag.r : frag.g;\n  }\n";
function as() {
	return "\n    int getOutputCoords() {\n      return 0;\n    }\n  ";
}
function os(e, t, n) {
	let r = [Math.ceil(t[0] / 2), Math.ceil(t[1] / 2)];
	return r[0] === 1 ? n ? "\n      int getOutputCoords() {\n        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));\n      }\n    " : `
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${r[1]}.0);
      }
    ` : r[1] === 1 ? n ? "\n      int getOutputCoords() {\n        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));\n      }\n    " : `
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${r[0]}.0);
      }
    ` : n ? "\n    int getOutputCoords() {\n      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));\n      ivec2 resTexRC = ivec2(resultUV.yx *\n                             vec2(packedTexShape[0], packedTexShape[1]));\n      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);\n    }\n  " : `
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));
      return 2 * (resTexRC.x * ${r[1]} + resTexRC.y);
    }
  `;
}
function ss(e, t, n) {
	return t[0] === 1 ? n ? "\n      int getOutputCoords() {\n        return int(resultUV.x * float(outTexShape[1]));\n      }\n    " : `
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    ` : t[1] === 1 ? n ? "\n      int getOutputCoords() {\n        return int(resultUV.y * float(outTexShape[0]));\n      }\n    " : `
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    ` : n ? "\n    int getOutputCoords() {\n      ivec2 resTexRC = ivec2(resultUV.yx *\n                             vec2(outTexShape[0], outTexShape[1]));\n      return resTexRC.x * outTexShape[1] + resTexRC.y;\n    }\n  " : `
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `;
}
function cs(e, t, n) {
	if (n) return "\n    ivec3 getOutputCoords() {\n      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));\n      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));\n      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));\n      ivec2 resTexRC = ivec2(resultUV.yx *\n                             vec2(packedTexShape[0], packedTexShape[1]));\n      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;\n\n      int b = index / texelsInBatch;\n      index -= b * texelsInBatch;\n\n      int r = 2 * (index / texelsInLogicalRow);\n      int c = imod(index, texelsInLogicalRow) * 2;\n\n      return ivec3(b, r, c);\n    }\n  ";
	let r = [Math.ceil(t[0] / 2), Math.ceil(t[1] / 2)], i = Math.ceil(e[2] / 2), a = i * Math.ceil(e[1] / 2);
	return `
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));
      int index = resTexRC.x * ${r[1]} + resTexRC.y;

      int b = index / ${a};
      index -= b * ${a};

      int r = 2 * (index / ${i});
      int c = imod(index, ${i}) * 2;

      return ivec3(b, r, c);
    }
  `;
}
function ls(e, t, n) {
	if (n) return `
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${eo([
		"r",
		"c",
		"d"
	], e)}
    return ivec3(r, c, d);
  }
`;
	let r = V([
		"r",
		"c",
		"d"
	], e);
	return `
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${r}
      return ivec3(r, c, d);
    }
  `;
}
function us(e, t, n) {
	if (n) return "\n    ivec4 getOutputCoords() {\n      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));\n      ivec2 resTexRC = ivec2(resultUV.yx *\n                             vec2(packedTexShape[0], packedTexShape[1]));\n      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;\n\n      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));\n      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));\n      int texelsInBatchN = texelsInBatch * outShape[1];\n\n      int b2 = index / texelsInBatchN;\n      index -= b2 * texelsInBatchN;\n\n      int b = index / texelsInBatch;\n      index -= b * texelsInBatch;\n\n      int r = 2 * (index / texelsInLogicalRow);\n      int c = imod(index, texelsInLogicalRow) * 2;\n\n      return ivec4(b2, b, r, c);\n    }\n  ";
	let r = [Math.ceil(t[0] / 2), Math.ceil(t[1] / 2)], i = Math.ceil(e[e.length - 1] / 2), a = i * Math.ceil(e[e.length - 2] / 2), o = a, s = "", c = "b, r, c";
	for (let t = 2; t < e.length - 1; t++) o *= e[e.length - t - 1], s = `
      int b${t} = index / ${o};
      index -= b${t} * ${o};
    ` + s, c = `b${t}, ` + c;
	return `
    ivec${e.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));
      int index = resTexRC.x * ${r[1]} + resTexRC.y;

      ${s}

      int b = index / ${a};
      index -= b * ${a};

      int r = 2 * (index / ${i});
      int c = imod(index, ${i}) * 2;

      return ivec${e.length}(${c});
    }
  `;
}
function ds(e, t, n) {
	if (n) return `
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${eo([
		"r",
		"c",
		"d",
		"d2"
	], e)}
      return ivec4(r, c, d, d2);
    }
  `;
	let r = V([
		"r",
		"c",
		"d",
		"d2"
	], e);
	return `
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${r}
      return ivec4(r, c, d, d2);
    }
  `;
}
function ec(e, t) {
	let n = V([
		"r",
		"c",
		"d",
		"d2",
		"d3"
	], e);
	return `
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${n}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `;
}
function tc(e, t) {
	let n = V([
		"r",
		"c",
		"d",
		"d2",
		"d3",
		"d4"
	], e);
	return `
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${n}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `;
}
function nc(e, t, n) {
	let r = [Math.ceil(t[0] / 2), Math.ceil(t[1] / 2)];
	if (i(e, t)) return n ? "\n      ivec2 getOutputCoords() {\n        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));\n        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));\n      }\n    " : `
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${r[0]}, ${r[1]}));
      }
    `;
	let a = Math.ceil(e[1] / 2);
	return n ? "\n    ivec2 getOutputCoords() {\n      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));\n      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));\n      ivec2 resTexRC = ivec2(resultUV.yx *\n                             vec2(packedTexShape[0], packedTexShape[1]));\n\n      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;\n      int r = 2 * (index / texelsInLogicalRow);\n      int c = imod(index, texelsInLogicalRow) * 2;\n\n      return ivec2(r, c);\n    }\n  " : `
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));

      int index = resTexRC.x * ${r[1]} + resTexRC.y;
      int r = 2 * (index / ${a});
      int c = imod(index, ${a}) * 2;

      return ivec2(r, c);
    }
  `;
}
function rc(e, t, n) {
	return i(e, t) ? n ? "\n      ivec2 getOutputCoords() {\n        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));\n      }\n    " : `
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    ` : e[1] === 1 ? n ? "\n      ivec2 getOutputCoords() {\n        ivec2 resTexRC = ivec2(resultUV.yx *\n                               vec2(outTexShape[0], outTexShape[1]));\n        int index = resTexRC.x * outTexShape[1] + resTexRC.y;\n        return ivec2(index, 0);\n      }\n    " : `
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    ` : e[0] === 1 ? n ? "\n      ivec2 getOutputCoords() {\n        ivec2 resTexRC = ivec2(resultUV.yx *\n                               vec2(outTexShape[0], outTexShape[1]));\n        int index = resTexRC.x * outTexShape[1] + resTexRC.y;\n        return ivec2(0, index);\n      }\n    " : `
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    ` : n ? "\n    ivec2 getOutputCoords() {\n      ivec2 resTexRC = ivec2(resultUV.yx *\n                             vec2(outTexShape[0], outTexShape[1]));\n      int index = resTexRC.x * outTexShape[1] + resTexRC.y;\n      int r = index / outShape[1];\n      int c = index - r * outShape[1];\n      return ivec2(r, c);\n    }\n  " : `
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${e[1]};
      int c = index - r * ${e[1]};
      return ivec2(r, c);
    }
  `;
}
function U(e) {
	return `offset${e}`;
}
function ic(e) {
	let t = e.name;
	return `
    vec4 ${"get" + t.charAt(0).toUpperCase() + t.slice(1)}() {
      return ${B().texture2D}(${t}, halfCR);
    }
  `;
}
function ac(e, t) {
	let n = e.name, r = "get" + n.charAt(0).toUpperCase() + n.slice(1);
	if (e.shapeInfo.isUniform) return `float ${r}() {return ${n};}`;
	let [i, a] = e.shapeInfo.texShape;
	if (i === 1 && a === 1) return `
      float ${r}() {
        return sampleTexture(${n}, halfCR);
      }
    `;
	let o = U(n);
	if (t) return `
    float ${r}() {
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], ${o});
      return sampleTexture(${n}, uv);
    }
  `;
	let [s, c] = e.shapeInfo.texShape;
	return `
    float ${r}() {
      vec2 uv = uvFromFlat(${s}, ${c}, ${o});
      return sampleTexture(${n}, uv);
    }
  `;
}
function oc(e, t) {
	let n = e.name, r = "get" + n.charAt(0).toUpperCase() + n.slice(1), i = e.shapeInfo.texShape, a = B();
	if (t) return `
    vec4 ${r}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${a.texture2D}(${n}, uv);
    }
  `;
	let o = [Math.ceil(i[0] / 2), Math.ceil(i[1] / 2)];
	return `
    vec4 ${r}(int index) {
      vec2 uv = packedUVfrom1D(
        ${o[0]}, ${o[1]}, index);
      return ${a.texture2D}(${n}, uv);
    }
  `;
}
function sc(e, t) {
	let n = e.name, r = "get" + n.charAt(0).toUpperCase() + n.slice(1);
	if (e.shapeInfo.isUniform) return `
      float ${r}(int index) {
        ${W(e)}
      }
    `;
	let i = e.shapeInfo.texShape, a = i[0], o = i[1];
	if (o === 1 && a === 1) return `
      float ${r}(int index) {
        return sampleTexture(${n}, halfCR);
      }
    `;
	let s = U(n);
	return o === 1 ? t ? `
      float ${r}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${s}) + 0.5) / float(${n}TexShape[0]));
        return sampleTexture(${n}, uv);
      }
    ` : `
      float ${r}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${s}) + 0.5) / ${a}.0);
        return sampleTexture(${n}, uv);
      }
    ` : a === 1 ? t ? `
      float ${r}(int index) {
        vec2 uv = vec2((float(index + ${s}) + 0.5) / float(${n}TexShape[1]), 0.5);
        return sampleTexture(${n}, uv);
      }
    ` : `
      float ${r}(int index) {
        vec2 uv = vec2((float(index + ${s}) + 0.5) / ${o}.0, 0.5);
        return sampleTexture(${n}, uv);
      }
    ` : t ? `
    float ${r}(int index) {
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index + ${s});
      return sampleTexture(${n}, uv);
    }
  ` : `
    float ${r}(int index) {
      vec2 uv = uvFromFlat(${a}, ${o}, index + ${s});
      return sampleTexture(${n}, uv);
    }
  `;
}
function cc(e, t) {
	let n = e.shapeInfo.logicalShape, r = e.name, a = "get" + r.charAt(0).toUpperCase() + r.slice(1), o = e.shapeInfo.texShape, s = o[0], c = o[1], l = B();
	if (o != null && i(n, o)) return t ? `
      vec4 ${a}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${r}TexShape[1], ${r}TexShape[0]);

        return ${l.texture2D}(${r}, uv);
      }
    ` : `
      vec4 ${a}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${c}.0, ${s}.0);

        return ${l.texture2D}(${r}, uv);
      }
    `;
	if (t) return `
    vec4 ${a}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${r}TexShape[0]) / 2.0), ceil(float(${r}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${r}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${l.texture2D}(${r}, uv);
    }
  `;
	let u = [Math.ceil(o[0] / 2), Math.ceil(o[1] / 2)];
	return `
    vec4 ${a}(int row, int col) {
      vec2 uv = packedUVfrom2D(${Math.ceil(n[1] / 2)}, ${u[0]}, ${u[1]}, row, col);
      return ${l.texture2D}(${r}, uv);
    }
  `;
}
function lc(e, t) {
	let n = e.shapeInfo.logicalShape, r = e.name, a = "get" + r.charAt(0).toUpperCase() + r.slice(1), o = e.shapeInfo.texShape;
	if (o != null && i(n, o)) {
		if (t) return `
      float ${a}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `;
		let e = o[0];
		return `
    float ${a}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${o[1]}.0, ${e}.0);
      return sampleTexture(${r}, uv);
    }
  `;
	}
	let { newShape: s, keptDims: c } = D(n), l = s;
	if (l.length < n.length) return `
      ${H(K(e, l), t)}
      float ${a}(int row, int col) {
        return ${a}(${q(["row", "col"], c)});
      }
    `;
	if (e.shapeInfo.isUniform) return `
      float ${a}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${n[1]}, 1)));
        ${W(e)}
      }
    `;
	let u = o[0], d = o[1], f = U(r);
	return d === 1 ? t ? `
      float ${a}(int row, int col) {
        float index = dot(vec3(row, col, ${f}), vec3(${r}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${r}TexShape[0]));
        return sampleTexture(${r}, uv);
      }
    ` : `
    float ${a}(int row, int col) {
      float index = dot(vec3(row, col, ${f}), vec3(${n[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${u}.0);
      return sampleTexture(${r}, uv);
    }
  ` : u === 1 ? t ? `
      float ${a}(int row, int col) {
        float index = dot(vec3(row, col, ${f}), vec3(${r}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${r}TexShape[1]), 0.5);
        return sampleTexture(${r}, uv);
      }
    ` : `
    float ${a}(int row, int col) {
      float index = dot(vec3(row, col, ${f}), vec3(${n[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${d}.0, 0.5);
      return sampleTexture(${r}, uv);
    }
  ` : t ? `
      float ${a}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${r}Shape[1] + col + ${f};
        vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index);
        return sampleTexture(${r}, uv);
      }
    ` : `
  float ${a}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${n[1]} + col + ${f};
    vec2 uv = uvFromFlat(${u}, ${d}, index);
    return sampleTexture(${r}, uv);
  }
`;
}
function uc(e, t) {
	let n = e.shapeInfo.logicalShape, r = e.name, i = "get" + r.charAt(0).toUpperCase() + r.slice(1), a = e.shapeInfo.texShape, o = [Math.ceil(a[0] / 2), Math.ceil(a[1] / 2)];
	if (n[0] === 1) return `
        ${co(K(e, n.slice(1)), t)}
        vec4 ${i}(int b, int row, int col) {
          return ${i}(${q([
		"b",
		"row",
		"col"
	], [1, 2])});
        }
      `;
	let s = B();
	if (t) return `
    vec4 ${i}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${r}TexShape[0]) / 2.0), ceil(float(${r}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${r}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${r}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${s.texture2D}(${r}, uv);
    }
  `;
	let c = o[0], l = o[1], u = Math.ceil(n[2] / 2);
	return `
    vec4 ${i}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${c}, ${l}, ${u * Math.ceil(n[1] / 2)}, ${u}, b, row, col);
      return ${s.texture2D}(${r}, uv);
    }
  `;
}
function dc(e, t) {
	let n = e.shapeInfo.logicalShape, r = e.name, i = "get" + r.charAt(0).toUpperCase() + r.slice(1), a = n[1] * n[2], o = n[2], { newShape: s, keptDims: c } = D(n), l = s;
	if (l.length < n.length) return `
        ${H(K(e, l), t)}
        float ${i}(int row, int col, int depth) {
          return ${i}(${q([
		"row",
		"col",
		"depth"
	], c)});
        }
      `;
	if (e.shapeInfo.isUniform) return `
      float ${i}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${a}, ${o}, 1)));
        ${W(e)}
      }
    `;
	let u = e.shapeInfo.texShape, d = u[0], f = u[1], p = e.shapeInfo.flatOffset;
	if (f === a && p == null) return t ? `
      float ${i}(int row, int col, int depth) {
        int stride1 = ${r}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    ` : `
        float ${i}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${o}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${f}.0, ${d}.0);
          return sampleTexture(${r}, uv);
        }
      `;
	if (f === o && p == null) return t ? `
      float ${i}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${r}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    ` : `
    float ${i}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${n[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${f}.0, ${d}.0);
      return sampleTexture(${r}, uv);
    }
  `;
	let m = U(r);
	return t ? `
    float ${i}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${r}Shape[1] * ${r}Shape[2];
      int stride1 = ${r}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${m};
      vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index);
      return sampleTexture(${r}, uv);
    }
    ` : `
      float ${i}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${a} + col * ${o} + depth + ${m};
        vec2 uv = uvFromFlat(${d}, ${f}, index);
        return sampleTexture(${r}, uv);
      }
  `;
}
function el(e, t) {
	let n = e.name, r = "get" + n.charAt(0).toUpperCase() + n.slice(1), i = B();
	if (t) return `
    vec4 ${r}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${n}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${n}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${n}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${i.texture2D}(${n}, uv);
    }
  `;
	let a = e.shapeInfo.logicalShape, o = a.length, s = e.shapeInfo.texShape, c = [Math.ceil(s[0] / 2), Math.ceil(s[1] / 2)], l = c[0], u = c[1], d = Math.ceil(a[o - 1] / 2), f = d * Math.ceil(a[o - 2] / 2), p = "int b, int row, int col", m = `b * ${f} + (row / 2) * ${d} + (col / 2)`;
	for (let e = 2; e < o - 1; e++) p = `int b${e}, ` + p, f *= a[o - e - 1], m = `b${e} * ${f} + ` + m;
	return `
    vec4 ${r}(${p}) {
      int index = ${m};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${l});
      return ${i.texture2D}(${n}, uv);
    }
  `;
}
function tl(e, t) {
	let n = e.shapeInfo.logicalShape, r = e.name, i = "get" + r.charAt(0).toUpperCase() + r.slice(1), a = n[3], o = n[2] * a, s = n[1] * o, { newShape: c, keptDims: l } = D(n);
	if (c.length < n.length) return `
      ${H(K(e, c), t)}
      float ${i}(int row, int col, int depth, int depth2) {
        return ${i}(${q([
		"row",
		"col",
		"depth",
		"depth2"
	], l)});
      }
    `;
	if (e.shapeInfo.isUniform) return `
      float ${i}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${s}, ${o}, ${a}, 1)));
        ${W(e)}
      }
    `;
	let u = e.shapeInfo.flatOffset, d = e.shapeInfo.texShape, f = d[0], p = d[1], m = `int stride2 = ${r}Shape[3];`, h = `int stride1 = ${r}Shape[2] * stride2;`, g = `int stride0 = ${r}Shape[1] * stride1;`;
	if (p === s && u == null) return t ? `
      float ${i}(int row, int col, int depth, int depth2) {
        ${m}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    ` : `
      float ${i}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${o}, ${a}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${p}.0, ${f}.0);
        return sampleTexture(${r}, uv);
      }
    `;
	if (p === a && u == null) return t ? `
      float ${i}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${r}Shape[1] * ${r}Shape[2], ${r}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    ` : `
      float ${i}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${n[1] * n[2]}, ${n[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${p}.0, ${f}.0);
        return sampleTexture(${r}, uv);
      }
    `;
	let _ = U(r);
	return t ? `
    float ${i}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${m}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index + ${_});
      return sampleTexture(${r}, uv);
    }
  ` : `
    float ${i}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${s} + col * ${o} +
          depth * ${a} + depth2;
      vec2 uv = uvFromFlat(${f}, ${p}, index + ${_});
      return sampleTexture(${r}, uv);
    }
  `;
}
function nl(e) {
	let t = e.shapeInfo.logicalShape, n = e.name, r = "get" + n.charAt(0).toUpperCase() + n.slice(1), i = t[4], a = t[3] * i, o = t[2] * a, s = t[1] * o, { newShape: c, keptDims: l } = D(t);
	if (c.length < t.length) return `
      ${H(K(e, c))}
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        return ${r}(${q([
		"row",
		"col",
		"depth",
		"depth2",
		"depth3"
	], l)});
      }
    `;
	if (e.shapeInfo.isUniform) return `
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${s}, ${o}, ${a}, ${i})) +
          depth3;
        ${W(e)}
      }
    `;
	let u = e.shapeInfo.flatOffset, d = e.shapeInfo.texShape, f = d[0], p = d[1];
	return p === s && u == null ? `
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${o}, ${a}, ${i}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${p}.0, ${f}.0);
        return sampleTexture(${n}, uv);
      }
    ` : p === i && u == null ? `
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1] * t[2] * t[3]},
               ${t[2] * t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${p}.0, ${f}.0);
        return sampleTexture(${n}, uv);
      }
    ` : `
    float ${r}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${s} + col * ${o} + depth * ${a} +
          depth2 * ${i} + depth3 + ${U(n)};
      vec2 uv = uvFromFlat(${f}, ${p}, index);
      return sampleTexture(${n}, uv);
    }
  `;
}
function rl(e) {
	let t = e.shapeInfo.logicalShape, n = e.name, r = "get" + n.charAt(0).toUpperCase() + n.slice(1), { newShape: i, keptDims: a } = D(t);
	if (i.length < t.length) return `
      ${H(K(e, i))}
      float ${r}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${r}(${q([
		"row",
		"col",
		"depth",
		"depth2",
		"depth3",
		"depth4"
	], a)});
      }
    `;
	let o = t[5], s = t[4] * o, c = t[3] * s, l = t[2] * c, u = t[1] * l;
	if (e.shapeInfo.isUniform) return `
      float ${r}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${l}, ${c}, ${s})) +
          dot(
            vec2(depth3, depth4),
            vec2(${o}, 1)));
        ${W(e)}
      }
    `;
	let d = e.shapeInfo.flatOffset, f = e.shapeInfo.texShape, p = f[0], m = f[1];
	return m === u && d == null ? `
      float ${r}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${l}, ${c}, ${s}, ${o})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${m}.0, ${p}.0);
        return sampleTexture(${n}, uv);
      }
    ` : m === o && d == null ? `
      float ${r}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1] * t[2] * t[3] * t[4]},
               ${t[2] * t[3] * t[4]},
               ${t[3] * t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${m}.0, ${p}.0);
        return sampleTexture(${n}, uv);
      }
    ` : `
    float ${r}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${l} + depth * ${c} +
          depth2 * ${s} + depth3 * ${o} + depth4 + ${U(n)};
      vec2 uv = uvFromFlat(${p}, ${m}, index);
      return sampleTexture(${n}, uv);
    }
  `;
}
function W(e) {
	let t = e.name, n = k(e.shapeInfo.logicalShape);
	return n < 2 ? `return ${t};` : `
    for (int i = 0; i < ${n}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `;
}
function il(e, t) {
	let n = e.name, r = n.charAt(0).toUpperCase() + n.slice(1), i = "get" + r + "AtOutCoords", a = e.shapeInfo.logicalShape.length, o = t.logicalShape.length, s = oo(e.shapeInfo.logicalShape, t.logicalShape), c = G(o), l = o - a, u, d = [
		"x",
		"y",
		"z",
		"w",
		"u",
		"v"
	];
	u = a === 0 ? "" : o < 2 && s.length >= 1 ? "coords = 0;" : s.map((e) => `coords.${d[e + l]} = 0;`).join("\n");
	let f = "";
	f = o < 2 && a > 0 ? "coords" : e.shapeInfo.logicalShape.map((e, t) => `coords.${d[t + l]}`).join(", ");
	let p = "return outputValue;", m = k(e.shapeInfo.logicalShape) === 1, h = k(t.logicalShape) === 1;
	if (a === 1 && !m && !h) p = "\n      return vec4(outputValue.xy, outputValue.xy);\n    ";
	else if (m && !h) p = o === 1 ? "\n        return vec4(outputValue.x, outputValue.x, 0., 0.);\n      " : "\n        return vec4(outputValue.x);\n      ";
	else if (s.length) {
		let e = a - 2, t = a - 1;
		s.indexOf(e) > -1 && s.indexOf(t) > -1 ? p = "return vec4(outputValue.x);" : s.indexOf(e) > -1 ? p = "return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);" : s.indexOf(t) > -1 && (p = "return vec4(outputValue.xx, outputValue.zz);");
	}
	return `
    vec4 ${i}() {
      ${c} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${r}(${f});
      ${p}
    }
  `;
}
function al(e, t) {
	let n = e.name, r = n.charAt(0).toUpperCase() + n.slice(1), a = "get" + r + "AtOutCoords", o = t.texShape, s = e.shapeInfo.texShape, c = e.shapeInfo.logicalShape.length, l = t.logicalShape.length;
	if (!e.shapeInfo.isUniform && c === l && e.shapeInfo.flatOffset == null && i(s, o)) return `
      float ${a}() {
        return sampleTexture(${n}, resultUV);
      }
    `;
	let u = G(l), d = oo(e.shapeInfo.logicalShape, t.logicalShape), f = l - c, p, m = [
		"x",
		"y",
		"z",
		"w",
		"u",
		"v"
	];
	p = c === 0 ? "" : l < 2 && d.length >= 1 ? "coords = 0;" : d.map((e) => `coords.${m[e + f]} = 0;`).join("\n");
	let h = "";
	return h = l < 2 && c > 0 ? "coords" : e.shapeInfo.logicalShape.map((e, t) => `coords.${m[t + f]}`).join(", "), `
    float ${a}() {
      ${u} coords = getOutputCoords();
      ${p}
      return get${r}(${h});
    }
  `;
}
function G(e) {
	if (e <= 1) return "int";
	if (e === 2) return "ivec2";
	if (e === 3) return "ivec3";
	if (e === 4) return "ivec4";
	if (e === 5) return "ivec5";
	if (e === 6) return "ivec6";
	throw Error(`GPU for rank ${e} is not yet supported`);
}
function ol(e, t, n) {
	let { newShape: r, keptDims: a } = D(t), o = t.length, s = e && o === 3 && t[0] === 1, c = s ? t.slice(1) : r, l = !e && o > 1 && !i(t, n) && r.length < o || s;
	return {
		useSqueezeShape: l,
		uniformShape: l ? c : t,
		keptDims: a
	};
}
function K(e, t) {
	let n = JSON.parse(JSON.stringify(e));
	return n.shapeInfo.logicalShape = t, n;
}
function q(e, t) {
	return t.map((t) => e[t]).join(", ");
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js
function sl(e, t, n, r) {
	let i = n.map((e, n) => {
		let r = {
			logicalShape: e.shape,
			texShape: e.isUniform ? null : e.texData.texShape,
			isUniform: e.isUniform,
			isPacked: !e.isUniform && e.texData.isPacked,
			flatOffset: null
		};
		return e.texData != null && e.texData.slice != null && e.texData.slice.flatOffset > 0 && (r.flatOffset = e.texData.slice.flatOffset), {
			name: t.variableNames[n],
			shapeInfo: r
		};
	}), a = i.map((e) => e.shapeInfo), o = {
		logicalShape: r.shape,
		texShape: r.texData.texShape,
		isUniform: !1,
		isPacked: r.texData.isPacked,
		flatOffset: null
	}, s = so(i, o, t), c = er(e.gl, s), l = e.createProgram(c);
	return _().get("ENGINE_COMPILE_ONLY") ? {
		program: t,
		fragmentShader: c,
		source: s,
		webGLProgram: l,
		inShapeInfos: a,
		outShapeInfo: o,
		variablesLocations: null,
		customUniformLocations: null,
		infLoc: null,
		nanLoc: null,
		outShapeLocation: null,
		outShapeStridesLocation: null,
		outTexShapeLocation: null
	} : (e.buildVao(l), Object.assign({
		program: t,
		fragmentShader: c,
		source: s,
		webGLProgram: l,
		inShapeInfos: a,
		outShapeInfo: o
	}, cl(e, t, l)));
}
function cl(e, t, n) {
	let r = [], i = [], a, o, s, c = null, l = null;
	l = e.getUniformLocation(n, "NAN", !1), _().getNumber("WEBGL_VERSION") === 1 && (c = e.getUniformLocation(n, "INFINITY", !1));
	for (let i of t.variableNames) {
		let a = {
			name: i,
			uniform: e.getUniformLocation(n, i, !1),
			offset: e.getUniformLocation(n, `offset${i}`, !1)
		};
		t.enableShapeUniforms && (a.shape = e.getUniformLocation(n, `${i}Shape`, !1), a.texShape = e.getUniformLocation(n, `${i}TexShape`, !1)), r.push(a);
	}
	if (t.enableShapeUniforms && (a = e.getUniformLocation(n, "outShape", !1), s = e.getUniformLocation(n, "outShapeStrides", !1), o = e.getUniformLocation(n, "outTexShape", !1)), t.customUniforms) for (let r of t.customUniforms) i.push(e.getUniformLocation(n, r.name, !1));
	return {
		variablesLocations: r,
		customUniformLocations: i,
		infLoc: c,
		nanLoc: l,
		outShapeLocation: a,
		outShapeStridesLocation: s,
		outTexShapeLocation: o
	};
}
function ll(e, t) {
	if (e.length !== t.length) throw Error(`Binary was compiled with ${e.length} inputs, but was executed with ${t.length} inputs`);
	e.forEach((e, n) => {
		let r = e.logicalShape, a = t[n], o = a.shape;
		if (!i(r, o)) throw Error(`Binary was compiled with different shapes than the current args. Shapes ${r} and ${o} must match`);
		if (e.isUniform && a.isUniform) return;
		let s = e.texShape, c = a.isUniform ? null : a.texData.texShape;
		if (!i(s, c)) throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${s} and ${c} must match`);
	});
}
function ul(e, t, n, r, i) {
	t.program.enableShapeUniforms || (ll(t.inShapeInfos, n), ll([t.outShapeInfo], [r]));
	let a = r.texData.texture, o = r.texData.texShape;
	r.texData.isPacked ? e.setOutputPackedMatrixTexture(a.texture, o[0], o[1]) : e.setOutputMatrixTexture(a.texture, o[0], o[1]), e.setProgram(t.webGLProgram), e.bindVertexArray(t.webGLProgram.vao), _().getNumber("WEBGL_VERSION") === 1 && t.infLoc !== null && e.gl.uniform1f(t.infLoc, 1e400), t.nanLoc !== null && e.gl.uniform1f(t.nanLoc, NaN);
	for (let r = 0; r < n.length; ++r) {
		let i = n[r], { uniform: a, offset: o, shape: s, texShape: c } = t.variablesLocations[r];
		if (s) {
			let { uniformShape: n } = ol(t.program.packedInputs, i.shape, i.texData.texShape);
			switch (n.length) {
				case 1:
					e.gl.uniform1iv(s, new Int32Array(n));
					break;
				case 2:
					e.gl.uniform2iv(s, new Int32Array(n));
					break;
				case 3:
					e.gl.uniform3iv(s, new Int32Array(n));
					break;
				case 4: e.gl.uniform4iv(s, new Int32Array(n));
			}
		}
		if (c && e.gl.uniform2i(c, i.texData.texShape[0], i.texData.texShape[1]), a != null) {
			if (i.isUniform) {
				if (k(i.shape) < 2) e.gl.uniform1f(a, i.uniformValues[0]);
				else {
					let t = i.uniformValues;
					t instanceof Float32Array || (t = new Float32Array(t)), e.gl.uniform1fv(a, t);
				}
			} else i.texData.slice != null && o != null && e.gl.uniform1i(o, i.texData.slice.flatOffset), e.setInputMatrixTexture(i.texData.texture.texture, a, r);
		}
	}
	let s = t.outShapeLocation;
	if (s) switch (r.shape.length) {
		case 1:
			e.gl.uniform1iv(s, new Int32Array(r.shape));
			break;
		case 2:
			e.gl.uniform2iv(s, new Int32Array(r.shape));
			break;
		case 3:
			e.gl.uniform3iv(s, new Int32Array(r.shape));
			break;
		case 4: e.gl.uniform4iv(s, new Int32Array(r.shape));
	}
	if (t.outShapeStridesLocation) {
		let n = d(r.shape);
		switch (r.shape.length) {
			case 2:
				e.gl.uniform1iv(t.outShapeStridesLocation, new Int32Array(n));
				break;
			case 3:
				e.gl.uniform2iv(t.outShapeStridesLocation, new Int32Array(n));
				break;
			case 4: e.gl.uniform3iv(t.outShapeStridesLocation, new Int32Array(n));
		}
	}
	if (t.outTexShapeLocation && e.gl.uniform2i(t.outTexShapeLocation, r.texData.texShape[0], r.texData.texShape[1]), t.program.customUniforms && i) for (let n = 0; n < t.program.customUniforms.length; ++n) {
		let r = t.program.customUniforms[n], a = t.customUniformLocations[n], o = i[n];
		if (r.type === "float") e.gl.uniform1fv(a, o);
		else if (r.type === "vec2") e.gl.uniform2fv(a, o);
		else if (r.type === "vec3") e.gl.uniform3fv(a, o);
		else if (r.type === "vec4") e.gl.uniform4fv(a, o);
		else if (r.type === "int") e.gl.uniform1iv(a, o);
		else if (r.type === "ivec2") e.gl.uniform2iv(a, o);
		else if (r.type === "ivec3") e.gl.uniform3iv(a, o);
		else if (r.type === "ivec4") e.gl.uniform4iv(a, o);
		else throw Error(`uniform type ${r.type} is not supported yet.`);
	}
	e.executeProgram();
}
function dl(e, t, n) {
	let r = "";
	t.concat(n).forEach((t) => {
		let a = t.texData != null && t.texData.slice != null && t.texData.slice.flatOffset > 0;
		if (e.enableShapeUniforms && !t.isUniform) {
			let o = t.texData.texShape, { useSqueezeShape: s, uniformShape: c, keptDims: u } = ol(e.packedInputs, t.shape, o), f = "", p = "", m = "";
			if (c.length === 1 && e.packedInputs) {
				let e = [Math.ceil(o[0] / 2), Math.ceil(o[1] / 2)];
				f = `${e[0] > 1}_${e[1] > 1}`;
			} else if (c.length === 2 && !e.packedInputs) p = `${c[0] > 1}_${c[1] > 1}`;
			else if (c.length > 2 && !e.packedInputs) {
				let e = d(c);
				m = `${e[0] === o[1]}_${e[e.length - 1] === o[1]}`;
			}
			let h = t.shape.length, g = c.length === 2 && i(t.shape, o), _ = k(t.shape) === 1, v = l(t.shape, n.shape), y = !e.packedInputs && h === n.shape.length && i(o, n.texData.texShape), b = e.packedInputs || c.length > 2 ? "" : `${o[0] > 1}_${o[1] > 1}`;
			r += `${h}_${y}_${s ? u : ""}_${c.length}_${_}_${v}_${g}_${f}_${p}_${m}_${b}_${a}`;
		} else {
			let e = t.isUniform ? "uniform" : t.texData.texShape;
			r += `${t.shape}_${e}_${a}`;
		}
	});
	let a = e.userCode, o = e.constructor.name;
	return o += "_" + r + "_" + a + `${_().getNumber("WEBGL_VERSION")}`;
}
function J(e) {
	return _().getBool("WEBGL_USE_SHAPES_UNIFORMS") && e <= 4;
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/packing_util.js
function eu(e, t) {
	return [
		"x",
		"y",
		"z",
		"w",
		"u",
		"v"
	].slice(0, t).map((t) => `${e}.${t}`);
}
function tu(e, t) {
	return t === 1 ? [e] : eu(e, t);
}
function nu(e, t) {
	if (e === 1) return "rc";
	let n = "";
	for (let r = 0; r < e; r++) n += t[r], r < e - 1 && (n += ",");
	return n;
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js
var ru = class {
	constructor(e, t) {
		this.variableNames = ["A"], this.packedInputs = !0, this.packedOutput = !0, this.customUniforms = [{
			name: "inputShape",
			type: "ivec3"
		}], this.outputShape = e, this.enableShapeUniforms = J(this.outputShape.length);
		let n = "";
		for (let e = 0; e < 4; e++) {
			let t = "thisRC = rc;";
			e % 2 == 1 && (t += "thisRC.z += 1;"), e > 1 && (t += "thisRC.y += 1;"), n += `
        ${t}
        ${e > 0 ? "if(thisRC.y < rows && thisRC.z < cols){" : ""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${e}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${e > 0 ? "}" : ""}
      `;
		}
		this.userCode = `
      ${iu(t, this.enableShapeUniforms)}
      ${this.enableShapeUniforms ? io() : ro(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms ? "outShape[1]" : e[1]};
        int cols = ${this.enableShapeUniforms ? "outShape[2]" : e[2]};

        ${n}

        setOutput(result);
      }
    `;
	}
};
function iu(e, t) {
	return `
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t ? no([
		"r",
		"c",
		"d"
	], "inputShape") : V([
		"r",
		"c",
		"d"
	], e)}
      return ivec3(r, c, d);
    }
  `;
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js
var au = class {
	constructor(e, t) {
		this.variableNames = ["A"], this.outputShape = e, this.enableShapeUniforms = J(this.outputShape.length), this.userCode = `
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `;
	}
}, ou = "if (isnan(x)) return x;", su = "return x;", cu = "return abs(x);", lu = "return (x >= 0.0) ? x : (exp(x) - 1.0);", uu = ou + "\n  return (x < 0.0) ? 0.0 : x;\n", du = ou + "\n  return (x < 0.0) ? 0.0 : min(6.0, x);\n", ed = "return x;", td = "return 1.0 / (1.0 + exp(-1.0 * x));", nd = "return x;", rd = "\n  vec4 result;\n\n  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);\n  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);\n  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);\n  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);\n\n  return result;\n", id = "\n  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));\n  bvec4 isNaN = isnan(x);\n\n  result.r = isNaN.r ? x.r : result.r;\n  result.g = isNaN.g ? x.g : result.g;\n  result.b = isNaN.b ? x.b : result.b;\n  result.a = isNaN.a ? x.a : result.a;\n\n  return result;\n", ad = "\n  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));\n  bvec4 isNaN = isnan(x);\n\n  result.r = isNaN.r ? x.r : result.r;\n  result.g = isNaN.g ? x.g : result.g;\n  result.b = isNaN.b ? x.b : result.b;\n  result.a = isNaN.a ? x.a : result.a;\n\n  return result;\n", od = "return 1.0 / (1.0 + exp(-1.0 * x));", sd = class {
	constructor(e, t) {
		this.variableNames = ["A"], this.packedInputs = !0, this.packedOutput = !0, this.outputShape = e, this.enableShapeUniforms = J(this.outputShape.length), this.userCode = `
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `;
	}
}, cd = "\n  if (isnan(a)) return a;\n  if (isnan(b)) return b;\n", Y = class {
	constructor(e, t, n) {
		this.variableNames = ["A", "B"], this.outputShape = C(t, n), this.enableShapeUniforms = J(this.outputShape.length), this.userCode = `
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `;
	}
}, ld = "\n  result.r = isNaN.r ? NAN : result.r;\n  result.g = isNaN.g ? NAN : result.g;\n  result.b = isNaN.b ? NAN : result.b;\n  result.a = isNaN.a ? NAN : result.a;\n", ud = class {
	constructor(e, t, n, r = !1) {
		this.variableNames = ["A", "B"], this.supportsBroadcasting = !0, this.packedInputs = !0, this.packedOutput = !0, this.outputShape = C(t, n);
		let i = this.outputShape.length;
		this.enableShapeUniforms = J(i);
		let a = "";
		if (r) {
			if (i === 0 || k(this.outputShape) === 1) a = "\n          result.y = 0.;\n          result.z = 0.;\n          result.w = 0.;\n        ";
			else if (a = `
          ${G(i)} coords = getOutputCoords();
        `, i === 1) this.enableShapeUniforms ? a += "\n            result.y = (coords + 1) >= outShape ? 0. : result.y;\n            result.z = 0.;\n            result.w = 0.;\n          " : a += `
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;
			else {
				let e = tu("coords", i);
				this.enableShapeUniforms ? a += `
            bool nextRowOutOfBounds =
              (${e[i - 2]} + 1) >= outShape[${i} - 2];
            bool nextColOutOfBounds =
              (${e[i - 1]} + 1) >= outShape[${i} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          ` : a += `
            bool nextRowOutOfBounds =
              (${e[i - 2]} + 1) >= ${this.outputShape[i - 2]};
            bool nextColOutOfBounds =
              (${e[i - 1]} + 1) >= ${this.outputShape[i - 1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `;
			}
		}
		this.userCode = `
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${e}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js
function dd(e) {
	let { inputs: t, backend: n } = e, { x: r } = t;
	return n.incRef(r.dataId), {
		dataId: r.dataId,
		shape: r.shape,
		dtype: r.dtype
	};
}
var ef = {
	kernelName: a,
	backendName: "webgl",
	kernelFunc: dd
};
// node_modules/@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js
function tf(e) {
	let { inputs: t, backend: n } = e, { real: r, imag: i } = t, a = n.makeTensorInfo(r.shape, "complex64"), o = n.texData.get(a.dataId);
	return o.complexTensorInfos = {
		real: dd({
			inputs: { x: r },
			backend: n
		}),
		imag: dd({
			inputs: { x: i },
			backend: n
		})
	}, a;
}
var nf = {
	kernelName: re,
	backendName: "webgl",
	kernelFunc: tf
}, rf = "return (a < 0.) ? b * a : a;", af = "\n  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));\n  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);\n", of = {
	kernelName: s,
	backendName: "webgl",
	kernelFunc: function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { alpha: a } = r, o = n.makeTensorInfo([], "float32", ie(a, "float32")), s = _().getBool("WEBGL_PACK_BINARY_OPERATIONS") ? new ud(af, i.shape, o.shape) : new Y(rf, i.shape, o.shape), c = n.runWebGLProgram(s, [i, o], "float32");
		return n.disposeIntermediateTensorInfo(o), c;
	}
}, sf = "return (a < 0.) ? b * a : a;", cf = "\n  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));\n  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);\n", lf = {
	kernelName: g,
	backendName: "webgl",
	kernelFunc: function(e) {
		let { inputs: t, backend: n } = e, { x: r, alpha: i } = t, a = _().getBool("WEBGL_PACK_BINARY_OPERATIONS") ? new ud(cf, r.shape, i.shape) : new Y(sf, r.shape, i.shape);
		return n.runWebGLProgram(a, [r, i], "float32");
	}
}, uf = "if (isnan(x)) return x;";
function df({ opSnippet: e, packedOpSnippet: t, cpuKernelImpl: n, dtype: r }) {
	return ({ inputs: i, backend: a }) => {
		let { x: o } = i, s = a, c = r || o.dtype;
		if (s.shouldExecuteOnCPU([o]) && n != null) {
			let e = n(s.texData.get(o.dataId).values, c);
			return s.makeTensorInfo(o.shape, c, e);
		}
		let l = _().getBool("WEBGL_PACK_UNARY_OPERATIONS") && t != null, u;
		return u = l ? new sd(o.shape, t) : new au(o.shape, e), s.runWebGLProgram(u, [o], c);
	};
}
function ep({ opSnippet: e, packedOpSnippet: t, checkOutOfBounds: n = !1, supportsComplex: r = !1, cpuKernelImpl: i, dtype: a }) {
	return ({ inputs: o, backend: s }) => {
		let { a: c, b: l } = o, u = s;
		if (r && c.dtype === "complex64") {
			let t = u.texData.get(c.dataId), n = u.texData.get(l.dataId), [r, i] = [[t.complexTensorInfos.real, n.complexTensorInfos.real], [t.complexTensorInfos.imag, n.complexTensorInfos.imag]].map((t) => {
				let [n, r] = t, i = {
					dataId: n.dataId,
					dtype: n.dtype,
					shape: c.shape
				}, a = {
					dataId: r.dataId,
					dtype: r.dtype,
					shape: l.shape
				}, o = new Y(e, c.shape, l.shape);
				return u.runWebGLProgram(o, [i, a], te(n.dtype, r.dtype));
			}), a = tf({
				inputs: {
					real: r,
					imag: i
				},
				backend: u
			});
			return u.disposeIntermediateTensorInfo(r), u.disposeIntermediateTensorInfo(i), a;
		}
		let d = a || te(c.dtype, l.dtype);
		if ((c.dtype === "string" || l.dtype === "string" || u.shouldExecuteOnCPU([c, l])) && i != null) {
			let e = u.texData.get(c.dataId).values, t = u.texData.get(l.dataId).values, n = c.dtype === "string" ? le(e) : e, r = c.dtype === "string" ? le(t) : t, [a, o] = i(c.shape, l.shape, n, r, d), s = u.makeTensorInfo(o, d), f = u.texData.get(s.dataId);
			return f.values = a, s;
		}
		let f = _().getBool("WEBGL_PACK_BINARY_OPERATIONS") && t != null, p;
		return p = f ? new ud(t, c.shape, l.shape, n) : new Y(e, c.shape, l.shape), u.runWebGLProgram(p, [c, l], d);
	};
}
function tp(e, t = !1) {
	if (e === "linear") return t ? nd : su;
	if (e === "relu") return t ? id : uu;
	if (e === "elu") return t ? rd : lu;
	if (e === "relu6") return t ? ad : du;
	if (e === "prelu") return t ? cf : sf;
	if (e === "leakyrelu") return t ? af : rf;
	if (e === "sigmoid") return t ? od : td;
	throw Error(`Activation ${e} has not been implemented for the WebGL backend.`);
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js
var np = class {
	constructor(e, t, n, r = !1, i = !1, a = !1, o = null, s = !1, c = !1) {
		this.variableNames = ["matrixA", "matrixB"], this.packedInputs = !0, this.packedOutput = !0, this.outputShape = n, this.enableShapeUniforms = J(this.outputShape.length);
		let l = r ? e[1] : e[2], u = Math.ceil(l / 2), d = r ? "i * 2, rc.y" : "rc.y, i * 2", f = i ? "rc.z, i * 2" : "i * 2, rc.z", p = r ? ["a.xxyy", "a.zzww"] : ["a.xxzz", "a.yyww"], m = i ? ["b.xzxz", "b.ywyw"] : ["b.xyxy", "b.zwzw"], h = "", g = "";
		o && (h = s ? `vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }` : c ? `vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }` : `vec4 activation(vec4 x) {
          ${o}
        }`, g = "result = activation(result);");
		let _ = a ? "result += getBiasAtOutCoords();" : "";
		a && this.variableNames.push("bias"), s && this.variableNames.push("preluActivationWeights"), c && this.variableNames.push("leakyreluAlpha");
		let v = "rc.x", y = "rc.x";
		e[0] < t[0] ? v = `imod(rc.x, ${e[0]})` : t[0] < e[0] && (y = `imod(rc.x, ${t[0]})`), this.userCode = `
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${u}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${v};
        int batchB = ${y};
        for (int i = 0; i < ${u}; i++) {
          vec4 a = getMatrixA(batchA, ${d});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${p[0]} * ${m[0]});
          result += (${p[1]} * ${m[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${_}

        ${g}

        setOutput(result);
      }
    `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js
function rp(e, t, n) {
	let r = [L(e.shape), ...R(e.shape)], i = {
		dtype: e.dtype,
		shape: r,
		dataId: e.dataId
	}, a = new ru([L(t), ...R(t)], r), o = [r], s = n.runWebGLProgram(a, [i], e.dtype, o, !0);
	return {
		dataId: s.dataId,
		shape: t,
		dtype: s.dtype
	};
}
// node_modules/@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js
function X(e) {
	let { inputs: r, backend: i, attrs: a } = e, { x: o } = r, { shape: s } = a, c = i, l = k(o.shape), u = t(s, l), d = k(u);
	n(l === d, () => `The new shape (${u}) has ${d} elements and the old shape (${o.shape}) has ${l} elements. The new shape and old shape must have the same number of elements.`);
	let f = c.texData.get(o.dataId);
	return f.isPacked && !di(o.shape, u) && !(f.texture !== null && di(f.shape, u)) ? rp(o, u, c) : (c.incRef(o.dataId), {
		dataId: o.dataId,
		shape: u,
		dtype: o.dtype
	});
}
var ip = {
	kernelName: f,
	backendName: "webgl",
	kernelFunc: X
}, ap = .7978845608028654, op = .044715;
function sp(e) {
	let { inputs: t } = e, { x: n } = t, r = n;
	return O(() => {
		let e = r.pow(3), t = r.add(e.mul(op)).mul(ap).tanh().add(1).mul(.5);
		return r.mul(t);
	});
}
w({
	kernelName: "Gelu",
	backendName: "cpu",
	kernelFunc: sp
}), w({
	kernelName: "Gelu",
	backendName: "tensorflow",
	kernelFunc: sp
});
function cp(e) {
	let { dy: t, x: n } = e.inputs;
	return O(() => {
		let e = n.square(), r = e.mul(n), i = n.add(r.mul(op)).mul(ap).tanh(), a = i.square().neg().add(1), o = e.mul(3 * op).add(1), s = i.add(1).mul(.5), c = n.mul(a).mul(ap).mul(o).mul(.5), l = s.add(c);
		return t.mul(l);
	});
}
w({
	kernelName: "GeluGrad",
	backendName: "cpu",
	kernelFunc: cp
}), w({
	kernelName: "GeluGrad",
	backendName: "tensorflow",
	kernelFunc: cp
});
// lib/ops/webgl/gelu.ts
var lp = .7978845608028654, up = .044715, dp = df({ opSnippet: ou + `
    float x3 = x * x * x;
    float inner = x + ${up} * x3;
    inner = ${lp} * inner;
    inner = abs(inner) > 15.0 ? sign(inner) : tanh(inner);
    inner = 0.5 * (1.0 + inner);
    inner = x * inner;
    return inner;
` });
w({
	kernelName: "Gelu",
	backendName: "webgl",
	kernelFunc: dp
});
var em = class {
	variableNames = ["dy", "x"];
	outputShape;
	userCode;
	constructor(e) {
		this.outputShape = e, this.userCode = `
            void main() {
                float dy = getDyAtOutCoords();
                float x  = getXAtOutCoords();
                float x2 = x * x;
                float x3 = x2 * x;
                float u  = ${lp} * (x + ${up} * x3);
                float t = abs(u) > 15.0 ? sign(u) : tanh(u);
                float sech2 = 1.0 - t * t;
                float du_dx = ${lp} * (1.0 + 3.0 * ${up} * x2);
                float dgelu = 0.5 * (1.0 + t) + 0.5 * x * sech2 * du_dx;
                setOutput(dy * dgelu);
            }`;
	}
};
w({
	kernelName: "GeluGrad",
	backendName: "webgl",
	kernelFunc: function(e) {
		let { dy: t, x: n } = e.inputs, r = e.backend, i = new em(n.shape);
		return r.runWebGLProgram(i, [t, n], "float32");
	}
}), h({
	kernelName: "Gelu",
	inputsToSave: ["x"],
	outputsToSave: [],
	gradFunc: (e, t) => {
		let [n] = t;
		return { x: () => tm(e, n) };
	}
});
function tm(e, t) {
	return y().runKernel("GeluGrad", {
		dy: e,
		x: t
	});
}
// lib/utilities/packed.ts
function nm() {
	return y().backendName === "webgpu";
}
function Z(e) {
	return e.dtype === "packedF16";
}
h({
	kernelName: "Transpose16",
	gradFunc: (e, t, n) => {
		if (Array.isArray(e)) throw Error("Transpose16 gradient does not support multiple outputs.");
		let { perm: r } = n, i = de(r);
		return { x: () => im(e, i) };
	}
});
function rm(e) {
	var t, n;
	let { inputs: r, attrs: i } = e, { x: a } = r, { perm: o } = i, s = Z(a);
	if (s && o[o.length - 1] !== a.shape.length - 1) throw Error("Transpose16 currently only supports the last axis being unchanged.");
	return s ? (t = j((n = a, n.dtype = "float32", n), o), t.dtype = "packedF16", t) : j(a, o);
}
w({
	kernelName: "Transpose16",
	backendName: "webgl",
	kernelFunc: rm
}), w({
	kernelName: "Transpose16",
	backendName: "cpu",
	kernelFunc: rm
});
function im(e, t) {
	return t ??= e.shape.map((e, t) => t).reverse(), y().runKernel("Transpose16", { x: e }, { perm: t });
}
// lib/ops/reshape16.ts
h({
	kernelName: "Reshape16",
	inputsToSave: ["x"],
	gradFunc: (e, t) => {
		let [n] = t;
		if (Array.isArray(e)) throw Error("Reshape16 gradient does not support multiple outputs.");
		return { x: () => Q(e, n.shape) };
	}
});
function am(e) {
	let { inputs: t, attrs: n } = e, { x: r } = t, { shape: i } = n;
	return et(r, i);
}
w({
	kernelName: "Reshape16",
	backendName: "webgpu",
	kernelFunc: am
}), w({
	kernelName: "Reshape16",
	backendName: "webgl",
	kernelFunc: am
}), w({
	kernelName: "Reshape16",
	backendName: "cpu",
	kernelFunc: am
});
function Q(e, t) {
	return y().runKernel("Reshape16", { x: e }, { shape: t });
}
// lib/ops/sum16.ts
function om(e, t, n = !1) {
	if (!Z(e)) return ce(e, t, n);
	if (n) throw Error("sum16 with keepDims=true not supported for packed tensors");
	return y().runKernel("Sum16", { x: e }, {
		axis: t ?? -1,
		keepDims: n
	});
}
// lib/ops/grads/mul16.ts
h({
	kernelName: "Mul16",
	inputsToSave: ["a", "b"],
	gradFunc: (e, t) => {
		let [n, r] = t, i = C(n.shape, r.shape);
		if (Array.isArray(e)) throw Error("Mul16 gradFunc expected dy to be a Tensor but got an array");
		return {
			a: () => {
				let t = sm(e, r), a = u(n.shape, i);
				if (a.length > 0) {
					let e = om(t, a);
					t.dispose(), t = e;
				}
				let o = Q(t, n.shape);
				return t.dispose(), o;
			},
			b: () => {
				let t = sm(e, n), a = u(r.shape, i);
				if (a.length > 0) {
					let e = om(t, a);
					t.dispose(), t = e;
				}
				let o = Q(t, r.shape);
				return t.dispose(), o;
			}
		};
	}
});
// lib/ops/mul16.ts
function sm(e, t) {
	return !Z(e) && !Z(t) ? o(e, t) : y().runKernel("Mul16", {
		a: e,
		b: t
	});
}
h({
	kernelName: "Silu",
	inputsToSave: ["x"],
	outputsToSave: [],
	gradFunc: (e, t) => {
		let [n] = t;
		return { x: () => lm(e, n) };
	}
});
// lib/ops/silu.ts
function cm(e) {
	return y().runKernel("Silu", { x: e });
}
function lm(e, t) {
	return y().runKernel("SiluGrad", {
		dy: e,
		x: t
	});
}
// lib/ops/grads/matMul16.ts
var um = {
	kernelName: "MatMul16",
	inputsToSave: ["A", "B"],
	outputsToSave: [],
	gradFunc: (e, t, n) => {
		let [r, i] = t;
		if (Array.isArray(e)) throw Error("Expected dy to be a single Tensor");
		let a = e, { transposeA: o, transposeB: s, scale: c, activation: l, originalShape: u, perm: d } = n;
		if (d && u) {
			let e = Array(d.length);
			for (let t = 0; t < d.length; ++t) e[d[t]] = t;
			let t = a;
			a = im(a, e), t.dispose();
		}
		if (u) {
			let e = a;
			a = Q(a, u), e.dispose();
		}
		if (l === "gelu") {
			let e = a, t = $(r, i, o, s);
			a = tm(e, t), e.dispose(), t.dispose();
		} else if (l === "relu2") {
			let e = a, t = $(r, i, o, s, {
				activation: "relu",
				scale: 2
			});
			a = sm(e, t), e.dispose(), t.dispose();
		} else if (l === "silu") {
			let e = a, t = $(r, i, o, s);
			a = lm(e, t), e.dispose(), t.dispose();
		}
		if (!o && !s) return {
			A: () => c === void 0 ? $(a, i, !1, !0) : tg(a, i, c, !1, !0),
			B: () => c === void 0 ? $(r, a, !0, !1) : ng(r, a, c, !0, !1)
		};
		if (!o && s) return {
			A: () => c === void 0 ? $(a, i, !1, !1) : tg(a, i, c, !1, !1),
			B: () => c === void 0 ? $(r, a, !0, !1) : ng(r, a, c, !0, !1)
		};
		if (o && !s) return {
			A: () => c === void 0 ? $(i, a, !1, !0) : ng(i, a, c, !1, !0),
			B: () => c === void 0 ? $(r, a, !1, !1) : ng(r, a, c, !1, !1)
		};
		throw Error("Gradient for transposeA=true and transposeB=true is not supported yet.");
	}
};
h(um);
// lib/ops/cpu/matMulMul.ts
function dm(e) {
	let { inputs: t, attrs: n } = e, { transposeA: r, transposeB: i } = n, { x: a, kernel: o, y: s } = t, c = a, l = o, u = s;
	return O(() => c.matMul(l, r, i).mul(u));
}
w({
	kernelName: "MatMulMul",
	backendName: "cpu",
	kernelFunc: dm
}), w({
	kernelName: "MatMulMul",
	backendName: "tensorflow",
	kernelFunc: dm
}), w({
	kernelName: "MatMulMul",
	backendName: "webgpu",
	kernelFunc: dm
});
// lib/ops/webgl/matMulGelu.ts
var eh = .7978845608028654, th = .044715, nh = `
    vec4 x3 = x * x * x;
    vec4 inner = x + ${th} * x3;
    inner = ${eh} * inner;
    inner = vec4(
        abs(inner[0]) > 15.0 ? sign(inner[0]) : tanh(inner[0]),
        abs(inner[1]) > 15.0 ? sign(inner[1]) : tanh(inner[1]),
        abs(inner[2]) > 15.0 ? sign(inner[2]) : tanh(inner[2]),
        abs(inner[3]) > 15.0 ? sign(inner[3]) : tanh(inner[3])
    );
    inner = 0.5 * (1.0 + inner);
    vec4 result = x * inner;
    return result;
`, rh = `
    vec4 a2 = a * a;
    vec4 a3 = a2 * a;
    vec4 u  = ${eh} * (a + ${th} * a3);
    vec4 t = vec4(
        abs(u[0]) > 15.0 ? sign(u[0]) : tanh(u[0]),
        abs(u[1]) > 15.0 ? sign(u[1]) : tanh(u[1]),
        abs(u[2]) > 15.0 ? sign(u[2]) : tanh(u[2]),
        abs(u[3]) > 15.0 ? sign(u[3]) : tanh(u[3])
    );
    vec4 sech2 = 1.0 - t * t;
    vec4 du_dx = ${eh} * (1.0 + 3.0 * ${th} * a2);
    vec4 dgelu = 0.5 * (1.0 + t) + 0.5 * a * sech2 * du_dx;
    return dgelu * b;
`;
function ih({ a: e, b: t, transposeA: r, transposeB: i, backend: a, activationSnippet: o, multiplier: s }) {
	let c = e.shape.length, l = t.shape.length, u = r ? e.shape[c - 2] : e.shape[c - 1], d = i ? t.shape[l - 1] : t.shape[l - 2], f = r ? e.shape[c - 1] : e.shape[c - 2], p = i ? t.shape[l - 2] : t.shape[l - 1], m = e.shape.slice(0, -2), h = t.shape.slice(0, -2), g = k(m), _ = k(h), v = C(e.shape.slice(0, -2), t.shape.slice(0, -2)).concat([f, p]);
	n(u === d, () => `Error in matMul: inner shapes (${u}) and (${d}) of Tensors with shapes ${e.shape} and ${t.shape} and transposeA=${r} and transposeB=${i} must match.`);
	let y = r ? [
		g,
		u,
		f
	] : [
		g,
		f,
		u
	], b = i ? [
		_,
		p,
		d
	] : [
		_,
		d,
		p
	], ee = X({
		inputs: { x: e },
		backend: a,
		attrs: { shape: y }
	}), x = X({
		inputs: { x: t },
		backend: a,
		attrs: { shape: b }
	}), S = [ee, x], ne = Math.max(g, _), w = o, T = te(e.dtype, t.dtype), E = new np(y, b, [
		ne,
		f,
		p
	], r, i, !1, w, !!s, !1), D = [ee, x];
	s && D.push(s);
	let O = a.runWebGLProgram(E, D, T), re = X({
		inputs: { x: O },
		backend: a,
		attrs: { shape: v }
	});
	S.push(O);
	for (let e of S) a.disposeIntermediateTensorInfo(e);
	return re;
}
w({
	kernelName: "MatMulGelu",
	backendName: "webgl",
	kernelFunc: function(e) {
		let { inputs: t, backend: n } = e, { x: r, kernel: i } = t;
		if (r === void 0 || i === void 0) throw Error("BatchMatMul requires two input tensors.");
		return ih({
			a: r,
			b: i,
			transposeA: !1,
			transposeB: !1,
			backend: n,
			activationSnippet: nh
		});
	}
}), w({
	kernelName: "MatMulGeluGrad",
	backendName: "webgl",
	kernelFunc: function(e) {
		let { dy: t, x: n, kernel: r } = e.inputs, i = e.backend;
		return O(() => {
			let e = y().makeTensorFromTensorInfo(ih({
				a: n,
				b: r,
				transposeA: !1,
				transposeB: !1,
				backend: i,
				activationSnippet: rh,
				multiplier: t
			}));
			return [A(e, r, !1, !0), A(n, e, !0, !1)];
		});
	}
});
// lib/ops/webgl/matMulMul.ts
var ah = "\n    return a * b;\n";
w({
	kernelName: "MatMulMul",
	backendName: "webgl",
	kernelFunc: function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, kernel: a, y: o } = t, { transposeA: s, transposeB: c } = r;
		if (i === void 0 || a === void 0) throw Error("BatchMatMul requires two input tensors.");
		return ih({
			a: i,
			b: a,
			transposeA: s,
			transposeB: c,
			backend: n,
			activationSnippet: ah,
			multiplier: o
		});
	}
});
// lib/ops/matMulMul.ts
function oh(e, t, n, r = !1, i = !1) {
	return y().runKernel("MatMulMul", {
		x: e,
		kernel: t,
		y: n
	}, {
		transposeA: r,
		transposeB: i
	});
}
// lib/ops/cpu/matMulGelu.ts
function sh(e) {
	let { inputs: t } = e, { x: n, kernel: r } = t, i = n, a = r;
	return O(() => function(e) {
		return y().runKernel("Gelu", { x: e });
	}(A(i, a)));
}
w({
	kernelName: "MatMulGelu",
	backendName: "cpu",
	kernelFunc: sh
}), w({
	kernelName: "MatMulGelu",
	backendName: "tensorflow",
	kernelFunc: sh
}), w({
	kernelName: "MatMulGelu",
	backendName: "webgpu",
	kernelFunc: sh
});
function ch(e) {
	let { dy: t, x: n, kernel: r } = e.inputs;
	return O(() => {
		let e = A(n, r), i = tm(t, e);
		return [i.matMul(r.transpose()), n.transpose().matMul(i)];
	});
}
w({
	kernelName: "MatMulGeluGrad",
	backendName: "cpu",
	kernelFunc: ch
}), w({
	kernelName: "MatMulGeluGrad",
	backendName: "tensorflow",
	kernelFunc: ch
}), w({
	kernelName: "MatMulGeluGrad",
	backendName: "webgpu",
	kernelFunc: ch
}), h({
	kernelName: "MatMulGelu",
	inputsToSave: ["x", "kernel"],
	outputsToSave: [],
	gradFunc: (e, t) => {
		let [n, r] = t, [i, a] = function(e, t, n) {
			return y().runKernel("MatMulGeluGrad", {
				dy: e,
				x: t,
				kernel: n
			});
		}(e, n, r);
		return {
			x: () => i,
			kernel: () => a
		};
	}
});
// lib/ops/matMulGelu.ts
function lh(e, t) {
	return y().runKernel("MatMulGelu", {
		x: e,
		kernel: t
	});
}
w({
	kernelName: "MatMul16",
	backendName: "webgl",
	kernelFunc: 
	// lib/ops/webgl/matMul16.ts
	function(e) {
		let { A: t, B: n } = e.inputs, { transposeA: i, transposeB: a, scale: s, activation: c, scaleA: l, scaleB: u, forceOutputShape: d, perm: f } = e.attrs, m = !Z(t), h = !Z(n);
		if (m && h) {
			let e = l === void 0 ? t : o(t, p(l)), m = u === void 0 ? n : o(n, p(u)), h;
			if (c === "gelu") h = lh(e, m);
			else if (c === "relu2") {
				let t = A(e, m, i, a), n = se(t);
				t.dispose(), h = r(n), n.dispose();
			} else if (c === "relu") {
				if (h = se(A(e, m, i, a)), s !== void 0) {
					let e = o(h, p(s));
					h.dispose(), h = e;
				}
			} else h = s === void 0 ? A(e, m, i, a) : oh(e, m, p(s), i, a);
			if (f) {
				if (d) {
					let e = et(h, d);
					h.dispose();
					let t = j(e, f);
					return e.dispose(), t;
				}
				{
					let e = j(h, f);
					return h.dispose(), e;
				}
			}
			if (d) {
				let e = et(h, d);
				return h.dispose(), e;
			}
			return h;
		}
		throw Error("Not implemented: matMul16 with packed inputs");
	}
}), w({
	kernelName: "MatMul16",
	backendName: "cpu",
	kernelFunc: 
	// lib/ops/cpu/matMul16.ts
	function(e) {
		let { A: t, B: n } = e.inputs, { transposeA: r, transposeB: i } = e.attrs, a = !Z(t), o = !Z(n);
		if (a && o) {
            const product = A(t, n, r, i);
            // TempleOS AI: honor the v1 MLP activation, as the WebGPU kernel does.
            if (e.attrs.activation !== "gelu") return product;
            try { return sp({inputs:{x:product}}); } finally { product.dispose(); }
        }
		throw Error("MatMul16 CPU kernel only supports packed tensors currently.");
	}
}), h({
	kernelName: "Unpack16",
	inputsToSave: [],
	outputsToSave: [],
	gradFunc: (e) => ({ x: () => dh(e) })
});
// lib/ops/unpack16.ts
function uh(e, t = 1, n = !1) {
	if (!Z(e)) return e;
	let r = y().runKernel("Unpack16", { x: e }, { scaling: t });
	return n && e.dispose(), r;
}
h({
	kernelName: "Pack16",
	inputsToSave: [],
	outputsToSave: [],
	gradFunc: (e, t, n) => ({ x: () => {
		let t = uh(e);
		return n.originalShape && n.padding && n.padding > 0 ? tt(t, Array(t.shape.length).fill(0), n.originalShape) : t;
	} })
});
// lib/ops/pack16.ts
function dh(e, t = 1, n = 0) {
	return y().runKernel("Pack16", { x: e }, {
		scaling: t,
		padding: n
	});
}
// lib/ops/matMul16.ts
function $(e, t, n = !1, r = !1, i = {}, a) {
	let o = Z(e), s = Z(t), c = o || s, l = !c || o ? e : dh(e), u = !c || s ? t : dh(t), d = y().runKernel("MatMul16", a ? {
		A: l,
		B: u,
		mask: a
	} : {
		A: l,
		B: u
	}, {
		transposeA: n,
		transposeB: r,
		...i
	});
	return c && !o && l.dispose(), c && !s && u.dispose(), d;
}
function eg(e, t, n, r = !1, i = !1) {
	return $(e, t, r, i, { scale: n });
}
function tg(e, t, n, r = !1, i = !1) {
	return $(e, t, r, i, { scaleA: n });
}
function ng(e, t, n, r = !1, i = !1) {
	return $(e, t, r, i, { scaleB: n });
}
export { da as $, Y as A, ai as At, eu as B, en as Bt, of as C, sa as Ct, ef as D, ir as Dt, dd as E, aa as Et, ed as F, lt as Ft, J as G, it as Gt, cl as H, P as Ht, au as I, tn as It, ro as J, tt as Jt, G as K, rt as Kt, ru as L, nn as Lt, sd as M, lr as Mt, cu as N, ct as Nt, ud as O, nr as Ot, ou as P, ut as Pt, B as Q, tu as R, rn as Rt, lf as S, oa as St, nf as T, ua as Tt, dl as U, at as Ut, sl as V, dt as Vt, ul as W, j as Wt, V as X, io as Y, A as Yt, eo as Z, np as _, ci as _t, lh as a, ur as at, tp as b, na as bt, cm as c, or as ct, Q as d, L as dt, ri as et, im as f, un as ft, ip as g, R as gt, X as h, ei as ht, uh as i, cn as it, cd as j, ar as jt, ld as k, ii as kt, sm as l, cr as lt, nm as m, ti as mt, eg as n, dr as nt, oh as o, rr as ot, Z as p, ra as pt, ao as q, nt as qt, dh as r, F as rt, um as s, sr as st, $ as t, ni as tt, om as u, dn as ut, uf as v, li as vt, tf as w, di as wt, df as x, z as xt, ep as y, ia as yt, nu as z, an as zt };
