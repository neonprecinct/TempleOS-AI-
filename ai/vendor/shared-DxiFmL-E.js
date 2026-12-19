import { i as e, n as t, t as n } from "./rolldown-runtime-BIlKYjNY.js";
import { $t as r, B as i, Bn as a, Cr as o, Ct as s, Di as c, Dt as l, En as u, Fi as d, Gi as f, H as p, Hn as m, Ii as h, Ji as g, Kr as _, Li as v, M as y, Mn as b, Ni as x, Oi as S, On as C, Or as w, Qt as T, Ri as E, Vr as ee, Xn as te, Yn as ne, Yr as re, Yt as ie, Zi as ae, _r as oe, _t as se, aa as D, ai as ce, at as le, ci as ue, cr as de, dt as et, gi as tt, j as nt, jn as rt, ot as it, pr as at, rt as ot, s as st, si as ct, ta as O, tn as lt, ur as ut, xt as dt, yi as en, yt as k, zn as tn } from "./dist-Di5OaxMT.js";
import { B as nn, H as rn, J as an, U as on, V as sn, W as cn, X as ln, Z as un, _ as dn, _t as er, c as tr, d as nr, f as rr, g as ir, gt as ar, h as or, ht as sr, l as cr, m as lr, mt as ur, n as dr, p as ei, q as ti, r as A, s as ni, u as ri, v as ii, xt as ai } from "./backend_util-wAk0jKKw.js";
// node_modules/@tensorflow/tfjs-core/dist/hash_util.js
var oi = /* @__PURE__ */ e((/* @__PURE__ */ n(((e, t) => {
	t.exports = r;
	var n = null;
	try {
		n = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([
			0,
			97,
			115,
			109,
			1,
			0,
			0,
			0,
			1,
			13,
			2,
			96,
			0,
			1,
			127,
			96,
			4,
			127,
			127,
			127,
			127,
			1,
			127,
			3,
			7,
			6,
			0,
			1,
			1,
			1,
			1,
			1,
			6,
			6,
			1,
			127,
			1,
			65,
			0,
			11,
			7,
			50,
			6,
			3,
			109,
			117,
			108,
			0,
			1,
			5,
			100,
			105,
			118,
			95,
			115,
			0,
			2,
			5,
			100,
			105,
			118,
			95,
			117,
			0,
			3,
			5,
			114,
			101,
			109,
			95,
			115,
			0,
			4,
			5,
			114,
			101,
			109,
			95,
			117,
			0,
			5,
			8,
			103,
			101,
			116,
			95,
			104,
			105,
			103,
			104,
			0,
			0,
			10,
			191,
			1,
			6,
			4,
			0,
			35,
			0,
			11,
			36,
			1,
			1,
			126,
			32,
			0,
			173,
			32,
			1,
			173,
			66,
			32,
			134,
			132,
			32,
			2,
			173,
			32,
			3,
			173,
			66,
			32,
			134,
			132,
			126,
			34,
			4,
			66,
			32,
			135,
			167,
			36,
			0,
			32,
			4,
			167,
			11,
			36,
			1,
			1,
			126,
			32,
			0,
			173,
			32,
			1,
			173,
			66,
			32,
			134,
			132,
			32,
			2,
			173,
			32,
			3,
			173,
			66,
			32,
			134,
			132,
			127,
			34,
			4,
			66,
			32,
			135,
			167,
			36,
			0,
			32,
			4,
			167,
			11,
			36,
			1,
			1,
			126,
			32,
			0,
			173,
			32,
			1,
			173,
			66,
			32,
			134,
			132,
			32,
			2,
			173,
			32,
			3,
			173,
			66,
			32,
			134,
			132,
			128,
			34,
			4,
			66,
			32,
			135,
			167,
			36,
			0,
			32,
			4,
			167,
			11,
			36,
			1,
			1,
			126,
			32,
			0,
			173,
			32,
			1,
			173,
			66,
			32,
			134,
			132,
			32,
			2,
			173,
			32,
			3,
			173,
			66,
			32,
			134,
			132,
			129,
			34,
			4,
			66,
			32,
			135,
			167,
			36,
			0,
			32,
			4,
			167,
			11,
			36,
			1,
			1,
			126,
			32,
			0,
			173,
			32,
			1,
			173,
			66,
			32,
			134,
			132,
			32,
			2,
			173,
			32,
			3,
			173,
			66,
			32,
			134,
			132,
			130,
			34,
			4,
			66,
			32,
			135,
			167,
			36,
			0,
			32,
			4,
			167,
			11
		])), {}).exports;
	} catch {}
	function r(e, t, n) {
		this.low = e | 0, this.high = t | 0, this.unsigned = !!n;
	}
	r.prototype.__isLong__, Object.defineProperty(r.prototype, "__isLong__", { value: !0 });
	function i(e) {
		return (e && e.__isLong__) === !0;
	}
	r.isLong = i;
	var a = {}, o = {};
	function s(e, t) {
		var n, r, i;
		return t ? (e >>>= 0, (i = 0 <= e && e < 256) && (r = o[e]) ? r : (n = l(e, (e | 0) < 0 ? -1 : 0, !0), i && (o[e] = n), n)) : (e |= 0, (i = -128 <= e && e < 128) && (r = a[e]) ? r : (n = l(e, e < 0 ? -1 : 0, !1), i && (a[e] = n), n));
	}
	r.fromInt = s;
	function c(e, t) {
		if (isNaN(e)) return t ? y : v;
		if (t) {
			if (e < 0) return y;
			if (e >= h) return w;
		} else {
			if (e <= -g) return T;
			if (e + 1 >= g) return C;
		}
		return e < 0 ? c(-e, t).neg() : l(e % m | 0, e / m | 0, t);
	}
	r.fromNumber = c;
	function l(e, t, n) {
		return new r(e, t, n);
	}
	r.fromBits = l;
	var u = Math.pow;
	function d(e, t, n) {
		if (e.length === 0) throw Error("empty string");
		if (e === "NaN" || e === "Infinity" || e === "+Infinity" || e === "-Infinity") return v;
		if (typeof t == "number" ? (n = t, t = !1) : t = !!t, (n ||= 10) < 2 || 36 < n) throw RangeError("radix");
		var r;
		if ((r = e.indexOf("-")) > 0) throw Error("interior hyphen");
		if (r === 0) return d(e.substring(1), t, n).neg();
		for (var i = c(u(n, 8)), a = v, o = 0; o < e.length; o += 8) {
			var s = Math.min(8, e.length - o), l = parseInt(e.substring(o, o + s), n);
			if (s < 8) {
				var f = c(u(n, s));
				a = a.mul(f).add(c(l));
			} else a = a.mul(i), a = a.add(c(l));
		}
		return a.unsigned = t, a;
	}
	r.fromString = d;
	function f(e, t) {
		return typeof e == "number" ? c(e, t) : typeof e == "string" ? d(e, t) : l(e.low, e.high, typeof t == "boolean" ? t : e.unsigned);
	}
	r.fromValue = f;
	var p = 65536, m = p * p, h = m * m, g = h / 2, _ = s(16777216), v = s(0);
	r.ZERO = v;
	var y = s(0, !0);
	r.UZERO = y;
	var b = s(1);
	r.ONE = b;
	var x = s(1, !0);
	r.UONE = x;
	var S = s(-1);
	r.NEG_ONE = S;
	var C = l(-1, 0x7fffffff, !1);
	r.MAX_VALUE = C;
	var w = l(-1, -1, !0);
	r.MAX_UNSIGNED_VALUE = w;
	var T = l(0, -0x80000000, !1);
	r.MIN_VALUE = T;
	var E = r.prototype;
	E.toInt = function() {
		return this.unsigned ? this.low >>> 0 : this.low;
	}, E.toNumber = function() {
		return this.unsigned ? (this.high >>> 0) * m + (this.low >>> 0) : this.high * m + (this.low >>> 0);
	}, E.toString = function(e) {
		if ((e ||= 10) < 2 || 36 < e) throw RangeError("radix");
		if (this.isZero()) return "0";
		if (this.isNegative()) {
			if (this.eq(T)) {
				var t = c(e), n = this.div(t), r = n.mul(t).sub(this);
				return n.toString(e) + r.toInt().toString(e);
			}
			return "-" + this.neg().toString(e);
		}
		for (var i = c(u(e, 6), this.unsigned), a = this, o = "";;) {
			var s = a.div(i), l = (a.sub(s.mul(i)).toInt() >>> 0).toString(e);
			if ((a = s).isZero()) return l + o;
			for (; l.length < 6;) l = "0" + l;
			o = "" + l + o;
		}
	}, E.getHighBits = function() {
		return this.high;
	}, E.getHighBitsUnsigned = function() {
		return this.high >>> 0;
	}, E.getLowBits = function() {
		return this.low;
	}, E.getLowBitsUnsigned = function() {
		return this.low >>> 0;
	}, E.getNumBitsAbs = function() {
		if (this.isNegative()) return this.eq(T) ? 64 : this.neg().getNumBitsAbs();
		for (var e = this.high == 0 ? this.low : this.high, t = 31; t > 0 && !(e & 1 << t); t--);
		return this.high == 0 ? t + 1 : t + 33;
	}, E.isZero = function() {
		return this.high === 0 && this.low === 0;
	}, E.eqz = E.isZero, E.isNegative = function() {
		return !this.unsigned && this.high < 0;
	}, E.isPositive = function() {
		return this.unsigned || this.high >= 0;
	}, E.isOdd = function() {
		return (this.low & 1) == 1;
	}, E.isEven = function() {
		return !(this.low & 1);
	}, E.equals = function(e) {
		return i(e) || (e = f(e)), this.unsigned !== e.unsigned && this.high >>> 31 == 1 && e.high >>> 31 == 1 ? !1 : this.high === e.high && this.low === e.low;
	}, E.eq = E.equals, E.notEquals = function(e) {
		return !this.eq(e);
	}, E.neq = E.notEquals, E.ne = E.notEquals, E.lessThan = function(e) {
		return this.comp(e) < 0;
	}, E.lt = E.lessThan, E.lessThanOrEqual = function(e) {
		return this.comp(e) <= 0;
	}, E.lte = E.lessThanOrEqual, E.le = E.lessThanOrEqual, E.greaterThan = function(e) {
		return this.comp(e) > 0;
	}, E.gt = E.greaterThan, E.greaterThanOrEqual = function(e) {
		return this.comp(e) >= 0;
	}, E.gte = E.greaterThanOrEqual, E.ge = E.greaterThanOrEqual, E.compare = function(e) {
		if (i(e) || (e = f(e)), this.eq(e)) return 0;
		var t = this.isNegative(), n = e.isNegative();
		return t && !n ? -1 : !t && n ? 1 : this.unsigned ? e.high >>> 0 > this.high >>> 0 || e.high === this.high && e.low >>> 0 > this.low >>> 0 ? -1 : 1 : this.sub(e).isNegative() ? -1 : 1;
	}, E.comp = E.compare, E.negate = function() {
		return !this.unsigned && this.eq(T) ? T : this.not().add(b);
	}, E.neg = E.negate, E.add = function(e) {
		i(e) || (e = f(e));
		var t = this.high >>> 16, n = this.high & 65535, r = this.low >>> 16, a = this.low & 65535, o = e.high >>> 16, s = e.high & 65535, c = e.low >>> 16, u = e.low & 65535, d = 0, p = 0, m = 0, h = 0;
		return h += a + u, m += h >>> 16, h &= 65535, m += r + c, p += m >>> 16, m &= 65535, p += n + s, d += p >>> 16, p &= 65535, d += t + o, d &= 65535, l(m << 16 | h, d << 16 | p, this.unsigned);
	}, E.subtract = function(e) {
		return i(e) || (e = f(e)), this.add(e.neg());
	}, E.sub = E.subtract, E.multiply = function(e) {
		if (this.isZero()) return v;
		if (i(e) || (e = f(e)), n) return l(n.mul(this.low, this.high, e.low, e.high), n.get_high(), this.unsigned);
		if (e.isZero()) return v;
		if (this.eq(T)) return e.isOdd() ? T : v;
		if (e.eq(T)) return this.isOdd() ? T : v;
		if (this.isNegative()) return e.isNegative() ? this.neg().mul(e.neg()) : this.neg().mul(e).neg();
		if (e.isNegative()) return this.mul(e.neg()).neg();
		if (this.lt(_) && e.lt(_)) return c(this.toNumber() * e.toNumber(), this.unsigned);
		var t = this.high >>> 16, r = this.high & 65535, a = this.low >>> 16, o = this.low & 65535, s = e.high >>> 16, u = e.high & 65535, d = e.low >>> 16, p = e.low & 65535, m = 0, h = 0, g = 0, y = 0;
		return y += o * p, g += y >>> 16, y &= 65535, g += a * p, h += g >>> 16, g &= 65535, g += o * d, h += g >>> 16, g &= 65535, h += r * p, m += h >>> 16, h &= 65535, h += a * d, m += h >>> 16, h &= 65535, h += o * u, m += h >>> 16, h &= 65535, m += t * p + r * d + a * u + o * s, m &= 65535, l(g << 16 | y, m << 16 | h, this.unsigned);
	}, E.mul = E.multiply, E.divide = function(e) {
		if (i(e) || (e = f(e)), e.isZero()) throw Error("division by zero");
		if (n) return !this.unsigned && this.high === -0x80000000 && e.low === -1 && e.high === -1 ? this : l((this.unsigned ? n.div_u : n.div_s)(this.low, this.high, e.low, e.high), n.get_high(), this.unsigned);
		if (this.isZero()) return this.unsigned ? y : v;
		var t, r, a;
		if (this.unsigned) {
			if (e.unsigned || (e = e.toUnsigned()), e.gt(this)) return y;
			if (e.gt(this.shru(1))) return x;
			a = y;
		} else {
			if (this.eq(T)) return e.eq(b) || e.eq(S) ? T : e.eq(T) ? b : (t = this.shr(1).div(e).shl(1)).eq(v) ? e.isNegative() ? b : S : (r = this.sub(e.mul(t)), a = t.add(r.div(e)));
			if (e.eq(T)) return this.unsigned ? y : v;
			if (this.isNegative()) return e.isNegative() ? this.neg().div(e.neg()) : this.neg().div(e).neg();
			if (e.isNegative()) return this.div(e.neg()).neg();
			a = v;
		}
		for (r = this; r.gte(e);) {
			t = Math.max(1, Math.floor(r.toNumber() / e.toNumber()));
			for (var o = Math.ceil(Math.log(t) / Math.LN2), s = o <= 48 ? 1 : u(2, o - 48), d = c(t), p = d.mul(e); p.isNegative() || p.gt(r);) t -= s, d = c(t, this.unsigned), p = d.mul(e);
			d.isZero() && (d = b), a = a.add(d), r = r.sub(p);
		}
		return a;
	}, E.div = E.divide, E.modulo = function(e) {
		return i(e) || (e = f(e)), n ? l((this.unsigned ? n.rem_u : n.rem_s)(this.low, this.high, e.low, e.high), n.get_high(), this.unsigned) : this.sub(this.div(e).mul(e));
	}, E.mod = E.modulo, E.rem = E.modulo, E.not = function() {
		return l(~this.low, ~this.high, this.unsigned);
	}, E.and = function(e) {
		return i(e) || (e = f(e)), l(this.low & e.low, this.high & e.high, this.unsigned);
	}, E.or = function(e) {
		return i(e) || (e = f(e)), l(this.low | e.low, this.high | e.high, this.unsigned);
	}, E.xor = function(e) {
		return i(e) || (e = f(e)), l(this.low ^ e.low, this.high ^ e.high, this.unsigned);
	}, E.shiftLeft = function(e) {
		return i(e) && (e = e.toInt()), (e &= 63) == 0 ? this : e < 32 ? l(this.low << e, this.high << e | this.low >>> 32 - e, this.unsigned) : l(0, this.low << e - 32, this.unsigned);
	}, E.shl = E.shiftLeft, E.shiftRight = function(e) {
		return i(e) && (e = e.toInt()), (e &= 63) == 0 ? this : e < 32 ? l(this.low >>> e | this.high << 32 - e, this.high >> e, this.unsigned) : l(this.high >> e - 32, this.high >= 0 ? 0 : -1, this.unsigned);
	}, E.shr = E.shiftRight, E.shiftRightUnsigned = function(e) {
		if (i(e) && (e = e.toInt()), (e &= 63) == 0) return this;
		var t = this.high;
		return e < 32 ? l(this.low >>> e | t << 32 - e, t >>> e, this.unsigned) : l(e === 32 ? t : t >>> e - 32, 0, this.unsigned);
	}, E.shru = E.shiftRightUnsigned, E.shr_u = E.shiftRightUnsigned, E.toSigned = function() {
		return this.unsigned ? l(this.low, this.high, !1) : this;
	}, E.toUnsigned = function() {
		return this.unsigned ? this : l(this.low, this.high, !0);
	}, E.toBytes = function(e) {
		return e ? this.toBytesLE() : this.toBytesBE();
	}, E.toBytesLE = function() {
		var e = this.high, t = this.low;
		return [
			t & 255,
			t >>> 8 & 255,
			t >>> 16 & 255,
			t >>> 24,
			e & 255,
			e >>> 8 & 255,
			e >>> 16 & 255,
			e >>> 24
		];
	}, E.toBytesBE = function() {
		var e = this.high, t = this.low;
		return [
			e >>> 24,
			e >>> 16 & 255,
			e >>> 8 & 255,
			e & 255,
			t >>> 24,
			t >>> 16 & 255,
			t >>> 8 & 255,
			t & 255
		];
	}, r.fromBytes = function(e, t, n) {
		return n ? r.fromBytesLE(e, t) : r.fromBytesBE(e, t);
	}, r.fromBytesLE = function(e, t) {
		return new r(e[0] | e[1] << 8 | e[2] << 16 | e[3] << 24, e[4] | e[5] << 8 | e[6] << 16 | e[7] << 24, t);
	}, r.fromBytesBE = function(e, t) {
		return new r(e[4] << 24 | e[5] << 16 | e[6] << 8 | e[7], e[0] << 24 | e[1] << 16 | e[2] << 8 | e[3], t);
	};
})))()), j = oi.default || oi;
function M(e) {
	return j.fromString(e, !0, 16);
}
var si = M("c3a5c85c97cb3127"), N = M("b492b66fbe98f273"), P = M("9ae16a3b2f90404f");
function F(e) {
	return e.xor(e.shru(47));
}
function ci(e, t, n) {
	let r = e.slice(t, t + n);
	return j.fromBytes(Array.from(r), !0, !0);
}
function I(e, t) {
	return ci(e, t, 8);
}
function li(e, t) {
	return ci(e, t, 4);
}
function L(e, t) {
	return t === 0 ? e : e.shru(t).or(e.shl(64 - t));
}
function R(e, t, n = M("9ddfea08eb382d69")) {
	let r = e.xor(t).mul(n);
	r = r.xor(r.shru(47));
	let i = t.xor(r).mul(n);
	return i = i.xor(i.shru(47)), i = i.mul(n);
}
function z(e, t, n, r) {
	return function(e, t, n, r, i, a) {
		i = i.add(e), a = L(a.add(i).add(r), 21);
		let o = i;
		return i = i.add(t), i = i.add(n), a = a.add(L(i, 44)), [i.add(r), a.add(o)];
	}(I(e, t), I(e, t + 8), I(e, t + 16), I(e, t + 24), n, r);
}
function ui(e, t = e.length) {
	if (t >= 8) {
		let n = P.add(t * 2), r = I(e, 0).add(P), i = I(e, t - 8);
		return R(L(i, 37).mul(n).add(r), L(r, 25).add(i).mul(n), n);
	}
	if (t >= 4) {
		let n = P.add(t * 2);
		return R(li(e, 0).shl(3).add(t), li(e, t - 4), n);
	}
	if (t > 0) {
		let n = e[0], r = e[t >> 1], i = e[t - 1], a = n + (r << 8), o = t + (i << 2);
		return F(P.mul(a).xor(si.mul(o))).mul(P);
	}
	return P;
}
function di(e, t = e.length) {
	let n = P.add(t * 2), r = I(e, 0).mul(N), i = I(e, 8), a = I(e, t - 8).mul(n), o = I(e, t - 16).mul(P);
	return R(L(r.add(i), 43).add(L(a, 30)).add(o), r.add(L(i.add(P), 18)).add(a), n);
}
function ea(e, t = e.length) {
	let n = P.add(t * 2), r = I(e, 0).mul(P), i = I(e, 8), a = I(e, t - 8).mul(n), o = I(e, t - 16).mul(P), s = L(r.add(i), 43).add(L(a, 30)).add(o), c = R(s, r.add(L(i.add(P), 18)).add(a), n), l = I(e, 16).mul(n), u = I(e, 24), d = s.add(I(e, t - 32)).mul(n), f = c.add(I(e, t - 24)).mul(n);
	return R(L(l.add(u), 43).add(L(d, 30)).add(f), l.add(L(u.add(r), 18)).add(d), n);
}
function ta(e, t = e.length) {
	let n = j.fromNumber(81, !0);
	if (t <= 32) return t <= 16 ? ui(e, t) : di(e, t);
	if (t <= 64) return ea(e, t);
	let r = n, i = n.mul(N).add(113), a = F(i.mul(P).add(113)).mul(P), o = [j.UZERO, j.UZERO], s = [j.UZERO, j.UZERO];
	r = r.mul(P).add(I(e, 0));
	let c = 0, l = (t - 1 >> 6) * 64, u = l + (t - 1 & 63) - 63;
	do
		r = L(r.add(i).add(o[0]).add(I(e, c + 8)), 37).mul(N), i = L(i.add(o[1]).add(I(e, c + 48)), 42).mul(N), r = r.xor(s[1]), i = i.add(o[0]).add(I(e, c + 40)), a = L(a.add(s[0]), 33).mul(N), o = z(e, c, o[1].mul(N), r.add(s[0])), s = z(e, c + 32, a.add(s[1]), i.add(I(e, c + 16))), [a, r] = [r, a], c += 64;
	while (c !== l);
	let d = N.add(a.and(255).shl(1));
	return c = u, s[0] = s[0].add(t - 1 & 63), o[0] = o[0].add(s[0]), s[0] = s[0].add(o[0]), r = L(r.add(i).add(o[0]).add(I(e, c + 8)), 37).mul(d), i = L(i.add(o[1]).add(I(e, c + 48)), 42).mul(d), r = r.xor(s[1].mul(9)), i = i.add(o[0].mul(9).add(I(e, c + 40))), a = L(a.add(s[0]), 33).mul(d), o = z(e, c, o[1].mul(d), r.add(s[0])), s = z(e, c + 32, a.add(s[1]), i.add(I(e, c + 16))), [a, r] = [r, a], R(R(o[0], s[0], d).add(F(i).mul(si)).add(a), R(o[1], s[1], d).add(r), d);
}
var na = /* @__PURE__ */ le({ broadcastTo_: 
// node_modules/@tensorflow/tfjs-core/dist/ops/broadcast_to.js
function(e, t) {
	let n = it(e, "broadcastTo", "x"), r = n.shape;
	if (S(t), t.length < n.rank) throw Error(`broadcastTo(): shape.length=${t.length} < input.rank=${n.rank}.`);
	if (t.length > n.rank) {
		let e = n.shape.slice();
		for (; e.length < t.length;) e.unshift(1);
		n = ai(n, e);
	}
	let a = n.shape, o = Array.from(t);
	for (let e = t.length - 1; e >= 0; e--) if (a[e] === t[e]) o[e] = 1;
	else if (n.shape[e] !== 1) throw Error(`broadcastTo(): [${r}] cannot be broadcast to [${t}].`);
	if (o.map((e, t) => e > 1 ? t : -1).filter((e) => e >= 0).length === 0) return i(n);
	let s = { x: n }, c = { reps: o };
	return et.runKernel(tt, s, c);
} });
// node_modules/@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js
function ra(e, t, n) {
	let r = function(e, t, n) {
		return aa(e, t, n || ia);
	}(e, t, n), i = r < 0 ? -(r + 1) : r;
	e.splice(i, 0, t);
}
function ia(e, t) {
	return e > t ? 1 : e < t ? -1 : 0;
}
function aa(e, t, n) {
	let r = 0, i = e.length, a = 0, o = !1;
	for (; r < i;) {
		a = r + (i - r >>> 1);
		let s = n(t, e[a]);
		s > 0 ? r = a + 1 : (i = a, o = !s);
	}
	return o ? r : -r - 1;
}
// node_modules/@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js
function oa(e, t, n, r, i) {
	return B(e, t, n, r, i, 0);
}
function sa(e, t, n, r, i, a) {
	return B(e, t, n, r, i, 0, !1, a, !0);
}
function ca(e, t, n, r, i, a) {
	return B(e, t, n, r, i, a, !0);
}
function B(e, t, n, r, i, a, o = !1, s = !1, c = !1) {
	let l = [];
	for (let e = 0; e < t.length; e++) t[e] > i && l.push({
		score: t[e],
		boxIndex: e,
		suppressBeginIndex: 0
	});
	l.sort(da);
	let u = a > 0 ? -.5 / a : 0, d = [], f = [];
	for (; d.length < n && l.length > 0;) {
		let t = l.pop(), { score: n, boxIndex: a, suppressBeginIndex: o } = t;
		if (n < i) break;
		let s = !1;
		for (let n = d.length - 1; n >= o; --n) {
			let o = la(e, a, d[n]);
			if (o >= r) {
				s = !0;
				break;
			}
			if (t.score *= ua(r, u, o), t.score <= i) break;
		}
		t.suppressBeginIndex = d.length, s || (t.score === n ? (d.push(a), f.push(t.score)) : t.score > i && ra(l, t, da));
	}
	let p = d.length, m = n - p;
	s && m > 0 && (d.push(...Array(m).fill(0)), f.push(...Array(m).fill(0)));
	let h = { selectedIndices: d };
	return o && (h.selectedScores = f), c && (h.validOutputs = p), h;
}
function la(e, t, n) {
	let r = e.subarray(t * 4, t * 4 + 4), i = e.subarray(n * 4, n * 4 + 4), a = Math.min(r[0], r[2]), o = Math.min(r[1], r[3]), s = Math.max(r[0], r[2]), c = Math.max(r[1], r[3]), l = Math.min(i[0], i[2]), u = Math.min(i[1], i[3]), d = Math.max(i[0], i[2]), f = Math.max(i[1], i[3]), p = (s - a) * (c - o), m = (d - l) * (f - u);
	if (p <= 0 || m <= 0) return 0;
	let h = Math.max(a, l), g = Math.max(o, u), _ = Math.min(s, d), v = Math.min(c, f), y = Math.max(_ - h, 0) * Math.max(v - g, 0);
	return y / (p + m - y);
}
function ua(e, t, n) {
	let r = Math.exp(t * n * n);
	return n <= e ? r : 0;
}
function da(e, t) {
	return e.score - t.score || e.score === t.score && t.boxIndex - e.boxIndex;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/cpu_util.js
function V(e, t) {
	Array.isArray(e) || (e = [e]), e.forEach((e) => {
		e != null && c(e.dtype !== "complex64", () => `${t} does not support complex64 tensors in the CPU backend.`);
	});
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js
function eo(e) {
	let t = new Float32Array(e.length);
	for (let n = 0; n < e.length; ++n) t[n] = Math.abs(e[n]);
	return t;
}
var to = {
	kernelName: "Abs",
	backendName: "cpu",
	kernelFunc: (e) => {
		let { x: t } = e.inputs, n = e.backend;
		V(t, "abs");
		let r = new Float32Array(O(t.shape));
		return r = eo(n.data.get(t.dataId).values), n.makeOutput(r, t.shape, t.dtype);
	}
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js
function H(e) {
	return (t, n, r, i, a) => {
		let o = nt(t, n), s = o.length, c = x(o), l = O(o), u = h(a, l), d = t.length, p = n.length, m = x(t), g = x(n), _ = y(t, o), v = y(n, o);
		if (_.length + v.length === 0) for (let t = 0; t < u.length; ++t) u[t] = e(r[t % r.length], i[t % i.length]);
		else for (let t = 0; t < u.length; ++t) {
			let n = E(t, s, c), a = n.slice(-d);
			_.forEach((e) => a[e] = 0);
			let o = f(a, d, m), l = n.slice(-p);
			v.forEach((e) => l[e] = 0);
			let h = f(l, p, g);
			u[t] = e(r[o], i[h]);
		}
		return [u, o];
	};
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js
function U(e) {
	let { inputs: t, backend: n } = e, { real: r, imag: i } = t, a = n.data.get(r.dataId).values, o = n.data.get(i.dataId).values, s = n.makeTensorInfo(r.shape, "complex64"), c = n.data.get(s.dataId);
	return c.complexTensorInfos = {
		real: n.makeTensorInfo(r.shape, "float32", a),
		imag: n.makeTensorInfo(i.shape, "float32", o)
	}, s;
}
var no = {
	kernelName: lt,
	backendName: "cpu",
	kernelFunc: U
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js
function W(e, t, n = "float32") {
	if (n === "complex64") return U({
		inputs: {
			real: W(e, t, "float32"),
			imag: W(e, t, "float32")
		},
		backend: e
	});
	let r = g(O(t), n);
	return e.makeTensorInfo(t, n, r);
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js
function G(e) {
	let { inputs: t, backend: n } = e, { x: r } = t;
	return n.incRef(r.dataId), {
		dataId: r.dataId,
		shape: r.shape,
		dtype: r.dtype
	};
}
var ro = {
	kernelName: m,
	backendName: "cpu",
	kernelFunc: G
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js
function K(e) {
	let { inputs: t, backend: n } = e, { input: r } = t, i = n.data.get(r.dataId).complexTensorInfos.real, a = n.data.get(i.dataId).values;
	return n.makeTensorInfo(i.shape, i.dtype, a);
}
var io = {
	kernelName: w,
	backendName: "cpu",
	kernelFunc: K
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js
function ao(e, t, n, r) {
	if (r === "int32") return [
		t,
		"int32",
		Int32Array.from(e)
	];
	if (r === "bool") {
		let r = l([0], n), [i, a] = H((e, t) => e === t ? 0 : 1)(t, [], e, r, "bool");
		return [
			a,
			"bool",
			i
		];
	}
	throw Error(`Error in Cast: failed to cast ${n} to ${r}`);
}
function q(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { dtype: a } = r;
	if (a === "complex64") {
		if (i.dtype === "complex64") return G({
			inputs: { x: i },
			backend: n
		});
		let e = W(n, i.shape, i.dtype), t = q({
			inputs: { x: i },
			backend: n,
			attrs: { dtype: "float32" }
		}), r = U({
			inputs: {
				real: t,
				imag: e
			},
			backend: n
		});
		return n.disposeIntermediateTensorInfo(e), n.disposeIntermediateTensorInfo(t), r;
	}
	if (i.dtype === "complex64") {
		let e = K({
			inputs: { input: i },
			backend: n
		}), t = q({
			inputs: { x: e },
			backend: n,
			attrs: { dtype: a }
		});
		return n.disposeIntermediateTensorInfo(e), t;
	}
	if (!v(i.dtype, a)) {
		let e = G({
			inputs: { x: i },
			backend: n
		});
		return {
			dataId: e.dataId,
			shape: e.shape,
			dtype: a
		};
	}
	let [o, s, c] = ao(n.data.get(i.dataId).values, i.shape, i.dtype, a);
	return n.makeTensorInfo(o, s, c);
}
var oo = {
	kernelName: T,
	backendName: "cpu",
	kernelFunc: q
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js
function J(e, t, n, r) {
	return n == null ? ({ inputs: n, backend: i }) => {
		let { a, b: o } = n, s = i;
		V([a, o], e);
		let c = s.data.get(a.dataId).values, l = s.data.get(o.dataId).values, u = a.dtype === "string" ? A(c) : c, d = a.dtype === "string" ? A(l) : l, f = r || a.dtype, [p, m] = t(a.shape, o.shape, u, d, f);
		return s.makeTensorInfo(m, f, p);
	} : ({ inputs: e, backend: i }) => {
		let { a, b: o } = e, s = i;
		if (a.dtype === "complex64" || o.dtype === "complex64") {
			let e = q({
				inputs: { x: a },
				backend: s,
				attrs: { dtype: "complex64" }
			}), t = s.data.get(e.dataId), r = t.complexTensorInfos.real, i = t.complexTensorInfos.imag, c = s.data.get(r.dataId).values, l = s.data.get(i.dataId).values, u = q({
				inputs: { x: o },
				backend: s,
				attrs: { dtype: "complex64" }
			}), d = s.data.get(u.dataId), f = d.complexTensorInfos.real, p = d.complexTensorInfos.imag, m = s.data.get(f.dataId).values, h = s.data.get(p.dataId).values, [g, _, v] = n(a.shape, o.shape, c, l, m, h), y = s.makeTensorInfo(v, "float32", g), b = s.makeTensorInfo(v, "float32", _), x = U({
				inputs: {
					real: y,
					imag: b
				},
				backend: s
			});
			return s.disposeIntermediateTensorInfo(e), s.disposeIntermediateTensorInfo(u), s.disposeIntermediateTensorInfo(y), s.disposeIntermediateTensorInfo(b), x;
		}
		{
			let e = s.data.get(a.dataId).values, n = s.data.get(o.dataId).values, i = r || a.dtype, [c, l] = t(a.shape, o.shape, e, n, i);
			return s.makeTensorInfo(l, i, c);
		}
	};
}
function Y(e) {
	return (t, n, r, i, a, o) => {
		let s = nt(t, n), c = O(s), l = s.length, u = x(s), d = h("float32", c), p = h("float32", c), m = y(t, s), g = y(n, s), _ = st(r, i), v = st(a, o), b = t.length, S = x(t), C = n.length, w = x(n);
		if (m.length + g.length === 0) for (let t = 0; t < d.length; t++) {
			let n = t % _.length, r = t % v.length, i = e(_[n * 2], _[n * 2 + 1], v[r * 2], v[r * 2 + 1]);
			d[t] = i.real, p[t] = i.imag;
		}
		else for (let t = 0; t < d.length; t++) {
			let n = E(t, l, u), r = n.slice(-b);
			m.forEach((e) => r[e] = 0);
			let i = f(r, b, S), a = n.slice(-C);
			g.forEach((e) => a[e] = 0);
			let o = f(a, C, w), s = e(_[i * 2], _[i * 2 + 1], v[o * 2], v[o * 2 + 1]);
			d[t] = s.real, p[t] = s.imag;
		}
		return [
			d,
			p,
			s
		];
	};
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js
var so = H(((e, t) => e + t)), co = J("Add", so, Y(((e, t, n, r) => ({
	real: e + n,
	imag: t + r
})))), lo = {
	kernelName: "Add",
	backendName: "cpu",
	kernelFunc: co
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js
function uo(e, t, n, r, i) {
	let a = O(r), o = g(i, n);
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r < 0) throw Error("Input x must be non-negative!");
		r >= i || (a > 0 ? o[r] += t[n] : o[r] += 1);
	}
	return o;
}
function es(e, t, n, r = !1) {
	let i = e.shape[0], a = e.shape[1], o = p([i, n], t.dtype);
	for (let s = 0; s < i; s++) for (let i = 0; i < a; i++) {
		let a = e.get(s, i);
		if (a < 0) throw Error("Input x must be non-negative!");
		a >= n || (r ? o.set(1, s, a) : t.size > 0 ? o.set(o.get(s, a) + t.get(s, i), s, a) : o.set(o.get(s, a) + 1, s, a));
	}
	return o;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/BitwiseAnd.js
var ts = H(((e, t) => e & t)), ns = J(ie, ts), rs = {
	kernelName: ie,
	backendName: "cpu",
	kernelFunc: ns
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js
function X(e) {
	return (t, n, r) => {
		let i = d(n, t.length);
		for (let n = 0; n < t.length; ++n) i[n] = e(t[n], r);
		return i;
	};
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js
function is(e, t, n) {
	return Z(e, X(t), n);
}
function Z(e, t, n) {
	return ({ inputs: r, attrs: i, backend: a }) => {
		let { x: o } = r;
		V(o, e);
		let s = a, c = s.data.get(o.dataId).values, l;
		if (o.dtype === "string") {
			if (!Array.isArray(c)) throw Error("String tensor's value was not an instance of Array");
			l = A(c);
		} else l = c;
		let u = n || o.dtype, d = t(l, u, i);
		return s.makeTensorInfo(o.shape, u, d);
	};
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js
var as = X((e) => Math.ceil(e)), os = Z(r, as), ss = {
	kernelName: r,
	backendName: "cpu",
	kernelFunc: os
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js
function cs(e, t, n, r) {
	let i = d(n, O(t));
	if (r && n !== "string") {
		let t = 0;
		e.forEach((e) => {
			let n = O(e.shape);
			i.set(e.vals, t), t += n;
		});
	} else {
		let r = 0;
		e.forEach((e) => {
			let a = n === "string" ? A(e.vals) : e.vals, o = 0;
			for (let n = 0; n < e.shape[0]; ++n) {
				let s = n * t[1] + r;
				for (let t = 0; t < e.shape[1]; ++t) i[s + t] = a[o++];
			}
			r += e.shape[1];
		});
	}
	return i;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js
var ls = H((e, t) => +(e === t)), us = J(u, ls, null, "bool"), ds = {
	kernelName: u,
	backendName: "cpu",
	kernelFunc: us
}, ec = X((e) => Math.exp(e)), tc = Z("Exp", ec, "float32"), nc = {
	kernelName: "Exp",
	backendName: "cpu",
	kernelFunc: tc
}, rc = X((e) => Math.expm1(e)), ic = Z(C, rc), ac = {
	kernelName: C,
	backendName: "cpu",
	kernelFunc: ic
}, oc = X((e) => Math.floor(e)), sc = Z(rt, oc), cc = {
	kernelName: rt,
	backendName: "cpu",
	kernelFunc: sc
}, lc = H((e, t) => Math.floor(e / t)), uc = J(b, lc, null, "int32"), dc = {
	kernelName: b,
	backendName: "cpu",
	kernelFunc: uc
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js
function el(e, t, n, r, i, a, o, s, c) {
	let l = p([r, a], n);
	for (let n = 0; n < r; n++) {
		let r = [], u = 0;
		for (let t = 0; t < i; t++) {
			let a = e[n * i + t];
			u += a * o[t], r.push(a);
		}
		if (u < 0 || u >= c / a) throw Error(`Invalid indices: ${r} does not index into ${s}`);
		for (let e = 0; e < a; e++) l.values[n * a + e] = t.get(...t.indexToLoc(u * a + e));
	}
	return l;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js
function tl(e, t, n) {
	let r = p(n, e.dtype);
	for (let n = 0; n < r.size; ++n) {
		let i = r.indexToLoc(n).slice(), a = i[0], o = i[2], s = t.locToIndex([a, o]);
		i[2] = t.values[s];
		let c = e.locToIndex(i);
		0 <= c && c < e.values.length && (r.values[n] = e.values[c]);
	}
	return r;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js
var nl = H((e, t) => +(e > t)), rl = J(tn, nl, null, "bool"), il = {
	kernelName: tn,
	backendName: "cpu",
	kernelFunc: rl
}, al = H((e, t) => +(e >= t)), ol = J(a, al, null, "bool"), sl = {
	kernelName: a,
	backendName: "cpu",
	kernelFunc: ol
}, cl = H((e, t) => +(e < t)), ll = J(ne, cl, null, "bool"), ul = {
	kernelName: ne,
	backendName: "cpu",
	kernelFunc: ll
}, dl = H((e, t) => +(e <= t)), eu = J(te, dl, null, "bool"), tu = {
	kernelName: te,
	backendName: "cpu",
	kernelFunc: eu
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js
function nu(e, t, n) {
	let r = (t - e) / (n - 1), i = g(n, "float32");
	i[0] = e;
	for (let e = 1; e < i.length; e++) i[e] = i[e - 1] + r;
	return i;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js
var ru = X((e) => Math.log(e)), iu = {
	kernelName: "Log",
	backendName: "cpu",
	kernelFunc: Z("Log", ru)
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js
function au(e, t, n, r) {
	let i = h(r, O(n));
	for (let n = 0; n < i.length; ++n) {
		let r = n * t, a = e[r];
		for (let n = 0; n < t; ++n) {
			let t = e[r + n];
			(Number.isNaN(t) || t > a) && (a = t);
		}
		i[n] = a;
	}
	return i;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js
var ou = H(((e, t) => Math.max(e, t))), su = J(de, ou), cu = {
	kernelName: de,
	backendName: "cpu",
	kernelFunc: su
}, lu = H(((e, t) => Math.min(e, t))), uu = J(ut, lu), du = {
	kernelName: ut,
	backendName: "cpu",
	kernelFunc: uu
}, ed = H(((e, t) => e * t)), td = Y(((e, t, n, r) => ({
	real: e * n - t * r,
	imag: e * r + t * n
}))), nd = J(at, ed, td), rd = {
	kernelName: at,
	backendName: "cpu",
	kernelFunc: nd
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js
function id(e, t, n) {
	return ed([], t, dt(-1, n), e, n);
}
var ad = {
	kernelName: "Neg",
	backendName: "cpu",
	kernelFunc: function(e) {
		let { inputs: t, backend: n } = e, { x: r } = t;
		V(r, "neg");
		let [i, a] = id(n.data.get(r.dataId).values, r.shape, r.dtype);
		return n.makeTensorInfo(a, r.dtype, i);
	}
}, od = H(((e, t) => e === t ? 0 : 1)), sd = J(oe, od, null, "bool"), cd = {
	kernelName: oe,
	backendName: "cpu",
	kernelFunc: sd
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js
function ld(e, t, n, r, i) {
	let a = t.length, o = O(t), s = x(t), c = x(i), l = h(n, O(i));
	for (let t = 0; t < o; ++t) {
		let n = E(t, a, s), i = Array(n.length);
		for (let e = 0; e < i.length; e++) i[e] = n[r[e]];
		let o = f(i, a, c);
		l[o] = e[t];
	}
	return l;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose.js
function ud(e) {
	let { inputs: t, attrs: n, backend: r } = e, { x: i } = t, { perm: a } = n;
	V(i, "transpose");
	let o = i.shape.length, s = Array(o);
	for (let e = 0; e < s.length; e++) s[e] = i.shape[a[e]];
	let c = ld(r.data.get(i.dataId).values, i.shape, i.dtype, a, s);
	return {
		dataId: r.write(c, s, i.dtype),
		shape: s,
		dtype: i.dtype
	};
}
var dd = {
	kernelName: en,
	backendName: "cpu",
	kernelFunc: ud
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js
function ef(e, t, n, r) {
	let [i, a] = ur(e, r), o = se(t, "int32"), s = g(O(i), o), c = O(a);
	for (let e = 0; e < s.length; ++e) {
		let t = e * c, r = 1;
		for (let e = 0; e < c; ++e) r *= n[t + e];
		s[e] = r;
	}
	return {
		outVals: s,
		outShape: i,
		outDtype: o
	};
}
var tf = {
	kernelName: o,
	backendName: "cpu",
	kernelFunc: function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { axis: a, keepDims: o } = r;
		V(i, "prod");
		let s = i.shape.length, c = ae(a, i.shape), l = ar(c, s), u = c, d = i, f = [];
		l != null && (d = ud({
			inputs: { x: i },
			backend: n,
			attrs: { perm: l }
		}), f.push(d), u = er(u.length, s));
		let p = n.data.get(d.dataId).values, { outVals: m, outShape: h, outDtype: g } = ef(d.shape, d.dtype, p, u), _ = h;
		return o && (_ = sr(h, c)), f.forEach((e) => n.disposeIntermediateTensorInfo(e)), n.makeTensorInfo(_, g, m);
	}
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js
function nf(e, t, n) {
	e.forEach((e, r) => {
		if (e < 0 || e >= n) {
			let i = E(r, t.length, x(t)).join(",");
			throw Error(`indices[${i}] = ${e} is not in [0, ${n})`);
		}
	});
}
function rf(e, t) {
	for (let n = 0; n < e.length; ++n) {
		let r = e[n], i = n === e.length - 1 ? t : e[n + 1].length;
		if (r.length === 0) throw Error("Ragged splits may not be empty");
		if (r[0] < 0) throw Error("Ragged splits must be non-negative");
		if (r[r.length - 1] > i) throw Error("Ragged splits must not point past values");
		for (let e = 1; e < r.length; ++e) if (r[e - 1] > r[e]) throw Error("Ragged splits must be sorted in ascending order");
	}
}
function af(e, t, n, r) {
	let i = [], a = 0, o = t.length - 1 + n.length, s = Array(o).fill(null).map(() => [0]);
	rf(n, r);
	let c = 1;
	for (let e = 0; e < t.length - 1; ++e) {
		c *= t[e];
		let n = t[e + 1];
		for (let t = 1; t < c + 1; ++t) s[e].push(t * n);
	}
	for (let r = 0; r < e.length; ++r) {
		let o = e[r], c = e[r] + 1;
		for (let e = 0; e < n.length; ++e) {
			let r = n[e], i = e + t.length - 1;
			if (i >= 0) {
				let e = s[i], t = e[e.length - 1] - r[o];
				for (let e = o; e < c; ++e) s[i].push(r[e + 1] + t);
			}
			o = r[o], c = r[c];
		}
		c !== o && (i.push([o, c]), a += c - o);
	}
	return {
		outSplits: s,
		valueSlices: i,
		numValues: a
	};
}
function of(e) {
	let t = [];
	for (let n = 0; n < e.length; ++n) {
		let r = e[n].length, i = d("int32", r);
		t.push(i), e[n].forEach((e, t) => i[t] = e);
	}
	return t;
}
function sf(e, t) {
	let n = e.slice(0, t);
	for (; n.length < t;) n.push(1);
	for (let r = t; r < e.length; r++) n[t - 1] *= e[r];
	return n;
}
function cf(e, t, n, r, i, a) {
	let o = sf(t, 2)[1], s = sf(a, 2)[1], c = 0;
	for (let t of n) for (let n = t[0]; n < t[1]; ++n) {
		for (let t = 0; t < r; ++t) i[c * s + t] = e[n * o + t];
		++c;
	}
}
function lf(e, t, n, r, i) {
	let a = t.slice();
	a[0] = i;
	let o = d(n, O(a)), s = e.length;
	return cf(e, t, r, s === 0 ? 0 : s / t[0], o, a), [o, a];
}
function uf(e, t, n, r, i, a, o, s) {
	if (e.length === 0) throw Error("paramsNestedSplits must be non empty");
	if (t[0].length === 0) throw Error("Split tensors must not be scalars");
	if (nf(a, o, t[0][0] - 1), r.length === 0) throw Error("params.rank must be nonzero");
	let { outSplits: c, valueSlices: l, numValues: u } = af(a, o, e, r[0]), d = of(c), f = lf(n, r, i, l, u);
	return [
		d,
		f[0],
		f[1]
	];
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedRange_impl.js
var df = 0x7fffffff;
function ep(e, t, n, r, i, a, o) {
	if (t.length > 1) throw Error("starts must be a scalar or vector");
	if (i.length > 1) throw Error("limits must be a scalar or vector");
	if (o.length > 1) throw Error("deltas must be a scalar or vector");
	let s = t.length === 0, c = i.length === 0, l = o.length === 0, u = [];
	s || u.push(t[0]), c || u.push(i[0]), l || u.push(o[0]);
	for (let e = 1; e < u.length; ++e) if (u[e] !== u[e - 1]) throw Error("starts, limits, and deltas must have the same shape");
	let f = u.length === 0 ? 1 : u[0], p = d("int32", f + 1);
	p[0] = 0;
	for (let t = 0; t < f; ++t) {
		let n = s ? e[0] : e[t], i = c ? r[0] : r[t], o = l ? a[0] : a[t], u;
		if (o === 0) throw Error("Requires delta != 0");
		if (o > 0 && i < n || o < 0 && i > n) u = 0;
		else if ((u = Math.ceil(Math.abs((i - n) / o))) > df) throw Error(`Requires ((limit - start) / delta) <= ${df}`);
		p[t + 1] = p[t] + u;
	}
	let m = p[f], h = d(n, m), g = 0;
	for (let t = 0; t < f; ++t) {
		let n = p[t + 1] - p[t], r = s ? e[0] : e[t], i = l ? a[0] : a[t];
		for (let e = 0; e < n; ++e) h[g++] = r, r += i;
	}
	return [p, h];
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js
var Q = nn, tp = class e {
	constructor(e, t, n, r, i, a, o, s, c, l) {
		this.shape = e, this.shapeShape = t, this.values = n, this.valuesShape = r, this.valuesDType = i, this.defaultValue = a, this.defaultValueShape = o, this.rowPartitionValues = s, this.rowPartitionValuesShapes = c, this.rowPartitionTypes = on(l), this.raggedRank = rn(this.rowPartitionTypes);
	}
	getRowPartitionTypeByDimension(e) {
		return this.rowPartitionTypes[0] === Q.FIRST_DIM_SIZE ? this.rowPartitionTypes[e + 1] : this.rowPartitionTypes[e];
	}
	getRowPartitionTensor(e) {
		return this.rowPartitionTypes[0] === Q.FIRST_DIM_SIZE ? this.rowPartitionValues[e + 1] : this.rowPartitionValues[e];
	}
	getMaxWidth(t) {
		let n = this.getRowPartitionTensor(t - 1);
		switch (this.getRowPartitionTypeByDimension(t - 1)) {
			case Q.VALUE_ROWIDS: return e.getMaxWidthValueRowID(n);
			case Q.ROW_SPLITS: return e.getMaxWidthRowSplit(n);
			default: throw Error(`Cannot handle partition type ${Q[this.getRowPartitionTypeByDimension(t - 1)]}`);
		}
	}
	static getMaxWidthRowSplit(e) {
		let t = e.length;
		if (t === 0 || t === 1) return 0;
		let n = 0;
		for (let r = 0; r < t - 1; ++r) {
			let t = e[r + 1] - e[r];
			t > n && (n = t);
		}
		return n;
	}
	static getMaxWidthValueRowID(e) {
		let t = e.length;
		if (t === 0) return 0;
		let n = 0, r = e[0], i = 0;
		for (let a = 1; a < t; ++a) {
			let t = e[a];
			t !== r && (r = t, i = Math.max(a - n, i), n = a);
		}
		return Math.max(t - n, i);
	}
	tensorShapeFromTensor(e, t, n = !0) {
		if (t.length === 0) {
			if (e[0] === -1) return [];
			throw Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.");
		}
		return rp(e, n);
	}
	calculateOutputSize(e) {
		let t = this.valuesShape, n = this.defaultValueShape;
		cn(n, t);
		let r = this.tensorShapeFromTensor(this.shape, this.shapeShape), i = sn(this.raggedRank, r, t);
		i[0] < 0 && (i[0] = e);
		for (let e = 1; e <= this.raggedRank; ++e) i[e] < 0 && (i[e] = this.getMaxWidth(e));
		return i;
	}
	calculateFirstParentOutputIndex(e, t, n) {
		let r = Math.min(e, n), i = [], a = 0;
		for (let e = 0; e < r; ++e, a += t) i.push(a);
		for (let t = r; t < e; ++t) i.push(-1);
		return c(i.length === e, () => "Final length of result must be equal to firstDimension."), i;
	}
	calculateOutputIndexRowSplit(e, t, n, r) {
		let i = e.length, a = [];
		for (let o = 0; o < i - 1; ++o) {
			let i = e[o + 1] - e[o], s = Math.min(r, i), c = t[o];
			c === -1 && (s = 0);
			for (let e = 0; e < s; ++e) a.push(c), c += n;
			for (let e = 0; e < i - s; ++e) a.push(-1);
		}
		if (i > 0 && a.length !== e[i - 1]) throw Error("Invalid row split size.");
		return a;
	}
	calculateOutputIndexValueRowID(e, t, n, r) {
		let i = e.length, a = [];
		if (i === 0) return [];
		let o = 0, s = e[0];
		if (s >= t.length) throw Error(`Got currentValueRowId=${s}, which is not less than ${t.length}`);
		let c = t[s];
		a.push(c);
		for (let l = 1; l < i; ++l) {
			let i = e[l];
			if (i === s) c >= 0 && (++o < r ? c += n : c = -1);
			else {
				if (o = 0, s = i, i >= t.length) throw Error(`Got nextValueRowId=${i} which is not less than ${t.length}`);
				c = t[i];
			}
			a.push(c);
		}
		if (a.length !== e.length) throw Error("Invalid row ids.");
		return a;
	}
	calculateOutputIndex(e, t, n, r) {
		let i = this.getRowPartitionTensor(e), a = this.getRowPartitionTypeByDimension(e);
		switch (a) {
			case Q.VALUE_ROWIDS: return this.calculateOutputIndexValueRowID(i, t, n, r);
			case Q.ROW_SPLITS:
				if (i.length - 1 > t.length) throw Error(`Row partition size is greater than output size: ${i.length - 1} > ${t.length}`);
				return this.calculateOutputIndexRowSplit(i, t, n, r);
			default: throw Error(`Unsupported partition type: ${Q[a]}`);
		}
	}
	getFirstDimensionSize() {
		let e = this.rowPartitionValues[0];
		if (this.rowPartitionTypes.length === 0) throw Error("No row_partition_types given.");
		let t = this.rowPartitionTypes[0];
		switch (t) {
			case Q.FIRST_DIM_SIZE: return e[0];
			case Q.VALUE_ROWIDS: throw Error("Cannot handle VALUE_ROWIDS in first dimension.");
			case Q.ROW_SPLITS: return this.rowPartitionValuesShapes[0][0] - 1;
			default: throw Error(`Cannot handle type ${Q[t]}`);
		}
	}
	compute() {
		if (this.rowPartitionValues[0].length <= 0) throw Error("Invalid first partition input. Tensor requires at least one element.");
		let e = this.getFirstDimensionSize(), t = this.calculateOutputSize(e), n = Array(this.raggedRank + 1);
		n[n.length - 1] = 1;
		for (let e = n.length - 2; e >= 0; --e) n[e] = n[e + 1] * t[e + 1];
		let r = rp(t, !1), i = d(this.valuesDType, O(r));
		if (n[0] * t[0] > 0) {
			let a = this.calculateFirstParentOutputIndex(e, n[0], t[0]);
			for (let e = 1; e <= this.raggedRank; ++e) a = this.calculateOutputIndex(e - 1, a, n[e], t[e]);
			this.setOutput(this.raggedRank, a, i, r);
		}
		return [r, i];
	}
	setOutput(e, t, n, r) {
		if (n.length === 0) return;
		let i = this.values, a = n, o = r.slice();
		o = o.slice(e + 1);
		let s = O(o), c = t.length, l = this.defaultValue;
		if (l.length !== s && l.length !== 1) {
			let e = this.defaultValueShape;
			ot(() => {
				l = na(ai(l, e), o).dataSync();
			});
		}
		let u = 0, d = 0, f = 0;
		for (let e = 0; e <= c; ++e) {
			let r = e < c ? t[e] : -1;
			if (r === f) ++f;
			else {
				if (d < f) {
					let e = i.subarray(u * s);
					np(a.subarray(d * s), e, (f - d) * s);
				}
				if (e >= c) {
					let e = n.length;
					r = Math.floor(e / s);
				}
				if (r > f) {
					if (this.defaultValue.length === 1) a.subarray(f * s, r * s).fill(this.defaultValue[0]), f = r;
					else for (; r > f;) np(a.slice(f * s), l, s), ++f;
				}
				r < 0 ? (u = e + 1, d = f) : (u = e, d = f, f = d + 1);
			}
		}
	}
};
function np(e, t, n) {
	for (let r = 0; r < n; r++) e[r] = t[r];
}
function rp(e, t) {
	let n = [];
	for (let r of e) {
		if (r < 0) {
			if (!t) throw Error(`Dimension ${r} must be >= 0`);
			if (r < -1) throw Error(`Dimension ${r} must be >= -1`);
			r = -1;
		}
		n.push(r);
	}
	return n;
}
function ip(e, t, n, r, i, a, o, s, c, l) {
	return new tp(e, t, n, r, i, a, o, s, c, l).compute();
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js
function ap(e, t, n, r) {
	if (e === t || e < t && n < 0 || t < e && n > 1) return g(0, r);
	let i = Math.abs(Math.ceil((t - e) / n)), a = g(i, r);
	t < e && n === 1 && (n = -1), a[0] = e;
	for (let e = 1; e < a.length; e++) a[e] = a[e - 1] + n;
	return a;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js
var op = X((e) => 1 / Math.sqrt(e)), sp = Z(ee, op), cp = {
	kernelName: ee,
	backendName: "cpu",
	kernelFunc: sp
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js
function lp(e, t, n, r, i, a, o, s, c, l) {
	let u = [r / i, i], d = e.values, f = t.values;
	if (r === 0) return p(n, t.dtype);
	let m = c instanceof k ? c : p(u, t.dtype);
	typeof c == "string" || typeof c == "number" ? m.values.fill(c) : typeof c == "boolean" && m.values.fill(+c);
	for (let e = 0; e < a; e++) {
		let a = [], c = 0;
		for (let t = 0; t < o; t++) {
			let n = d[e * o + t];
			a.push(n), c += n * s[t];
		}
		if (c < 0 || c >= r / i) throw Error(`Invalid indices: ${a} does not index into ${n}`);
		for (let n = 0; n < i; n++) l ? m.values[c * i + n] += f[e * i + n] : m.values[c * i + n] = t.rank === 0 ? f[0] : f[e * i + n];
	}
	return m;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js
var up = X((e) => 1 / (1 + Math.exp(-e))), dp = is(_, (e) => 1 / (1 + Math.exp(-e))), em = {
	kernelName: _,
	backendName: "cpu",
	kernelFunc: dp
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js
function tm(e, t, n, r, i) {
	let a = ln(r, t, n), o = O(n), s = x(r);
	if (a) {
		let n = an(t, s);
		return i === "string" ? e.slice(n, n + o) : e.subarray(n, n + o);
	}
	let c = i === "string" ? A(e) : e, l = p(r, i, c), u = p(n, i);
	for (let e = 0; e < u.size; ++e) {
		let n = u.indexToLoc(e), r = n.map((e, n) => e + t[n]);
		u.set(l.get(...r), ...n);
	}
	return i === "string" ? dr(u.values) : u.values;
}
function nm(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { begin: a, size: o } = r;
	V(i, "slice");
	let [s, c] = un(i, a, o);
	ti(i, s, c);
	let l = tm(n.data.get(i.dataId).values, s, c, i.shape, i.dtype);
	return n.makeTensorInfo(c, i.dtype, l);
}
var rm = {
	kernelName: re,
	backendName: "cpu",
	kernelFunc: nm
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js
function im(e, t, n, r, i, a, o) {
	let s = t[0], c = a[0], l = Array(c), u = Array(s), f = t[1];
	if (c === 0) {
		if (s !== 0) throw Error(ir(s));
		let e = d(n, 0), t = d(i, 0);
		return [
			e,
			[0, f],
			t,
			l,
			u
		];
	}
	let p = !0, m = 0, h = Array(c).fill(0);
	for (let t = 0; t < s; ++t) {
		let n = e[t * f];
		if (n < 0) throw Error(dn(t, n));
		if (n >= c) throw Error(ii(t, n, c));
		++h[n], p &&= n >= m, m = n;
	}
	let g = !0;
	for (let e = 0; e < c; ++e) {
		let t = h[e] === 0;
		l[e] = t, g &&= !t, h[e] = Math.max(h[e], 1), e > 0 && (h[e] += h[e - 1]);
	}
	if (g && p) {
		let t = e, n = r;
		for (let e = 0; e < s; ++e) u[e] = e;
		return [
			t,
			[s, f],
			n,
			l,
			u
		];
	}
	{
		let t = h[c - 1], a = d(n, t * f), p = d(i, t), m = Array(c).fill(0);
		for (let t = 0; t < s; ++t) {
			let n = e[t * f], i = m[n], o = (n === 0 ? 0 : h[n - 1]) + i;
			m[n]++;
			for (let n = 0; n < f; ++n) a[o * f + n] = e[t * f + n];
			p[o] = r[t], u[t] = o;
		}
		for (let e = 0; e < c; ++e) if (m[e] === 0) {
			let t = e === 0 ? 0 : h[e - 1];
			a[t * f + 0] = e;
			for (let e = 1; e < f; ++e) a[t * f + e] = 0;
			p[t] = o;
		}
		return [
			a,
			[t, f],
			p,
			l,
			u
		];
	}
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js
function am(e, t, n, r, i) {
	let a = O(r), o = t[0], s = i.length, c = [], l = 1, u = -1;
	for (let e = 0; e < s; ++e) {
		let t = i[e];
		if (t === -1) {
			if (u !== -1) throw Error(lr(u, e));
			u = e, c.push(1);
		} else {
			if (t < 0) throw Error(or(e, t));
			l *= t, c.push(t);
		}
	}
	if (u !== -1) {
		if (l <= 0) throw Error(nr());
		let e = Math.trunc(a / l);
		if (l * e !== a) throw Error(ei(r, c));
		c[u] = e;
	}
	if (O(c) !== a) throw Error(rr(r, c));
	let f = r.length, p = [];
	if (f > 0) {
		p[f - 1] = 1;
		for (let e = f - 2; e >= 0; --e) p[e] = p[e + 1] * r[e + 1];
	}
	let m = [];
	if (s > 0) {
		m[s - 1] = 1;
		for (let e = s - 2; e >= 0; --e) m[e] = m[e + 1] * c[e + 1];
	}
	let h = d(n, o * s);
	for (let t = 0; t < o; ++t) {
		let n = 0;
		for (let r = 0; r < f; ++r) n += e[t * f + r] * p[r];
		for (let e = 0; e < s; ++e) h[t * s + e] = Math.trunc(n / m[e]), n %= m[e];
	}
	return [
		h,
		[o, s],
		c
	];
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js
function om(e, t, n, r, i, a = !1, o = 0) {
	let s = r.length, c = [t[0], e.length / t[0]], l = c[1], u = s > 0 ? i[s - 1] + 1 : 0;
	if (u < 0) throw Error(tr());
	let f = t.slice();
	f[0] = u;
	let p = f.reduce((e, t) => e * t, 1), m = d(n, p);
	if (s === 0) return u > 0 && m.fill(o), [m, f];
	if (u <= 0) throw Error(tr());
	let h = 0, g = 1, _ = 0, v = i[h];
	for (;;) {
		let t = 0;
		if (g < s) {
			if (t = i[g], v === t) {
				++g;
				continue;
			}
			if (v >= t) throw Error(cr());
		}
		if (v < 0 || v >= u) throw Error(ri(v, u));
		v > _ && m.fill(o, _ * l, v * l);
		for (let t = h; t < g; ++t) {
			let n = r[t];
			if (n < 0 || n >= c[0]) throw Error(ni(t, r[t], c[0]));
			for (let t = 0; t < l; t++) m[v * l + t] += e[n * l + t];
		}
		if (a) for (let e = 0; e < l; e++) m[v * l + e] /= g - h;
		if (h = g, ++g, _ = v + 1, v = t, g > s) break;
	}
	return _ < u && m.fill(o, _ * l, u * l), [m, f];
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js
var sm = X((e) => Math.sqrt(e)), cm = is(ce, (e) => Math.sqrt(e)), lm = {
	kernelName: ce,
	backendName: "cpu",
	kernelFunc: cm
}, um = H(((e, t) => {
	let n = e - t;
	return n * n;
})), dm = J(ct, um), eh = {
	kernelName: ct,
	backendName: "cpu",
	kernelFunc: dm
}, th = X((e, t) => {
	let { pattern: n, replaceGlobal: r, rewrite: i } = t;
	return e.replace(new RegExp(n, r ? "g" : ""), i);
}), nh = Z(ue, th), rh = {
	kernelName: ue,
	backendName: "cpu",
	kernelFunc: nh
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js
function ih(e, t, n, r) {
	let i = p(e, t.dtype);
	for (let e = 0; e < i.size; e++) {
		let a = i.indexToLoc(e), o = Array(a.length);
		for (let e = 0; e < o.length; e++) o[e] = a[e] * n[e] + r[e];
		i.set(t.get(...o), ...a);
	}
	return i;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js
var ah = class {
	constructor(e, t, n, r, i, a) {
		this.separator = s(e), this.nGramWidths = t, this.leftPad = s(n), this.rightPad = s(r), this.padWidth = i, this.preserveShort = a;
	}
	getPadWidth(e) {
		return Math.min(this.padWidth < 0 ? e - 1 : this.padWidth, e - 1);
	}
	getNumNGrams(e, t) {
		let n = this.getPadWidth(t);
		return Math.max(0, e + 2 * n - t + 1);
	}
	createNGrams(e, t, n, r, i, a) {
		for (let o = 0; o < i; ++o) {
			let s = this.getPadWidth(a), c = Math.max(0, s - o), l = Math.max(0, s - (i - (o + 1))), u = a - (c + l), d = t + (c > 0 ? 0 : o - s), f = 0;
			f += c * this.leftPad.length;
			for (let t = 0; t < u; ++t) f += e[d + t].length;
			f += l * this.rightPad.length;
			let p = c + l + u - 1;
			f += p * this.separator.length, n[r + o] = new Uint8Array(f);
			let m = n[r + o], h = 0, g = (e) => e.forEach((e) => m[h++] = e);
			for (let e = 0; e < c; ++e) g(this.leftPad), g(this.separator);
			for (let t = 0; t < u - 1; ++t) g(e[d + t]), g(this.separator);
			if (u > 0) {
				g(e[d + u - 1]);
				for (let e = 0; e < l; ++e) g(this.separator), g(this.rightPad);
			} else {
				for (let e = 0; e < l - 1; ++e) g(this.rightPad), g(this.separator);
				g(this.rightPad);
			}
		}
	}
	compute(e, t) {
		let n = e.length, r = t.length;
		if (r > 0) {
			let e = t[0];
			if (e !== 0) throw Error(`First split value must be 0, got ${e}`);
			for (let i = 1; i < r; ++i) {
				let r = t[i] >= e;
				if (!(r &&= t[i] <= n)) throw Error(`Invalid split value ${t[i]}, must be in [${e}, ${n}]`);
				e = t[i];
			}
			if (e !== n) throw Error(`Last split value must be data size. Expected ${n}, got ${e}`);
		}
		let i = r - 1, a = d("int32", r);
		if (n === 0 || r === 0) {
			let e = Array(n);
			for (let e = 0; e <= i; ++e) a[e] = 0;
			return [e, a];
		}
		a[0] = 0;
		for (let e = 1; e <= i; ++e) {
			let n = t[e] - t[e - 1], r = 0;
			this.nGramWidths.forEach((e) => {
				r += this.getNumNGrams(n, e);
			}), this.preserveShort && n > 0 && r === 0 && (r = 1), a[e] = a[e - 1] + r;
		}
		let o = Array(a[i]);
		for (let n = 0; n < i; ++n) {
			let r = t[n], i = a[n];
			if (this.nGramWidths.forEach((a) => {
				let s = t[n + 1] - t[n], c = this.getNumNGrams(s, a);
				this.createNGrams(e, r, o, i, c, a), i += c;
			}), this.preserveShort && i === a[n]) {
				let a = t[n + 1] - t[n];
				if (a === 0) continue;
				let s = a + 2 * this.padWidth;
				this.createNGrams(e, r, o, i, 1, s);
			}
		}
		return [o, a];
	}
};
function oh(e, t, n, r, i, a, o, s) {
	return new ah(n, r, i, a, o, s).compute(e, t);
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js
function sh(e, t, n, r) {
	if (!e.length) return;
	if (t.length === 0) {
		for (let t = 0; t < e.length; ++t) r.push(e.subarray(t, t + 1));
		return;
	}
	if (t.length === 1) {
		let i = t[0], a = e.indexOf(i);
		for (; a !== -1;) {
			let t = e.subarray(0, a);
			n && t.length === 0 || r.push(t), e = e.subarray(a + 1), a = e.indexOf(i);
		}
		n && e.length === 0 || r.push(e);
		return;
	}
	let i = 0;
	for (let a = 0; a < e.length + 1; a++) if (a === e.length || t.indexOf(e[a]) !== -1) {
		let t = e.subarray(i, a);
		n && t.length === 0 || r.push(t), i = a + 1;
	}
}
function ch(e, t, n) {
	let r = e.length, i = [], a = 0, o = 0, s = Array(r);
	for (let c = 0; c < r; ++c) {
		let r = i.length;
		sh(e[c], t, n, i);
		let l = i.length - r;
		s[c] = l, a += l, o = Math.max(o, l);
	}
	let c = d("int32", a * 2), l = Array(a), u = [r, o], f = 0;
	for (let e = 0; e < r; ++e) for (let t = 0; t < s[e]; ++t) c[f * 2] = e, c[f * 2 + 1] = t, l[f] = i[f], ++f;
	return [
		c,
		l,
		u
	];
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js
function lh(e, t) {
	let n = d("int32", e.length);
	for (let r = 0; r < e.length; ++r) n[r] = ta(e[r]).modulo(t).getLowBitsUnsigned();
	return n;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js
var uh = H(((e, t) => e - t)), dh = J("Sub", uh, Y(((e, t, n, r) => ({
	real: e - n,
	imag: t - r
})))), eg = {
	kernelName: "Sub",
	backendName: "cpu",
	kernelFunc: dh
};
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js
function tg(e, t) {
	let n = Array(e.rank);
	for (let r = 0; r < n.length; r++) n[r] = e.shape[r] * t[r];
	let r = p(n, e.dtype);
	for (let t = 0; t < r.values.length; ++t) {
		let n = r.indexToLoc(t), i = Array(e.rank);
		for (let t = 0; t < i.length; t++) i[t] = n[t] % e.shape[t];
		let a = e.locToIndex(i);
		r.values[t] = e.values[a];
	}
	return r;
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js
var $ = (e, t) => {
	let n = t.value - e.value;
	return n === 0 ? e.index - t.index : n;
};
function ng(e, t, n = 0, r = e.length - 1) {
	for (; r > n;) {
		if (r - n > 600) {
			let i = r - n + 1, a = t - n + 1, o = Math.log(i), s = .5 * Math.exp(2 * o / 3), c = .5 * Math.sqrt(o * s * (i - s) / i) * Math.sign(a - i / 2);
			ng(e, t, Math.max(n, Math.floor(t - a * s / i + c)), Math.min(r, Math.floor(t + (i - a) * s / i + c)));
		}
		let i = e[t], a = n, o = r;
		for (D(e, n, t), $(e[r], i) > 0 && D(e, n, r); a < o;) {
			for (D(e, a, o), a++, o--; $(e[a], i) < 0;) a += 1;
			for (; $(e[o], i) > 0;) --o;
		}
		$(e[n], i) === 0 ? D(e, n, o) : (o += 1, D(e, o, r)), o <= t && (n = o + 1), t <= o && (r = o - 1);
	}
}
function rg(e, t, n, r, i) {
	let a = t[t.length - 1], [o, s] = [e.length / a, a], c = h(n, o * r), l = h("int32", o * r);
	for (let t = 0; t < o; t++) {
		let n = t * s, a = e.subarray(n, n + s), o = Array(a.length);
		a.forEach((e, t) => o[t] = {
			value: e,
			index: t
		}), r < o.length && (ng(o, r), o = o.slice(0, r)), i && o.sort($);
		let u = t * r, d = c.subarray(u, u + r), f = l.subarray(u, u + r);
		for (let e = 0; e < r; e++) d[e] = o[e].value, f[e] = o[e].index;
	}
	let u = t.slice();
	return u[u.length - 1] = r, [p(u, n, c), p(u, "int32", l)];
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js
function ig(e, t, n, r) {
	let i = ae(t, n)[0], a = [
		1,
		n[0],
		1
	];
	for (let e = 0; e < i; e++) a[0] *= n[e];
	a[1] = n[i];
	for (let e = i + 1; e < n.length; e++) a[2] *= n[e];
	let o = /* @__PURE__ */ new Map(), s = new Int32Array(n[i]), c = new k(a, r, e), l = [], u = a[0] === 1 && a[2] === 1;
	for (let t = 0; t < n[i]; t++) {
		let n;
		if (u) n = e[t].toString();
		else {
			let e = [];
			for (let n = 0; n < a[0]; n++) for (let r = 0; r < a[2]; r++) e.push(c.get(n, t, r));
			n = e.join(",");
		}
		let r = o.get(n);
		if (r != null) s[t] = r;
		else {
			let e = o.size;
			o.set(n, e), s[t] = e, l.push(t);
		}
	}
	let d = a.slice();
	d[1] = o.size;
	let f = new k(d, r);
	l.forEach((e, t) => {
		for (let n = 0; n < a[0]; n++) for (let r = 0; r < a[2]; r++) f.set(c.get(n, e, r), n, t, r);
	});
	let p = n.slice();
	return p[i] = d[1], {
		outputValues: f.values,
		outputShape: p,
		indices: s
	};
}
// node_modules/@tensorflow/tfjs-backend-cpu/dist/shared.js
var ag = /* @__PURE__ */ t({
	addImpl: () => so,
	bincountImpl: () => uo,
	bincountReduceImpl: () => es,
	bitwiseAndImpl: () => ts,
	castImpl: () => ao,
	ceilImpl: () => as,
	concatImpl: () => cs,
	equalImpl: () => ls,
	expImpl: () => ec,
	expm1Impl: () => rc,
	floorDivImpl: () => lc,
	floorImpl: () => oc,
	gatherNdImpl: () => el,
	gatherV2Impl: () => tl,
	greaterEqualImpl: () => al,
	greaterImpl: () => nl,
	lessEqualImpl: () => dl,
	lessImpl: () => cl,
	linSpaceImpl: () => nu,
	logImpl: () => ru,
	maxImpl: () => au,
	maximumImpl: () => ou,
	minimumImpl: () => lu,
	multiplyImpl: () => ed,
	negImpl: () => id,
	notEqualImpl: () => od,
	prodImpl: () => ef,
	raggedGatherImpl: () => uf,
	raggedRangeImpl: () => ep,
	raggedTensorToTensorImpl: () => ip,
	rangeImpl: () => ap,
	rsqrtImpl: () => op,
	scatterImpl: () => lp,
	sigmoidImpl: () => up,
	simpleAbsImpl: () => eo,
	sliceImpl: () => tm,
	sparseFillEmptyRowsImpl: () => im,
	sparseReshapeImpl: () => am,
	sparseSegmentReductionImpl: () => om,
	sqrtImpl: () => sm,
	squaredDifferenceImpl: () => um,
	staticRegexReplaceImpl: () => th,
	stridedSliceImpl: () => ih,
	stringNGramsImpl: () => oh,
	stringSplitImpl: () => ch,
	stringToHashBucketFastImpl: () => lh,
	subImpl: () => uh,
	tileImpl: () => tg,
	topKImpl: () => rg,
	transposeImpl: () => ld,
	uniqueImpl: () => ig
});
export { cs as $, ld as A, tu as B, ap as C, na as Ct, tf as D, uf as E, du as F, el as G, sl as H, cu as I, ac as J, dc as K, au as L, ad as M, nd as N, ud as O, rd as P, ds as Q, iu as R, cp as S, ca as St, ep as T, il as U, ul as V, tl as W, nc as X, tc as Y, us as Z, nm as _, H as _t, dh as a, co as at, em as b, oa as bt, ch as c, q as ct, rh as d, io as dt, ss as et, eh as f, G as ft, im as g, no as gt, am as h, U as ht, tg as i, es as it, cd as j, dd as k, oh as l, oo as lt, om as m, W as mt, ig as n, rs as nt, eg as o, lo as ot, lm as p, ro as pt, cc as q, rg as r, uo as rt, lh as s, J as st, ag as t, is as tt, ih as u, K as ut, rm as v, to as vt, ip as w, lp as x, sa as xt, dp as y, V as yt, nu as z };
