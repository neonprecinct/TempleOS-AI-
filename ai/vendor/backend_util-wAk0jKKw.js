import { n as e } from "./rolldown-runtime-BIlKYjNY.js";
import { Ai as t, At as n, Ct as r, Di as i, I as a, Ji as o, Jn as s, Kr as c, M as l, Mi as u, Mr as d, N as f, Ni as p, Nr as m, Oi as h, Sr as g, St as _, V as v, Vi as y, Yi as b, _t as x, a as S, at as C, c as w, dt as T, i as ee, j as E, jr as D, jt as O, li as k, n as A, o as te, ot as j, r as ne, s as re, t as ie, ta as M, tn as ae } from "./dist-Di5OaxMT.js";
var N = /* @__PURE__ */ C({ complex_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/complex.js
function(e, n) {
	let r = j(e, "real", "complex"), i = j(n, "imag", "complex");
	t(r.shape, i.shape, `real and imag shapes, ${r.shape} and ${i.shape}, must match in call to tf.complex().`);
	let a = {
		real: r,
		imag: i
	};
	return T.runKernel(ae, a);
} });
// node_modules/@tensorflow/tfjs-core/dist/ops/conv_util.js
function P(e, t, n, r, i = "NHWC", a) {
	let o = e[3];
	return I(e, [...t, o], n, a, r, null, null, K(i));
}
function F(e, t, n, r, i, a, o = "channelsLast") {
	let [s, c] = z(t), l;
	if (o === "channelsLast") l = [
		s,
		c,
		e[3],
		e[3]
	];
	else if (o === "channelsFirst") l = [
		s,
		c,
		e[1],
		e[1]
	];
	else throw Error(`Unknown dataFormat ${o}`);
	return I(e, l, n, r, i, a, !1, o);
}
function oe(e, t, n, r, i, a, o = "NDHWC") {
	let [s, c, l] = B(t), u, d;
	if (o === "NDHWC") d = "channelsLast", u = [
		s,
		c,
		l,
		e[4],
		e[4]
	];
	else if (o === "NCDHW") d = "channelsFirst", u = [
		s,
		c,
		l,
		e[1],
		e[1]
	];
	else throw Error(`Unknown dataFormat ${o}`);
	return L(e, u, n, r, i, !1, d, a);
}
function I(e, t, n, r, i, a, o = !1, s = "channelsLast") {
	let [c, l, u, d] = [
		-1,
		-1,
		-1,
		-1
	];
	if (s === "channelsLast") [c, l, u, d] = e;
	else if (s === "channelsFirst") [c, d, l, u] = e;
	else throw Error(`Unknown dataFormat ${s}`);
	let [f, p, , m] = t, [h, g] = z(n), [_, v] = z(r), y = V(f, _), b = V(p, v), { padInfo: x, outHeight: S, outWidth: C } = ce(i, l, u, h, g, y, b, a, s), w = o ? m * d : m, T;
	return s === "channelsFirst" ? T = [
		c,
		w,
		S,
		C
	] : s === "channelsLast" && (T = [
		c,
		S,
		C,
		w
	]), {
		batchSize: c,
		dataFormat: s,
		inHeight: l,
		inWidth: u,
		inChannels: d,
		outHeight: S,
		outWidth: C,
		outChannels: w,
		padInfo: x,
		strideHeight: h,
		strideWidth: g,
		filterHeight: f,
		filterWidth: p,
		effectiveFilterHeight: y,
		effectiveFilterWidth: b,
		dilationHeight: _,
		dilationWidth: v,
		inShape: e,
		outShape: T,
		filterShape: t
	};
}
function L(e, t, n, r, i, a = !1, o = "channelsLast", s) {
	let [c, l, u, d, f] = [
		-1,
		-1,
		-1,
		-1,
		-1
	];
	if (o === "channelsLast") [c, l, u, d, f] = e;
	else if (o === "channelsFirst") [c, f, l, u, d] = e;
	else throw Error(`Unknown dataFormat ${o}`);
	let [p, m, h, , g] = t, [_, v, y] = B(n), [b, x, S] = B(r), C = V(p, b), w = V(m, x), T = V(h, S), { padInfo: ee, outDepth: E, outHeight: D, outWidth: O } = le(i, l, u, d, _, v, y, C, w, T, s), k = a ? g * f : g, A;
	return o === "channelsFirst" ? A = [
		c,
		k,
		E,
		D,
		O
	] : o === "channelsLast" && (A = [
		c,
		E,
		D,
		O,
		k
	]), {
		batchSize: c,
		dataFormat: o,
		inDepth: l,
		inHeight: u,
		inWidth: d,
		inChannels: f,
		outDepth: E,
		outHeight: D,
		outWidth: O,
		outChannels: k,
		padInfo: ee,
		strideDepth: _,
		strideHeight: v,
		strideWidth: y,
		filterDepth: p,
		filterHeight: m,
		filterWidth: h,
		effectiveFilterDepth: C,
		effectiveFilterHeight: w,
		effectiveFilterWidth: T,
		dilationDepth: b,
		dilationHeight: x,
		dilationWidth: S,
		inShape: e,
		outShape: A,
		filterShape: t
	};
}
function se(e, t, n, r, i, a) {
	i ??= R(e, t[0], r[0]);
	let o = [
		0,
		0,
		0,
		n
	];
	for (let n = 0; n < 3; n++) e[n] + 2 * i >= t[n] && (o[n] = H((e[n] - t[n] + 2 * i) / r[n] + 1, a));
	return o;
}
function R(e, t, n, r = 1) {
	let i = V(t, r);
	return Math.floor((e[0] * (n - 1) - n + i) / 2);
}
function z(e) {
	return typeof e == "number" ? [
		e,
		e,
		e
	] : e.length === 2 ? [
		e[0],
		e[1],
		1
	] : e;
}
function B(e) {
	return typeof e == "number" ? [
		e,
		e,
		e
	] : e;
}
function V(e, t) {
	return t <= 1 ? e : e + (e - 1) * (t - 1);
}
function ce(e, t, n, r, i, a, o, s, c) {
	let l, u, d;
	if (typeof e == "number") {
		l = {
			top: e,
			bottom: e,
			left: e,
			right: e,
			type: e === 0 ? "VALID" : "NUMBER"
		};
		let i = function(e, t, n, r, i) {
			r ??= R(e, t, n);
			let a = e[0], o = e[1];
			return [H((a - t + 2 * r) / n + 1, i), H((o - t + 2 * r) / n + 1, i)];
		}([t, n], a, r, e, s);
		u = i[0], d = i[1];
	} else if (e === "same") {
		u = Math.ceil(t / r), d = Math.ceil(n / i);
		let e = Math.max(0, (u - 1) * r + a - t), s = Math.max(0, (d - 1) * i + o - n), c = Math.floor(e / 2), f = e - c, p = Math.floor(s / 2);
		l = {
			top: c,
			bottom: f,
			left: p,
			right: s - p,
			type: "SAME"
		};
	} else if (e === "valid") l = {
		top: 0,
		bottom: 0,
		left: 0,
		right: 0,
		type: "VALID"
	}, u = Math.ceil((t - a + 1) / r), d = Math.ceil((n - o + 1) / i);
	else if (typeof e == "object") {
		let f = c === "channelsLast" ? e[1][0] : e[2][0], p = c === "channelsLast" ? e[1][1] : e[2][1], m = c === "channelsLast" ? e[2][0] : e[3][0], h = c === "channelsLast" ? e[2][1] : e[3][1];
		l = {
			top: f,
			bottom: p,
			left: m,
			right: h,
			type: f === 0 && p === 0 && m === 0 && h === 0 ? "VALID" : "EXPLICIT"
		}, u = H((t - a + f + p) / r + 1, s), d = H((n - o + m + h) / i + 1, s);
	} else throw Error(`Unknown padding parameter: ${e}`);
	return {
		padInfo: l,
		outHeight: u,
		outWidth: d
	};
}
function le(e, t, n, r, i, a, o, s, c, l, u) {
	let d, f, p, m;
	if (e === "valid" && (e = 0), typeof e == "number") {
		d = {
			top: e,
			bottom: e,
			left: e,
			right: e,
			front: e,
			back: e,
			type: e === 0 ? "VALID" : "NUMBER"
		};
		let h = se([
			t,
			n,
			r,
			1
		], [
			s,
			c,
			l
		], 1, [
			i,
			a,
			o
		], e, u);
		f = h[0], p = h[1], m = h[2];
	} else if (e === "same") {
		f = Math.ceil(t / i), p = Math.ceil(n / a), m = Math.ceil(r / o);
		let e = (f - 1) * i + s - t, u = (p - 1) * a + c - n, h = (m - 1) * o + l - r, g = Math.floor(e / 2), _ = e - g, v = Math.floor(u / 2), y = u - v, b = Math.floor(h / 2);
		d = {
			top: v,
			bottom: y,
			left: b,
			right: h - b,
			front: g,
			back: _,
			type: "SAME"
		};
	} else throw Error(`Unknown padding parameter: ${e}`);
	return {
		padInfo: d,
		outDepth: f,
		outHeight: p,
		outWidth: m
	};
}
function H(e, t) {
	if (!t) return Math.trunc(e);
	switch (t) {
		case "round": return Math.round(e);
		case "ceil": return Math.ceil(e);
		case "floor": return Math.floor(e);
		default: throw Error(`Unknown roundingMode ${t}`);
	}
}
function U(e) {
	let [t, n, r] = z(e);
	return t === 1 && n === 1 && r === 1;
}
function W(e, t) {
	return U(e) || U(t);
}
function G(e) {
	return z(e).every((e) => e > 0);
}
function K(e) {
	if (e === "NHWC") return "channelsLast";
	if (e === "NCHW") return "channelsFirst";
	throw Error(`Unknown dataFormat ${e}`);
}
function q(e, t, n) {
	if (n != null) {
		if (typeof t == "string") throw Error(`Error in ${e}: pad must be an integer when using dimRoundingMode ${n} but got pad ${t}.`);
		if (typeof t == "number") i(y(t), () => `Error in ${e}: pad must be an integer when using dimRoundingMode ${n} but got pad ${t}.`);
		else if (typeof t == "object") t.forEach((t) => {
			t.forEach((t) => {
				i(y(t), () => `Error in ${e}: pad must be an integer when using dimRoundingMode ${n} but got pad ${t}.`);
			});
		});
		else throw Error(`Error in ${e}: Unknown padding parameter: ${t}`);
	}
}
var ue = /* @__PURE__ */ C({ reshape_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/reshape.js
function(e, t) {
	let n = { x: j(e, "x", "reshape", "string_or_numeric") }, r = { shape: t };
	return T.runKernel(m, n, r);
} }), de = /* @__PURE__ */ C({ sigmoid_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/sigmoid.js
function(e) {
	let t = { x: j(e, "x", "sigmoid", "float32") };
	return T.runKernel(c, t);
} }), et = /* @__PURE__ */ C({ elu_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/elu.js
function(e) {
	let t = { x: j(e, "x", "elu", "float32") };
	return T.runKernel("Elu", t);
} });
// node_modules/@tensorflow/tfjs-core/dist/ops/axis_util.js
function J(e, t) {
	for (let n = 0; n < e.length; ++n) if (e[e.length - n - 1] !== t - 1 - n) return !1;
	return !0;
}
function tt(e, t, n) {
	let r = e.length + t.length, i = [], a = 0, o = 0;
	for (let s = 0; s < r; s++) n.indexOf(s) === -1 ? i.push(e[a++]) : i.push(t[o++]);
	return i;
}
function nt(e, t) {
	let n = [], r = e.length;
	for (let i = 0; i < r; i++) t.indexOf(i) === -1 && n.push(e[i]);
	return [n, t.map((t) => e[t])];
}
function rt(e, t) {
	return tt(e, t.map((e) => 1), t);
}
function it(e, t, n) {
	i(J(t, n), () => `${e} supports only inner-most axes for now. Got axes ${t} and rank-${n} input.`);
}
function at(e, t) {
	if (J(e, t)) return null;
	let n = [];
	for (let r = 0; r < t; ++r) e.indexOf(r) === -1 && n.push(r);
	return e.forEach((e) => n.push(e)), n;
}
function ot(e) {
	return e.map((e, t) => [t, e]).sort((e, t) => e[1] - t[1]).map((e) => e[0]);
}
function st(e, t) {
	let n = [];
	for (let r = t - e; r < t; ++r) n.push(r);
	return n;
}
var ct = /* @__PURE__ */ C({ sum_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/sum.js
function(e, t = null, n = !1) {
	let r = j(e, "x", "sum");
	r.dtype === "bool" && (r = v(r, "int32"));
	let i = { x: r }, a = {
		axis: t,
		keepDims: n
	};
	return T.runKernel("Sum", i, a);
} }), lt = /* @__PURE__ */ C({ leakyRelu_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/leaky_relu.js
function(e, t = .2) {
	let n = { x: j(e, "x", "leakyRelu") }, r = { alpha: t };
	return T.runKernel(s, n, r);
} });
// node_modules/@tensorflow/tfjs-core/dist/ops/zeros.js
function Y(e, t = "float32") {
	if (h(e), t === "complex64") return N(Y(e, "float32"), Y(e, "float32"));
	let n = o(M(e), t);
	return T.makeTensor(n, e, t);
}
var ut = /* @__PURE__ */ C({ prelu_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/prelu.js
function(e, t) {
	let n = {
		x: j(e, "x", "prelu"),
		alpha: j(t, "alpha", "prelu")
	};
	return T.runKernel(g, n);
} }), dt = /* @__PURE__ */ C({ relu_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/relu.js
function(e) {
	let t = { x: j(e, "x", "relu") };
	return T.runKernel(D, t);
} }), en = /* @__PURE__ */ C({ relu6_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/relu6.js
function(e) {
	let t = { x: j(e, "x", "relu6") };
	return T.runKernel(d, t);
} }), tn = /* @__PURE__ */ C({ step_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/step.js
function(e, t = 0) {
	let n = { x: j(e, "x", "step") }, r = { alpha: t };
	return T.runKernel(k, n, r);
} });
// node_modules/@tensorflow/tfjs-core/dist/ops/scatter_nd_util.js
function nn(e, t, n) {
	let r = t.rank > 1 ? t.shape[t.rank - 1] : 1, i = t.rank > 1 ? t.rank - 1 : 1, a = `Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${n.shape}, indices.shape: ${t.shape}, shape: ${e}, sliceDim: ${r}, and batchDim: ${i}.`;
	if (n.rank < i) throw Error(a + ` update.rank < ${i}. `);
	if (e.length < r + (n.rank - i)) throw Error(a + ` Output shape length < ${r + (n.rank - i)}`);
	if (n.rank !== i + e.length - r) throw Error(a + ` update.rank != ${i + e.length - r}`);
	for (let e = 0; e < i; ++e) if (n.shape[e] !== t.shape[e]) throw Error(a + ` updates.shape[${e}] (${n.shape[e]}) != indices.shape[${e}] (${t.shape[e]}).`);
	for (let t = 0; t < n.rank - i; ++t) if (n.shape[t + i] !== e[t + r]) throw Error(a + ` updates.shape[${t + i}] (${n.shape[t + i]}) != shape[${t + i}] (${e[t + i]})`);
}
function rn(e, t, n) {
	if (t.rank < 1) throw Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);
	if (e.rank < 1) throw Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${e.rank}.`);
	if (t.dtype !== "int32") throw Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);
	if (n.length < 1) throw Error(`Output rank must be greater or equal to 1, but got shape: ${n}`);
	if (n.length === 0) {
		if (t.size === 0) throw Error(`Indices specified for empty output. indices shape: ${t.shape}`);
		if (e.size === 0) throw Error(`Updates specified for empty output. updates shape: ${e.shape}`);
	}
	nn(n, t, e);
}
function an(e, t, n) {
	let r = t.shape.length, i = r > 1 ? t.shape[r - 1] : 1, a = n.length, o = 1;
	for (let e = i; e < a; ++e) o *= n[e];
	let s = i < 1 ? 1 : i, c = M(t.shape) / s, l = [...p(n.slice(0, i)), 1], u = M(n);
	return {
		sliceRank: i,
		numUpdates: c,
		sliceSize: o,
		strides: l,
		outputSize: u
	};
}
// node_modules/@tensorflow/tfjs-core/dist/ops/fused_util.js
function on(e, t, n) {
	if (n == null || n === "linear") return e;
	if (n === "relu") return a(e, tn(t));
	throw Error(`Cannot compute gradient for fused activation ${n}.`);
}
function sn(e, t) {
	let n = t, r = f(e.shape, t.shape);
	return r.length > 0 && (n = ct(n, r)), ue(n, e.shape);
}
function cn(e, t, n, r) {
	if (t === "linear") return e;
	if (t === "relu") return dt(e);
	if (t === "elu") return et(e);
	if (t === "relu6") return en(e);
	if (t === "prelu") return ut(e, n);
	if (t === "leakyrelu") return lt(e, r);
	if (t === "sigmoid") return de(e);
	throw Error(`Unknown fused activation ${t}.`);
}
var ln = (e, t) => !(e > 0) || t === "linear";
// node_modules/@tensorflow/tfjs-core/dist/ops/gather_nd_util.js
function un(e, t) {
	let n = e.shape.length, r = t.shape.length;
	if (n < 1) throw Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${n}.`);
	if (r < 1) throw Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${r}.`);
	if (t.dtype !== "int32") throw Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);
	if (t.shape[r - 1] > n) throw Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[r - 1]} vs. ${n}`);
	if (M(e.shape) === 0) throw Error(`Requested more than 0 entries, but input is empty. Input shape: ${e.shape}.`);
	let i = t.shape, a = i[i.length - 1], o = 1;
	for (let e = 0; e < i.length - 1; ++e) o *= i[e];
	let s = e.shape, c = i.slice();
	c.pop();
	let l = 1;
	for (let e = a; e < n; ++e) l *= s[e], c.push(s[e]);
	let u = [...p(e.shape).map((e) => e / l), 1].slice(0, a);
	return [
		c,
		o,
		l,
		u
	];
}
// node_modules/@tensorflow/tfjs-core/dist/ops/slice_util.js
var dn = /* @__PURE__ */ e({
	assertParamsValid: () => tr,
	computeFlatOffset: () => ni,
	computeOutShape: () => rr,
	getNormalizedAxes: () => sr,
	isSliceContinous: () => ti,
	maskToAxes: () => nr,
	parseSliceParams: () => ri,
	sliceInfo: () => ii,
	startForAxis: () => dr,
	startIndicesWithElidedDims: () => cr,
	stopForAxis: () => ei,
	stopIndicesWithElidedDims: () => lr,
	stridesForAxis: () => ur,
	stridesWithElidedDims: () => ir
}), X = -2, er = -1;
function tr(e, t, n) {
	let r = e.shape.length;
	i(r === t.length, () => `Error in slice${r}D: Length of begin ${t} must match the rank of the array (${r}).`), i(r === n.length, () => `Error in slice${r}D: Length of size ${n} must match the rank of the array (${r}).`);
	for (let a = 0; a < r; ++a) i(t[a] + n[a] <= e.shape[a], () => `Error in slice${r}D: begin[${a}] + size[${a}] (${t[a] + n[a]}) would overflow input.shape[${a}] (${e.shape[a]})`);
}
function nr(e) {
	let t = [], n = 0;
	for (; e > 0;) e & 1 && t.push(n), e /= 2, n++;
	return t;
}
function rr(e, t, n) {
	let r = [];
	for (let i = 0; i < e.length; i++) r[i] = Math.ceil((t[i] - e[i]) / n[i]);
	return r;
}
function ir(e, t, n, r) {
	let i = [...e];
	for (let e = i.length; e < r.length; e++) i.push(1);
	for (let e = 0; e < n; e++) e === 0 ? i[t] = 1 : (i.splice(t, 0, 1), i.pop());
	return i;
}
function ar(e, t, n) {
	return n <= e ? n : n - (t - 1);
}
function or(e, t) {
	let n = [];
	for (let r = 0; r < e; r++) n.push(t + r);
	return n;
}
function sr(e, t, n, r, i, a, o, s, c) {
	let l = e.length, u = Array(l), d = Array(l), f = Array(l);
	if (t.length && n > 0) {
		let c = t[0], l = n + 1;
		u = cr(o, c, l, r, e), d = lr(s, c, l, i, e), f = ir(a, c, l, e);
	} else for (let t = 0; t < l; t++) u[t] = dr(o, r, a, e, t, c), d[t] = ei(s, i, a, e, t, c), f[t] = ur(a, t, c);
	return {
		begin: u,
		end: d,
		strides: f
	};
}
function cr(e, t, n, r, i) {
	let a = [...i], o = or(n, t);
	for (let i = 0; i < a.length; i++) if (o.indexOf(i) > -1) a[i] = 0;
	else {
		let o = ar(t, n, i), s = r[o];
		e & 1 << o && (s = 0), a[i] = s;
	}
	return a;
}
function lr(e, t, n, r, i) {
	let a = [...i], o = or(n, t);
	for (let i = 0; i < a.length; i++) if (o.indexOf(i) > -1) a[i] = 2 ** 53 - 1;
	else {
		let o = ar(t, n, i), s = r[o];
		e & 1 << o && (s = 2 ** 53 - 1), a[i] = s;
	}
	for (let e = 0; e < a.length; e++) {
		let t = i[e];
		a[e] < 0 && (a[e] += t), a[e] = u(0, a[e], i[e]);
	}
	return a;
}
function ur(e, t, n) {
	let r = e[t];
	return (n & 1 << t || r == null) && (r = 1), r;
}
function dr(e, t, n, r, i, a) {
	let o = t[i], s = n[i] || 1;
	(e & 1 << i || a & 1 << i || o == null) && (o = s > 0 ? -(2 ** 53 - 1) : 2 ** 53 - 1);
	let c = r[i];
	return o < 0 && (o += c), o = u(0, o, c - 1);
}
function ei(e, t, n, r, i, a) {
	let o = t[i], s = n[i] || 1;
	(e & 1 << i || a & 1 << i || o == null) && (o = s > 0 ? 2 ** 53 - 1 : -(2 ** 53 - 1));
	let c = r[i];
	return o < 0 && (o += c), o = s > 0 ? u(0, o, c) : u(-1, o, c - 1);
}
function ti(e, t, n) {
	let r = n.length;
	for (let e = 0; e < n.length; e++) if (n[e] > 1) {
		r = e;
		break;
	}
	for (let i = r + 1; i < n.length; i++) if (t[i] > 0 || n[i] !== e[i]) return !1;
	return !0;
}
function ni(e, t) {
	let n = e.length > 0 ? e[e.length - 1] : 1;
	for (let r = 0; r < e.length - 1; r++) n += e[r] * t[r];
	return n;
}
function ri(e, t, n) {
	let r, a = e.shape.length, o;
	return (r = typeof t == "number" ? [t, ...Array(a - 1).fill(0)] : t.length < a ? t.concat(Array(a - t.length).fill(0)) : t.slice()).forEach((e) => {
		i(e !== -1, () => "slice() does not support negative begin indexing.");
	}), o = n == null ? Array(a).fill(-1) : typeof n == "number" ? [n, ...Array(a - 1).fill(-1)] : n.length < a ? n.concat(Array(a - n.length).fill(-1)) : n, o = o.map((t, n) => t >= 0 ? t : (i(t === -1, () => `Negative size values should be exactly -1 but got ${t} for the slice() size at index ${n}.`), e.shape[n] - r[n])), [r, o];
}
function ii(e, t, n, r, i, a, o, s, c) {
	let l;
	if (r == null ? (l = Array(t.length)).fill(1) : l = r, o != null && o & o - 1) throw Error("Multiple ellipses in slice is not allowed.");
	let u = !1, d = {
		dims: l.length,
		numAddAxisAfterEllipsis: 0,
		begin: t.slice(),
		end: n.slice(),
		strides: l.slice(),
		beginMask: i,
		endMask: a,
		ellipsisMask: o,
		newAxisMask: s,
		shrinkAxisMask: c
	};
	for (let e = 0; e < d.dims; e++) u && 1 << e & s && d.numAddAxisAfterEllipsis++, 1 << e & o && (u = !0);
	u || (d.ellipsisMask |= 1 << d.dims, d.dims++);
	let f = {
		dims: e.length,
		beginMask: 0,
		endMask: 0,
		beginValid: !1,
		endValid: !1
	};
	ai(d, f);
	let p = !0, m = !0, h = !0, g = [], _ = [];
	for (let t = 0; t < e.length; ++t) {
		if (f.strides[t] === 0) throw Error(`strides[${t}] must be non-zero`);
		let n = !!(f.shrinkAxisMask & 1 << t), r = e[t];
		if (r === -1) {
			g.push(n ? 1 : -1);
			continue;
		}
		let i = [f.beginMask & 1 << t, f.endMask & 1 << t], a = [f.strides[t] > 0 ? 0 : -1, f.strides[t] > 0 ? r : r - 1];
		if (n && f.strides[t] <= 0) throw Error("only stride 1 allowed on non-range indexing.");
		h &&= f.strides[t] === 1;
		let o = !!(f.beginMask & 1 << t && f.endMask & 1 << t);
		if (f.beginValid && f.endValid) {
			if (n) {
				let e = f.begin[t] < 0 ? r + f.begin[t] : f.begin[t];
				if (f.begin[t] = e, f.end[t] = f.begin[t] + 1, e < 0 || e >= r) throw Error(`slice index ${f.begin[t]} of dimension ${t} out of bounds.`);
			} else f.begin[t] = oi(f.begin[t], 0, f.strides[t], r, i, a), f.end[t] = oi(f.end[t], 1, f.strides[t], r, i, a);
			let e = f.strides[t] === 1 && f.begin[t] === 0 && f.end[t] === r;
			p &&= e, m &&= t === 0 && f.strides[t] === 1 || e;
		} else p = p && f.strides[t] === 1 && o, m &&= t === 0 && f.strides[t] === 1 || o;
		let s, c = !1;
		if (f.beginValid && f.endValid ? (s = f.end[t] - f.begin[t], c = !0) : n ? (s = 1, c = !0) : o && r >= 0 && (s = f.strides[t] < 0 ? -r : r, c = !0), c) {
			let e;
			e = s === 0 || s < 0 != f.strides[t] < 0 ? 0 : Math.trunc(s / f.strides[t]) + (s % f.strides[t] === 0 ? 0 : 1), g.push(e);
		} else g.push(-1);
	}
	for (let e = 0; e < f.finalShapeGatherIndices.length; ++e) {
		let t = f.finalShapeGatherIndices[e];
		t >= 0 ? _.push(g[t]) : t === X && _.push(1);
	}
	return {
		finalShapeSparse: _.filter((e, t) => f.finalShapeGatherIndices[t] !== X),
		finalShape: _,
		isIdentity: p,
		sliceDim0: m,
		isSimpleSlice: h,
		begin: f.begin,
		end: f.end,
		strides: f.strides
	};
}
function ai(e, t) {
	t.beginMask = 0, t.endMask = 0, t.shrinkAxisMask = 0;
	let n = 0;
	t.beginValid = e.begin != null, t.endValid = e.end != null, t.begin = Array(t.dims), t.end = Array(t.dims), t.strides = Array(t.dims), t.finalShapeGatherIndices = [], t.finalShapeGatherIndicesSparse = [], t.inputShapeGatherIndicesSparse = Array(t.dims);
	for (let r = 0; r < e.dims; r++) if (1 << r & e.ellipsisMask) {
		let i = Math.min(t.dims - (e.dims - r) + 1 + e.numAddAxisAfterEllipsis, t.dims);
		for (; n < i; n++) t.begin[n] = 0, t.end[n] = 0, t.strides[n] = 1, t.beginMask |= 1 << n, t.endMask |= 1 << n, t.finalShapeGatherIndices.push(n), t.finalShapeGatherIndicesSparse.push(-1), t.inputShapeGatherIndicesSparse[n] = r;
	} else if (1 << r & e.newAxisMask) t.finalShapeGatherIndices.push(X), t.finalShapeGatherIndicesSparse.push(-1);
	else {
		if (n === t.begin.length) throw Error(`Index out of range using input dim ${n}; input has only ${t.dims} dims, ${t.begin.length}.`);
		e.begin != null && (t.begin[n] = e.begin[r]), e.end != null && (t.end[n] = e.end[r]), t.strides[n] = e.strides[r], e.beginMask & 1 << r && (t.beginMask |= 1 << n), e.endMask & 1 << r && (t.endMask |= 1 << n), e.shrinkAxisMask & 1 << r ? (t.finalShapeGatherIndices.push(er), t.finalShapeGatherIndicesSparse.push(-1), t.shrinkAxisMask |= 1 << n) : (t.finalShapeGatherIndices.push(n), t.finalShapeGatherIndicesSparse.push(r)), t.inputShapeGatherIndicesSparse[n] = r, n++;
	}
}
function oi(e, t, n, r, i, a) {
	if (i[t]) return n > 0 ? a[t] : a[t + 1 & 1];
	{
		let t = e < 0 ? r + e : e;
		return t < a[0] ? a[0] : t > a[1] ? a[1] : t;
	}
}
// node_modules/@tensorflow/tfjs-core/dist/ops/concat_util.js
function si(e, t) {
	let n = e[0].length;
	e.forEach((e, t) => {
		i(e.length === n, () => `Error in concat${n}D: rank of tensors[${t}] must be the same as the rank of the rest (${n})`);
	}), i(t >= 0 && t < n, () => `Error in concat${n}D: axis must be between 0 and ${n - 1}.`);
	let r = e[0];
	e.forEach((e, a) => {
		for (let o = 0; o < n; o++) i(o === t || e[o] === r[o], () => `Error in concat${n}D: Shape of tensors[${a}] (${e}) does not match the shape of the rest (${r}) along the non-concatenated axis ${a}.`);
	});
}
function ci(e, t) {
	let n = e[0].slice();
	for (let r = 1; r < e.length; r++) n[t] += e[r][t];
	return n;
}
// node_modules/@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js
var Z;
{
	let e = Z ||= {};
	e[e.FIRST_DIM_SIZE = 0] = "FIRST_DIM_SIZE", e[e.VALUE_ROWIDS = 1] = "VALUE_ROWIDS", e[e.ROW_LENGTHS = 2] = "ROW_LENGTHS", e[e.ROW_SPLITS = 3] = "ROW_SPLITS", e[e.ROW_LIMITS = 4] = "ROW_LIMITS", e[e.ROW_STARTS = 5] = "ROW_STARTS";
}
function li(e, t, n) {
	let r = [];
	if (n == null && t == null) return r;
	if (t == null) for (; r.length < e + n.length;) r.push(-1);
	else r = t.slice();
	if (n == null) return r;
	if (e + n.length !== r.length) throw Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${e + n.length}, but shape.rank = ${r.length}`);
	for (let i = 1; i < n.length; ++i) {
		let a = n[i], o = r[r.length - n.length + i], s = r[o];
		if (a >= 0) {
			if (s >= 0) {
				if (s !== a) throw Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${i + e}] = ${a} but shape[${i + e}] = ${s}`);
			} else r[o] = a;
		}
	}
	return r;
}
function ui(e) {
	let t = {
		FIRST_DIM_SIZE: Z.FIRST_DIM_SIZE,
		VALUE_ROWIDS: Z.VALUE_ROWIDS,
		ROW_LENGTHS: Z.ROW_LENGTHS,
		ROW_SPLITS: Z.ROW_SPLITS,
		ROW_LIMITS: Z.ROW_LIMITS,
		ROW_STARTS: Z.ROW_STARTS
	}, n = [];
	for (let r of e) if (r in t) n.push(t[r]);
	else break;
	return n;
}
function di(e) {
	return e.length === 0 ? 0 : e[0] === Z.FIRST_DIM_SIZE ? e.length - 1 : e.length;
}
function ea(e, t) {
	if (e == null || t == null) return;
	let n = e.length, r = t.length;
	if (n >= r) throw Error(`defaultValue.shape=${e} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${n} must be less than ragged tensor input flatValues.rank = ${r})`);
	for (let i = 0; i < Math.min(n, r - 1); ++i) {
		let n = e[i], r = t[i + 1];
		if (n >= 0 && r >= 0 && n !== 1 && n !== r) throw Error(`defaultValue.shape=${e}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${i - e.length}] = ${n} but ragged tensor input.flatValues.shape[${i - e.length}] = ${r}`);
	}
}
function ta(e) {
	return e <= 30 ? e : b(e, Math.floor(Math.sqrt(e)));
}
// node_modules/@tensorflow/tfjs-core/dist/ops/rotate_util.js
function na(e, t, n) {
	return [n * (typeof e == "number" ? e : e[0]), t * (typeof e == "number" ? e : e[1])];
}
// node_modules/@tensorflow/tfjs-core/dist/ops/array_ops_util.js
function ra(e, t, n, r = !0) {
	let i = [];
	if (r) (i = i.concat(t.slice(0))).push(e[0] / n), i = i.concat(e.slice(1));
	else {
		i = i.concat(e[0]);
		let n = t.length;
		for (let r = 0; r < n; ++r) i = i.concat([e[r + 1] / t[r], t[r]]);
		i = i.concat(e.slice(n + 1));
	}
	return i;
}
function ia(e, t, n = !0) {
	let r = [];
	if (n) {
		r.push(t);
		for (let n = t + 1; n < e; ++n) n <= 2 * t ? (r.push(n), r.push(n - (t + 1))) : r.push(n);
	} else {
		let n = [], i = [];
		for (let r = 1; r < e; ++r) r >= t * 2 + 1 || r % 2 == 1 ? i.push(r) : n.push(r);
		r.push(...n), r.push(0), r.push(...i);
	}
	return r;
}
function aa(e, t, n, r = !0) {
	let i = [];
	r ? i.push(e[0] / n) : i.push(e[0] * n);
	for (let n = 1; n < e.length; ++n) n <= t.length ? r ? i.push(t[n - 1] * e[n]) : i.push(e[n] / t[n - 1]) : i.push(e[n]);
	return i;
}
function oa(e, t) {
	let n = [0];
	for (let r = 0; r < t; ++r) n.push(e[r][0]);
	return n;
}
function sa(e, t, n) {
	let r = e.slice(0, 1);
	for (let i = 0; i < n; ++i) r.push(e[i + 1] - t[i][0] - t[i][1]);
	return r;
}
// node_modules/@tensorflow/tfjs-core/dist/ops/selu_util.js
var ca = 1.7580993408473768, la = 1.0507009873554805, ua = .3275911, da = .254829592, eo = -.284496736, to = 1.421413741, no = -1.453152027, ro = 1.061405429, io = "->", ao = /->/g, oo = ",", so = "...";
function co(e, t) {
	e = e.replace(/\s/g, "");
	let n = (e.length - e.replace(ao, "").length) / 2;
	if (n < 1) throw Error("Equations without an arrow are not supported.");
	if (n > 1) throw Error(`Equation must contain exactly one arrow ("${io}").`);
	let [r, a] = e.split(io);
	i(r.indexOf(so) === -1, () => `The ellipsis notation ("${so}") is not supported yet.`);
	let o = r.split(oo), s = o.length;
	if (t !== s) throw Error(`Expected ${s} input tensors, received ${t}`);
	if (s > 2) throw Error("Support for more than 2 input tensors is not implemented yet.");
	let c = [];
	for (let e = 0; e < a.length; ++e) {
		let t = a[e];
		if (!o.some((e) => e.indexOf(t) !== -1)) throw Error(`Output subscripts contain the label ${t} not present in the input subscripts.`);
		c.indexOf(t) === -1 && c.push(t);
	}
	for (let e = 0; e < r.length; ++e) {
		let t = r[e];
		c.indexOf(t) === -1 && t !== oo && c.push(t);
	}
	let l = Array(o.length);
	for (let e = 0; e < s; ++e) {
		if (new Set(o[e].split("")).size !== o[e].length) throw Error(`Found duplicate axes in input component ${o[e]}. Support for duplicate axes in input is not implemented yet.`);
		l[e] = [];
		for (let t = 0; t < o[e].length; ++t) l[e].push(c.indexOf(o[e][t]));
	}
	let u = c.length, d = a.length, f = [];
	for (let e = d; e < u; ++e) f.push(e);
	return {
		allDims: c,
		summedDims: f,
		idDims: l
	};
}
function lo(e, t) {
	let n = Array(e);
	n.fill(-1);
	for (let e = 0; e < t.length; ++e) n[t[e]] = e;
	let r = [];
	for (let t = 0; t < e; ++t) n[t] === -1 && r.push(t);
	return n = n.filter((e) => e !== -1), {
		permutationIndices: n,
		expandDims: r
	};
}
function uo(e, t, n) {
	let r = Array(e);
	for (let e = 0; e < n.length; ++e) {
		let a = n[e].shape;
		for (let n = 0; n < t[e].length; ++n) r[t[e][n]] === void 0 ? r[t[e][n]] = a[n] : i(r[t[e][n]] === a[n], () => `Expected dimension ${r[t[e][n]]} at axis ${n} of input shaped ${JSON.stringify(a)}, but got dimension ${a[n]}`);
	}
}
function es(e, t) {
	let n = e, r = [], i = 0;
	e.length === 0 && n.push(-1), i = e.length + 1;
	for (let e = 0; e < i; ++e) r.push([]);
	let a = [];
	for (let e = 0; e < n.length; ++e) {
		let i = ns(t, n[e]);
		for (let t of i) a.indexOf(t) === -1 && (r[e].push(t), a.push(t));
	}
	return {
		path: n,
		steps: r
	};
}
function ts(e) {
	return e.every((e, t) => e === t);
}
function ns(e, t) {
	let n = [];
	for (let r = 0; r < e.length; ++r) (e[r].length === 0 || e[r].indexOf(t) !== -1 || t === -1) && n.push(r);
	return n;
}
// node_modules/@tensorflow/tfjs-core/dist/ops/split_util.js
function rs(e, t, n = 0) {
	let r = [];
	if (typeof t == "number") i(e.shape[n] % t === 0, () => "Number of splits must evenly divide the axis."), r = Array(t).fill(e.shape[n] / t);
	else {
		let a = t.reduce((e, t) => (t === -1 && (e += 1), e), 0);
		i(a <= 1, () => "There should be only one negative value in split array.");
		let o = t.indexOf(-1);
		if (o !== -1) {
			let r = t.reduce((e, t) => t > 0 ? e + t : e);
			t[o] = e.shape[n] - r;
		}
		i(e.shape[n] === t.reduce((e, t) => e + t), () => "The sum of sizes must match the size of the axis dimension."), r = t;
	}
	return r;
}
// node_modules/@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js
function is(e) {
	return `Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${e}`;
}
function as(e, t) {
	return `indices(${e}, 0) is invalid: ${t} < 0`;
}
function os(e, t, n) {
	return `indices(${e}, 0) is invalid: ${t} >= ${n}`;
}
// node_modules/@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js
function Q(e, t) {
	return `only one output dimension may be -1, not both ${e} and ${t}`;
}
function ss(e, t) {
	return `size ${e} must be non-negative, not ${t}`;
}
function cs() {
	return "reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero";
}
function ls(e, t) {
	return `Input to reshape is a SparseTensor with ${M(e)}
  dense values, but the requested shape requires a multiple of ${M(t)}. inputShape=${e} outputShape= ${t}`;
}
function us(e, t) {
	return `Input to reshape is a tensor with ${M(e)} dense values, but the requested shape has ${M(t)}. inputShape=${e} outputShape=${t}`;
}
// node_modules/@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js
function ds() {
	return "segment ids must be >= 0";
}
function ec() {
	return "segment ids are not increasing";
}
function tc(e, t) {
	return `Segment id ${e} out of range [0, ${t}), possibly because segmentIds input is not sorted.`;
}
function nc(e, t, n) {
	return `Bad: indices[${e}] == ${t} out of range [0, ${n})`;
}
// node_modules/@tensorflow/tfjs-core/dist/ops/segment_util.js
var rc = /* @__PURE__ */ e({
	collectGatherOpShapeInfo: () => oc,
	computeOutShape: () => ac,
	segOpComputeOptimalWindowSize: () => ic
});
function ic(e, t) {
	let n = !1, r;
	for (e <= 30 ? (r = e, n = !0) : r = b(e, Math.floor(Math.sqrt(e))); !n;) r > t || r === e ? n = !0 : r = b(e, r + 1);
	return r;
}
function ac(e, t, n) {
	let r = [], i = e.length;
	for (let a = 0; a < i; a++) a === t ? r.push(n) : r.push(e[a]);
	return r;
}
function oc(e, t, n, r) {
	let i = t.shape.length, a = e.shape.length;
	if (r !== 0 && (r < -i || r > i)) throw Error(`Expect batchDims in the range of [-${i}, ${i}], but got ${r}`);
	if (r < 0 && (r += i), r > a) throw Error(`batchDims (${r}) must be less than rank(x) (
    ${a}).`);
	if (n < r) throw Error(`batchDims (${r}) must be less than or equal to axis (${n}).`);
	for (let n = 0; n < r; ++n) if (e.shape[n] !== t.shape[n]) throw Error(`x.shape[${n}]: ${e.shape[n]} should be equal to indices.shape[${n}]: ${t.shape[n]}.`);
	let o = e.shape[n], s = [], c = 1, l = 1, u = 1;
	for (let t = 0; t < r; ++t) s.push(e.shape[t]), c *= e.shape[t];
	for (let t = r; t < n; t++) s.push(e.shape[t]), l *= e.shape[t];
	for (let e = r; e < i; e++) s.push(t.shape[e]);
	for (let t = n + 1; t < a; t++) s.push(e.shape[t]), u *= e.shape[t];
	return {
		batchSize: c,
		sliceSize: u,
		outerSize: l,
		dimSize: o,
		outputShape: s
	};
}
// node_modules/@tensorflow/tfjs-core/dist/backends/backend_util.js
var sc = /* @__PURE__ */ e({
	ERF_A1: () => da,
	ERF_A2: () => eo,
	ERF_A3: () => to,
	ERF_A4: () => no,
	ERF_A5: () => ro,
	ERF_P: () => ua,
	PARALLELIZE_THRESHOLD: () => 30,
	RowPartitionType: () => Z,
	SELU_SCALE: () => la,
	SELU_SCALEALPHA: () => ca,
	applyActivation: () => cn,
	assertAndGetBroadcastShape: () => E,
	assertAxesAreInnerMostDims: () => it,
	assertParamsConsistent: () => si,
	assignToTypedArray: () => ie,
	axesAreInnerMostDims: () => J,
	calculateShapes: () => an,
	checkEinsumDimSizes: () => uo,
	checkPadOnDimRoundingMode: () => q,
	combineLocations: () => tt,
	combineRaggedTensorToTensorShapes: () => li,
	complexWithEvenIndex: () => A,
	complexWithOddIndex: () => ne,
	computeConv2DInfo: () => I,
	computeConv3DInfo: () => L,
	computeDefaultPad: () => R,
	computeDilation2DInfo: () => P,
	computeOptimalWindowSize: () => ta,
	computeOutAndReduceShapes: () => nt,
	computeOutShape: () => ci,
	computePool2DInfo: () => F,
	computePool3DInfo: () => oe,
	convertConv2DDataFormat: () => K,
	decodeEinsumEquation: () => co,
	eitherStridesOrDilationsAreOne: () => W,
	expandShapeToKeepDim: () => rt,
	exponent: () => ee,
	exponents: () => S,
	fromStringArrayToUint8: () => $,
	fromUint8ToStringArray: () => cc,
	getAxesPermutation: () => at,
	getBroadcastDims: () => l,
	getComplexWithIndex: () => te,
	getEinsumComputePath: () => es,
	getEinsumPermutation: () => lo,
	getFusedBiasGradient: () => sn,
	getFusedDyActivation: () => on,
	getImageCenter: () => na,
	getInnerMostAxes: () => st,
	getPermuted: () => ia,
	getRaggedRank: () => di,
	getReductionAxes: () => f,
	getReshaped: () => ra,
	getReshapedPermuted: () => aa,
	getRowPartitionTypesHelper: () => ui,
	getSliceBeginCoords: () => oa,
	getSliceSize: () => sa,
	getSparseFillEmptyRowsIndicesDenseShapeMismatch: () => is,
	getSparseFillEmptyRowsNegativeIndexErrorMessage: () => as,
	getSparseFillEmptyRowsOutOfRangeIndexErrorMessage: () => os,
	getSparseReshapeEmptyTensorZeroOutputDimErrorMessage: () => cs,
	getSparseReshapeInputOutputMismatchErrorMessage: () => us,
	getSparseReshapeInputOutputMultipleErrorMessage: () => ls,
	getSparseReshapeMultipleNegativeOneOutputDimErrorMessage: () => Q,
	getSparseReshapeNegativeOutputDimErrorMessage: () => ss,
	getSparseSegmentReductionIndicesOutOfRangeErrorMessage: () => nc,
	getSparseSegmentReductionNegativeSegmentIdsErrorMessage: () => ds,
	getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage: () => ec,
	getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage: () => tc,
	getUndoAxesPermutation: () => ot,
	isIdentityPermutation: () => ts,
	log: () => n,
	mergeRealAndImagArrays: () => re,
	prepareAndValidate: () => un,
	prepareSplitSize: () => rs,
	segment_util: () => rc,
	shouldFuse: () => ln,
	slice_util: () => dn,
	splitRealAndImagArrays: () => w,
	stridesOrDilationsArePositive: () => G,
	tupleValuesAreOne: () => U,
	upcastType: () => x,
	validateDefaultValueShape: () => ea,
	validateInput: () => rn,
	validateUpdateShape: () => nn,
	warn: () => O
});
function cc(e) {
	try {
		return e.map((e) => _(e));
	} catch (e) {
		throw Error(`Failed to decode encoded string bytes into utf-8, error: ${e}`);
	}
}
function $(e) {
	return e.map((e) => r(e));
}
export { un as $, ua as A, G as At, Z as B, lo as C, I as Ct, to as D, oe as Dt, eo as E, F as Et, aa as F, si as G, di as H, oa as I, ni as J, ci as K, sa as L, ca as M, N as Mt, ia as N, no as O, K as Ot, ra as P, ii as Q, na as R, es as S, q as St, da as T, P as Tt, ui as U, li as V, ea as W, ti as X, rr as Y, ri as Z, as as _, st as _t, ac as a, rn as at, uo as b, de as bt, ds as c, dt as ct, cs as d, lt as dt, cn as et, us as f, ct as ft, is as g, at as gt, ss as h, rt as ht, oc as i, an as it, la as j, U as jt, ro as k, W as kt, ec as l, ut as lt, Q as m, nt as mt, $ as n, on as nt, ic as o, tn as ot, ls as p, it as pt, tr as q, cc as r, ln as rt, nc as s, en as st, sc as t, sn as tt, tc as u, Y as ut, os as v, ot as vt, ts as w, L as wt, co as x, ue as xt, rs as y, et as yt, ta as z };
