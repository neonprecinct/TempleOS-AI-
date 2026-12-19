import { a as e, c as t, d as n, f as r, h as i, i as a, l as o, m as s, n as c, o as l, p as u, r as d, s as f, t as p, u as m, v as h, y as g } from "./webgpu-GL5nM6pe.js";
import { $t as _, Ai as v, An as y, Ar as b, Bn as x, Br as S, Bt as ee, Ci as C, Cn as w, Cr as T, Di as E, Dn as D, Dr as te, Ei as O, En as k, Fi as A, Fn as ne, Fr as re, Ft as ie, Gn as ae, Gr as oe, Gt as se, H as ce, Hn as le, Hr as ue, Ht as de, Ii as fe, In as pe, Ir as me, It as he, Ji as ge, Jn as _e, Jr as et, Jt as tt, Kn as nt, Kr as rt, Kt as it, Li as at, Ln as ot, Lr as st, Lt as ct, Mn as lt, Mr as ut, Mt as dt, Ni as ft, Nn as pt, Nt as mt, On as ht, Or as gt, Pn as _t, Pr as en, Pt as tn, Qn as nn, Qr as rn, Qt as an, Rn as on, Rr as sn, Rt as cn, Si as ln, Sn as un, Sr as dn, St as fn, Ti as j, Tn as pn, Ui as mn, Un as hn, Ur as gn, Ut as _n, Vn as er, Vr as tr, Vt as nr, Wn as rr, Wr as ir, Wt as ar, Xn as or, Xr as sr, Xt as cr, Yn as lr, Yr as ur, Zi as M, Zn as dr, Zr as fr, _i as pr, _n as mr, _r as hr, _t as gr, ai as _r, an as ei, ar as ti, bn as ni, br as ri, cn as ii, cr as ai, di as oi, dn as si, dr as ci, en as li, er as ui, fn as di, fr as fi, gi as pi, gn as mi, gr as hi, gt as gi, hi as _i, hn as ea, ii as ta, in as na, ir as ra, j as N, jn as ia, jr as aa, kn as oa, kr as sa, kt as ca, li as la, ln as ua, lr as da, mi as fa, mn as pa, mr as ma, ni as ha, nn as ga, nr as _a, oi as eo, on as to, or as no, pn as ro, pr as io, qn as ao, qr as oo, qt as so, ri as co, rn as lo, rr as uo, si as fo, sn as po, sr as mo, ta as P, ti as ho, tn as go, tr as _o, tt as es, ui as ts, un as ns, ur as rs, vi as is, vn as as, vr as os, wi as ss, wn as cs, xi as ls, xn as us, xr as ds, yi as fs, yn as ps, yr as ms, zi as hs, zn as gs, zr as _s, zt as ec } from "./dist-Di5OaxMT.js";
import { $ as tc, A as nc, C as rc, Ct as F, D as ic, Dt as ac, E as oc, Et as I, F as sc, G as cc, I as lc, K as uc, L as dc, M as fc, N as pc, O as mc, Ot as hc, P as gc, Q as _c, R as el, S as tl, T as nl, Tt as rl, Y as il, Z as al, _t as ol, a as sl, b as cl, gt as ll, ht as ul, i as dl, it as fl, j as pl, k as ml, kt as hl, mt as gl, pt as _l, q as eu, r as tu, ut as nu, vt as ru, w as iu, wt as au, x as ou, y as su } from "./backend_util-wAk0jKKw.js";
import { i as cu, n as lu, r as L, t as R } from "./Reshape-DrnevA3L.js";
import { St as uu, bt as du, t as fu } from "./shared-DxiFmL-E.js";
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/base.js
o() && es("webgpu", async () => {
	let e = { powerPreference: j().get("WEBGPU_USE_LOW_POWER_GPU") ? "low-power" : "high-performance" }, t = await navigator.gpu.requestAdapter(e), n = {}, r = [];
	t.features.has("timestamp-query") && r.push("timestamp-query"), t.features.has("bgra8unorm-storage") && r.push(["bgra8unorm-storage"]), t.features.has("subgroups") && r.push("subgroups"), n.requiredFeatures = r;
	let i = t.limits;
	n.requiredLimits = {
		maxComputeWorkgroupStorageSize: i.maxComputeWorkgroupStorageSize,
		maxComputeWorkgroupsPerDimension: i.maxComputeWorkgroupsPerDimension,
		maxStorageBufferBindingSize: i.maxStorageBufferBindingSize,
		maxBufferSize: i.maxBufferSize,
		maxComputeWorkgroupSizeX: i.maxComputeWorkgroupSizeX,
		maxComputeInvocationsPerWorkgroup: i.maxComputeInvocationsPerWorkgroup
	};
	let a = await t.requestDevice(n), o = "info" in t ? t.info : "requestAdapterInfo" in t ? await t.requestAdapterInfo() : void 0;
	return new p(a, o);
}, 3);
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/unary_op_util.js
var z;
{
	let e = z ||= {};
	e[e.ABS = 0] = "ABS", e[e.ACOS = 1] = "ACOS", e[e.ACOSH = 2] = "ACOSH", e[e.ASIN = 3] = "ASIN", e[e.ASINH = 4] = "ASINH", e[e.ATAN = 5] = "ATAN", e[e.ATANH = 6] = "ATANH", e[e.CEIL = 7] = "CEIL", e[e.COS = 8] = "COS", e[e.COSH = 9] = "COSH", e[e.ELU = 10] = "ELU", e[e.ERF = 11] = "ERF", e[e.EXP = 12] = "EXP", e[e.EXPM1 = 13] = "EXPM1", e[e.FLOOR = 14] = "FLOOR", e[e.IS_FINITE = 15] = "IS_FINITE", e[e.IS_INF = 16] = "IS_INF", e[e.IS_NAN = 17] = "IS_NAN", e[e.LINEAR = 18] = "LINEAR", e[e.LOG = 19] = "LOG", e[e.LOG1P = 20] = "LOG1P", e[e.LOGICAL_NOT = 21] = "LOGICAL_NOT", e[e.NEG = 22] = "NEG", e[e.RELU = 23] = "RELU", e[e.RELU6 = 24] = "RELU6", e[e.LEAKYRELU = 25] = "LEAKYRELU", e[e.RECIPROCAL = 26] = "RECIPROCAL", e[e.ROUND = 27] = "ROUND", e[e.RSQRT = 28] = "RSQRT", e[e.SELU = 29] = "SELU", e[e.SIGMOID = 30] = "SIGMOID", e[e.SIGN = 31] = "SIGN", e[e.SIN = 32] = "SIN", e[e.SINH = 33] = "SINH", e[e.SOFTPLUS = 34] = "SOFTPLUS", e[e.SQRT = 35] = "SQRT", e[e.SQUARE = 36] = "SQUARE", e[e.STEP = 37] = "STEP", e[e.TAN = 38] = "TAN", e[e.TANH = 39] = "TANH", e[e.TO_INT = 40] = "TO_INT";
}
var pu = "return abs(a);", mu = "\n  if (abs(a) > 1.) {\n    return uniforms.NAN;\n  }\n  return acos(a);\n", hu = "\n  if (a < 1.) {\n    return uniforms.NAN;\n  }\n  return acosh(a);\n", gu = "\n  if (abs(a) > 1.) {\n    return uniforms.NAN;\n  }\n  return asin(a);\n", _u = "return asinh(a);", ed = "\n  if (isnan(a)) {\n    return uniforms.NAN;\n  }\n  return atan(a);\n", td = "\n  if (abs(a) > 1.) {\n    return uniforms.NAN;\n  }\n  if (a == 1.) {\n    return uniforms.INFINITY;\n  }\n  if (a == -1.) {\n    return -uniforms.INFINITY;\n  }\n  return atanh(a);\n", nd = "return ceil(a);", rd = "return cos(a);", id = "\n  let e2x = exp(-a);\n  return (e2x + 1.0 / e2x) / 2.0;\n", ad = "return exp(a) - 1.0;", od = "if (a >= 0.0) { return a; }  return (exp(a) - 1.0);", sd = "\n  var resFloat = exp(a) - vec4<f32>(1.0);\n  if (a.r >= 0.0) {\n    resFloat.r = a.r;\n  }\n  if (a.g >= 0.0) {\n    resFloat.g = a.g;\n  }\n  if (a.b >= 0.0) {\n    resFloat.b = a.b;\n  }\n  if (a.a >= 0.0) {\n    resFloat.a = a.a;\n  }\n  return resFloat;\n", cd = `
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  let p = ${nc};
  let a1 = ${nl};
  let a2 = ${oc};
  let a3 = ${ic};
  let a4 = ${mc};
  let a5 = ${ml};

  let sign = sign(a);
  let absA = abs(a);
  let t = 1.0 / (1.0 + p * absA);
  return sign * (1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * exp(-absA * absA));
`, ld = "return exp(a);", ud = "return floor(a);", dd = "return f32(!isnan(a) && !isinf(a));", fd = "return f32(isinf(a));", pd = "return f32(isnan(a));", md = "return a;", hd = "if (a < 0.0) { return uniforms.NAN; }\n  return log(a);", gd = "\n  if (isnan(a)) { return a; }\n  return log(1.0 + a);\n", _d = "return f32(!(a >= 1.0));", ef = "return -a;", tf = "if (a < 0.0) { return uniforms.alpha * a; } return a;", nf = "\n  let aLessThanZero = vec4<f32>(a < vec4<f32>(0.0));\n  return (aLessThanZero * (uniforms.alpha * a)) + ((vec4<f32>(1.0) - aLessThanZero) * a);\n", rf = "return 1.0 / a;", af = "return select(a, 0.0, a < 0.0);", of = "return clamp(a, 0.0, 6.0);", sf = "return clamp(a, vec4<f32>(0.0, 0.0, 0.0, 0.0), vec4<f32>(6.0, 6.0, 6.0, 6.0));", cf = "\n  return select(a, vec4<f32>(0.0), a < vec4<f32>(0.0));\n", lf = "return round(a);", uf = "return inverseSqrt(a);", df = `
  if (a >= 0.0) {
    return ${pl} * a;
  } else {
    return ${fc} * (exp(a) - 1.0);
  }
`, ff = "return 1.0 / (1.0 + exp(-1.0 * a));", pf = "return sign(a);", mf = "return sin(a);", hf = "\n  let e2x = exp(a);\n  return (e2x - 1.0 / e2x) / 2.0;\n", gf = "\n  let epsilon = 1.1920928955078125e-7;\n  let threshold = log(epsilon) + 2.0;\n\n  let too_large = a > -threshold;\n  let too_small = a < threshold;\n  let exp_a = exp(a);\n\n  if (too_large) {\n    return a;\n  } else if (too_small) {\n    return exp_a;\n  } else {\n    return log(exp_a + 1.0);\n  }\n", _f = "return sqrt(a);", ep = "return a * a;", tp = "\n  if (isnan(a)) {\n    return a;\n  }\n\n  return select(uniforms.stepAlpha, 1.0, a > 0.0);\n", np = "return tan(a);", rp = "\n  let e2x = exp(-2.0 * abs(a));\n  return sign(a) * (1.0 - e2x) / (1.0 + e2x);\n", ip = "return f32(i32((a)));";
function B(e, t) {
	switch (e) {
		case z.ABS: return pu;
		case z.ACOS: return mu;
		case z.ACOSH: return hu;
		case z.ASIN: return gu;
		case z.ASINH: return _u;
		case z.ATAN: return ed;
		case z.ATANH: return td;
		case z.COS: return rd;
		case z.COSH: return id;
		case z.CEIL: return nd;
		case z.ELU: return t ? sd : od;
		case z.ERF: return cd;
		case z.EXP: return ld;
		case z.EXPM1: return ad;
		case z.FLOOR: return ud;
		case z.IS_FINITE: return dd;
		case z.IS_INF: return fd;
		case z.IS_NAN: return pd;
		case z.LINEAR: return md;
		case z.LOG: return hd;
		case z.LOG1P: return gd;
		case z.LOGICAL_NOT: return _d;
		case z.NEG: return ef;
		case z.LEAKYRELU: return t ? nf : tf;
		case z.RECIPROCAL: return rf;
		case z.RELU: return t ? cf : af;
		case z.RELU6: return t ? sf : of;
		case z.ROUND: return lf;
		case z.RSQRT: return uf;
		case z.SELU: return df;
		case z.SIGMOID: return ff;
		case z.SIGN: return pf;
		case z.SIN: return mf;
		case z.SINH: return hf;
		case z.SOFTPLUS: return gf;
		case z.SQRT: return _f;
		case z.SQUARE: return ep;
		case z.STEP: return tp;
		case z.TAN: return np;
		case z.TANH: return rp;
		case z.TO_INT: return ip;
		default: throw Error(`BinaryType ${e} is not implemented!`);
	}
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/activation_util.js
function V(e, t = !1, n = !1, r = 3) {
	if (e === null) return "";
	let i = "";
	if (e === "linear") i = B(z.LINEAR);
	else if (e === "relu") i = B(z.RELU, n);
	else if (e === "elu") i = B(z.ELU, n);
	else if (e === "relu6") i = B(z.RELU6, n);
	else if (e === "prelu") i = cu(L.PRELU, n);
	else if (e === "sigmoid") i = B(z.SIGMOID, n);
	else if (e === "leakyrelu") i = B(z.LEAKYRELU, n);
	else throw Error(`Activation ${e} has not been implemented for the WebGPU backend.`);
	let a = h(n ? 4 : 1);
	return t ? `
      fn activation(a : ${a}, coords : vec${r}<i32>) -> ${a} {
        let b = getPreluActivationWeightsByOutputCoords(coords);
        ${i}
      }` : `
      fn activation(a : ${a}, coords : vec${r}<i32>) -> ${a} {
        ${i}
      }`;
}
function H(e, t) {
	return `
      ${e ? "value = value + getBiasByOutputCoords(coords);" : ""}
      ${t ? "value = activation(value, coords);" : ""}
      `;
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/matmul_packed_webgpu.js
function ap(e, t, n = !1, r = !1, i = !1, a = 1) {
	E(e && a === 1 || !e, () => `transposeA ${e} is not compatible with component size ${a}`);
	let o = `
      ${e ? "value = getA(batch, col, row);" : "value = getA(batch, row, col);"}

    `, s = t ? "value = getB(batch, col, row);" : "value = getB(batch, row, col);";
	return `
  fn mm_readA(batch: i32, row: i32, col: i32) -> ${h(a)} {
    var value = ${h(a)}(0.0);
    ${n && i ? o : `
    ${e ? "if(row < uniforms.dimAOuter && col < uniforms.dimInner)" : "if(row < uniforms.aShape[1] && col < uniforms.aShape[2])"}
    {
      ${o}
    }
    `}
    return value;
  }

  fn mm_readB(batch: i32, row: i32, col: i32) -> ${h(a)} {
    var value = ${h(a)}(0.0);
    ${s}
    return value;
  }
  `;
}
function op(e, t, n, r, i = !1, a = !1, o = !1, s = 1) {
	return `
  ${ap(n, r, i, a, o, s)}
  fn mm_write(batch: i32, row: i32, col: i32, valueIn: ${h(s)}) {
    ${i && a ? "" : "if (row < uniforms.dimAOuter && col < uniforms.dimBOuter)"}
    {
      var value = valueIn;
      let coords = vec3<i32>(batch, row, col);
      ${H(e, t)}
      setOutputAtCoords(coords[0], coords[1], coords[2], value);
    }
  }
  `;
}
var sp = (e, t) => e ? `
        mm_Asub[inputRow][inputCol] = mm_readA(batchA,
          kStart + inputRow,
          globalRowStart + inputCol * ${t});
        ` : `
        mm_Asub[inputRow][inputCol] = mm_readA(batchA,
          globalRow + innerRow,
          kStart + inputCol * ${t});
        `, cp = (e, t, n, r) => {
	if (e) return `
      for (var k = 0; k < ${r}; k++) {
        let BCached0 = mm_Bsub[k][tileCol];
        let ACached0 = mm_Asub[k][localRow];
        for (var i = 0; i < ${n}; i++) {
          acc[i] = fma(BCached0, vec4<f32>(ACached0[i]), acc[i]);
        }
      }`;
	{
		let e = "", i = "";
		for (let n = 0; n < t; n++) e += `let BCached${n} = mm_Bsub[k * ${t} + ${n}][tileCol];`, i += `acc[i] = fma(BCached${n}, vec4<f32>(ACached[${n}]), acc[i]);`;
		return `
      for (var k = 0; k < ${r / t}; k++) {
        ${e}
        for (var i = 0; i < ${n}; i++) {
          let ACached = mm_Asub[tileRow + i][k];
          ${i}
        }
      }`;
	}
};
function lp(e, t, n = !1, r = 32, a = !1, o = 32, s = !1) {
	let c = t[1] * e[1], l = t[0] * e[0], u = n ? c : r, d = n ? r : c, f = u / t[0], p = r / t[1], m = e[1], h = e[0];
	return E((n && f === 4 && e[1] === 4 || !n && (f === 3 || f === 4)) && u % t[0] === 0 && r % t[1] === 0 && e[0] === 4, () => `If transposeA ${n} is true, innerElementSize ${f} and workPerThread[1] ${e[1]} must be 4.
          Otherwise, innerElementSize ${f} must be 3 or 4.
      tileAWidth ${u} must be divisible by workgroupSize[0]${t[0]}. tileInner ${r} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`), `
  var<workgroup> mm_Asub : array<array<vec${f}<f32>, ${u / f}>, ${d}>;
  var<workgroup> mm_Bsub : array<array<vec4<f32>, ${l / e[0]}>, ${r}>;

  ${i()} {
    let localRow = i32(localId.y);
    let tileRow = localRow * ${m};
    let tileCol = i32(localId.x);

    let globalRow = i32(globalId.y) * ${m};
    let globalCol = i32(globalId.x) * ${h};
    let batch = ${a ? "0" : "i32(globalId.z)"};
    let batchA = ${a || !s ? "batch" : "batch % uniforms.aShape[0]"};
    let batchB = ${a || !s ? "batch" : "batch % uniforms.bShape[0]"};
    let globalRowStart = i32(workgroupId.y) * ${c};

    let numTiles = ${a ? `${Math.ceil(o / r)}` : `(uniforms.dimInner - 1) / ${r} + 1`};
    var kStart = ${a ? `i32(globalId.z) * ${o}` : "0"};

    var acc: array<vec4<f32>, ${m}>;

    // Loop over shared dimension.
    let tileRowB = localRow * ${p};
    for (var t = 0; t < numTiles; t++) {
        // Load one tile of A into local memory.
        for (var innerRow = 0; innerRow < ${m}; innerRow++) {
            let inputRow = tileRow + innerRow;
            let inputCol = tileCol;
            ${sp(n, f)}
        }

        // Load one tile of B into local memory.
        for (var innerRow = 0; innerRow < ${p}; innerRow++) {
            let inputRow = tileRowB + innerRow;
            let inputCol = tileCol;
            mm_Bsub[inputRow][inputCol] = mm_readB(batchB, kStart + inputRow, globalCol);
        }
        kStart = kStart + ${r};
        workgroupBarrier();

        // Compute acc values for a single thread.
        ${cp(n, f, m, r)}
        workgroupBarrier();
    }

    for (var innerRow = 0; innerRow < ${m}; innerRow++) {
        mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
    }
  }`;
}
var up = (e) => e ? "\n        mm_Asub[inputRow][inputCol] = mm_readA(batchA,\n          kStart + inputRow,\n          globalRowStart + inputCol);\n        " : "\n        mm_Asub[inputRow][inputCol] = mm_readA(batchA,\n          globalRowStart + inputRow,\n          kStart + inputCol);\n        ", dp = (e) => e ? "let ACached = mm_Asub[k][tileRow + innerRow];" : "let ACached = mm_Asub[tileRow + innerRow][k];";
function fp(e, t, n = !1, r = 32, a = !1, o = 32, s = !1, c = !1) {
	let l = e[1] * t[1], u = e[0] * t[0], d = n ? l : r, f = n ? r : l;
	E(f % t[1] === 0 && d % t[0] === 0 && r % t[1] === 0, () => `tileAHight ${f} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${d} must be divisible by workgroupSize[0]${t[0]}, tileInner ${r} must be divisible by workgroupSize[1]${t[1]}`);
	let p = f / t[1], m = d / t[0], h = r / t[1], g = e[1], _ = e[0], v = s ? `
      let localRow = i32(localId.y);
      let localCol = i32(localId.x);
      let globalRowStart = i32(workgroupId.y) * ${l};
      let globalColStart = i32(workgroupId.x) * ${u};

      // Loop over shared dimension.
      for (var t = 0; t < numTiles; t++) {
        // Load one tile of A into local memory.
        for (var inputRow = localRow; inputRow < ${f}; inputRow = inputRow + ${t[1]}) {
          for (var inputCol = localCol; inputCol < ${d}; inputCol = inputCol + ${t[0]}) {
            ${up(n)}
          }
        }
        // Load one tile of B into local memory.
        for (var inputRow = localRow; inputRow < ${r}; inputRow = inputRow + ${t[1]}) {
              for (var inputCol = localCol; inputCol < ${u}; inputCol = inputCol + ${t[0]}) {
            mm_Bsub[inputRow][inputCol] = mm_readB(batchB,
              kStart + inputRow,
              globalColStart + inputCol);
          }
        }
        kStart = kStart + ${r};
        workgroupBarrier();

        // Compute acc values for a single thread.
        var BCached : array<f32, ${_}>;
        for (var k = 0; k < ${r}; k++) {
          for (var inner = 0; inner < ${_}; inner++) {
            BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
          }
          for (var innerRow = 0; innerRow < ${g}; innerRow++) {
            let ACached = ${n ? `mm_Asub[k][localRow + innerRow * ${t[1]}];` : `mm_Asub[localRow + innerRow * ${t[1]}][k];`}
            for (var innerCol = 0; innerCol < ${_}; innerCol++) {
              acc[innerRow][innerCol] =
                  fma(ACached, BCached[innerCol], acc[innerRow][innerCol]);
            }
          }
        }
        workgroupBarrier();
      }
      for (var innerRow = 0; innerRow < ${g}; innerRow++) {
        let gRow = globalRowStart + localRow + innerRow * ${t[1]};
        for (var innerCol = 0; innerCol < ${_}; innerCol++) {
          let gCol = globalColStart + localCol + innerCol * ${t[0]};
          mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
        }
      }
      ` : `
  let tileRow = i32(localId.y) * ${g};
  let tileCol = i32(localId.x) * ${_};

  let globalRow = i32(globalId.y) * ${g};
  let globalCol = i32(globalId.x) * ${_};
  let globalRowStart = i32(workgroupId.y) * ${l};

  let tileRowA = i32(localId.y) * ${p};
  let tileColA = i32(localId.x) * ${m};
  let tileRowB = i32(localId.y) * ${h};
  // Loop over shared dimension.
  for (var t = 0; t < numTiles; t++) {
    // Load one tile of A into local memory.
    for (var innerRow = 0; innerRow < ${p}; innerRow++) {
      for (var innerCol = 0; innerCol < ${m}; innerCol++) {
        let inputRow = tileRowA + innerRow;
        let inputCol = tileColA + innerCol;
        ${up(n)}
      }
    }

    // Load one tile of B into local memory.
    for (var innerRow = 0; innerRow < ${h}; innerRow++) {
      for (var innerCol = 0; innerCol < ${_}; innerCol++) {
        let inputRow = tileRowB + innerRow;
        let inputCol = tileCol + innerCol;
        mm_Bsub[inputRow][inputCol] = mm_readB(batchB,
          kStart + inputRow,
          globalCol + innerCol);
      }
    }
    kStart = kStart + ${r};
    workgroupBarrier();

    // Compute acc values for a single thread.
    var BCached : array<f32, ${_}>;
    for (var k = 0; k < ${r}; k++) {
      for (var inner = 0; inner < ${_}; inner++) {
        BCached[inner] = mm_Bsub[k][tileCol + inner];
      }

      for (var innerRow = 0; innerRow < ${g}; innerRow++) {
        ${dp(n)}
        for (var innerCol = 0; innerCol < ${_}; innerCol++) {
          acc[innerRow][innerCol] =
              fma(ACached, BCached[innerCol], acc[innerRow][innerCol]);
        }
      }
    }

    workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < ${g}; innerRow++) {
    for (var innerCol = 0; innerCol < ${_}; innerCol++) {
      mm_write(batch, globalRow + innerRow, globalCol + innerCol,
          acc[innerRow][innerCol]);
    }
  }
  `;
	return `
    var<workgroup> mm_Asub : array<array<f32, ${d}>, ${f}>;
    var<workgroup> mm_Bsub : array<array<f32, ${u}>, ${r}>;

    ${i()} {
      let batch = ${a ? "0" : "i32(globalId.z)"};
      let batchA = ${a || !c ? "batch" : "batch % uniforms.aShape[0]"};
      let batchB = ${a || !c ? "batch" : "batch % uniforms.bShape[0]"};
      let numTiles = ${a ? `${Math.ceil(o / r)}` : `(uniforms.dimInner - 1) / ${r} + 1`};
      var kStart = ${a ? `i32(globalId.z) * ${o}` : "0"};

      var acc : array<array<f32, ${_}>, ${g}>;

      // Without this initialization strange values show up in acc.
      for (var innerRow = 0; innerRow < ${g}; innerRow++) {
        for (var innerCol = 0; innerCol < ${_}; innerCol++) {
          acc[innerRow][innerCol] = 0.0;
        }
      }
      ${v}
    }
  `;
}
var pp = (e) => e ? "\n      mm_readA(batchA, colA, globalRow),\n      mm_readA(batchA, colA + 1, globalRow),\n      mm_readA(batchA, colA + 2, globalRow),\n      mm_readA(batchA, colA + 3, globalRow)\n  " : "\n      mm_readA(batchA, globalRow, colA),\n      mm_readA(batchA, globalRow, colA + 1),\n      mm_readA(batchA, globalRow, colA + 2),\n      mm_readA(batchA, globalRow, colA + 3)\n  ";
function mp(e, t = !1) {
	E(e[1] === 1 && e[2] === 1, () => `A linear work group size is required. But got ${e}.`);
	let n = e[0] * 4;
	return `
    var<workgroup> mm_Asub : array<vec4<f32>, ${e[0]}>;

    ${i()} {
      let tileCol = i32(localId.x);
      let globalCol = i32(globalId.x);
      let globalRow = i32(globalId.y);

      let numTiles = (uniforms.dimInner - 1) / ${n} + 1;
      let batch = i32(globalId.z);
      let batchA = batch % uniforms.aShape[0];
      let batchB = batch % uniforms.bShape[0];
      // Without this initialization strange values show up in acc.
      var acc = 0.0;

      // Loop over shared dimension.
      for (var t = 0; t < numTiles; t++) {
        // Load one tile of A into local memory.
        let colA = t * ${n} + tileCol * 4;
        mm_Asub[tileCol] = vec4<f32>(${pp(t)});
        workgroupBarrier();

        // Compute acc values for a single thread.
        for (var k = 0; k < ${n / 4}; k++) {
          let rowB = t * ${n} + k * 4;
          let BCached = vec4<f32>(mm_readB(batchB, rowB, globalCol),
                              mm_readB(batchB, rowB + 1, globalCol),
                              mm_readB(batchB, rowB + 2, globalCol),
                              mm_readB(batchB, rowB + 3, globalCol));

          let ACached = mm_Asub[k];
          acc = acc + dot(ACached, BCached);
        }

        workgroupBarrier();
      }

      mm_write(batch, globalRow, globalCol, acc);
    }
  `;
}
var hp = class {
	constructor(e, t, n = !1, r = !1, i = null, o = null, s = null, c = !1) {
		this.variableNames = ["A", "B"], this.uniforms = "dimAOuter : i32, dimBOuter : i32, dimInner : i32,", this.outputShape = t, this.dispatchLayout = {
			x: [2],
			y: [1],
			z: [0]
		};
		let u = n ? e[1] : e[2];
		if (this.isVec4 = (u % 4 == 0 && !n || t[1] % 4 == 0 && n) && t[2] % 4 == 0 && !r, this.outputComponent = this.isVec4 ? 4 : 1, this.isVectorA = t[1] === 1 && !n, !this.isVec4 && this.isVectorA) this.elementsPerThread = [
			1,
			1,
			1
		], this.workgroupSize = [
			32,
			1,
			1
		];
		else {
			let e = l(t[1], u, t[2], n);
			this.workgroupSize = e.workgroupSize, this.elementsPerThread = e.elementsPerThread;
		}
		this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, this.elementsPerThread);
		let d = i != null, f = s != null;
		d && this.variableNames.push("bias"), f && this.variableNames.push("preluActivationWeights"), this.sequentialAccessByThreads = c, this.transposeA = n, this.transposeB = r, this.addBias = d, this.activation = o, this.hasPreluActivationWeights = f, [this.fitAOuter, this.fitBOuter, this.fitInner] = this.getShapeFit(t[1], t[2], u), this.shaderKey = `matMulPacked_${this.elementsPerThread}_${n}_${r}_${this.activation}_${this.fitAOuter}_${this.fitBOuter}_${this.fitInner}_${this.isVec4}_${this.isVectorA}_${this.sequentialAccessByThreads}`;
	}
	getShapeFit(e, t, n) {
		let r = this.workgroupSize[1] * this.elementsPerThread[1], i = this.workgroupSize[0] * this.elementsPerThread[0];
		return this.tileInner = !this.isVec4 && this.isVectorA ? this.workgroupSize[0] * 4 : i, [
			e % r === 0,
			t % i === 0,
			n % this.tileInner === 0
		];
	}
	getUserCode() {
		return `
      ${V(this.activation, this.hasPreluActivationWeights, this.isVec4)}
      ${op(this.addBias, this.activation, !1, this.transposeB, this.fitAOuter, this.fitBOuter, this.fitInner, this.isVec4 ? 4 : 1)}
      ${this.isVec4 ? lp(this.elementsPerThread, this.workgroupSize, this.transposeA, this.tileInner, !1, null, !0) : this.isVectorA ? mp(this.workgroupSize, this.transposeA) : fp(this.elementsPerThread, this.workgroupSize, this.transposeA, this.tileInner, !1, null, this.sequentialAccessByThreads, !0)}
    `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/matmul_reduce_webgpu.js
function gp(e) {
	return `
    var<workgroup> sumValues : array<f32, ${e}>;
    ${i()} {
      let coords = getOutputCoords();
      let batch = coords[0];
      let batchA = batch % uniforms.aShape[0];
      let batchB = batch % uniforms.bShape[0];
      let row = coords[1];
      let col = coords[2];
      var sum = 0.0;
      let Length = uniforms.dimInner;
      for (var k = i32(localId.x); k < Length; k = k + ${e}) {
        let dataA = mm_readA(batchA, row, k);
        let dataB = mm_readB(batchB, k, col);
        sum = sum + dataA * dataB;
      }
      sumValues[localId.x] = sum;
      workgroupBarrier();

      for(var currentSize = ${e / 2}u; currentSize > 1u;
          currentSize = currentSize / 2u) {
        if (localId.x < currentSize)
        {
          sumValues[localId.x] = sumValues[localId.x] + sumValues[localId.x + currentSize];
        }
        workgroupBarrier();
      }

      if (localId.x == 0u) {
        sum = sumValues[0] + sumValues[1];
        mm_write(batch, row, col, sum);
      }
    }
  `;
}
var _p = class {
	constructor(e, t = !1, n = !1, r = null, i = null, o = null) {
		this.variableNames = ["A", "B"], this.uniforms = "dimAOuter : i32, dimBOuter : i32, dimInner : i32,", this.workgroupSize = [
			256,
			1,
			1
		], this.outputShape = e, this.dispatchLayout = {
			x: [],
			y: [1, 2],
			z: [0]
		}, this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize);
		let s = r != null, c = o != null;
		s && this.variableNames.push("bias"), c && this.variableNames.push("preluActivationWeights"), this.transposeA = t, this.transposeB = n, this.addBias = s, this.activation = i, this.hasPreluActivationWeights = c, this.shaderKey = `matMulReduce_${this.activation}_${t}_${n}`;
	}
	getUserCode() {
		return `
      ${V(this.activation, this.hasPreluActivationWeights)}
      ${op(this.addBias, this.activation, this.transposeA, this.transposeB)}
      ${gp(this.workgroupSize[0])}
    `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/matmul_small_output_size_webgpu.js
function em(e) {
	let t = e[1], n = e[0], r = t > n ? t : n;
	return `
  var<workgroup> mm_Asub : array<array<f32, ${r}>, ${t}>;
  var<workgroup> mm_Bsub : array<array<f32, ${n}>, ${r}>;

  // If the output size is small for matrix multiplication, avoid to use vec4
  // and handle some elements per thread to optimally utilize the ALU.
  // Read data from global memory to registers firstly, then store them into
  // shared memory, so it is instruction-Level parallelism for arithmetic
  // operations and others handle IO operations between barrier api, makes ALU
  // and load/store units work simultaneously, could improves the performance.
  ${i()} {
    let tileRow = i32(localId.y);
    let tileCol = i32(localId.x);
    let globalRow = i32(globalId.y);
    let globalCol = i32(globalId.x);
    let batch = i32(globalId.z);
    let batchA = batch % uniforms.aShape[0];
    let batchB = batch % uniforms.bShape[0];

    // uniforms.dimInner should be greater than 0.
    let numTiles = (uniforms.dimInner - 1) / ${r} + 1;
    var acc = 0.0;

    var globalColA = tileCol;
    var globalRowB = 0;
    var regA = mm_readA(batchA, globalRow, globalColA);
    var regB0 = mm_readB(batchB, globalRowB + 2 * tileRow, globalCol);
    var regB1 = mm_readB(batchB, globalRowB + 2 * tileRow + 1, globalCol);
    globalColA = globalColA + ${r};
    globalRowB = globalRowB + ${r};

    for (var t = 0; t < numTiles; t = t + 1) {
      mm_Asub[tileRow][tileCol] = regA;
      mm_Bsub[2 * tileRow][tileCol] = regB0;
      mm_Bsub[2 * tileRow + 1][tileCol] = regB1;

      workgroupBarrier();

      regA = mm_readA(batchA, globalRow, globalColA);
      regB0 = mm_readB(batchB, globalRowB + 2 * tileRow, globalCol);
      regB1 = mm_readB(batchB, globalRowB + 2 * tileRow + 1, globalCol);
      globalColA = globalColA + ${r};
      globalRowB = globalRowB + ${r};

      for (var k = 0; k < ${r}; k = k + 1) {
        acc = acc + mm_Asub[tileRow][k] * mm_Bsub[k][tileCol];
      }
      workgroupBarrier();
    }

    mm_write(batch, globalRow, globalCol, acc);
  }
  `;
}
var tm = class {
	constructor(e, t, n, r = !1, i = !1, a = null, o = null, s = null) {
		this.variableNames = ["A", "B"], this.uniforms = "dimAOuter : i32, dimBOuter : i32, dimInner : i32,", this.workgroupSize = [
			16,
			8,
			1
		], this.outputShape = n, this.dispatchLayout = {
			x: [2],
			y: [1],
			z: [0]
		}, this.dispatch = [
			Math.ceil(n[2] / this.workgroupSize[0]),
			Math.ceil(n[1] / this.workgroupSize[1]),
			n[0]
		];
		let c = a != null;
		c && this.variableNames.push("bias");
		let l = s != null;
		l && this.variableNames.push("preluActivationWeights"), this.transposeA = r, this.transposeB = i, this.addBias = c, this.activation = o, this.hasPreluActivationWeights = l, this.shaderKey = `matMulSmallOutputSize_${this.activation}_${r}_${i}`;
	}
	getUserCode() {
		return `
      ${V(this.activation, this.hasPreluActivationWeights)}
      ${op(this.addBias, this.activation, this.transposeA, this.transposeB)}
      ${em(this.workgroupSize)}
    `;
	}
}, nm = class {
	constructor(e, t, n = !1, r = !1) {
		this.variableNames = ["A", "B"], this.uniforms = "dimAOuter : i32, dimBOuter : i32, dimInner : i32,", this.workgroupSize = [
			8,
			8,
			1
		], this.atomic = !0, this.splitedDimInner = 128, E(e[0] === 1, () => "MatMulSplitKProgram only supports batch = 1."), this.outputShape = e, this.dispatchLayout = {
			x: [2],
			y: [1],
			z: [0, 3]
		};
		let i = (n && this.outputShape[1] % 4 == 0 || !n && t % 4 == 0) && this.outputShape[2] % 4 == 0;
		this.elementsPerThread = [
			4,
			4,
			this.splitedDimInner
		], this.outputComponent = i ? 4 : 1, i || (this.outputShape[1] < 16 && (this.elementsPerThread[1] = 1), this.outputShape[2] < 16 && (this.elementsPerThread[0] = 1)), this.dispatch = a(this.dispatchLayout, [
			this.outputShape[0],
			this.outputShape[1],
			this.outputShape[2],
			t
		], this.workgroupSize, this.elementsPerThread), this.transposeA = n, this.transposeB = r, this.shaderKey = `matMulSplitK_${n}_${r}_${this.elementsPerThread}_${this.outputComponent}`;
	}
	getUserCode() {
		let e = this.outputComponent;
		return `
      ${ap(!1, this.transposeB, !1, !1, !1, e)}
      fn mm_write(batch: i32, row : i32, col : i32, value : ${h(e)}) {
        if (row < uniforms.dimAOuter && col < uniforms.dimBOuter) {
          let coords = vec3<i32>(batch, row, col);
          let flatIndex = getOutputIndexFromCoords(coords);
          // The problem is that we should initialize output to zero before using.
          // Otherwise, the original value will be added to the result.
          for (var i = 0; i < ${e}; i = i + 1) {
            ${g("&result[flatIndex + i]", `${e > 1 ? "value[i]" : "value"}`, "float32")}
          }
        }
      }
      ${e === 4 ? lp(this.elementsPerThread, this.workgroupSize, this.transposeA, 32, !0, this.splitedDimInner) : fp(this.elementsPerThread, this.workgroupSize, this.transposeA, 32, !0, this.splitedDimInner)}
    `;
	}
}, rm = class {
	constructor(e, n = null, r = null, i = null) {
		this.uniforms = "", this.variableNames = ["x"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.addBias = n != null, this.hasPreluActivationWeights = i != null, this.activation = r, this.addBias && this.variableNames.push("bias"), this.hasPreluActivationWeights && this.variableNames.push("preluActivationWeights"), this.shaderKey = `biasActivation_${r}`;
	}
	getUserCode() {
		return `
    ${V(this.activation, this.hasPreluActivationWeights)}
    ${i("index")} {
      if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        var value = getXByOutputIndex(index);
        ${H(this.addBias, this.activation)}
        setOutputAtIndex(index, value);
      }
    }
    `;
	}
}, im = class {
	constructor(e) {
		this.variableNames = [], this.outputShape = [], this.uniforms = "value : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "fill";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if (index < uniforms.size) {
        setOutputAtIndex(index, uniforms.value);
      }
    }
  `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Fill.js
function U(e) {
	let { backend: t, attrs: n } = e, { shape: r, value: i } = n, { dtype: a } = n;
	if ((a ||= hs(i)) === "string") {
		let e = A(a, P(r));
		return e.fill(i), t.makeTensorInfo(r, a, e);
	}
	{
		let e = new im(r), n = [{
			type: "float32",
			data: [i]
		}];
		return t.runWebGPUProgram(e, [], a, n);
	}
}
var am = {
	kernelName: oa,
	backendName: "webgpu",
	kernelFunc: U
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/BatchMatMul_impl.js
function om({ a: e, b: t, transposeA: n, transposeB: r, backend: i, bias: a = null, preluActivationWeights: o = null, leakyreluAlpha: s = 0, activation: l = null }) {
	let u = e.shape.length, d = t.shape.length, f = n ? e.shape[u - 2] : e.shape[u - 1], p = r ? t.shape[d - 1] : t.shape[d - 2], m = n ? e.shape[u - 1] : e.shape[u - 2], h = r ? t.shape[d - 2] : t.shape[d - 1], g = e.shape.slice(0, -2), _ = t.shape.slice(0, -2), v = P(g), y = P(_), b = N(e.shape.slice(0, -2), t.shape.slice(0, -2)).concat([m, h]);
	E(f === p, () => `Error in matMul: inner shapes (${f}) and (${p}) of Tensors with shapes ${e.shape} and ${t.shape} and transposeA=${n} and transposeB=${r} must match.`);
	let x = n ? [
		v,
		f,
		m
	] : [
		v,
		m,
		f
	], S = r ? [
		y,
		h,
		p
	] : [
		y,
		p,
		h
	], ee = R({
		inputs: { x: e },
		backend: i,
		attrs: { shape: x }
	}), C = R({
		inputs: { x: t },
		backend: i,
		attrs: { shape: S }
	}), w = [ee, C], T = Math.max(v, y), D = [ee, C], te = [
		{
			type: "int32",
			data: [m]
		},
		{
			type: "int32",
			data: [h]
		},
		{
			type: "int32",
			data: [f]
		}
	], O, k, A = [
		T,
		m,
		h
	], ne = j().get("WEBGPU_MATMUL_PROGRAM_TYPE");
	if (ne < 0) {
		let e = j().getNumber("WEBGPU_THRESHOLD_TO_INCREASE_WORKGROUPS_FOR_MATMUL"), t = e > 0 ? e : i.thresholdToIncreaseWorkgroups, n = T * Math.ceil(m / 32) * Math.ceil(h / 32);
		ne = n <= t || m <= 8 && n <= t * 2 ? T * m * h <= 128 ? c.MatMulReduceProgram : T === 1 && p >= 2e3 ? c.MatMulSplitKProgram : c.MatMulSmallOutputSizeProgram : c.MatMulPackedProgram;
	}
	switch (ne) {
		case c.MatMulReduceProgram:
			O = new _p(A, n, r, a, l, o);
			break;
		case c.MatMulSplitKProgram:
			if (k = U({
				backend: i,
				attrs: {
					shape: A,
					value: 0,
					dtype: e.dtype
				}
			}), O = new nm(A, p, n, r), a || l) {
				k = i.runWebGPUProgram(O, D, e.dtype, te, k);
				let t = new rm(k.shape, a, l, o), n = null, r = [k];
				a && r.push(a), o && r.push(o), l === "leakyrelu" && (n = [{
					type: "float32",
					data: [s]
				}], t.uniforms += " alpha : f32,");
				let c = i.runWebGPUProgram(t, r, k.dtype, n);
				w.push(k);
				let u = R({
					inputs: { x: c },
					backend: i,
					attrs: { shape: b }
				});
				w.push(c);
				for (let e of w) i.disposeData(e.dataId);
				return u;
			}
			break;
		case c.MatMulSmallOutputSizeProgram:
			O = new tm(x, S, A, n, r, a, l, o);
			break;
		case c.MatMulPackedProgram:
			O = new hp(x, A, n, r, a, l, o, i.adapterInfo.isIntel());
			break;
		default: throw Error(`Unsupported MatMulProgramType ${ne}.`);
	}
	a && D.push(a), o && D.push(o), l === "leakyrelu" && (te.push({
		type: "float32",
		data: [s]
	}), O.uniforms += " alpha : f32,"), k = i.runWebGPUProgram(O, D, e.dtype, te, k);
	let re = R({
		inputs: { x: k },
		backend: i,
		attrs: { shape: b }
	});
	w.push(k);
	for (let e of w) i.disposeData(e.dataId);
	return re;
}
var sm = {
	kernelName: ss,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/_FusedMatMul.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { a: i, b: a, bias: o, preluActivationWeights: s } = t, { transposeA: c, transposeB: l, activation: u, leakyreluAlpha: d } = r;
		return om({
			a: i,
			b: a,
			transposeA: c,
			transposeB: l,
			backend: n,
			bias: o,
			preluActivationWeights: s,
			leakyreluAlpha: d,
			activation: u
		});
	}
}, cm = class {
	constructor(e, n, r) {
		this.variableNames = [
			"AReal",
			"AImag",
			"BReal",
			"BImag"
		], this.workgroupSize = [
			128,
			1,
			1
		], this.size = !0, this.outputShape = N(n, r), this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = `binaryOpComplex_${e}`, this.op = e;
	}
	getUserCode() {
		return `
      fn binaryOpComplex(
          areal : f32, aimag : f32, breal : f32, bimag : f32) -> f32 {
        ${cu(this.op, !1)}
      }

      ${i("index")} {
        if(index < uniforms.size) {
          let areal = getARealByOutputIndex(index);
          let aimag = getAImagByOutputIndex(index);
          let breal = getBRealByOutputIndex(index);
          let bimag = getBImagByOutputIndex(index);
          setOutputAtIndex(index, binaryOpComplex(areal, aimag, breal, bimag));
        }
      }
    `;
	}
}, lm = class {
	constructor(e, n, r) {
		if (this.size = !0, this.variableNames = ["A", "B"], this.outputShape = N(n, r), this.dispatchLayout = t(this.outputShape), this.op = e, this.useSharedMemoryWithA = n.length <= 1 && r.length > 1 && n[0] < 128, this.useSharedMemoryWithB = r.length <= 1 && n.length > 1 && r[0] < 128, this.useSharedMemoryWithA || this.useSharedMemoryWithB) this.outputComponent = 1, this.variableComponents = [1, 1], this.lastDimensionSize = this.useSharedMemoryWithB ? r[0] : n[0], this.shaderKey = `binary_${e}_${this.lastDimensionSize}`, this.type = "shared", this.workgroupSize = [
			256,
			1,
			1
		];
		else {
			let t = n.length > 0 && n[n.length - 1] % 4 == 0, i = r.length > 0 && r[r.length - 1] % 4 == 0;
			t && i ? (this.outputComponent = 4, this.variableComponents = [4, 4]) : t && (mn(r) || r[r.length - 1] === 1) || i && (mn(n) || n[n.length - 1] === 1) ? (this.outputComponent = 4, this.variableComponents = t ? [4, 1] : [1, 4]) : (this.outputComponent = 1, this.variableComponents = [1, 1]), this.type = "nonshared", this.shaderKey = `binary_${e}_${this.variableComponents}`, this.workgroupSize = [
				128,
				1,
				1
			];
		}
		this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.outputComponent,
			1,
			1
		]);
	}
	getUserCode() {
		let e, t = this.outputComponent === 4 ? "vec4<f32>" : "f32", n = `
    fn binaryOperation(a : ${t}, b : ${t}) -> ${t} {
      ${cu(this.op, this.outputComponent === 4)}
    };
    `;
		if (this.type === "shared") {
			let t = this.lastDimensionSize > 1 ? `coords[${this.outputShape.length - 1}]` : "0", r = this.useSharedMemoryWithB ? `let a = getAByOutputIndex(index);
          let b = sharedBuf[${t}];` : `let a = sharedBuf[${t}];
          let b = getBByOutputIndex(index);`;
			e = `
        ${n}
        var<workgroup> sharedBuf : array<f32, ${this.lastDimensionSize}>;
        ${i("index")} {
          // Fill in the shared memory buffer.
          let localIndex = i32(localId.x);
          if(localIndex < ${this.lastDimensionSize}) {
            sharedBuf[localIndex] = f32(${this.useSharedMemoryWithB ? "B" : "A"}[localIndex]);
          }
          workgroupBarrier();

          if(index < uniforms.size) {
            let coords = getCoordsFromIndex(index);
            ${r}
            setOutputAtIndex(index, binaryOperation(a, b));
          }
        }
        `;
		} else e = `
       ${n}
       ${i("index")} {
         if (index < uniforms.size) {
           let coords = getCoordsFromIndex(index * ${this.outputComponent});
           let a = ${t}(getAByOutputCoords(coords));
           let b = ${t}(getBByOutputCoords(coords));
           setOutputAtIndex(index, binaryOperation(a, b));
         }
       }
       `;
		return e;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Identity.js
function W(e) {
	let { inputs: t } = e, { x: n } = t;
	return e.backend.incRef(n.dataId), {
		dataId: n.dataId,
		shape: n.shape,
		dtype: n.dtype
	};
}
var um = {
	kernelName: le,
	backendName: "webgpu",
	kernelFunc: W
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Complex.js
function G(e) {
	let { inputs: t, backend: n } = e, { real: r, imag: i } = t, a = n.makeTensorInfo(r.shape, "complex64"), o = n.tensorMap.get(a.dataId);
	return o.complexTensorInfos = {
		real: W({
			inputs: { x: r },
			backend: n
		}),
		imag: W({
			inputs: { x: i },
			backend: n
		})
	}, a;
}
var dm = {
	kernelName: go,
	backendName: "webgpu",
	kernelFunc: G
}, K = class {
	constructor(e, n, r = "") {
		this.variableNames = ["A"], this.size = !0, this.workgroupSize = [
			128,
			1,
			1
		], this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.op = n, r !== "" && (this.uniforms = r), this.shaderKey = `unary_${n}`;
	}
	getUserCode() {
		return `
      fn unaryOperation(a : f32) -> f32 {
        ${B(this.op, !1)}
      }
      ${i("index")} {
        if (index < uniforms.size) {
          let a = getAByOutputIndex(index);
          setOutputAtIndex(index, unaryOperation(a));
        }
      }
      `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernel_utils/kernel_funcs_utils.js
function q({ opType: e, cpuKernelImpl: t, dtype: n }) {
	return ({ inputs: r, backend: i }) => {
		let { x: a } = r, o = i, s = n || a.dtype;
		if (o.shouldExecuteOnCPU([a]) && t != null) {
			let e = t(o.tensorMap.get(a.dataId).values, s);
			return o.makeTensorInfo(a.shape, s, e);
		}
		let c = new K(a.shape, e);
		return o.runWebGPUProgram(c, [a], s);
	};
}
function J({ opType: e, cpuKernelImpl: t, supportsComplex: n = !1, dtype: r }) {
	return ({ inputs: i, backend: a }) => {
		let { a: o, b: s } = i, c = a;
		if (n && o.dtype === "complex64") {
			let t = c.tensorMap.get(o.dataId), n = c.tensorMap.get(s.dataId), r, i;
			if (e !== L.MUL) [r, i] = [[t.complexTensorInfos.real, n.complexTensorInfos.real], [t.complexTensorInfos.imag, n.complexTensorInfos.imag]].map((t) => {
				let [n, r] = t, i = {
					dataId: n.dataId,
					dtype: n.dtype,
					shape: o.shape
				}, a = {
					dataId: r.dataId,
					dtype: r.dtype,
					shape: s.shape
				}, l = new lm(e, o.shape, s.shape);
				return c.runWebGPUProgram(l, [i, a], gr(n.dtype, r.dtype));
			});
			else {
				let e = new cm(L.COMPLEX_MULTIPLY_REAL, o.shape, s.shape), a = new cm(L.COMPLEX_MULTIPLY_IMAG, o.shape, s.shape), l = [
					{
						dataId: t.complexTensorInfos.real.dataId,
						dtype: t.complexTensorInfos.real.dtype,
						shape: o.shape
					},
					{
						dataId: t.complexTensorInfos.imag.dataId,
						dtype: t.complexTensorInfos.imag.dtype,
						shape: o.shape
					},
					{
						dataId: n.complexTensorInfos.real.dataId,
						dtype: n.complexTensorInfos.real.dtype,
						shape: s.shape
					},
					{
						dataId: n.complexTensorInfos.imag.dataId,
						dtype: n.complexTensorInfos.imag.dtype,
						shape: s.shape
					}
				];
				r = c.runWebGPUProgram(e, l, "float32"), i = c.runWebGPUProgram(a, l, "float32");
			}
			let a = G({
				inputs: {
					real: r,
					imag: i
				},
				backend: c
			});
			return c.disposeData(r.dataId), c.disposeData(i.dataId), a;
		}
		let l = r || gr(o.dtype, s.dtype);
		if ((o.dtype === "string" || s.dtype === "string" || c.shouldExecuteOnCPU([o, s])) && t != null) {
			let e = c.tensorMap.get(o.dataId).values, n = c.tensorMap.get(s.dataId).values, r = o.dtype === "string" ? tu(e) : e, i = o.dtype === "string" ? tu(n) : n, [a, u] = t(o.shape, s.shape, r, i, l);
			return c.makeTensorInfo(u, l, a);
		}
		let u = new lm(e, o.shape, s.shape);
		return c.runWebGPUProgram(u, [o, s], l);
	};
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernel_utils/shared.js
var { addImpl: fm, castImpl: pm, ceilImpl: mm, concatImpl: hm, equalImpl: gm, expImpl: _m, expm1Impl: eh, floorImpl: th, floorDivImpl: nh, gatherNdImpl: rh, gatherV2Impl: ih, greaterEqualImpl: ah, greaterImpl: oh, lessEqualImpl: sh, lessImpl: ch, logImpl: lh, maxImpl: uh, maximumImpl: dh, minimumImpl: fh, multiplyImpl: ph, negImpl: mh, notEqualImpl: hh, prodImpl: gh, rangeImpl: _h, rsqrtImpl: eg, scatterImpl: tg, simpleAbsImpl: ng, sliceImpl: rg, stridedSliceImpl: ig, stringNGramsImpl: ag, subImpl: og, tileImpl: sg, topKImpl: cg, transposeImpl: lg, uniqueImpl: ug } = fu, dg = {
	kernelName: "Abs",
	backendName: "webgpu",
	kernelFunc: q({
		opType: z.ABS,
		cpuKernelImpl: ng
	})
}, fg = q({ opType: z.ACOS }), pg = {
	kernelName: dt,
	backendName: "webgpu",
	kernelFunc: fg
}, mg = q({ opType: z.ACOSH }), hg = {
	kernelName: mt,
	backendName: "webgpu",
	kernelFunc: mg
}, gg = {
	kernelName: "Add",
	backendName: "webgpu",
	kernelFunc: J({
		opType: L.ADD,
		cpuKernelImpl: fm,
		supportsComplex: !0
	})
}, _g = class {
	constructor(e) {
		this.workPerThread = 1, this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e[0], this.variableNames = e.map((e, t) => `T${t}`), this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]), this.shaderKey = "addN";
	}
	getUserCode() {
		let e = [];
		this.variableNames.forEach((t) => {
			e.push(`let v${t} = get${t}ByOutputCoords(coords);`);
		});
		let t = this.variableNames.map((e) => `v${e}`).join(" + ");
		return `
      ${i("index")} {
        for (var i = 0; i < ${this.workPerThread}; i = i + 1) {
          let flatIndex = index * ${this.workPerThread} + i;
          if (flatIndex < uniforms.size) {
            let coords = getCoordsFromIndex(flatIndex);
            ${e.join("\n        ")}
            setOutputAtIndex(flatIndex, ${t});
          }
        }
      }
    `;
	}
}, e_ = {
	kernelName: tn,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/AddN.js
	function(e) {
		let { inputs: t, backend: n } = e, r = t;
		if (r.length === 1) return W({
			inputs: { x: r[0] },
			backend: n
		});
		let i = r.map((e) => e.dtype).reduce((e, t) => gr(e, t)), a = new _g(r.map((e) => e.shape));
		return n.runWebGPUProgram(a, r, i);
	}
}, t_ = class {
	constructor(e, t) {
		this.variableNames = ["A"], this.workgroupSize = [
			16,
			16,
			1
		];
		let n = Array(e.length);
		for (let r = 0; r < n.length; r++) n[r] = e[t[r]];
		this.outputShape = n, this.dispatchLayout = {
			x: [0],
			y: [1]
		}, this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			1,
			1,
			1
		]), this.shaderKey = "transposeShared";
	}
	getUserCode() {
		E(this.workgroupSize[0] === this.workgroupSize[1], () => `Must be a square tile, current tile shape is ${this.workgroupSize[0]} x ${this.workgroupSize[1]}`);
		let e = this.workgroupSize[0];
		return `
      var<workgroup> tile : array<array<f32, ${this.workgroupSize[0] + 1}>, ${this.workgroupSize[0]}>;
      ${i()} {
        var x = i32(workgroupId.x) * ${e} + i32(localId.x);
        var y = i32(workgroupId.y) * ${e} + i32(localId.y);
        let width = uniforms.outShape[0];
        let height = uniforms.outShape[1];
        if (x < width && y < height) {
          tile[localId.y][localId.x] = f32(A[y * width + x]);
        }
        workgroupBarrier();

        x = i32(workgroupId.y) * ${e} + i32(localId.x);
        y = i32(workgroupId.x) * ${e} + i32(localId.y);
        if (x < height && y < width) {
          setOutputAtIndex((y * height + x), tile[localId.x]
            [localId.y]);
        }
      }
    `;
	}
}, n_ = class {
	constructor(e, n) {
		this.variableNames = ["A"], this.workPerThread = 1, this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0;
		let r = Array(e.length);
		for (let t = 0; t < r.length; t++) r[t] = e[n[t]];
		this.outputShape = r, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]), this.newDim = n, this.shaderKey = `transpose_${n}`;
	}
	getUserCode() {
		let e = r(this.outputShape.length), t = r_(this.newDim);
		return `
      ${i("index")} {
        for(var i = 0; i < ${this.workPerThread}; i = i + 1) {
          let flatIndex = index * ${this.workPerThread} + i;
          if(flatIndex < uniforms.size) {
            let coords = getCoordsFromIndex(flatIndex);
            setOutputAtIndex(flatIndex, A[getIndexFromCoords${this.outputShape.length}D(
              ${e}(${t}), uniforms.aShape)]);
          }
        }
      }
    `;
	}
};
function r_(e) {
	let t = e.length;
	if (t > 6) throw Error(`Transpose for rank ${t} is not yet supported`);
	let n = Array(t);
	for (let t = 0; t < e.length; t++) n[e[t]] = `coords.${s(t)}`;
	return n.join();
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Transpose.js
function Y(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { perm: a } = r, o = n, s = i.shape.length, c = Array(s);
	for (let e = 0; e < c.length; e++) c[e] = i.shape[a[e]];
	if (n.shouldExecuteOnCPU([i])) {
		let e = lg(o.tensorMap.get(i.dataId).values, i.shape, i.dtype, a, c);
		return n.makeTensorInfo(c, i.dtype, e);
	}
	if (i.shape.length === 2 && O(a, [1, 0])) {
		let e = new t_(i.shape, a);
		return o.runWebGPUProgram(e, [i], i.dtype);
	}
	let l = new n_(i.shape, a);
	return o.runWebGPUProgram(l, [i], i.dtype);
}
var i_ = {
	kernelName: fs,
	backendName: "webgpu",
	kernelFunc: Y
}, a_ = class {
	constructor(e, n, r) {
		this.variableNames = ["x"], this.uniforms = "reduceSize : i32,", this.size = !0, this.inputShape = [e.batchSize, e.inSize];
		let [i] = gl(this.inputShape, [1]);
		this.outputShape = i.length === 0 ? [1] : i, this.workgroupSize = e.inSize >= 32768 && r >= 512 ? [
			512,
			1,
			1
		] : e.inSize >= 4096 ? [
			256,
			1,
			1
		] : [
			64,
			1,
			1
		], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, [
			1,
			1,
			1
		]), this.reduceType = n, this.shaderKey = `reduce_${n}`;
	}
	getUserCode() {
		let e = "", t = "0.0", n = this.workgroupSize[0];
		this.reduceType === "min" || this.reduceType === "max" ? (e = `
         if (isnan(candidate)) {
          bestValue = uniforms.NAN;
         } else if (!isnan(bestValue) && candidate ${this.reduceType === "min" ? "<" : ">"} bestValue)
           {  bestValue = candidate; }`, t = "f32(x[offset])") : this.reduceType === "sum" || this.reduceType === "mean" ? e = " bestValue = bestValue + candidate; " : this.reduceType === "prod" ? (e = " bestValue = bestValue * candidate; ", t = "1.0") : this.reduceType === "all" ? (e = " bestValue = f32(bestValue >= 1.0 && candidate >= 1.0); ", t = "1.0") : this.reduceType === "any" && (e = " bestValue = f32(bestValue >= 1.0 || candidate >= 1.0); ", t = "0.0");
		let r = this.reduceType === "mean" ? "setOutputAtIndex(outputIndex, bestValue / f32(uniforms.reduceSize));" : "setOutputAtIndex(outputIndex, bestValue);";
		return `
       fn DIV_CEIL(a : u32, b : u32) -> u32 {
        return ((a - 1u) / b + 1u);
       }

       
         var<workgroup> xBestValues : array<f32, ${n}>;
       
       fn getOffset(outputIndex : i32) -> i32 {
         let outputCoords = getCoordsFromIndex(outputIndex);
         let offset = ${this.outputShape.length === 1 ? "outputCoords" : "outputCoords[0]"} * uniforms.reduceSize;
          return offset;
       }
       ${i("index")} {
         let outputIndex = index / ${n};
         let offset = getOffset(outputIndex);
         var bestValue = ${t};
         let Length = uniforms.reduceSize;
         let WorkPerThread = DIV_CEIL(u32(Length), ${n}u);
         for (var k = i32(localId.x); k < Length && outputIndex < uniforms.size;
             k = k + ${n}) {
           let candidate = f32(x[offset + k]);
           ${e}
         }
         xBestValues[localId.x] = bestValue;
         workgroupBarrier();

         var reduceSize = min(u32(Length), ${n}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (localId.x < currentSize) {
            let candidate = xBestValues[localId.x + interval];
            ${e}
            xBestValues[localId.x] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (localId.x == 0u && outputIndex < uniforms.size) {
          ${r}
        }
       }
     `;
	}
}, o_ = {
	mean: "float32",
	all: "bool",
	any: "bool"
};
function X(e, t, n, r, i) {
	let a = e.shape.length, o = [], s = M(t, e.shape), c = s, l = ll(c, a), u = e;
	l != null && (u = Y({
		inputs: { x: e },
		attrs: { perm: l },
		backend: i
	}), c = ol(c.length, a), o.push(u)), _l(r, c, a);
	let [d, f] = gl(u.shape, c), p = d, m;
	if (n && (p = ul(d, s)), (r === "max" || r === "prod") && i.shouldExecuteOnCPU([u])) {
		let t = i.tensorMap.get(u.dataId).values;
		switch (r) {
			case "max":
				let n = uh(t, P(f), p, e.dtype);
				m = i.makeTensorInfo(p, e.dtype, n);
				break;
			case "prod":
				let { outVals: a, outShape: o, outDtype: s } = gh(u.shape, u.dtype, t, c);
				m = i.makeTensorInfo(o, s, a);
				break;
			default: throw Error(`${r} CPU implementation is not yet supported.`);
		}
	} else {
		let t = P(f), n = {
			windowSize: t,
			inSize: t,
			batchSize: P(u.shape) / t,
			outSize: 1
		}, a = o_[r] || gi(e.dtype), s = [{
			type: "int32",
			data: [t]
		}], c = new a_(n, r, i.device.limits.maxComputeWorkgroupSizeX), l = i.runWebGPUProgram(c, [u], a, s);
		o.push(l), m = R({
			inputs: { x: l },
			attrs: { shape: p },
			backend: i
		});
	}
	return o.forEach((e) => i.disposeData(e.dataId)), m;
}
var s_ = {
	kernelName: "All",
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/All.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { keepDims: a, axis: o } = r;
		return X(i, o, a, "all", n);
	}
}, c_ = {
	kernelName: "Any",
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Any.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { keepDims: a, axis: o } = r;
		return X(i, o, a, "any", n);
	}
}, l_ = class {
	constructor(e, n, r) {
		this.workgroupSize = [
			64,
			1,
			1
		], this.variableNames = ["x"], this.uniforms = "infinityValue : f32,", this.size = !0;
		let i = [n];
		this.op = r === "min" ? "<" : ">";
		let [o, s] = gl(e, i);
		this.outputShape = o.length === 0 ? [1] : o, this.dispatchLayout = t(this.outputShape), P(s) < 32 ? (this.type = "plain", this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize)) : (this.type = "shared", this.dispatch = a(this.dispatchLayout, this.outputShape, [
			1,
			1,
			1
		])), this.inputShape = e, this.shaderKey = `argMinMax_${this.op}_${this.type}`;
	}
	getUserCode() {
		let e = this.workgroupSize[0], t = () => this.inputShape.length === 1 ? "uniforms.xShape" : `uniforms.xShape.${s(this.inputShape.length - 1)}`, n = () => {
			let e = "";
			if (this.outputShape.length === 1) this.inputShape.length !== 1 && (e += "outputCoords,");
			else for (let t = 0; t < this.outputShape.length; t++) e += `outputCoords.${s(t)},`;
			return e;
		};
		return this.type === "shared" ? `
      fn DIV_CEIL(a : u32, b : u32) -> u32 {
        return ((a - 1u) / b + 1u);
      }

      
      var<workgroup> xBestIndices : array<i32, ${e}>;
      var<workgroup> xBestValues : array<f32, ${e}>;
    

      ${i("index")} {
        let outputIndex = index / ${e};
        let reduceLength = ${t()};

        var bestIndex = i32(localId.x);
        var bestValue = uniforms.infinityValue;
        let outputCoords = getCoordsFromIndex(outputIndex);
        for (var k = i32(localId.x); k < reduceLength && outputIndex < uniforms.size;
            k = k + ${e}) {
          let candidate = getX(${n()} k);
          if (!isnan(candidate) && candidate ${this.op} bestValue) {
            bestValue = candidate;
            bestIndex = k;
          }
        }
        xBestValues[localId.x] = bestValue;
        xBestIndices[localId.x] = bestIndex;
        workgroupBarrier();

        var reduceSize = min(u32(reduceLength), ${e}u);
        for (var currentSize = reduceSize / 2u; reduceSize > 1u;
            currentSize = reduceSize / 2u) {
          let interval = DIV_CEIL(reduceSize, 2u);
          if (localId.x < currentSize) {
            let candidate = xBestValues[localId.x + interval];
            if (candidate ${this.op} bestValue) {
              bestValue = candidate;
              xBestValues[localId.x] = bestValue;
              xBestIndices[localId.x] = xBestIndices[localId.x + interval];
            }
          }
          reduceSize = interval;
          workgroupBarrier();
        }

        if (localId.x == 0u && outputIndex < uniforms.size) {
          setOutputAtIndexI32(outputIndex, xBestIndices[localId.x]);
        }
      }
    ` : `
      ${i("index")} {
        if (index < uniforms.size) {
          let outputCoords = getCoordsFromIndex(index);
          var bestIndex = 0;
          var bestValue = getX(${n()} 0);
          let reduceLength = ${t()};
          for (var i = 1; i < reduceLength; i++) {
            let candidate = getX(${n()} i);
            if (candidate ${this.op} bestValue) {
              bestValue = candidate;
              bestIndex = i;
            }
          }
          setOutputAtIndexI32(index, bestIndex);
        }
      }
      `;
	}
}, u_ = {
	kernelName: ie,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ArgMax.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { axis: a } = r, o = M(a, i.shape), s = ll(o, i.shape.length), c = i, l = [];
		s != null && (c = Y({
			inputs: { x: i },
			backend: n,
			attrs: { perm: s }
		}), l.push(c), o = ol(o.length, c.shape.length)), _l("argMax", [o[0]], c.shape.length);
		let u = new l_(c.shape, o[0], "max"), d = n.runWebGPUProgram(u, [c], "int32", [{
			type: "float32",
			data: [-1e400]
		}]);
		return l.forEach((e) => n.disposeData(e.dataId)), d;
	}
}, d_ = {
	kernelName: he,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ArgMin.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { axis: a } = r, o = M(a, i.shape), s = ll(o, i.shape.length), c = i, l = [];
		s != null && (c = Y({
			inputs: { x: i },
			backend: n,
			attrs: { perm: s }
		}), l.push(c), o = ol(o.length, c.shape.length)), _l("argMin", [o[0]], c.shape.length);
		let u = new l_(c.shape, o[0], "min"), d = n.runWebGPUProgram(u, [c], "int32", [{
			type: "float32",
			data: [1e400]
		}]);
		return l.forEach((e) => n.disposeData(e.dataId)), d;
	}
}, f_ = q({ opType: z.ASIN }), p_ = {
	kernelName: ct,
	backendName: "webgpu",
	kernelFunc: f_
}, m_ = q({ opType: z.ASINH }), h_ = {
	kernelName: cn,
	backendName: "webgpu",
	kernelFunc: m_
}, g_ = q({ opType: z.ATAN }), __ = {
	kernelName: ec,
	backendName: "webgpu",
	kernelFunc: g_
}, e1 = J({ opType: L.ATAN2 }), t1 = {
	kernelName: ee,
	backendName: "webgpu",
	kernelFunc: e1
}, n1 = q({ opType: z.ATANH }), r1 = {
	kernelName: nr,
	backendName: "webgpu",
	kernelFunc: n1
}, i1 = class {
	constructor(e) {
		this.variableNames = ["x"], this.uniforms = "strides : vec2<i32>,", this.workgroupSize = [
			256,
			1,
			1
		], this.size = !0, this.outputShape = e.outShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "poolWithFilterSizeEqualsOne";
	}
	getUserCode() {
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          let batch = coords[0];
          let d = coords[3];

          let xRCCorner = coords.yz * uniforms.strides;
          let xRCorner = xRCCorner.x;
          let xCCorner = xRCCorner.y;

          let value = getX(batch, xRCorner, xCCorner, d);
          setOutputAtIndex(index, value);
        }
      }
    `;
	}
}, a1 = class {
	constructor(e, n, r = !1, i = !1, o = !1) {
		if (this.variableNames = ["x"], this.uniforms = "strides : vec2<i32>, pads : vec2<i32>, dilations : vec2<i32>, convDims : vec2<i32>, filterDims : vec2<i32>,", this.workgroupSize = [
			128,
			1,
			1
		], this.size = !0, n === "avg" && r) throw Error("Cannot compute positions for average pool.");
		this.outputShape = e.outShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.poolType = n, this.computePositions = r, this.flattenPositions = i, this.includeBatchIndex = o, this.shaderKey = `pool2D_${n}_${r}_${i}_${o}`;
	}
	getUserCode() {
		let e;
		e = this.poolType === "avg" ? "resultValue = resultValue + value; count = count + 1.0;" : this.computePositions ? `let currMaxValue = mix(value, maxValue, maxValueFound);
      if (value >= currMaxValue) {
        maxValue = value;
        maxValueFound = 1.0;
        maxPosition = ${this.flattenPositions ? this.includeBatchIndex ? "((batch * uniforms.xShape[1] + xR) * uniforms.xShape[2] + xC) * uniforms.xShape[3] + d" : "(xR * uniforms.xShape[2] + xC) * uniforms.xShape[3] + d" : "wR * uniforms.filterDims.y + wC"};
      }` : "resultValue = max(value, resultValue);";
		let t = "resultValue";
		return this.poolType === "avg" && (t = "resultValue / max(count, 1.0)"), `
      ${i("index")} {
      if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
          let batch = coords[0];
          let d = coords[3];
          let xRCCorner = vec2<i32>(coords.yz) * uniforms.strides - uniforms.pads;
          let xRCorner = xRCCorner.x;
          let xCCorner = xRCCorner.y;

          ${this.computePositions ? "var maxValue = 0.0;\n            var maxValueFound = 0.0;\n            var maxPosition = 0;" : `var resultValue = ${this.poolType === "avg" ? "0.0" : "-1.0 / pow(10.0, -20.0)"};`}

          var count = 0.0;
          for (var wR = 0; wR < uniforms.filterDims.x; wR = wR + uniforms.dilations.x) {
            let xR = xRCorner + wR;

            if (xR < 0 || xR >= uniforms.convDims.x) {
              continue;
            }

            for (var wC = 0; wC < uniforms.filterDims.y; wC = wC + uniforms.dilations.y) {
              let xC = xCCorner + wC;
              if (xC < 0 || xC >= uniforms.convDims.y) {
                continue;
              }

              let value = getX(batch, xR, xC, d);
              ${e}
            }
          }

          ${this.computePositions ? "setOutputAtIndexI32(index, maxPosition);" : `setOutputAtIndex(index, ${t});`}
        }
      }
    `;
	}
}, o1 = class {
	constructor(e, n, r = !1, i = !1, o = !1) {
		if (this.variableNames = ["x"], this.uniforms = "strides : vec3<i32>, pads : vec3<i32>, convDims : vec3<i32>, filterDims : vec3<i32>,", this.workgroupSize = [
			128,
			1,
			1
		], this.size = !0, n === "avg" && r) throw Error("Cannot compute positions for average pool.");
		this.outputShape = e.outShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.poolType = n, this.computePositions = r, this.flattenPositions = i, this.includeBatchIndex = o, this.shaderKey = `pool3D_${n}_${r}_${i}_${o}`;
	}
	getUserCode() {
		let e;
		e = this.poolType === "avg" ? "resultValue += value; count += 1.0;" : this.computePositions ? `let currMaxValue = mix(value, maxValue, maxValueFound);
      if (value >= currMaxValue) {
        maxValue = value;
        maxValueFound = 1.0;
        maxPosition = ${this.flattenPositions ? this.includeBatchIndex ? "(((batch * uniforms.xShape.y + xD) * uniforms.xShape.z + xR) * uniforms.xShape.w + xC) * uniforms.xShape.u + ch" : "((xD * uniforms.xShape.z + xR) * uniforms.xShape.w + xC) * uniforms.xShape.u + ch" : "wD * uniforms.filterDims.y * uniforms.filterDims.y + wR * uniforms.filterDims.z + wC"};
      }` : "resultValue = max(value, resultValue);";
		let t = "resultValue";
		return this.poolType === "avg" && (t = "resultValue / max(count, 1.0)"), `
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          let batch = coords.x;
          let ch = coords.u;

          let xCorner = vec3<i32>(coords.y, coords.z, coords.w) * uniforms.strides - uniforms.pads;
          let xDCorner = xCorner.x;
          let xRCorner = xCorner.y;
          let xCCorner = xCorner.z;

          ${this.computePositions ? "var maxValue = 0.0;\n            var maxValueFound = 0.0;\n            var maxPosition = 0;" : `var resultValue = ${this.poolType === "avg" ? "0.0" : "-1.0 / pow(10.0, -20.0)"};`}

          var count = 0.0;
          for (var wD = 0; wD < uniforms.filterDims.x; wD++) {
            let xD = xDCorner + wD;
            if (xD < 0 || xD >= uniforms.convDims.x) {
              continue;
            }

            for (var wR = 0; wR < uniforms.filterDims.y; wR++) {
              let xR = xRCorner + wR;
              if (xR < 0 || xR >= uniforms.convDims.y) {
                continue;
              }

              for (var wC = 0; wC < uniforms.filterDims.z; wC++) {
                let xC = xCCorner + wC;
                if (xC < 0 || xC >= uniforms.convDims.z) {
                  continue;
                }

                let value = getX(batch, xD, xR, xC, ch);
                ${e}
              }
            }
          }

          ${this.computePositions ? "setOutputAtIndexI32(index, maxPosition);" : `setOutputAtIndex(index, ${t});`}
        }
      }
    `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Max.js
function s1(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { reductionIndices: a, keepDims: o } = r;
	return X(i, a, o, "max", n);
}
var c1 = {
	kernelName: "Max",
	backendName: "webgpu",
	kernelFunc: s1
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Mean.js
function l1(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { keepDims: a, axis: o } = r;
	return X(i, o, a, "mean", n);
}
var u1 = {
	kernelName: da,
	backendName: "webgpu",
	kernelFunc: l1
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Pool_impl.js
function d1(e, t, n, r) {
	if (t.filterWidth === 1 && t.filterHeight === 1 && O(t.inShape, t.outShape)) return W({
		inputs: { x: e },
		backend: r
	});
	if (t.filterWidth === t.inWidth && t.filterHeight === t.inHeight && t.batchSize === 1 && t.padInfo.type === "VALID") {
		let i = e.shape.length, a = R({
			inputs: { x: e },
			backend: r,
			attrs: { shape: [e.shape[i - 3] * e.shape[i - 2], e.shape[i - 1]] }
		}), o;
		n === "avg" ? o = l1({
			inputs: { x: a },
			backend: r,
			attrs: {
				axis: 0,
				keepDims: !1
			}
		}) : (E(n === "max", () => `Invalid pool type ${n}`), o = s1({
			inputs: { x: a },
			backend: r,
			attrs: {
				reductionIndices: 0,
				keepDims: !1
			}
		}));
		let s = R({
			inputs: { x: o },
			backend: r,
			attrs: { shape: t.outShape }
		});
		return r.disposeData(a.dataId), r.disposeData(o.dataId), s;
	}
	let i, a = [{
		type: "int32",
		data: [t.strideHeight, t.strideWidth]
	}];
	return t.filterHeight === 1 && t.filterWidth === 1 ? i = new i1(t) : (n === "avg" ? i = new a1(t, "avg") : (E(n === "max", () => `Invalid pool type ${n}`), i = new a1(t, "max")), a.push({
		type: "int32",
		data: [t.padInfo.top, t.padInfo.left]
	}, {
		type: "int32",
		data: [t.dilationHeight, t.dilationWidth]
	}, {
		type: "int32",
		data: [t.inHeight, t.inWidth]
	}, {
		type: "int32",
		data: [t.effectiveFilterHeight, t.effectiveFilterWidth]
	})), r.runWebGPUProgram(i, [e], e.dtype, a);
}
var f1 = {
	kernelName: de,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/AvgPool.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { filterSize: a, strides: o, pad: s, dimRoundingMode: c } = r;
		return d1(i, I(i.shape, a, o, 1, s, c), "avg", n);
	}
}, p1 = {
	kernelName: _n,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/AvgPool3D.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { filterSize: a, strides: o, pad: s, dataFormat: c, dimRoundingMode: l } = r, u = ac(i.shape, a, o, [
			1,
			1,
			1
		], s, l, c), d = new o1(u, "avg"), f = [
			{
				type: "int32",
				data: [
					u.strideDepth,
					u.strideHeight,
					u.strideWidth
				]
			},
			{
				type: "int32",
				data: [
					u.padInfo.front,
					u.padInfo.top,
					u.padInfo.left
				]
			},
			{
				type: "int32",
				data: [
					u.inDepth,
					u.inHeight,
					u.inWidth
				]
			},
			{
				type: "int32",
				data: [
					u.effectiveFilterDepth,
					u.effectiveFilterHeight,
					u.effectiveFilterWidth
				]
			}
		];
		return n.runWebGPUProgram(d, [i], i.dtype, f);
	}
}, m1 = class {
	constructor(e) {
		this.variableNames = ["dy"], this.uniforms = "strides : vec2<i32>, pads : vec2<i32>, dilations : vec2<i32>, filterDims : vec2<i32>,\n       outHeight : i32, outWidth : i32, avgMultiplier : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.inShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "avgPool2DBackprop";
	}
	getUserCode() {
		return `
      ${i("index")} {
      if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let batch = coords[0];
        let d = coords[3];

        let dyRCCorner = vec2<i32>(coords.yz) - uniforms.pads;
        let dyRCorner = dyRCCorner.x;
        let dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        var dotProd = 0.0;
        for (var wR = 0; wR < uniforms.filterDims[0]; wR = wR + uniforms.dilations[0]) {
          let dyR = f32(dyRCorner + wR) / f32(uniforms.strides[0]);

          if (dyR < 0.0 || dyR >= f32(uniforms.outHeight) || fract(dyR) > 0.0) {
            continue;
          }
          let idyR = i32(dyR);

          for (var wC = 0; wC < uniforms.filterDims[1]; wC = wC + uniforms.dilations[1]) {
            let dyC = f32(dyCCorner + wC) / f32(uniforms.strides[1]);

            if (dyC < 0.0 || dyC >= f32(uniforms.outWidth) || fract(dyC) > 0.0) {
              continue;
            }
            let idyC = i32(dyC);

            let dyValue = getDy(batch, idyR, idyC, d);

            dotProd = dotProd + dyValue * uniforms.avgMultiplier;
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }
    `;
	}
}, h1 = class {
	constructor(e) {
		this.variableNames = ["dy"], this.uniforms = "strides : vec3<i32>, pads : vec3<i32>, filterDims : vec3<i32>,\n       outDepth : i32, outHeight : i32, outWidth : i32, avgMultiplier : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.inShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "avgPool3DBackprop";
	}
	getUserCode() {
		return `
      ${i("index")} {
      if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let batch = coords.x;
        let ch = coords.u;

        let dyCorner = vec3<i32>(coords.y, coords.z, coords.w) - uniforms.pads;
        let dyDCorner = dyCorner.x;
        let dyRCorner = dyCorner.y;
        let dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        var dotProd = 0.0;
        for (var wD = 0; wD < uniforms.filterDims[0]; wD++) {
          let dyD = f32(dyDCorner + wD) / f32(uniforms.strides[0]);

          if (dyD < 0.0 || dyD >= f32(uniforms.outDepth) || fract(dyD) > 0.0) {
            continue;
          }
          let idyD = i32(dyD);

          for (var wR = 0; wR < uniforms.filterDims[1]; wR++) {
            let dyR = f32(dyRCorner + wR) / f32(uniforms.strides[1]);

            if (dyR < 0.0 || dyR >= f32(uniforms.outHeight) || fract(dyR) > 0.0) {
              continue;
            }
            let idyR = i32(dyR);

            for (var wC = 0; wC < uniforms.filterDims[2]; wC++) {
              let dyC = f32(dyCCorner + wC) / f32(uniforms.strides[2]);

              if (dyC < 0.0 || dyC >= f32(uniforms.outWidth) || fract(dyC) > 0.0) {
                continue;
              }
              let idyC = i32(dyC);

              let dyValue = getDy(batch, idyD, idyR, idyC, ch);
              dotProd += dyValue * uniforms.avgMultiplier;
            }
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }
    `;
	}
}, g1 = {
	kernelName: ar,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/AvgPool3DGrad.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { dy: i, input: a } = t, o = a, { filterSize: s, strides: c, pad: l, dimRoundingMode: u } = r, d = ac(o.shape, s, c, 1, l, u), f = new h1(d), p = 1 / (d.filterDepth * d.filterHeight * d.filterWidth), m = [
			{
				type: "int32",
				data: [
					d.strideDepth,
					d.strideHeight,
					d.strideWidth
				]
			},
			{
				type: "int32",
				data: [
					d.effectiveFilterDepth - 1 - d.padInfo.front,
					d.effectiveFilterHeight - 1 - d.padInfo.top,
					d.effectiveFilterWidth - 1 - d.padInfo.left
				]
			},
			{
				type: "int32",
				data: [
					d.effectiveFilterDepth,
					d.effectiveFilterHeight,
					d.effectiveFilterWidth
				]
			},
			{
				type: "int32",
				data: [d.outDepth]
			},
			{
				type: "int32",
				data: [d.outHeight]
			},
			{
				type: "int32",
				data: [d.outWidth]
			},
			{
				type: "float32",
				data: [p]
			}
		];
		return n.runWebGPUProgram(f, [i], o.dtype, m);
	}
}, _1 = {
	kernelName: se,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/AvgPoolGrad.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { dy: i, input: a } = t, o = a;
		d([i, a], "avgPoolGrad");
		let { filterSize: s, strides: c, pad: l } = r, u = I(o.shape, s, c, 1, l), f = new m1(u), p = 1 / (u.filterHeight * u.filterWidth), m = [
			{
				type: "int32",
				data: [u.strideHeight, u.strideWidth]
			},
			{
				type: "int32",
				data: [u.effectiveFilterHeight - 1 - u.padInfo.top, u.effectiveFilterWidth - 1 - u.padInfo.left]
			},
			{
				type: "int32",
				data: [u.dilationHeight, u.dilationWidth]
			},
			{
				type: "int32",
				data: [u.effectiveFilterHeight, u.effectiveFilterWidth]
			},
			{
				type: "int32",
				data: [u.outHeight]
			},
			{
				type: "int32",
				data: [u.outWidth]
			},
			{
				type: "float32",
				data: [p]
			}
		];
		return n.runWebGPUProgram(f, [i], o.dtype, m);
	}
}, e0 = {
	kernelName: it,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/BatchMatMul.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { a: i, b: a } = t, { transposeA: o, transposeB: s } = r;
		return om({
			a: i,
			b: a,
			transposeA: o,
			transposeB: s,
			backend: n
		});
	}
}, t0 = class {
	constructor(e, n) {
		this.variableNames = ["source"], this.workPerThread = 1, this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = n, this.rank = n.length, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]), this.start = e, this.uniforms = `start : ${r(e.length)}, `, this.shaderKey = "slice";
	}
	getUserCode() {
		let e = r(this.rank), t = r0(this.rank), n;
		return n = this.start.length === 1 ? this.outputShape.map((e, t) => "sourceLoc = uniforms.start + coords;") : this.outputShape.map((e, t) => `sourceLoc.${n0[t]} = uniforms.start.${s(t)} + coords.${n0[t]};`), `
      ${i("index")} {
        if (index < uniforms.size) {
          var sourceLoc : ${e};
          let coords = getCoordsFromIndex(index);
          ${n.join("\n")}
          setOutputAtIndex(index, getSource(${t}));
        }
      }
    `;
	}
}, n0 = [
	"x",
	"y",
	"z",
	"w",
	"u",
	"v"
];
function r0(e) {
	if (e === 1) return "sourceLoc";
	if (e <= 6) return n0.slice(0, e).map((e) => `sourceLoc.${e}`).join(",");
	throw Error(`Slicing for rank ${e} is not yet supported`);
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Slice.js
function Z(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { begin: a, size: o } = r, [s, c] = al(i, a, o);
	if (eu(i, s, c), n.shouldExecuteOnCPU([i]) || i.dtype === "string") {
		let e = rg(n.tensorMap.get(i.dataId).values, s, c, i.shape, i.dtype);
		return n.makeTensorInfo(c, i.dtype, e);
	}
	if (P(c) === 0) return n.makeTensorInfo(c, i.dtype, []);
	let l = new t0(s, c), u = [{
		type: "int32",
		data: s
	}];
	return n.runWebGPUProgram(l, [i], i.dtype, u);
}
var i0 = {
	kernelName: ur,
	backendName: "webgpu",
	kernelFunc: Z
}, a0 = {
	kernelName: so,
	backendName: "webgpu",
	kernelFunc: (e) => {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { blockShape: a, crops: o } = r;
		E(i.shape.length <= 4, () => "batchToSpaceND for rank > 4 with a WebGPU backend not implemented yet");
		let s = a.reduce((e, t) => e * t), c = gc(i.shape, a, s), l = pc(c.length, a.length), u = sc(i.shape, a, s), d = lc(o, a.length), f = dc(u, o, a.length), p = [], m = R({
			inputs: { x: i },
			backend: n,
			attrs: { shape: c }
		}), h = Y({
			inputs: { x: m },
			backend: n,
			attrs: { perm: l }
		}), g = R({
			inputs: { x: h },
			backend: n,
			attrs: { shape: u }
		}), _ = Z({
			inputs: { x: g },
			backend: n,
			attrs: {
				begin: d,
				size: f
			}
		});
		return p.push(m), p.push(h), p.push(g), p.forEach((e) => n.disposeData(e.dataId)), _;
	}
}, o0 = `
  fn bincount_write(index: i32, value: f32) {
    ${g("&result[index]", "value", "float32")}
  }
`, s0 = "\n  fn bincount_write(index: i32, value: f32) {\n    atomicStore(&result[index], bitcast<i32>(value));\n  }\n", c0 = class {
	constructor(e, n, r = !1) {
		this.outputShape = [], this.variableNames = ["x"], this.uniforms = "binCountSize : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.atomic = !0, this.hasWeights = !0, this.binaryOutput = !1, this.outputShape = e, this.rank = e.length, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.binaryOutput = r, r && (this.atomic = !1), this.hasWeights = n, this.hasWeights && this.variableNames.push("w"), this.shaderKey = `bincount_${this.hasWeights}_${this.binaryOutput}_${this.rank}`;
	}
	getUserCode() {
		return `
    ${this.binaryOutput ? s0 : o0}
  ${i("index")} {
    ${this.rank === 1 ? `if (index < uniforms.xShape) {
      let indexVal = i32(getX(index));
      if (indexVal < uniforms.binCountSize) {
        let value = ${this.binaryOutput ? 1 : this.hasWeights ? "getW(index)" : "1."};
        bincount_write(indexVal, value);
      }
    }` : `let coord = getCoordsFromIndex(index);
    if (coordsInBounds2D(coord, uniforms.xShape)) {
      let indexVal = i32(getX(coord[0], coord[1]));
      if (indexVal < uniforms.binCountSize) {
        let value = ${this.binaryOutput ? 1 : this.hasWeights ? "getW(coord[0], coord[1])" : "1."};
        bincount_write(coord.x * uniforms.binCountSize + indexVal, value);
      }
    }`}
  }
  `;
	}
}, l0 = {
	kernelName: tt,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Bincount.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, weights: a } = t, { size: o } = r, s = P(i.shape), c = P(a.shape) > 0, l = [o], u = a.dtype, d = U({
			backend: n,
			attrs: {
				shape: l,
				value: 0,
				dtype: u
			}
		}), f = new c0([s], c), p = [{
			type: "int32",
			data: [o]
		}], m = c ? [i, a] : [i];
		return n.runWebGPUProgram(f, m, u, p, d);
	}
}, u0 = class {
	constructor(e) {
		this.outputShape = [], this.variableNames = ["s0", "s1"], this.uniforms = "s0Size : i32, s1Size : i32, ", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = [e], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "broadcastArgs";
	}
	getUserCode() {
		return `
  ${i("index")} {
    if (index < uniforms.size) {
      var s0 = 1.0;
      var s1 = 1.0;
      let indexS0 = index - uniforms.size + uniforms.s0Size;
      let indexS1 = index - uniforms.size + uniforms.s1Size;
      if (indexS0 >= 0) {
        s0 = getS0(indexS0);
      }
      if (indexS1 >= 0) {
        s1 = getS1(indexS1);
      }

      if (s0 == 1.0) {
        setOutputAtIndex(index, s1);
      } else if (s1 == 1.0) {
        setOutputAtIndex(index, s0);
      } else if (s0 != s1) {
        setOutputAtIndex(index, uniforms.NAN);
      } else {
        setOutputAtIndex(index, s0);
      }
    }
  }
  `;
	}
}, d0 = {
	kernelName: cr,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/BroadcastArgs.js
	function(e) {
		let { inputs: t, backend: n } = e, { s0: r, s1: i } = t;
		if (n.shouldExecuteOnCPU([r, i])) {
			let e = n.tensorMap.get(r.dataId), t = n.tensorMap.get(i.dataId), a = e.values, o = t.values, s = N(Array.from(a), Array.from(o));
			return n.makeTensorInfo([s.length], "int32", Int32Array.from(s));
		}
		let a = P(r.shape), o = P(i.shape), s = new u0(Math.max(a, o)), c = [{
			type: "int32",
			data: [a]
		}, {
			type: "int32",
			data: [o]
		}];
		return n.runWebGPUProgram(s, [r, i], "int32", c);
	}
}, f0 = J({
	opType: L.NOT_EQUAL,
	dtype: "bool",
	cpuKernelImpl: hh
}), p0 = {
	kernelName: hr,
	backendName: "webgpu",
	kernelFunc: f0
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Real.js
function m0(e) {
	let { inputs: t, backend: n } = e, { input: r } = t;
	return W({
		inputs: { x: n.tensorMap.get(r.dataId).complexTensorInfos.real },
		backend: n
	});
}
var h0 = {
	kernelName: gt,
	backendName: "webgpu",
	kernelFunc: m0
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Cast.js
function g0(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { dtype: a } = r;
	if (a === "complex64") {
		if (i.dtype === "complex64") return W({
			inputs: { x: i },
			backend: n
		});
		let e = nu(i.shape), t = g0({
			inputs: { x: i },
			backend: n,
			attrs: { dtype: "float32" }
		}), r = G({
			inputs: {
				real: t,
				imag: e
			},
			backend: n
		});
		return e.dispose(), n.disposeData(t.dataId), r;
	}
	if (i.dtype === "complex64") {
		let e = m0({
			inputs: { input: i },
			backend: n
		}), t = g0({
			inputs: { x: e },
			backend: n,
			attrs: { dtype: a }
		});
		return n.disposeData(e.dataId), t;
	}
	if (!at(i.dtype, a)) {
		let e = W({
			inputs: { x: i },
			backend: n
		});
		return {
			dataId: e.dataId,
			shape: e.shape,
			dtype: a
		};
	}
	if (n.shouldExecuteOnCPU([i])) {
		let [e, t, r] = pm(n.tensorMap.get(i.dataId).values, i.shape, i.dtype, a);
		return n.makeTensorInfo(e, t, r);
	}
	if (a === "int32") return function(e, t) {
		let n = new K(e.shape, z.TO_INT), r = t.runWebGPUProgram(n, [e], "int32");
		return {
			dataId: r.dataId,
			shape: r.shape,
			dtype: r.dtype
		};
	}(i, n);
	if (a === "bool") {
		let e = n.makeTensorInfo([], "bool", fe("bool", 1)), t = f0({
			inputs: {
				a: i,
				b: e
			},
			backend: n
		});
		return n.disposeData(e.dataId), t;
	}
	throw Error(`Error in Cast: failed to cast ${i.dtype} to ${a}`);
}
var _0 = {
	kernelName: an,
	backendName: "webgpu",
	kernelFunc: g0
}, ev = q({
	opType: z.CEIL,
	cpuKernelImpl: mm
}), tv = {
	kernelName: _,
	backendName: "webgpu",
	kernelFunc: ev
}, nv = class {
	constructor(e) {
		this.variableNames = ["A"], this.uniforms = "minVal : f32, maxVal : f32,", this.workPerThread = 4, this.workgroupSize = [
			64,
			1,
			1
		], this.outputComponent = 4, this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]), this.shaderKey = "clipVec4";
	}
	getUserCode() {
		return `
      ${i("index")} {
        if(index < uniforms.size) {
          let value = getAByOutputIndex(index);
          var clampedValue = clamp(
              value, vec4<f32>(uniforms.minVal), vec4<f32>(uniforms.maxVal));
          clampedValue = select(clampedValue, value, isnanVec4(value));
          setOutputAtIndex(index, clampedValue);
        }
      }
    `;
	}
}, rv = class {
	constructor(e) {
		this.variableNames = ["A"], this.uniforms = "minVal : f32, maxVal : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "clip";
	}
	getUserCode() {
		return `
      ${i("index")} {
        if(index < uniforms.size) {
          let value = getAByOutputIndex(index);
          if (isnan(value)) {
            setOutputAtIndex(index, value);
            return;
          }
          setOutputAtIndex(index, clamp(value, uniforms.minVal, uniforms.maxVal));
        }
      }
    `;
	}
}, iv = {
	kernelName: li,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ClipByValue.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { clipValueMin: a, clipValueMax: o } = r, s, c = [{
			type: "float32",
			data: [a]
		}, {
			type: "float32",
			data: [o]
		}];
		return s = P(i.shape) % 4 == 0 ? new nv(i.shape) : new rv(i.shape), n.runWebGPUProgram(s, [i], i.dtype, c);
	}
}, av = class {
	constructor(e) {
		this.outputShape = [], this.variableNames = ["real", "imag"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "complexAbs";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if (index < uniforms.size) {
        let re = abs(getRealByOutputIndex(index));
        let im = abs(getImagByOutputIndex(index));
        let mx = max(re, im);

        // The length function in wgsl may be not underflow-safe on some GPUs.
        // So the safe solution is to ensure underflow-safety in all cases.
        setOutputAtIndex(index, select(mx * length(vec2<f32>(1, min(re, im)/mx)), 0.0, mx == 0.0));
      }
    }
  `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ComplexAbs.js
function ov(e, t) {
	return {
		dataId: t.dataId,
		dtype: t.dtype,
		shape: e.shape
	};
}
var sv = {
	kernelName: ga,
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { inputs: t, backend: n } = e, { x: r } = t, i = n.tensorMap.get(r.dataId), a = new av(r.shape), o = [ov(r, i.complexTensorInfos.real), ov(r, i.complexTensorInfos.imag)];
		return n.runWebGPUProgram(a, o, o[0].dtype);
	}
}, cv = class {
	constructor(e) {
		this.uniforms = "", this.workPerThread = 1, this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = uc(e, 1), this.variableNames = e.map((e, t) => `T${t}`), this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]), this.offsetLength = e.length - 1;
		for (let e = 0; e < this.offsetLength; e++) this.uniforms += `offset${e} : i32,`;
		this.shaderKey = "concat";
	}
	getUserCode() {
		let e = [];
		if (this.offsetLength > 0) {
			e.push("if (yC < uniforms.offset0){ setOutputAtCoords(coords.x, coords.y, getT0(yR, yC)); }");
			for (let t = 1; t < this.offsetLength; t++) e.push(`else if (yC < uniforms.offset${[t]}){ setOutputAtCoords(coords.x, coords.y, getT${t}(yR, yC - uniforms.offset${t - 1})); }`);
			let t = this.offsetLength, n = this.offsetLength - 1;
			e.push(`else { setOutputAtCoords(coords.x, coords.y, getT${t}(yR, yC - uniforms.offset${n})); }`);
		} else e.push("setOutputAtCoords(coords.x, coords.y, getT0(yR, yC));");
		return `
      ${i("index")} {
        for(var i = 0; i < ${this.workPerThread}; i = i + 1) {
          let flatIndex = index * ${this.workPerThread} + i;
          if(flatIndex < uniforms.size) {
            let coords = getCoordsFromIndex(flatIndex);
            let yR = coords.x;
            let yC = coords.y;

            ${e.join("\n        ")}
          }
        }
      }
    `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Imag.js
function lv(e) {
	let { inputs: t, backend: n } = e, { input: r } = t;
	return W({
		inputs: { x: n.tensorMap.get(r.dataId).complexTensorInfos.imag },
		backend: n
	});
}
var uv = {
	kernelName: hn,
	backendName: "webgpu",
	kernelFunc: lv
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Concat_impl.js
function dv(e, t, n) {
	let r = e[0].dtype;
	if (r === "complex64") {
		let r = e.map((e) => m0({
			inputs: { input: e },
			backend: n
		})), i = e.map((e) => lv({
			inputs: { input: e },
			backend: n
		})), a = dv(r, t, n), o = dv(i, t, n), s = G({
			inputs: {
				real: a,
				imag: o
			},
			backend: n
		});
		return r.forEach((e) => n.disposeData(e.dataId)), i.forEach((e) => n.disposeData(e.dataId)), n.disposeData(a.dataId), n.disposeData(o.dataId), s;
	}
	let i = n.shouldExecuteOnCPU(e);
	if (r === "string" && (i = !0), i) {
		let i = e.map((e) => {
			let r = [-1, P(e.shape.slice(t))];
			return R({
				inputs: { x: e },
				backend: n,
				attrs: { shape: r }
			});
		}), a = hm(i.map((e) => ({
			vals: n.readSync(e.dataId),
			shape: e.shape
		})), uc(i.map((e) => e.shape), 1), r, i[0].shape[0] === 1), o = uc(e.map((e) => e.shape), t), s = n.makeTensorInfo(o, r, a);
		return i.forEach((e) => n.disposeData(e.dataId)), s;
	}
	let a = n.device.limits.maxStorageBuffersPerShaderStage - 1;
	if (e.length > a) {
		let r = [];
		for (let i = 0; i < e.length; i += a) {
			let o = e.slice(i, i + a);
			r.push(dv(o, t, n));
		}
		let i = dv(r, t, n);
		for (let e of r) n.disposeData(e.dataId);
		return i;
	}
	let { tensors2D: o, outShape: s } = function(e, t, n) {
		let r = uc(e.map((e) => e.shape), t);
		return {
			tensors2D: e.map((e) => R({
				inputs: { x: e },
				backend: n,
				attrs: { shape: [P(e.shape.slice(0, t)), P(e.shape.slice(t))] }
			})),
			outShape: r
		};
	}(e, t, n), c = o.map((e) => e.shape), l = new cv(c), u = [], d = Array(c.length - 1);
	if (d.length > 0) {
		d[0] = c[0][1], u.push({
			type: "int32",
			data: [d[0]]
		});
		for (let e = 1; e < d.length; e++) d[e] = d[e - 1] + c[e][1], u.push({
			type: "int32",
			data: [d[e]]
		});
	}
	let f = n.runWebGPUProgram(l, o, o[0].dtype, u);
	o.forEach((e) => n.disposeData(e.dataId));
	let p = R({
		inputs: { x: f },
		backend: n,
		attrs: { shape: s }
	});
	return n.disposeData(f.dataId), p;
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Concat.js
function fv(e) {
	let { inputs: t, backend: n, attrs: r } = e, { axis: i } = r, a = M(i, t[0].shape)[0], o = t.map((e) => e.shape);
	cc(o, a);
	let s = uc(t.map((e) => e.shape), a);
	if (P(s) === 0) return n.makeTensorInfo(s, t[0].dtype, []);
	let c = t.filter((e) => P(e.shape) > 0);
	return c.length === 1 ? W({
		inputs: { x: c[0] },
		backend: n
	}) : dv(c, a, n);
}
var pv = {
	kernelName: lo,
	backendName: "webgpu",
	kernelFunc: fv
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/conv2d_mm_webgpu.js
function mv(e, t, n, r, i = !1, a = null, o = !1, s = 4, c = 4, l = 4) {
	let u = (e) => {
		switch (e) {
			case 1: return "resData = f32(x[xIndex]);";
			case 3: return "resData = vec3<f32>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);";
			case 4: return "resData = vec4<f32>(x[xIndex / 4]);";
			default: throw Error(`innerElementSize ${e} is not supported.`);
		}
	}, d = (e) => {
		switch (e) {
			case 1: return "return f32(W[row * uniforms.wShape[3] + col]);";
			case 4: return "return vec4<f32>(W[(row * uniforms.wShape[3] + col) / 4]);";
			default: throw Error(`innerElementSize ${e} is not supported.`);
		}
	}, f = e ? "\n      let coord = vec4<i32>(batch, xRow, xCol, xCh);\n      " : "\n      let coord = vec4<i32>(batch, xCh, xRow, xCol);\n      ", p = e ? "\n      let coords = vec4<i32>(\n        batch,\n        row / outWidth,\n        row % outWidth,\n        col);\n      " : "\n      let coords = vec4<i32>(\n        batch,\n        row,\n        col / outWidth,\n        col % outWidth);\n      ", m = e ? "uniforms.xShape[1]" : "uniforms.xShape[2]", g = e ? "uniforms.xShape[2]" : "uniforms.xShape[3]", _ = e ? "row" : "col", v = e ? "col" : "row", y = `
      let inChannels = uniforms.wShape[2];
      let outWidth = ${e ? "uniforms.outShape[2]" : "uniforms.outShape[3]"};
      let outRow = ${_} / outWidth;
      let outCol = ${_} % outWidth;

      let WRow = ${v} / (uniforms.filterDims[1] * inChannels);
      let WCol = ${v} / inChannels % uniforms.filterDims[1];
      let xRow = outRow * uniforms.strides[0] + uniforms.dilations[0] * WRow - uniforms.pads[0];
      let xCol = outCol * uniforms.strides[1] + uniforms.dilations[1] * WCol - uniforms.pads[1];
      let xCh = ${v} % inChannels;
      var resData = ${h(s)}(0.0);
      // The bounds checking is always needed since we use it to pad zero for
      // the 'same' padding type.
      if (xRow >= 0 && xRow < ${m} && xCol >= 0 && xCol < ${g}) {
        ${f}
        let xIndex = getIndexFromCoords4D(coord, uniforms.xShape);
        ${u(s)}
      }
      return resData;`, b = e ? t && r ? `
      ${y}` : `
      if (row < uniforms.dimAOuter && col < uniforms.dimInner) {
        ${y}
      }
      return ${h(s)}(0.0);` : r && n ? `
      ${y}` : `
      if (row < uniforms.dimInner && col < uniforms.dimBOuter) {
        ${y}
      }
      return ${h(s)}(0.0);`, x = `${d(c)}`, S = h(l), ee = h(e ? s : c), C = h(e ? c : s);
	return `
      ${V(a, o, l === 4, 4)}
      fn mm_readA(batch: i32, row : i32, col : i32) -> ${ee} {
        ${e ? b : x}
      }

      fn mm_readB(batch: i32, row : i32, col : i32) -> ${C} {
        ${e ? x : b}
      }

      fn mm_write(batch: i32, row : i32, col : i32, valueIn : ${S}) {
        if (row < uniforms.dimAOuter && col < uniforms.dimBOuter)
        {
        var value = valueIn;
        let outWidth = ${e ? "uniforms.outShape[2]" : "uniforms.outShape[3]"};
        ${p}
        ${H(i, a)}
        setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
        }
      }`;
}
var hv = class {
	constructor(t, n, r, i, o = !1, s = null, c = !1, l = !1) {
		this.variableNames = ["x", "W"], this.uniforms = "filterDims : vec2<i32>, pads : vec2<i32>, strides : vec2<i32>, dilations : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32,", this.outputShape = t.outShape, this.isChannelsLast = t.dataFormat === "channelsLast", this.isVec4 = ((t.inChannels % 4 == 0 || t.inChannels % 3 == 0) && this.isChannelsLast || t.outWidth % 4 == 0 && !this.isChannelsLast) && t.outChannels % 4 == 0, this.dispatchLayout = this.isChannelsLast ? {
			x: [3],
			y: [1, 2],
			z: [0]
		} : {
			x: [2, 3],
			y: [1],
			z: [0]
		}, this.workgroupSize = f(this.dispatchLayout, this.outputShape, this.isVec4), this.elementsPerThread = e(this.dispatchLayout, this.outputShape, this.isVec4), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, this.elementsPerThread), this.isVec4 ? (this.outputComponent = 4, this.isChannelsLast && t.inChannels % 4 != 0 ? (this.innerElementSize = 3, this.variableComponents = [1, 4]) : (this.innerElementSize = 4, this.variableComponents = [4, 4]), o && (this.variableNames.push("bias"), this.variableComponents.push(4)), c && (this.variableNames.push("preluActivationWeights"), this.variableComponents.push(4))) : (this.innerElementSize = this.elementsPerThread[0], o && this.variableNames.push("bias"), c && this.variableNames.push("preluActivationWeights")), this.sequentialAccessByThreads = l, this.addBias = o, this.activation = s, this.hasPreluActivationWeights = c, this.tileAOuter = this.workgroupSize[1] * this.elementsPerThread[1], this.tileBOuter = this.workgroupSize[0] * this.elementsPerThread[0], this.tileInner = Math.max(this.workgroupSize[0] * this.innerElementSize, this.workgroupSize[1]), this.fitAOuter = n % this.tileAOuter === 0, this.fitBOuter = r % this.tileBOuter === 0, this.fitInner = i % this.tileInner === 0, this.shaderKey = `conv2DMM_${this.elementsPerThread}_${this.activation}}_${this.fitAOuter}_${this.fitBOuter}_${this.fitInner}_${this.isVec4}_${this.innerElementSize}_${this.isChannelsLast}_${this.sequentialAccessByThreads}`;
	}
	getUserCode() {
		let e = this.isVec4 ? lp(this.elementsPerThread, this.workgroupSize, !this.isChannelsLast, this.tileInner) : fp(this.elementsPerThread, this.workgroupSize, !this.isChannelsLast, this.tileInner, !1, null, this.sequentialAccessByThreads), t = this.isVec4 ? [
			this.innerElementSize,
			4,
			4
		] : [
			1,
			1,
			1
		];
		return `
    ${mv(this.isChannelsLast, this.fitAOuter, this.fitBOuter, this.fitInner, this.addBias, this.activation, this.hasPreluActivationWeights, t[0], t[1], t[2])}
    ${e}
  `;
	}
}, gv = class {
	constructor(e, t = !1, n = null, r = !1) {
		this.variableNames = ["x", "W"], this.uniforms = "filterDims: vec2<i32>, pads: vec2<i32>, strides: vec2<i32>, dilations: vec2<i32>,", this.workgroupSize = [
			4,
			4,
			8
		], this.outputShape = e.outShape, this.isChannelsLast = e.dataFormat === "channelsLast", this.dispatchLayout = this.isChannelsLast ? {
			x: [2],
			y: [1],
			z: [0, 3]
		} : {
			x: [3],
			y: [2],
			z: [0, 1]
		}, this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.addBias = t, this.activation = n, this.hasPreluActivationWeights = r, t && this.variableNames.push("bias"), r && this.variableNames.push("preluActivationWeights"), this.shaderKey = `conv2dnaive_${this.activation}_${this.isChannelsLast}`;
	}
	getUserCode() {
		return `
       ${V(this.activation, this.hasPreluActivationWeights, !1, 4)}
       fn readInp(batch : i32, row : i32, col : i32, chan : i32) -> f32{
         let coords = vec4<i32>(batch, row, col, chan);
         if (coordsInBounds4D(coords, uniforms.xShape)) {
           return  getX(batch, row, col, chan);
         } else {
          return 0.0;
         }
       }
       fn readFilt(row : i32, col : i32, xChannel : i32, outChannel : i32) -> f32{
         let coords = vec4<i32>(row, col, xChannel, outChannel);
         if(coordsInBounds4D(coords, uniforms.wShape)) {
           return getW(row, col, xChannel, outChannel);
          } else {
            return 0.0;
          }
       }
       fn writeResult(batch : i32, row : i32, col : i32, chan : i32, valueIn : f32) {
         let coords = ${this.isChannelsLast ? "vec4<i32>(batch, row, col, chan);" : "vec4<i32>(batch, chan, row, col);"}
         if (coordsInBounds4D(coords, uniforms.outShape)) {
           var value = valueIn;
           ${H(this.addBias, this.activation)}
           setOutputAtCoords(coords.x, coords.y, coords.z, coords.w, value);
         }
       }
       ${i("index")} {
         let coords = getOutputCoords();
         let batch = coords[0];
         let outChannel = ${this.isChannelsLast ? "coords[3];" : "coords[1];"}
         let outRow = ${this.isChannelsLast ? "coords[1];" : "coords[2];"}
         let outCol = ${this.isChannelsLast ? "coords[2];" : "coords[3];"}
         var acc : f32 = 0.0;
         for (var row = 0; row < uniforms.filterDims[0]; row = row + 1) {
           for (var col = 0; col < uniforms.filterDims[1]; col = col + 1) {
             let xRow = outRow * uniforms.strides[0] + uniforms.dilations[0] * row - uniforms.pads[0];
             let xCol = outCol * uniforms.strides[1] + uniforms.dilations[1] * col - uniforms.pads[1];
             for (var xChannel = 0; xChannel < ${this.isChannelsLast ? "uniforms.xShape[3];" : "uniforms.xShape[1];"} xChannel = xChannel + 1) {
               ${this.isChannelsLast ? "let v = readInp(batch, xRow, xCol, xChannel);" : "let v = readInp(batch, xChannel, xRow, xCol);"}
               let f = readFilt(row, col, xChannel, outChannel);
               acc = acc + v * f;
             }
           }
         }
         writeResult(batch, outRow, outCol, outChannel, acc);
       }
     `;
	}
}, _v = class {
	constructor(e, n) {
		this.variableNames = ["x"], this.uniforms = "pads : vec2<i32>, strides : vec2<i32>, dilations : vec2<i32>, outWidth : i32, itemsPerBlockRow : i32,\n       inChannels : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.isChannelsLast = n, this.shaderKey = `im2col_${this.isChannelsLast}`;
	}
	getUserCode() {
		let e = this.isChannelsLast ? 1 : 2, t = this.isChannelsLast ? 2 : 3, n = this.isChannelsLast ? "coords[1]" : "coords[2]", r = this.isChannelsLast ? "coords[2]" : "coords[1]", a = this.isChannelsLast ? "getX(batch, xRow, xCol, ch)" : "getX(batch, ch, xRow, xCol)";
		return `
    ${i("index")} {
      let coords = getCoordsFromIndex(index);
      if(index < uniforms.size) {
        let batch = coords[0];
        let row = ${n};
        let col = ${r};
        let offsetY = (row / uniforms.outWidth) * uniforms.strides[0] - uniforms.pads[0];
        let xRow = offsetY + uniforms.dilations[0] * (col / uniforms.itemsPerBlockRow);
        var value = 0.0;
        if(xRow < uniforms.xShape[${e}] && xRow >= 0) {
          let offsetX = (row % uniforms.outWidth) * uniforms.strides[1] -
              uniforms.pads[1];
          let xCol = offsetX + uniforms.dilations[1] * ((col %
              uniforms.itemsPerBlockRow) / uniforms.inChannels);
          let ch = col % uniforms.inChannels;
          if(xCol < uniforms.xShape[${t}] && xCol >= 0) {
            value = ${a};
          }
        }
        setOutputAtIndex(index, value);
      }
    }
   `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Conv2D_impl.js
function ey(e, t) {
	let n = e.length;
	return n >= 3 ? t ? [
		...e.slice(0, -3),
		e[n - 3] * e[n - 2],
		e[n - 1]
	] : [
		...e.slice(0, -3),
		e[n - 3],
		e[n - 2] * e[n - 1]
	] : !t && n === 1 && e[0] > 1 ? [e[0], 1] : null;
}
function ty({ x: e, filter: t, convInfo: n, backend: r, bias: i = null, preluActivationWeights: a = null, leakyreluAlpha: o = 0, activation: s = null }) {
	let c = n.dataFormat === "channelsLast", l = !c, u = c && n.filterHeight === n.inHeight && n.filterWidth === n.inWidth && n.padInfo.type === "VALID", d = [], f, p;
	if (u) {
		let i = n.inHeight * n.inWidth * n.inChannels;
		f = R({
			inputs: { x: e },
			backend: r,
			attrs: { shape: [
				1,
				n.batchSize,
				i
			] }
		}), p = R({
			inputs: { x: t },
			backend: r,
			attrs: { shape: [
				1,
				i,
				n.outChannels
			] }
		});
	} else f = R({
		inputs: { x: e },
		backend: r,
		attrs: { shape: c ? [
			n.batchSize,
			n.inHeight * n.inWidth,
			n.inChannels
		] : [
			n.batchSize,
			n.inChannels,
			n.inHeight * n.inWidth
		] }
	}), p = R({
		inputs: { x: t },
		backend: r,
		attrs: { shape: [
			1,
			n.inChannels,
			n.outChannels
		] }
	});
	if (d.push(f), d.push(p), a != null) {
		let e = ey(a.shape, c);
		e != null && (a = R({
			inputs: { x: a },
			backend: r,
			attrs: { shape: e }
		}), d.push(a));
	}
	if (i != null) {
		let e = ey(i.shape, c);
		e != null && (i = R({
			inputs: { x: i },
			backend: r,
			attrs: { shape: e }
		}), d.push(i));
	}
	let m = om({
		a: c ? f : p,
		b: c ? p : f,
		transposeA: l,
		transposeB: !1,
		backend: r,
		bias: i,
		activation: s,
		preluActivationWeights: a,
		leakyreluAlpha: o
	}), h = R({
		inputs: { x: m },
		backend: r,
		attrs: { shape: n.outShape }
	});
	d.push(m);
	for (let e of d) r.disposeData(e.dataId);
	return h;
}
function ny({ x: e, filter: t, convInfo: n, backend: r, bias: i = null, preluActivationWeights: a = null, leakyreluAlpha: o = 0, activation: s = null }) {
	let { filterWidth: c, filterHeight: l, inChannels: u, strideWidth: d, strideHeight: f, padInfo: p, outWidth: m, outHeight: h, dilationWidth: g, dilationHeight: _, dataFormat: v } = n, y = v === "channelsLast", b = c * l * u, x = h * m, S = new _v(y ? [
		n.batchSize,
		x,
		b
	] : [
		n.batchSize,
		b,
		x
	], y), ee = [
		{
			type: "int32",
			data: [p.top, p.left]
		},
		{
			type: "int32",
			data: [f, d]
		},
		{
			type: "int32",
			data: [_, g]
		},
		{
			type: "int32",
			data: [m]
		},
		{
			type: "int32",
			data: [u * c]
		},
		{
			type: "int32",
			data: [u]
		}
	], C = r.runWebGPUProgram(S, [e], e.dtype, ee), w = [];
	w.push(C);
	let T = R({
		inputs: { x: t },
		backend: r,
		attrs: { shape: [
			1,
			b,
			-1
		] }
	});
	if (w.push(T), a != null) {
		let e = ey(a.shape, y);
		e != null && (a = R({
			inputs: { x: a },
			backend: r,
			attrs: { shape: e }
		}), w.push(a));
	}
	if (i != null) {
		let e = ey(i.shape, y);
		e != null && (i = R({
			inputs: { x: i },
			backend: r,
			attrs: { shape: e }
		}), w.push(i));
	}
	let E = om({
		a: y ? C : T,
		b: y ? T : C,
		transposeA: !y,
		transposeB: !1,
		backend: r,
		bias: i,
		activation: s,
		preluActivationWeights: a,
		leakyreluAlpha: o
	}), D = R({
		inputs: { x: E },
		backend: r,
		attrs: { shape: n.outShape }
	});
	w.push(E);
	for (let e of w) r.disposeData(e.dataId);
	return D;
}
function ry({ x: e, filter: t, convInfo: n, backend: r, bias: i = null, preluActivationWeights: a = null, leakyreluAlpha: o = 0, activation: s = null }) {
	let c = i != null, l = a != null, u = n.dataFormat === "channelsLast", d = u && n.filterHeight === n.inHeight && n.filterWidth === n.inWidth && n.padInfo.type === "VALID", f = j().getBool("WEBGPU_USE_NAIVE_CONV2D_DEBUG");
	if (!f && (d || n.filterHeight === 1 && n.filterWidth === 1 && n.dilationHeight === 1 && n.dilationWidth === 1 && n.strideHeight === 1 && n.strideWidth === 1 && (n.padInfo.type === "SAME" || n.padInfo.type === "VALID"))) return ty({
		x: e,
		filter: t,
		convInfo: n,
		backend: r,
		bias: i,
		activation: s,
		preluActivationWeights: a,
		leakyreluAlpha: o
	});
	let p = j().getNumber("WEBGPU_THRESHOLD_TO_INCREASE_WORKGROUPS_FOR_MATMUL"), m = p > -1 ? p : r.thresholdToIncreaseWorkgroups, h = n.batchSize * Math.ceil(n.outHeight * n.outWidth / 32) * Math.ceil(n.outChannels / 32);
	if (j().getBool("WEBGPU_CONV_SEPARATE_IM2COL_SHADER") || h <= m) return ny({
		x: e,
		filter: t,
		convInfo: n,
		backend: r,
		bias: i,
		preluActivationWeights: a,
		leakyreluAlpha: o,
		activation: s
	});
	let g, _ = [n.padInfo.top, n.padInfo.left], v = [
		{
			type: "int32",
			data: [n.filterHeight, n.filterWidth]
		},
		{
			type: "int32",
			data: [..._]
		},
		{
			type: "int32",
			data: [n.strideHeight, n.strideWidth]
		},
		{
			type: "int32",
			data: [n.dilationHeight, n.dilationWidth]
		}
	];
	if (f) g = new gv(n, c, s, l);
	else {
		let e = u ? n.outHeight * n.outWidth : n.outChannels, t = u ? n.outChannels : n.outHeight * n.outWidth, i = n.filterHeight * n.filterWidth * n.inChannels;
		v.push({
			type: "int32",
			data: [e]
		}, {
			type: "int32",
			data: [t]
		}, {
			type: "int32",
			data: [i]
		}), g = new hv(n, e, t, i, c, s, l, r.adapterInfo.isIntel());
	}
	let y = [], b = [e, t];
	c && (!u && i.shape.length === 1 && (i = R({
		inputs: { x: i },
		backend: r,
		attrs: { shape: [
			i.shape[0],
			1,
			1
		] }
	}), y.push(i)), b.push(i)), l && (!u && a.shape.length === 1 && (a = R({
		inputs: { x: a },
		backend: r,
		attrs: { shape: [
			a.shape[0],
			1,
			1
		] }
	}), y.push(a)), b.push(a)), s === "leakyrelu" && (v.push({
		type: "float32",
		data: [o]
	}), g.uniforms += " alpha : f32,");
	let x = r.runWebGPUProgram(g, b, e.dtype, v);
	for (let e of y) r.disposeData(e.dataId);
	return x;
}
var iy = {
	kernelName: na,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Conv2D.js
	function(e) {
		let { inputs: t, attrs: n, backend: r } = e, { x: i, filter: a } = t, { strides: o, pad: s, dataFormat: c, dilations: l, dimRoundingMode: u } = n, d = hc(c);
		return ry({
			x: i,
			filter: a,
			convInfo: F(i.shape, a.shape, o, l, s, u, !1, d),
			backend: r
		});
	}
}, ay = class {
	constructor(e) {
		this.variableNames = ["dy", "W"], this.uniforms = "filterDims : vec2<i32>, pads : vec2<i32>, strides : vec2<i32>, outBackprop : vec4<i32>,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !1, this.isVec4 = !1, this.workPerThread = 1, this.outputShape = e.inShape, this.isChannelsLast = e.dataFormat === "channelsLast", this.isVec4 = this.isChannelsLast && e.outChannels % 4 == 0 && e.inChannels % 4 == 0, this.isVec4 ? (this.workPerThread = 2, this.outputComponent = 4, this.workgroupSize = [
			4,
			4,
			4
		], this.dispatchLayout = {
			x: [3],
			y: [2],
			z: [0, 1]
		}, this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			4,
			this.workPerThread,
			1
		])) : (this.size = !0, this.workPerThread = 1, this.workgroupSize = [
			64,
			1,
			1
		], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize)), this.shaderKey = `conv2DDerInput_${this.isChannelsLast}_${this.isVec4}_${this.workPerThread}`;
	}
	getUserCode() {
		let e = this.isChannelsLast ? 1 : 2, t = this.isChannelsLast ? 2 : 3, n = this.isChannelsLast ? 3 : 1, r = `
    ${i()} {
      let batch = i32(globalId.z) / uniforms.outShape[1];
      let r = i32(globalId.z) % uniforms.outShape[1];
      let c = i32(globalId.y) * ${this.workPerThread};
      let d1 = i32(globalId.x) * 4;

      let dyCorner = vec2<i32>(r, c) - uniforms.pads;

      // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
      // ? = to be determined. : = across all values in that axis.
      var dotProd: array<vec4<f32>, ${this.workPerThread}>;
      for (var i = 0; i < ${this.workPerThread}; i++) {
        dotProd[i] = vec4<f32>(0.0);
      }
      for (var wR = 0; wR < uniforms.filterDims.x; wR = wR + 1) {
        let dyR = f32(dyCorner.x + wR) / f32(uniforms.strides.x);
        let wRPerm = uniforms.filterDims.x - 1 - wR;
        if (dyR < 0.0 || dyR >= f32(uniforms.outBackprop[1]) ||
            fract(dyR) > 0.0) {
          continue;
        }
        let idyR = i32(dyR);

        for (var wC = 0; wC < uniforms.filterDims.y; wC = wC + 1) {
          let dyC = f32(dyCorner.y + wC) / f32(uniforms.strides.y);
          let dyC2 = f32(dyCorner.y + 1 + wC) / f32(uniforms.strides.y);
          let wCPerm = uniforms.filterDims.y - 1 - wC;
          var bDyCVal = true;
          var bDyCVal2 = true;
          if (dyC < 0.0 || dyC >= f32(uniforms.outBackprop[2]) ||
              fract(dyC) > 0.0) {
            bDyCVal = false;
          }
          if (dyC2 < 0.0 || dyC2 >= f32(uniforms.outBackprop[2]) ||
              fract(dyC2) > 0.0) {
            bDyCVal2 = false;
          }

          let idyC = i32(dyC);
          let idyC2 = i32(dyC2);
          if (bDyCVal && bDyCVal2) {
            let d2Length = uniforms.outBackprop[3];
            for (var d2 = 0; d2 < d2Length; d2 = d2 + 4) {
              let wValue0 = getW(wRPerm, wCPerm, d1, d2);
              let wValue1 = getW(wRPerm, wCPerm, d1 + 1, d2);
              let wValue2 = getW(wRPerm, wCPerm, d1 + 2, d2);
              let wValue3 = getW(wRPerm, wCPerm, d1 + 3, d2);
              var xValue =  getDy(batch, idyR, idyC, d2);
              let tmpval = vec4<f32>(dot(xValue, wValue0),
                                     dot(xValue, wValue1),
                                     dot(xValue, wValue2),
                                     dot(xValue, wValue3));
              dotProd[0] = dotProd[0] + tmpval;
              xValue = getDy(batch, idyR, idyC2, d2);
              dotProd[1] = dotProd[1] + vec4<f32>(dot(xValue, wValue0),
                                                  dot(xValue, wValue1),
                                                  dot(xValue, wValue2),
                                                  dot(xValue, wValue3));
            }
          } else if (bDyCVal) {
            let d2Length = uniforms.outBackprop[3];
            for (var d2 = 0; d2 < d2Length; d2 = d2 + 4) {
              let wValue0 = getW(wRPerm, wCPerm, d1, d2);
              let wValue1 = getW(wRPerm, wCPerm, d1 + 1, d2);
              let wValue2 = getW(wRPerm, wCPerm, d1 + 2, d2);
              let wValue3 = getW(wRPerm, wCPerm, d1 + 3, d2);
              var xValue =  getDy(batch, idyR, idyC, d2);
              let tmpval = vec4<f32>(dot(xValue, wValue0),
                                     dot(xValue, wValue1),
                                     dot(xValue, wValue2),
                                     dot(xValue, wValue3));
              dotProd[0] = dotProd[0] + tmpval;
            }
          } else if (bDyCVal2) {
            let d2Length = uniforms.outBackprop[3];
            for (var d2 = 0; d2 < d2Length; d2 = d2 + 4) {
              let wValue0 = getW(wRPerm, wCPerm, d1, d2);
              let wValue1 = getW(wRPerm, wCPerm, d1 + 1, d2);
              let wValue2 = getW(wRPerm, wCPerm, d1 + 2, d2);
              let wValue3 = getW(wRPerm, wCPerm, d1 + 3, d2);
              var xValue =  getDy(batch, idyR, idyC2, d2);
              let tmpval = vec4<f32>(dot(xValue, wValue0),
                                     dot(xValue, wValue1),
                                     dot(xValue, wValue2),
                                     dot(xValue, wValue3));
              dotProd[1] = dotProd[1] + tmpval;
            }
          }
        }
      }

      for (var i = 0; i < ${this.workPerThread}; i = i + 1) {
        let coords = vec4<i32>(batch, r, c + i, d1);
        if (coordsInBounds4D(coords, uniforms.outShape)) {
          setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], dotProd[i]);
        }
      }
    }
    `;
		return this.isVec4 ? `
    ${r}
    ` : `
    ${i("index")} {
      if(index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let batch = coords[0];
        let d1 = coords[${n}];

        let dyCorner = vec2<i32>(coords[${e}], coords[${t}]) - uniforms.pads;
        let dyRCorner = dyCorner.x;
        let dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        var dotProd = 0.0;
        for (var wR = 0; wR < uniforms.filterDims.x; wR = wR + 1) {
          let dyR = (f32(dyRCorner) + f32(wR)) / f32(uniforms.strides.x);
          let wRPerm = uniforms.filterDims.x - 1 - wR;
          if (dyR < 0.0 || dyR >= f32(uniforms.outBackprop[1]) || fract(dyR) > 0.0 ||
              wRPerm < 0) {
            continue;
          }
          let idyR = i32(dyR);

          for (var wC = 0; wC < uniforms.filterDims.y; wC = wC + 1) {
            let dyC = (f32(dyCCorner) + f32(wC)) / f32(uniforms.strides.y);
            let wCPerm = uniforms.filterDims.y - 1 - wC;
            if (dyC < 0.0 || dyC >= f32(uniforms.outBackprop[2]) ||
                fract(dyC) > 0.0 || wCPerm < 0) {
              continue;
            }
            let idyC = i32(dyC);

            for (var d2 = 0; d2 < uniforms.outBackprop[3]; d2 = d2 + 1) {
              let xValue = ${this.isChannelsLast ? "getDy(batch, idyR, idyC, d2)" : "getDy(batch, d2, idyR, idyC)"};
              let wValue = getW(wRPerm, wCPerm, d1, d2);
              dotProd = dotProd + xValue * wValue;
            }
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }
  `;
	}
}, oy = class {
	constructor(e) {
		this.variableNames = ["x", "dy"], this.uniforms = "pads : vec2<i32>, strides : vec2<i32>, batchSize : i32, outHeight : i32, outWidth : i32, inHeight : i32, inWidth : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.filterShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.isChannelsLast = e.dataFormat === "channelsLast", this.shaderKey = `conv2DDerFilter_${this.isChannelsLast}`;
	}
	getUserCode() {
		return `
    ${i("index")} {
      if(index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let wR = coords[0];
        let wC = coords[1];
        let d1 = coords[2];
        let d2 = coords[3];

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        var dotProd = 0.0;
        for (var b = 0; b < uniforms.batchSize; b = b + 1) {
          for (var yR = 0; yR < uniforms.outHeight; yR = yR + 1) {
            let xR = wR + yR * uniforms.strides[0] - uniforms.pads[0];
            if (xR < 0 || xR >= uniforms.inHeight) {
              continue;
            }

            for (var yC = 0; yC < uniforms.outWidth; yC = yC + 1) {
              let xC = wC + yC * uniforms.strides[1] - uniforms.pads[1];

              if (xC < 0 || xC >= uniforms.inWidth) {
                continue;
              }

              if (${this.isChannelsLast}) {
                let dyValue = getDy(b, yR, yC, d2);
                let xValue = getX(b, xR, xC, d1);
                dotProd = dotProd + xValue * dyValue;
              } else {
                let dyValue = getDy(b, d2, yR, yC);
                let xValue = getX(b, d1, xR, xC);
                dotProd = dotProd + xValue * dyValue;
              }
            }
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }
  `;
	}
}, sy = class {
	constructor(e) {
		this.variableNames = ["x", "dy"], this.uniforms = "pads : vec3<i32>, strides : vec3<i32>, batchSize : i32, outDepth : i32,\n       outHeight : i32, outWidth : i32, inDepth : i32, inHeight : i32, inWidth : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.filterShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "conv3DDerFilter";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if(index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let wF = coords.x;
        let wR = coords.y;
        let wC = coords.z;
        let d1 = coords.w;
        let d2 = coords.u;

        var dotProd = 0.0;
        for (var b = 0; b < uniforms.batchSize; b++) {
          for (var yF = 0; yF < uniforms.outDepth; yF++) {
            let xF = wF + yF * uniforms.strides[0] - uniforms.pads[0];
            if (xF < 0 || xF >= uniforms.inDepth) {
              continue;
            }

            for (var yR = 0; yR < uniforms.outHeight; yR++) {
              let xR = wR + yR * uniforms.strides[1] - uniforms.pads[1];
              if (xR < 0 || xR >= uniforms.inHeight) {
                continue;
              }

              for (var yC = 0; yC < uniforms.outWidth; yC++) {
                let xC = wC + yC * uniforms.strides[2] - uniforms.pads[2];
                if (xC < 0 || xC >= uniforms.inWidth) {
                  continue;
                }

                let dyValue = getDy(b, yF, yR, yC, d2);
                let xValue = getX(b, xF, xR, xC, d1);
                dotProd += xValue * dyValue;
              }
            }
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }
  `;
	}
}, cy = class {
	constructor(e) {
		this.variableNames = ["dy", "W"], this.uniforms = "filterDims : vec3<i32>, pads : vec3<i32>, strides : vec3<i32>,\n      outDepth : i32, outHeight : i32, outWidth : i32, outChannels : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.inShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "conv3DDerInput";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if(index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let batch = coords.x;
        let d1 = coords.u;

        let dyCorner = vec3<i32>(coords.y, coords.z, coords.w) - uniforms.pads;
        let dyFCorner = dyCorner.x;
        let dyRCorner = dyCorner.y;
        let dyCCorner = dyCorner.z;

        var dotProd = 0.0;
        for (var wF = 0; wF < uniforms.filterDims[0]; wF++) {
          let dyF = f32(dyFCorner + wF) / f32(uniforms.strides[0]);
          if (dyF < 0.0 || dyF >= f32(uniforms.outDepth) || fract(dyF) > 0.0) {
            continue;
          }
          let idyF = i32(dyF);

          let wFPerm = uniforms.filterDims[0] - 1 - wF;

          for (var wR = 0; wR < uniforms.filterDims[1]; wR++) {
            let dyR = f32(dyRCorner + wR) / f32(uniforms.strides[1]);

            if (dyR < 0.0 || dyR >= f32(uniforms.outHeight) || fract(dyR) > 0.0) {
              continue;
            }
            let idyR = i32(dyR);

            let wRPerm = uniforms.filterDims[1] - 1 - wR;

            for (var wC = 0; wC < uniforms.filterDims[2]; wC++) {
              let dyC = f32(dyCCorner + wC) / f32(uniforms.strides[2]);

              if (dyC < 0.0 || dyC >= f32(uniforms.outWidth) || fract(dyC) > 0.0) {
                continue;
              }
              let idyC = i32(dyC);

              let wCPerm = uniforms.filterDims[2] - 1 - wC;

              for (var d2 = 0; d2 < uniforms.outChannels; d2++) {
                let xValue = getDy(batch, idyF, idyR, idyC, d2);
                let wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }
  `;
	}
}, ly = {
	kernelName: ei,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Conv2DBackpropFilter.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, dy: a } = t, { strides: o, pad: s, dataFormat: c, dimRoundingMode: l, filterShape: u } = r, d = hc(c), f = F(i.shape, u, o, 1, s, l, !1, d), p = new oy(f), m = [
			{
				type: "int32",
				data: [f.padInfo.top, f.padInfo.left]
			},
			{
				type: "int32",
				data: [f.strideHeight, f.strideWidth]
			},
			{
				type: "int32",
				data: [f.batchSize]
			},
			{
				type: "int32",
				data: [f.outHeight]
			},
			{
				type: "int32",
				data: [f.outWidth]
			},
			{
				type: "int32",
				data: [f.inHeight]
			},
			{
				type: "int32",
				data: [f.inWidth]
			}
		];
		return n.runWebGPUProgram(p, [i, a], i.dtype, m);
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/conv_backprop_mm_webgpu.js
function uy(e = 4) {
	let t = (e) => {
		switch (e) {
			case 1: return "return W[getIndexFromCoords4D(coord, uniforms.wShape)];";
			case 4: return "\n            let coord1 = vec4<i32>(coordX, coordY, col + 1, rowInner);\n            let coord2 = vec4<i32>(coordX, coordY, col + 2, rowInner);\n            let coord3 = vec4<i32>(coordX, coordY, col + 3, rowInner);\n            let v0 = W[getIndexFromCoords4D(coord, uniforms.wShape)];\n            let v1 = W[getIndexFromCoords4D(coord1, uniforms.wShape)];\n            let v2 = W[getIndexFromCoords4D(coord2, uniforms.wShape)];\n            let v3 = W[getIndexFromCoords4D(coord3, uniforms.wShape)];\n            return vec4<f32>(v0, v1, v2, v3);\n            ";
			default: throw Error(`innerElementSize ${e} is not supported.`);
		}
	}, n = `if (row < uniforms.dimAOuter && col < uniforms.dimInner) {
        
      let outRow = row / uniforms.outShape[2];
      let outCol = row % uniforms.outShape[2];

      let WRow = col / (uniforms.filterDims[1] * uniforms.outBackprop[3]);
      let WCol = col / uniforms.outBackprop[3] % uniforms.filterDims[1];
      let xR = f32(outRow - uniforms.pads[0] + WRow) / f32(uniforms.strides[0]);
      let xC = f32(outCol - uniforms.pads[1] + WCol) / f32(uniforms.strides[1]);
      if (xR < 0.0 || xR >= f32(uniforms.outBackprop[1]) || fract(xR) > 0.0) {
        return ${h(e)}(0.0);
      }
      if (xC < 0.0 || xC >= f32(uniforms.outBackprop[2]) || fract(xC) > 0.0) {
        return ${h(e)}(0.0);
      }
      let coord = vec4<i32>(
          batch,
          i32(xR),
          i32(xC),
          col % uniforms.outBackprop[3]);
      return x[getIndexFromCoords4D(coord, uniforms.xShape)/${e}];
      }
      return ${h(e)}(0.0);`;
	return `
  fn mm_readA(batch: i32, row : i32, col : i32) -> ${h(e)} {
    ${n}
  }

  fn mm_readB(batch: i32, row : i32, col : i32) -> ${h(e)} {
    let coordX = uniforms.filterDims.x - 1 -
        row / (uniforms.filterDims[1] * uniforms.outBackprop[3]);
    let coordY = uniforms.filterDims.y - 1 -
        (row / uniforms.outBackprop[3]) % uniforms.filterDims[1];
    if (row < uniforms.dimInner && col < uniforms.dimBOuter &&
        coordX >= 0 && coordY >= 0) {
      let rowInner = row % uniforms.outBackprop[3];
      let coord = vec4<i32>(coordX, coordY, col, rowInner);
      ${t(e)}
    }
    return ${h(e)}(0.0);
  }

  fn mm_write(batch: i32, row : i32, col : i32, valueInput : ${h(e)}) {
    if (row < uniforms.dimAOuter && col < uniforms.dimBOuter) {
      var value = valueInput;
      let outCoord = vec4<i32>(
          batch,
          row / uniforms.outShape[2],
          row % uniforms.outShape[2],
          col);
      result[getIndexFromCoords4D(outCoord, uniforms.outShape)/${e}] = value;
    }
  }`;
}
var dy = class {
	constructor(t) {
		this.variableNames = ["x", "W"], this.uniforms = "filterDims : vec2<i32>, pads : vec2<i32>, strides : vec2<i32>, outBackprop : vec4<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32,", this.outputShape = t.inShape, E(t.dataFormat === "channelsLast", () => "TODO: NCHW is unimplemented"), this.isVec4 = t.inChannels % 4 == 0 && t.outChannels % 4 == 0, this.dispatchLayout = {
			x: [3],
			y: [1, 2],
			z: [0]
		}, this.workgroupSize = f(this.dispatchLayout, this.outputShape, this.isVec4), this.elementsPerThread = e(this.dispatchLayout, this.outputShape, this.isVec4), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, this.elementsPerThread), this.isVec4 && (this.outputComponent = 4, this.variableComponents = [4, 1]), this.shaderKey = `conv2DDerInputMM_${this.isVec4}_${this.elementsPerThread}`;
	}
	getUserCode() {
		let e = this.isVec4 ? lp(this.elementsPerThread, this.workgroupSize) : fp(this.elementsPerThread, this.workgroupSize);
		return `
    ${uy(this.isVec4 ? 4 : 1)}
    ${e}
    `;
	}
}, fy = {
	kernelName: to,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Conv2DBackpropInput.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { dy: i, filter: a } = t, { inputShape: o, strides: s, pad: c, dataFormat: l, dimRoundingMode: u } = r, d = hc(l), f = F(o, a.shape, s, 1, c, u, !1, d), p = [
			{
				type: "int32",
				data: [f.filterHeight, f.filterWidth]
			},
			{
				type: "int32",
				data: [f.filterHeight - 1 - f.padInfo.top, f.filterWidth - 1 - f.padInfo.left]
			},
			{
				type: "int32",
				data: [f.strideHeight, f.strideWidth]
			},
			{
				type: "int32",
				data: [
					f.batchSize,
					f.outHeight,
					f.outWidth,
					f.outChannels
				]
			}
		], m;
		if (j().getBool("WEBGPU_USE_NAIVE_CONV2D_TRANSPOSE") || f.dataFormat !== "channelsLast") m = new ay(f);
		else {
			m = new dy(f);
			let e = f.inHeight * f.inWidth, t = f.inChannels, n = f.filterHeight * f.filterWidth * f.outChannels;
			p.push({
				type: "uint32",
				data: [e]
			}, {
				type: "uint32",
				data: [t]
			}, {
				type: "uint32",
				data: [n]
			});
		}
		return n.runWebGPUProgram(m, [i, a], "float32", p);
	}
}, py = class {
	constructor(e) {
		this.variableNames = ["x", "W"], this.uniforms = "filterDims: vec3<i32>, pads: vec3<i32>, strides: vec3<i32>, dilations: vec3<i32>,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.outShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "conv3dnaive";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if (index < uniforms.size) {
        let coords = getOutputCoords();
        let batch = coords.x;
        let d2 = coords.u;

        let xFRCCorner = vec3<i32>(coords.y, coords.z, coords.w) * uniforms.strides - uniforms.pads;
        let xFCorner = xFRCCorner.x;
        let xRCorner = xFRCCorner.y;
        let xCCorner = xFRCCorner.z;

        let inputDepthNearestVec4 = (uniforms.xShape.u / 4) * 4;
        let inputDepthVec4Remainder = uniforms.xShape.u % 4;

        var dotProd = 0.0;
        for (var wF = 0; wF < uniforms.filterDims[0]; wF++) {
          let xF = xFCorner + wF * uniforms.dilations[0];
          if (xF < 0 || xF >= uniforms.xShape.y) {
            continue;
          }

          for (var wR = 0; wR < uniforms.filterDims[1]; wR++) {
            let xR = xRCorner + wR * uniforms.dilations[1];
            if (xR < 0 || xR >= uniforms.xShape.z) {
              continue;
            }

            for (var wC = 0; wC < uniforms.filterDims[2]; wC++) {
              let xC = xCCorner + wC * uniforms.dilations[2];
              if (xC < 0 || xC >= uniforms.xShape.w) {
                continue;
              }

              for (var d1 = 0; d1 < inputDepthNearestVec4; d1 += 4) {
                let xValues = vec4<f32>(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                let wValues = vec4<f32>(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (inputDepthVec4Remainder == 1) {
                dotProd += getX(batch, xF, xR, xC, inputDepthNearestVec4) *
                  getW(wF, wR, wC, inputDepthNearestVec4, d2);
              } else if (inputDepthVec4Remainder == 2) {
                let xValues = vec2<f32>(
                  getX(batch, xF, xR, xC, inputDepthNearestVec4),
                  getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1)
                );
                let wValues = vec2<f32>(
                  getW(wF, wR, wC, inputDepthNearestVec4, d2),
                  getW(wF, wR, wC, inputDepthNearestVec4 + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (inputDepthVec4Remainder == 3) {
                let xValues = vec3<f32>(
                  getX(batch, xF, xR, xC, inputDepthNearestVec4),
                  getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                  getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2)
                );
                let wValues = vec3<f32>(
                  getW(wF, wR, wC, inputDepthNearestVec4, d2),
                  getW(wF, wR, wC, inputDepthNearestVec4 + 1, d2),
                  getW(wF, wR, wC, inputDepthNearestVec4 + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }`;
	}
}, my = {
	kernelName: po,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Conv3D.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, filter: a } = t, { strides: o, pad: s, dilations: c } = r, l = au(i.shape, a.shape, o, c, s), u = [
			l.padInfo.front,
			l.padInfo.top,
			l.padInfo.left
		], d = [
			{
				type: "int32",
				data: [
					l.filterDepth,
					l.filterHeight,
					l.filterWidth
				]
			},
			{
				type: "int32",
				data: [...u]
			},
			{
				type: "int32",
				data: [
					l.strideDepth,
					l.strideHeight,
					l.strideWidth
				]
			},
			{
				type: "int32",
				data: [
					l.dilationDepth,
					l.dilationHeight,
					l.dilationWidth
				]
			}
		], f = new py(l), p = gr(i.dtype, a.dtype);
		return n.runWebGPUProgram(f, [i, a], p, d);
	}
}, hy = {
	kernelName: ii,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Conv3DBackpropFilterV2.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, dy: a } = t, { strides: o, pad: s, filterShape: c } = r, l = au(i.shape, c, o, 1, s), u = new sy(l), d = [
			{
				type: "int32",
				data: [
					l.padInfo.front,
					l.padInfo.top,
					l.padInfo.left
				]
			},
			{
				type: "int32",
				data: [
					l.strideDepth,
					l.strideHeight,
					l.strideWidth
				]
			},
			{
				type: "int32",
				data: [l.batchSize]
			},
			{
				type: "int32",
				data: [l.outDepth]
			},
			{
				type: "int32",
				data: [l.outHeight]
			},
			{
				type: "int32",
				data: [l.outWidth]
			},
			{
				type: "int32",
				data: [l.inDepth]
			},
			{
				type: "int32",
				data: [l.inHeight]
			},
			{
				type: "int32",
				data: [l.inWidth]
			}
		];
		return n.runWebGPUProgram(u, [i, a], a.dtype, d);
	}
}, gy = {
	kernelName: ua,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Conv3DBackpropInputV2.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { dy: i, filter: a } = t, { strides: o, pad: s, inputShape: c } = r, l = au(c, a.shape, o, 1, s), u = new cy(l), d = [
			{
				type: "int32",
				data: [
					l.filterDepth,
					l.filterHeight,
					l.filterWidth
				]
			},
			{
				type: "int32",
				data: [
					l.filterDepth - 1 - l.padInfo.front,
					l.filterHeight - 1 - l.padInfo.top,
					l.filterWidth - 1 - l.padInfo.left
				]
			},
			{
				type: "int32",
				data: [
					l.strideDepth,
					l.strideHeight,
					l.strideWidth
				]
			},
			{
				type: "int32",
				data: [l.outDepth]
			},
			{
				type: "int32",
				data: [l.outHeight]
			},
			{
				type: "int32",
				data: [l.outWidth]
			},
			{
				type: "int32",
				data: [l.outChannels]
			}
		];
		return n.runWebGPUProgram(u, [i, a], i.dtype, d);
	}
}, _y = {
	kernelName: "Cos",
	backendName: "webgpu",
	kernelFunc: q({ opType: z.COS })
}, e2 = q({ opType: z.COSH }), t2 = {
	kernelName: ns,
	backendName: "webgpu",
	kernelFunc: e2
}, n2 = class {
	constructor(e, n, r, i) {
		this.variableNames = [
			"Image",
			"Boxes",
			"BoxInd"
		], this.uniforms = "extrapolationValue : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0;
		let [o] = n;
		this.outputShape = [
			o,
			r[0],
			r[1],
			e
		], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.methodId = +(i === "bilinear"), this.cropHeightBiggerThan1 = this.outputShape[1] > 1, this.cropWidthBiggerThan1 = this.outputShape[2] > 1, this.shaderKey = `cropAndResize_${this.methodId}_${this.cropHeightBiggerThan1}_${this.cropWidthBiggerThan1}`;
	}
	getUserCode() {
		let [e, t] = ["f32(uniforms.imageShape[1] - 1)", "f32(uniforms.imageShape[2] - 1)"], [n, r, a] = this.cropHeightBiggerThan1 ? [
			`(${e} / f32(uniforms.outShape[1] - 1))`,
			"(y2-y1) * height_ratio",
			`y1*${e} + f32(y)*(height_scale)`
		] : [
			"0.0",
			"0.0",
			`0.5 * (y1+y2) * ${e}`
		], [o, s, c] = this.cropWidthBiggerThan1 ? [
			`(${t} / f32(uniforms.outShape[2] - 1))`,
			"(x2-x1) * width_ratio",
			`x1*${t} + f32(x)*(width_scale)`
		] : [
			"0.0",
			"0.0",
			`0.5 * (x1+x2) * ${t}`
		];
		return `
    ${i("index")} {
      if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let height_ratio = f32(${n});
        let width_ratio = f32(${o});
        let b = coords[0];
        let y = coords[1];
        let x = coords[2];
        let d = coords[3];
        // get box vals
        let y1 = getBoxes(b, 0);
        let x1 = getBoxes(b, 1);
        let y2 = getBoxes(b, 2);
        let x2 = getBoxes(b, 3);
        // get image in batch index
        let bInd = i32(round(getBoxInd(b)));
        if(bInd < 0 || bInd >= uniforms.outShape[0]) {
          return;
        }
        let height_scale = ${r};
        let width_scale = ${s};
        let in_y = ${a};
        if( in_y < 0.0 || in_y > ${e} ) {
          setOutputAtIndex(index, uniforms.extrapolationValue);
          return;
        }
        let in_x = ${c};
        if( in_x < 0.0 || in_x > ${t} ) {
          setOutputAtIndex(index, uniforms.extrapolationValue);
          return;
        }
        let sourceFracIndexCR = vec2<f32>(in_x,in_y);
        if(${this.methodId} == 1) {
          // Compute the four integer indices.
          let sourceFloorCR = vec2<i32>(sourceFracIndexCR);
          let sourceCeilCR = vec2<i32>(ceil(sourceFracIndexCR));
          let topLeft = getImage(bInd, sourceFloorCR.y, sourceFloorCR.x, d);
          let bottomLeft = getImage(bInd, sourceCeilCR.y, sourceFloorCR.x, d);
          let topRight = getImage(bInd, sourceFloorCR.y, sourceCeilCR.x, d);
          let bottomRight = getImage(bInd, sourceCeilCR.y, sourceCeilCR.x, d);
          let fracCR = sourceFracIndexCR - vec2<f32>(sourceFloorCR);
          let top = topLeft + (topRight - topLeft) * fracCR.x;
          let bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          let newValue = top + (bottom - top) * fracCR.y;
          setOutputAtIndex(index, newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          let sourceNearestCR = vec2<i32>(floor(
            sourceFracIndexCR + vec2<f32>(0.5,0.5)));
          let newValue = getImage(
            bInd, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutputAtIndex(index, newValue);
        }
      }
    }
    `;
	}
}, r2 = {
	kernelName: si,
	backendName: "webgpu",
	kernelFunc: (e) => {
		let { inputs: t, backend: n, attrs: r } = e, { image: i, boxes: a, boxInd: o } = t, { cropSize: s, method: c, extrapolationValue: l } = r, u = new n2(i.shape[3], a.shape, s, c), d = [{
			type: "float32",
			data: [l]
		}];
		return n.runWebGPUProgram(u, [
			i,
			a,
			o
		], "float32", d);
	}
}, i2;
{
	let e = i2 ||= {};
	e.Prod = "*", e.Sum = "+";
}
var a2 = class {
	constructor(e, n, r, i) {
		this.variableNames = ["x"], this.uniforms = "index : f32,", this.size = !0, this.workgroupSize = [
			128,
			1,
			1
		], this.outputShape = n, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.exclusive = r, this.reverse = i, this.op = e, this.shaderKey = `cum_${this.op}_${this.exclusive}_${this.reverse}`;
	}
	getUserCode() {
		let e = this.outputShape.length, t = this.op === i2.Prod ? "1.0" : "0.0", n = this.exclusive ? t : `getX(${o2(e, "coords", this.op)})`, r = this.outputShape[this.outputShape.length - 1], a = "", o = "";
		return this.exclusive ? (a = this.reverse ? `end != ${r - 1}` : "end != 0", o = this.reverse ? "end + 1" : "end - 1") : (a = this.reverse ? `end + pow2 < ${r}` : "end >= pow2", o = this.reverse ? "end + pow2" : "end - pow2"), `
      ${i("index")} {
       if (index < uniforms.size) {
         var coords = getCoordsFromIndex(index);

         let end = ${s2(e, "coords", this.op)};
         var val = ${n};
         let pow2 = i32(pow(2.0, uniforms.index));
         if (${a}) {
           let idx = ${o};
           ${s2(e, "coords", this.op)} = idx;
           val ${this.op}= getX(${o2(e, "coords", this.op)});
         }
         setOutputAtIndex(index, val);
       }
      }
    `;
	}
};
function o2(e, t, n) {
	if (e === 1) return `${t}`;
	if (e === 2) return `${t}.x, ${t}.y`;
	if (e === 3) return `${t}.x, ${t}.y, ${t}.z`;
	if (e === 4) return `${t}.x, ${t}.y, ${t}.z, ${t}.w`;
	throw Error(`Cumulative ${n} for rank ${e} is not yet supported`);
}
function s2(e, t, n) {
	if (e === 1) return `${t}`;
	if (e === 2) return `${t}.y`;
	if (e === 3) return `${t}.z`;
	if (e === 4) return `${t}.w`;
	throw Error(`Cumulative ${n} for rank ${e} is not yet supported`);
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Cum_impl.js
function c2(e, t, n, r, i, a) {
	let o = t.shape.length, s = ll([r], o), c = t;
	s != null && (c = Y({
		inputs: { x: t },
		backend: n,
		attrs: { perm: s }
	}));
	let l = ol(1, o)[0];
	if (l !== o - 1) throw Error(`WebGPU cumprod shader expects an inner-most axis=${t.shape.length - 1} but got axis=${r}`);
	let u = c.shape[l], d = W({
		inputs: { x: c },
		backend: n
	});
	for (let t = 0; t <= Math.ceil(Math.log2(u)) - 1; t++) {
		let r = new a2(e, c.shape, !1, a), i = d, o = [{
			type: "float32",
			data: [t]
		}];
		d = n.runWebGPUProgram(r, [d], d.dtype, o), n.disposeData(i.dataId);
	}
	if (i) {
		let t = new a2(e, c.shape, i, a), r = d;
		d = n.runWebGPUProgram(t, [d], d.dtype, [{
			type: "float32",
			data: [0]
		}]), n.disposeData(r.dataId);
	}
	if (s != null) {
		let e = ru(s), t = Y({
			inputs: { x: d },
			backend: n,
			attrs: { perm: e }
		});
		return n.disposeData(d.dataId), n.disposeData(c.dataId), t;
	}
	return d;
}
var l2 = {
	kernelName: di,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Cumprod.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { axis: a, exclusive: o, reverse: s } = r;
		return c2(i2.Prod, i, n, a, o, s);
	}
}, u2 = {
	kernelName: ro,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Cumsum.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { axis: a, exclusive: o, reverse: s } = r;
		return c2(i2.Sum, i, n, a, o, s);
	}
}, d2 = {
	kernelName: pa,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/DenseBincount.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, weights: a } = t, { size: o, binaryOutput: s } = r, c = i.shape.length === 1, l = P(a.shape) > 0, u = a.dtype, d = c ? [i.shape[0]] : [i.shape[0], i.shape[1]], f = U({
			backend: n,
			attrs: {
				shape: c ? [o] : [i.shape[0], o],
				value: 0,
				dtype: u
			}
		}), p = new c0(d, l, s), m = [{
			type: "int32",
			data: [o]
		}], h = l ? [i, a] : [i];
		return n.runWebGPUProgram(p, h, u, m, f);
	}
}, f2 = class {
	constructor(e, n) {
		this.variableNames = ["x"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.uniforms = "blockSize : i32,", this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = `depthToSpace_${n}`, this.dataFormat = n;
	}
	getUserCode() {
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          let b = coords[0];
          let h = ${this.getHeightCoordString()};
          let w = ${this.getWidthCoordString()};
          let d = ${this.getDepthCoordString()};

          let in_h = h / uniforms.blockSize;
          let offset_h = h % uniforms.blockSize;
          let in_w = w / uniforms.blockSize;
          let offset_w = w % uniforms.blockSize;
          let offset_d = (offset_h * uniforms.blockSize + offset_w) *
            ${this.getOutputDepthSize()};
          let in_d = d + offset_d;

          let rlt = ${this.getInputSamplingString()};
          setOutputAtIndex(index, rlt);
        }
      }`;
	}
	getHeightCoordString() {
		return this.dataFormat === "NHWC" ? "coords[1]" : "coords[2]";
	}
	getWidthCoordString() {
		return this.dataFormat === "NHWC" ? "coords[2]" : "coords[3]";
	}
	getDepthCoordString() {
		return this.dataFormat === "NHWC" ? "coords[3]" : "coords[1]";
	}
	getOutputDepthSize() {
		return this.dataFormat === "NHWC" ? "uniforms.outShape[3]" : "uniforms.outShape[1]";
	}
	getInputSamplingString() {
		return this.dataFormat === "NHWC" ? "getX(b, in_h, in_w, in_d)" : "getX(b, in_d, in_h, in_w)";
	}
}, p2 = {
	kernelName: ea,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/DepthToSpace.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { blockSize: a, dataFormat: o } = r, s = i.shape[0], c = o === "NHWC" ? i.shape[1] : i.shape[2], l = o === "NHWC" ? i.shape[2] : i.shape[3], u = o === "NHWC" ? i.shape[3] : i.shape[1], d = c * a, f = l * a, p = u / (a * a), m = o === "NHWC" ? [
			s,
			d,
			f,
			p
		] : [
			s,
			p,
			d,
			f
		], h = [{
			type: "int32",
			data: [a]
		}], g = new f2(m, o);
		return n.runWebGPUProgram(g, [i], i.dtype, h);
	}
}, m2 = class {
	constructor(e, t, n, r = !1, i = null, o = !1) {
		this.variableNames = ["x", "W"], this.uniforms = "pads : vec2<i32>, inDims : vec2<i32>,", this.workgroupSize = [
			16,
			16,
			1
		], this.outputShape = e, this.dispatchLayout = {
			x: [3],
			y: [2],
			z: [0, 1]
		}, this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), r && this.variableNames.push("bias"), o && this.variableNames.push("preluActivationWeights"), this.addBias = r, this.activation = i, this.hasPreluActivation = o, this.filterHeight = t, this.filterWidth = n, this.shaderKey = `depthwiseNCHW_${this.activation}_${this.filterHeight}_${this.filterWidth}`;
	}
	getUserCode() {
		let e = this.filterWidth * this.filterHeight, t = this.workgroupSize[0] * this.workgroupSize[1] * this.workgroupSize[2], n = this.workgroupSize[1] + this.filterHeight - 1, r = this.workgroupSize[0] + this.filterWidth - 1;
		return `
      ${V(this.activation, this.hasPreluActivation, !1, 4)}

      var<workgroup> mm_Asub : array<array<f32, ${r}>, ${n}>;
      var<workgroup> mm_Bsub : array<array<f32, ${this.filterWidth}>, ${this.filterHeight}>;
      fn readX(batch : i32, channel : i32, row : i32, col : i32) -> f32 {
        var value = 0.0;
        if (row >=0 && row < uniforms.inDims[0] && col >=0 && col < uniforms.inDims[1])
        {
          value = getX(batch, channel, row, col);
        }
        return value;
      }

      ${i()} {
        let coords = getOutputCoords();
        let batch = coords[0];
        let xRCCorner = vec2<i32>(coords.zw) - uniforms.pads;
        let channelMul = uniforms.wShape[3];
        let d1 = coords[1] / channelMul;
        let q = coords[1] % channelMul;

        let inputRowStart = xRCCorner.x;
        let inputColStart = xRCCorner.y;

        let localRow = i32(localId.y);
        let localCol = i32(localId.x);

        // Load one tile of X into local memory.
        for (var inputRow = localRow; inputRow < ${n}; inputRow = inputRow + ${this.workgroupSize[1]}) {
          for (var inputCol = localCol; inputCol < ${r}; inputCol = inputCol + ${this.workgroupSize[0]}) {
            let rowOffset = inputRow - localRow;
            let colOffset = inputCol - localCol;
            mm_Asub[inputRow][inputCol] = readX(batch, d1, inputRowStart + rowOffset, inputColStart + colOffset);
          }
        }

        // Load one tile of W into local memory.
        var wIndex = i32(localIndex);
        ${e < t ? `if (wIndex < ${e})` : `for(; wIndex < ${e}; wIndex = wIndex + ${t})`}

        {
          let wRow = wIndex / ${this.filterWidth};
          let wCol = wIndex % ${this.filterWidth};
          mm_Bsub[wRow][wCol] = getW(wRow, wCol, d1, q);
        }

        workgroupBarrier();

        var value = 0.0;
        for (var wR = 0; wR < ${this.filterHeight}; wR = wR + 1) {
          for (var wC = 0; wC < ${this.filterWidth}; wC = wC + 1) {
            let xVal = mm_Asub[localRow + wR][localCol + wC];
            let wVal = mm_Bsub[wR][wC];
            value = fma(xVal, wVal, value);
          }
        }
        ${H(this.addBias, this.activation)}
        if (coordsInBounds4D(coords, uniforms.outShape)) {
          setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
        }
      }
    `;
	}
}, h2 = class {
	constructor(e, n = !1, r = null, i = !1) {
		this.variableNames = ["x", "W"], this.uniforms = "pads : vec2<i32>, inDims : vec2<i32>, virtualWidth : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.workPerThread = 4, this.outputComponent = 4, this.outputShape = e.outShape, this.virtualWidth = Math.ceil(this.outputShape[2] / this.workPerThread) * this.workPerThread;
		let o = [
			this.outputShape[0],
			this.outputShape[1],
			this.virtualWidth,
			this.outputShape[3]
		];
		this.dispatchLayout = t(o), this.dispatch = a(this.dispatchLayout, o, this.workgroupSize, [
			this.outputComponent * this.workPerThread,
			1,
			1
		]), E(e.dataFormat === "channelsLast", () => "TODO: NCHW is unimplemented"), n && this.variableNames.push("bias"), i && this.variableNames.push("preluActivationWeights"), this.convInfo = e, this.addBias = n, this.activation = r, this.hasPreluActivation = i, this.shaderKey = `depthwiseVec4_${r}_${this.convInfo.filterHeight}_${this.convInfo.filterWidth}_${this.convInfo.strideHeight}_${this.convInfo.strideWidth}_${this.workPerThread}`;
	}
	getUserCode() {
		let e = (this.workPerThread - 1) * this.convInfo.strideWidth + this.convInfo.filterWidth, t = this.convInfo.strideHeight, n = this.convInfo.strideWidth;
		return `
      ${V(this.activation, this.hasPreluActivation, !0, 4)}
      fn readX(batch : i32, row : i32, col : i32, channel : i32) -> vec4<f32> {
        var value = vec4<f32>(0.0);
        if (col >=0 && col < uniforms.inDims[1]) {
          value = getX(batch, row, col, channel);
        }
        return value;
      }

      ${i("index")} {
        let width0 = uniforms.outShape[3] / ${this.outputComponent};
        let d1 = (index % width0) * ${this.outputComponent};
        var index1 = index / width0;
        let width1 = uniforms.virtualWidth / ${this.workPerThread};
        let c = (index1 % width1) * ${this.workPerThread};
        index1 = index1 / width1;
        let r = index1 % uniforms.outShape[1];
        let batch = index1 / uniforms.outShape[1];

        let xRCCorner = vec2<i32>(r, c) * vec2<i32>(${t}, ${n}) - uniforms.pads;

        let xRCorner = xRCCorner.x;
        let xCCorner = xRCCorner.y;
        var xVals : array<vec4<f32>, ${e}>;
        var dotProd : array<vec4<f32>, ${this.workPerThread}>;
        for (var i = 0; i < ${this.workPerThread}; i++) {
          dotProd[i] = vec4<f32>(0.0);
        }

        // Use constant instead of uniform can give better performance.
        for (var wR = 0; wR < ${this.convInfo.filterHeight}; wR = wR + 1) {
          let xR = xRCorner + wR;
          if (xR >=0 && xR < uniforms.inDims[0]) {
            for (var i = 0; i < ${e}; i++) {
              xVals[i] = readX(batch, xR, xCCorner + i, d1);
            }
            for (var wC = 0; wC < ${this.convInfo.filterWidth}; wC = wC + 1) {
              let wValue = getW(wR, wC, d1, 0);
              for (var i = 0; i < ${this.workPerThread}; i++) {
                dotProd[i] = fma(xVals[i * ${n} + wC], wValue, dotProd[i]);
              }
            }
          }
        }

        for (var i = 0; i < ${this.workPerThread}; i = i + 1) {
          let coords = vec4<i32>(batch, r, c + i, d1);
          if (coordsInBounds4D(coords, uniforms.outShape)) {
            var value = dotProd[i];
            ${H(this.addBias, this.activation)}
            setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
          }
        }
      }
    `;
	}
}, g2 = class {
	constructor(e, n = !1, r = null, i = !1) {
		this.variableNames = ["x", "W"], this.uniforms = "pads : vec2<i32>, inDims : vec2<i32>, filterHeight : i32,\n      filterWidth : i32, strides : vec2<i32>, dilations : vec2<i32>,", this.workgroupSize = [
			256,
			1,
			1
		], this.size = !0, this.outputShape = e.outShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.isChannelsLast = e.dataFormat === "channelsLast", n && this.variableNames.push("bias"), i && this.variableNames.push("preluActivationWeights"), this.convInfo = e, this.addBias = n, this.activation = r, this.hasPreluActivation = i, this.shaderKey = `depthwise_${this.activation}_${this.isChannelsLast}`;
	}
	getUserCode() {
		let e = this.isChannelsLast ? "getX(batch, xR, xC, d1);" : "getX(batch, d1, xR, xC);";
		return `
      ${V(this.activation, this.hasPreluActivation, !1, 4)}

      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getOutputCoords();
          let batch = coords[0];
          let xRCCorner = vec2<i32>(coords.${this.isChannelsLast ? "yz" : "zw"}) * uniforms.strides - uniforms.pads;
          let d2 = coords[${this.isChannelsLast ? 3 : 1}];
          let channelMul = uniforms.wShape[3];
          let d1 = d2 / channelMul;
          let q = d2 % channelMul;

          let inputRowStart = xRCCorner.x;
          let inputColStart = xRCCorner.y;
          let inputRowEnd = inputRowStart + uniforms.filterHeight *
              uniforms.dilations[0];
          let inputColEnd = inputColStart + uniforms.filterWidth *
              uniforms.dilations[1];

          // Convolve x(?, ?, d1)|x(d1, ?, ?) with w(:, :, d1, q) to get
          // y(yR, yC, d2)|y(d2, yR, yC). ? = to be determined. : = across all
          // values in that axis. x(?, ?, d1) and y(yR, yC, d2) is for NHWC.
          // x(d1, ?, ?) and y(d2, yR, yC) is for NCHW.
          var value = 0.0;

          // Extract if checking out of for loop for performance.
          if (inputRowStart >= 0 && inputColStart >= 0 &&
            inputRowEnd < uniforms.inDims[0] &&
                inputColEnd < uniforms.inDims[1]) {
              for (var wR = 0; wR < uniforms.filterHeight; wR = wR + 1) {
                let xR = inputRowStart + wR * uniforms.dilations[0];

                for (var wC = 0; wC < uniforms.filterWidth; wC = wC + 1) {
                  let xC = inputColStart + wC * uniforms.dilations[1];

                  let xVal = ${e};
                  let wVal = getW(wR, wC, d1, q);
                  value = value + xVal * wVal;
                }
              }
            } else {
              for (var wR = 0; wR < uniforms.filterHeight; wR = wR + 1) {
                let xR = inputRowStart + wR * uniforms.dilations[0];

                if (xR < 0 || xR >= uniforms.inDims[0]) {
                  continue;
                }

                for (var wC = 0; wC < uniforms.filterWidth; wC = wC + 1) {
                  let xC = inputColStart + wC * uniforms.dilations[1];

                  if (xC < 0 || xC >= uniforms.inDims[1]) {
                    continue;
                  }

                  let xVal = ${e};
                  let wVal = getW(wR, wC, d1, q);
                  value = value + xVal * wVal;
                }
              }
            }
            ${H(this.addBias, this.activation)}
          setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
        }
      }
    `;
	}
}, _2 = {
	kernelName: mi,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/DepthwiseConv2dNative.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, filter: a } = t, { strides: o, pad: s, dataFormat: c, dilations: l, dimRoundingMode: u } = r, d = hc(c), f = l;
		f ??= [1, 1];
		let p = F(i.shape, a.shape, o, f, s, u, !0, d), m = [{
			type: "int32",
			data: [p.padInfo.top, p.padInfo.left]
		}, {
			type: "int32",
			data: [p.inHeight, p.inWidth]
		}], h = p.dataFormat === "channelsLast", g;
		return !h && p.inHeight > 16 && p.inWidth > 16 && p.strideHeight === 1 && p.strideWidth === 1 && p.dilationWidth === 1 && p.dilationHeight === 1 && p.inChannels === p.outChannels ? g = new m2(p.outShape, p.filterHeight, p.filterWidth) : h && p.outHeight > 4 && p.outWidth > 4 && p.strideWidth <= 2 && p.inChannels === p.outChannels && p.dilationHeight === 1 && p.dilationWidth === 1 && p.inChannels % 4 == 0 ? (g = new h2(p), m.push({
			type: "int32",
			data: [g.virtualWidth]
		})) : (g = new g2(p), m.push({
			type: "int32",
			data: [p.filterHeight]
		}, {
			type: "int32",
			data: [p.filterWidth]
		}, {
			type: "int32",
			data: [p.strideHeight, p.strideWidth]
		}, {
			type: "int32",
			data: [p.dilationHeight, p.dilationWidth]
		})), n.runWebGPUProgram(g, [i, a], i.dtype, m);
	}
}, e4 = class {
	constructor(e) {
		this.variableNames = ["x", "dy"], this.uniforms = "strides : vec2<i32>, pads : vec2<i32>, filterDims : vec2<i32>, outHeight : i32,\n      outWidth : i32, inHeight : i32, inWidth : i32, batchSize : i32, channelMul : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.filterShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "depthwise_conv2d_backprop_filter";
	}
	getUserCode() {
		return `
      ${i("index")} {
      if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let wR = coords[0];
        let wC = coords[1];
        let d1 = coords[2];
        let dm = coords[3];
        let d2 = d1 * uniforms.channelMul + dm;

        var dotProd = 0.0;
        for (var b = 0; b < uniforms.batchSize; b++) {
          for (var yR = 0; yR < uniforms.outHeight; yR++) {
            let xR = wR + yR * uniforms.strides[0] - uniforms.pads[0];

            if (xR < 0 || xR >= uniforms.inHeight) {
              continue;
            }

            for (var yC = 0; yC < uniforms.outWidth; yC++) {
              let xC = wC + yC * uniforms.strides[1] - uniforms.pads[1];

              if (xC < 0 || xC >= uniforms.inWidth) {
                continue;
              }

              let dyValue = getDy(b, yR, yC, d2);
              let xValue = getX(b, xR, xC, d1);
              dotProd += xValue * dyValue;
            }
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }
    `;
	}
}, t4 = class {
	constructor(e) {
		this.variableNames = ["dy", "W"], this.uniforms = "strides : vec2<i32>, pads : vec2<i32>, filterDims : vec2<i32>,\n       outHeight : i32, outWidth : i32, channelMul : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.inShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "depthwise_conv2d_backprop_input";
	}
	getUserCode() {
		return `
      ${i("index")} {
      if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let batch = coords[0];
        let d1 = coords[3];
        let dyCorner = coords.yz - uniforms.pads;
        let dyRCorner = dyCorner.x;
        let dyCCorner = dyCorner.y;

        var dotProd = 0.0;
        for (var wR = 0; wR < uniforms.filterDims[0]; wR++) {
          let dyR = f32(dyRCorner + wR) / f32(uniforms.strides[0]);

          if (dyR < 0.0 || dyR >= f32(uniforms.outHeight) || fract(dyR) > 0.0) {
            continue;
          }

          let idyR = i32(dyR);
          let wRPerm = uniforms.filterDims[0] - 1 - wR;

          for (var wC = 0; wC < uniforms.filterDims[1]; wC++) {
            let dyC = f32(dyCCorner + wC) / f32(uniforms.strides[1]);

            if (dyC < 0.0 || dyC >= f32(uniforms.outWidth) || fract(dyC) > 0.0) {
              continue;
            }

            let idyC = i32(dyC);
            let wCPerm = uniforms.filterDims[1] - 1 - wC;

            for (var dm = 0; dm < uniforms.channelMul; dm++) {
              let d2 = d1 * uniforms.channelMul + dm;
              let xValue = getDy(batch, idyR, idyC, d2);
              let wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }
    `;
	}
}, n4 = {
	kernelName: mr,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, dy: a } = t, { strides: o, dilations: s, pad: c, dimRoundingMode: l, filterShape: u } = r, d = F(i.shape, u, o, s, c, l, !0), f = new e4(d), p = [
			{
				type: "int32",
				data: [d.strideHeight, d.strideWidth]
			},
			{
				type: "int32",
				data: [d.padInfo.top, d.padInfo.left]
			},
			{
				type: "int32",
				data: [d.filterHeight, d.filterWidth]
			},
			{
				type: "int32",
				data: [d.outHeight]
			},
			{
				type: "int32",
				data: [d.outWidth]
			},
			{
				type: "int32",
				data: [d.inHeight]
			},
			{
				type: "int32",
				data: [d.inWidth]
			},
			{
				type: "int32",
				data: [d.batchSize]
			},
			{
				type: "int32",
				data: [d.outChannels / d.inChannels]
			}
		];
		return n.runWebGPUProgram(f, [i, a], "float32", p);
	}
}, r4 = {
	kernelName: as,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/DepthwiseConv2dNativeBackpropInput.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { dy: i, filter: a } = t, { strides: o, dilations: s, pad: c, dimRoundingMode: l, inputShape: u } = r, d = F(u, a.shape, o, s, c, l, !0), f = new t4(d), p = [
			{
				type: "int32",
				data: [d.strideHeight, d.strideWidth]
			},
			{
				type: "int32",
				data: [d.filterHeight - 1 - d.padInfo.top, d.filterWidth - 1 - d.padInfo.left]
			},
			{
				type: "int32",
				data: [d.filterHeight, d.filterWidth]
			},
			{
				type: "int32",
				data: [d.outHeight]
			},
			{
				type: "int32",
				data: [d.outWidth]
			},
			{
				type: "int32",
				data: [d.outChannels / d.inChannels]
			}
		];
		return n.runWebGPUProgram(f, [i, a], i.dtype, p);
	}
}, i4 = class {
	constructor(e) {
		this.variableNames = ["x"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = [e, e], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "diag";
	}
	getUserCode() {
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getOutputCoords();
          let value = select(0.0, getX(coords[0]), coords[0] == coords[1]);
          setOutputAtIndex(index, value);
        }
      }
    `;
	}
}, a4 = {
	kernelName: ps,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Diag.js
	function(e) {
		let { inputs: t, backend: n } = e, { x: r } = t, i = [...r.shape, ...r.shape], a = P(r.shape), o = R({
			inputs: { x: r },
			backend: n,
			attrs: { shape: [a] }
		}), s = new i4(a), c = n.runWebGPUProgram(s, [o], o.dtype), l = R({
			inputs: { x: c },
			backend: n,
			attrs: { shape: i }
		});
		return n.disposeData(o.dataId), n.disposeData(c.dataId), l;
	}
}, o4 = class {
	constructor(e) {
		this.variableNames = ["x", "w"], this.uniforms = "filterDims: vec2<i32>, pads: vec2<i32>, strides: vec2<i32>, dilations: vec2<i32>", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.outShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "dilation2d";
	}
	getUserCode() {
		return `
       ${i("index")} {
         if (index < uniforms.size) {
           let neg_infinity = -3.4e38;
           let coords = getOutputCoords();
           let batch = coords.x;
           let d1 = coords.w;
           let outTopLeftCorner = coords.yz * uniforms.strides - uniforms.pads;
           let hBeg = outTopLeftCorner.x;
           let wBeg = outTopLeftCorner.y;

           var curVal = neg_infinity;
           for (var h = 0; h < uniforms.filterDims[0]; h = h + 1) {
             let hIn = hBeg + h * uniforms.dilations[0];

             if (hIn >= 0 && hIn < uniforms.xShape[1]) {
               for (var w = 0; w < uniforms.filterDims[1]; w = w + 1) {
                 let wIn = wBeg + w * uniforms.dilations[1];

                 if (wIn >= 0 && wIn < uniforms.xShape[2]) {
                   let val = getX(batch, hIn, wIn, d1) + getW(h, w, d1);
                   if (val > curVal) {
                     curVal = val;
                   }
                 }
               }
             }
           }

           setOutputAtIndex(index, curVal);
         }
       }
     `;
	}
}, s4 = {
	kernelName: ni,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Dilation2D.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, filter: a } = t, { strides: o, pad: s, dilations: c } = r, l = rl(i.shape, a.shape, o, s, "NHWC", c), u = [l.padInfo.top, l.padInfo.left], d = [
			{
				type: "int32",
				data: [l.filterHeight, l.filterWidth]
			},
			{
				type: "int32",
				data: [...u]
			},
			{
				type: "int32",
				data: [l.strideHeight, l.strideWidth]
			},
			{
				type: "int32",
				data: [l.dilationHeight, l.dilationWidth]
			}
		], f = new o4(l);
		return n.runWebGPUProgram(f, [i, a], i.dtype, d);
	}
}, c4 = class {
	constructor(e, n) {
		if (this.variableNames = [
			"x",
			"w",
			"dy"
		], this.uniforms = "filterDims: vec2<i32>, pads: vec2<i32>, strides: vec2<i32>, dilations: vec2<i32>, dySize: i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.atomic = !0, this.outputShape = e.inShape, this.dispatchLayout = t(e.outShape), this.dispatch = a(this.dispatchLayout, e.outShape, this.workgroupSize), n !== "float32" && n !== "int32") throw Error(`Dilation2DBackpropInput only supports float32 and int32
          types, does not support ${n} type.`);
		this.type = n, this.shaderKey = "dilation2DBackpropInput";
	}
	getUserCode() {
		return `
       ${i("index")} {
         if (index < uniforms.dySize) {
           let coords = getDyCoordsFromIndex(index);
           let b = coords[0];
           let r = coords[1];
           let c = coords[2];
           let d = coords[3];

           let dyCorner = vec2<i32>(r, c) * uniforms.strides - uniforms.pads;
           var curVal = -3.4e38;  // neg_infinity
           var xRMax = 0;
           var xCMax = 0;

           // In the case of multiple argmax branches, we only back-propagate
           // along the last branch, i.e., the one with largest value of
           // 'wR * uniforms.filterDims[1] + wC', similarly to the max-pooling
           // backward routines.
           for (var wR = 0; wR < uniforms.filterDims[0]; wR++) {
             let xR = dyCorner.x + wR * uniforms.dilations[0];

             if (xR >= 0 && xR < uniforms.xShape[1]) {
               for (var wC = 0; wC < uniforms.filterDims[1]; wC++) {
                 let xC = dyCorner.y + wC * uniforms.dilations[1];

                 if (xC >= 0 && xC < uniforms.xShape[2]) {
                   let val = getX(b, xR, xC, d) + getW(wR, wC, d);
                   if (val > curVal) {
                     curVal = val;
                     xRMax = xR;
                     xCMax = xC;
                   }
                 }
               }
             }
           }

           let flatIndexIn = d + uniforms.xShape[3] *
               (xCMax + uniforms.xShape[2] * (xRMax + uniforms.xShape[1] * b));
           let value = getDy(b, r, c, d);
           ${g("&result[flatIndexIn]", "value", this.type)}
         }
       }
     `;
	}
}, l4 = class {
	constructor(e, n, r) {
		if (this.variableNames = [
			"x",
			"w",
			"dy"
		], this.uniforms = "filterDims: vec2<i32>, pads: vec2<i32>, strides: vec2<i32>, dilations: vec2<i32>, dySize: i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.atomic = !0, this.outputShape = e.filterShape, this.dispatchLayout = t(e.outShape), this.dispatch = a(this.dispatchLayout, e.outShape, this.workgroupSize), r !== "float32" && r !== "int32") throw Error(`Dilation2DBackpropFilter only supports float32 and int32
          types, does not support ${r} type.`);
		this.type = r, this.shaderKey = "dilation2DBackpropFilter";
	}
	getUserCode() {
		return `
       ${i("index")} {
         if (index < uniforms.dySize) {
           let coords = getDyCoordsFromIndex(index);
           let b = coords[0];
           let r = coords[1];
           let c = coords[2];
           let d = coords[3];

           let dyCorner = vec2<i32>(r, c) * uniforms.strides - uniforms.pads;
           var curVal = -3.4e38;  // neg_infinity
           var wRMax = 0;
           var wCMax = 0;

           // In the case of multiple argmax branches, we only back-propagate
           // along the last branch, i.e., the one with largest value of
           // 'wR * uniforms.filterDims[1] + wC', similarly to the max-pooling
           // backward routines.
           for (var wR = 0; wR < uniforms.filterDims[0]; wR++) {
             let xR = dyCorner.x + wR * uniforms.dilations[0];

             if (xR >= 0 && xR < uniforms.xShape[1]) {
               for (var wC = 0; wC < uniforms.filterDims[1]; wC++) {
                 let xC = dyCorner.y + wC * uniforms.dilations[1];

                 if (xC >= 0 && xC < uniforms.xShape[2]) {
                   let val = getX(b, xR, xC, d) + getW(wR, wC, d);
                   if (val > curVal) {
                     curVal = val;
                     wRMax = wR;
                     wCMax = wC;
                   }
                 }
               }
             }
           }

           let flatIndexIn = d + uniforms.wShape[2] * (wCMax + wRMax * uniforms.wShape[1]);
           let value = getDy(b, r, c, d);
           ${g("&result[flatIndexIn]", "value", this.type)}
         }
       }
     `;
	}
}, u4 = {
	kernelName: us,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Dilation2DBackpropFilter.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, filter: a, dy: o } = t, { strides: s, pad: c, dilations: l } = r, u = rl(i.shape, a.shape, s, c, "NHWC", l), d = a.dtype, f = new l4(u, a.shape, d), p = [
			{
				type: "int32",
				data: [u.filterHeight, u.filterWidth]
			},
			{
				type: "int32",
				data: [u.padInfo.top, u.padInfo.left]
			},
			{
				type: "int32",
				data: [u.strideHeight, u.strideWidth]
			},
			{
				type: "int32",
				data: [u.dilationHeight, u.dilationWidth]
			},
			{
				type: "int32",
				data: [P(u.outShape)]
			}
		], m = U({
			backend: n,
			attrs: {
				shape: a.shape,
				value: 0,
				dtype: d
			}
		});
		return n.runWebGPUProgram(f, [
			i,
			a,
			o
		], d, p, m);
	}
}, d4 = {
	kernelName: un,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Dilation2DBackpropInput.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, filter: a, dy: o } = t, { strides: s, pad: c, dilations: l } = r, u = rl(i.shape, a.shape, s, c, "NHWC", l), d = i.dtype, f = new c4(u, d), p = [
			{
				type: "int32",
				data: [u.filterHeight, u.filterWidth]
			},
			{
				type: "int32",
				data: [u.padInfo.top, u.padInfo.left]
			},
			{
				type: "int32",
				data: [u.strideHeight, u.strideWidth]
			},
			{
				type: "int32",
				data: [u.dilationHeight, u.dilationWidth]
			},
			{
				type: "int32",
				data: [P(u.outShape)]
			}
		], m = U({
			backend: n,
			attrs: {
				shape: u.inShape,
				value: 0,
				dtype: d
			}
		});
		return n.runWebGPUProgram(f, [
			i,
			a,
			o
		], d, p, m);
	}
}, f4 = class {
	constructor(e, n, r) {
		this.variableNames = ["Image"], this.uniforms = "alpha: f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.pixelsOpType = m.DRAW, this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.type = n, this.textureFormat = r, this.shaderKey = `draw_${n}_${r}`;
	}
	getUserCode() {
		let e, t = this.type === "float32" ? "value" : "value / 255.0";
		return e = `
      if (uniforms.numChannels == 1) {
        rgba[0] = ${t};
        rgba[1] = ${t};
        rgba[2] = ${t};
      } else {
        rgba[d] = ${t};
      }`, `
       @group(0) @binding(0) var outImage : texture_storage_2d<${this.textureFormat}, write>;
       ${i("index")} {
         if (index < uniforms.size) {
           var rgba = vec4<f32>(0.0, 0.0, 0.0, uniforms.alpha);
           for (var d = 0; d < uniforms.numChannels; d = d + 1) {
             let value = f32(inBuf[index * uniforms.numChannels + d]);
             ${e}
           }
           rgba.x = rgba.x * rgba.w;
           rgba.y = rgba.y * rgba.w;
           rgba.z = rgba.z * rgba.w;
           let coords = getCoordsFromIndex(index);
           textureStore(outImage, vec2<i32>(coords.yx), rgba);
         }
       }
      `;
	}
}, p4 = {
	kernelName: w,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Draw.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { image: i } = t, { canvas: a, options: o } = r, [s, c] = i.shape.slice(0, 2), { imageOptions: l } = o || {}, u = l?.alpha || 1, d = n.device.features.has("bgra8unorm-storage") ? "bgra8unorm" : "rgba8unorm", f = [s, c], p = new f4(f, i.dtype, d);
		a.width = c, a.height = s;
		let m = "webgpu", h = a.getContext(m), g;
		h ||= (g = new OffscreenCanvas(c, s)).getContext(m);
		let _ = i.shape.length === 3 ? i.shape[2] : 1;
		h.configure({
			device: n.device,
			format: d,
			usage: GPUTextureUsage.STORAGE_BINDING,
			alphaMode: "premultiplied"
		});
		let v = "int32", y = n.makeTensorInfo(f, v), b = n.tensorMap.get(y.dataId);
		b.resource = h.getCurrentTexture(), b.external = !0;
		let x = [{
			type: "uint32",
			data: [_]
		}, {
			type: "float32",
			data: [u]
		}];
		if (n.runWebGPUProgram(p, [i], v, x, y), g) {
			let e = a.getContext("2d");
			if (!e) throw Error("Please make sure this canvas has only been used for 2d or webgpu context!");
			e.drawImage(g, 0, 0);
		}
		return n.disposeData(y.dataId), i;
	}
}, m4 = J({
	opType: L.MUL,
	cpuKernelImpl: ph,
	supportsComplex: !0
}), h4 = {
	kernelName: io,
	backendName: "webgpu",
	kernelFunc: m4
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Sum.js
function g4(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { axis: a, keepDims: o } = r;
	return X(i, a, o, "sum", n);
}
var _4 = {
	kernelName: "Sum",
	backendName: "webgpu",
	kernelFunc: g4
}, e3 = {
	kernelName: cs,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Einsum.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { equation: i } = r, a = t, { allDims: o, summedDims: s, idDims: c } = ou(i, a.length);
		cl(o.length, c, a);
		let { path: l, steps: u } = tl(s, c), d = u.length, f = null, p = o.length, m = [];
		for (let e = 0; e < d; ++e) {
			for (let t of u[e]) {
				let { permutationIndices: e, expandDims: r } = rc(p, c[t]), i;
				iu(e) ? i = a[t] : (i = Y({
					inputs: { x: a[t] },
					backend: n,
					attrs: { perm: e }
				}), m.push(i));
				let o = i.shape.slice();
				for (let e = 0; e < r.length; ++e) o.splice(r[e], 0, 1);
				O(i.shape, o) || (i = R({
					inputs: { x: i },
					backend: n,
					attrs: { shape: o }
				}), m.push(i)), f === null ? f = i : (f = m4({
					inputs: {
						a: i,
						b: f
					},
					backend: n
				}), m.push(f));
			}
			e < d - 1 && (l[e] >= 0 && (f = g4({
				inputs: { x: f },
				backend: n,
				attrs: {
					axis: l[e] - (o.length - p),
					keepDims: !1
				}
			}), m.push(f)), p--);
		}
		for (let e of m) e !== f && n.disposeData(e.dataId);
		return f;
	}
}, t3 = {
	kernelName: "Elu",
	backendName: "webgpu",
	kernelFunc: q({ opType: z.ELU })
}, n3 = {
	kernelName: pn,
	backendName: "webgpu",
	kernelFunc: (e) => {
		let { inputs: t, backend: n } = e, { dy: r, y: i } = t, a = new lm(L.ELU_DER, r.shape, i.shape);
		return n.runWebGPUProgram(a, [r, i], r.dtype);
	}
}, r3 = J({
	opType: L.EQUAL,
	dtype: "bool",
	cpuKernelImpl: gm
}), i3 = {
	kernelName: k,
	backendName: "webgpu",
	kernelFunc: r3
}, a3 = {
	kernelName: "Erf",
	backendName: "webgpu",
	kernelFunc: q({ opType: z.ERF })
}, o3 = {
	kernelName: "Exp",
	backendName: "webgpu",
	kernelFunc: q({
		opType: z.EXP,
		cpuKernelImpl: _m,
		dtype: "float32"
	})
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ExpandDims.js
function s3(e) {
	let { inputs: t, attrs: n, backend: r } = e, { dim: i } = n, { input: a } = t, o = a.shape.length, s = a.shape.slice(), c = i;
	return i < 0 && (E(-(o + 1) <= i, () => `Axis must be in the interval [${-(o + 1)}, ${o}]`), c = o + i + 1), s.splice(c, 0, 1), R({
		inputs: { x: a },
		backend: r,
		attrs: { shape: s }
	});
}
var c3 = {
	kernelName: D,
	backendName: "webgpu",
	kernelFunc: s3
}, l3 = q({
	opType: z.EXPM1,
	cpuKernelImpl: eh
}), u3 = {
	kernelName: ht,
	backendName: "webgpu",
	kernelFunc: l3
}, d3 = class {
	constructor(e, n) {
		this.variableNames = ["real", "imag"], this.outputShape = [], this.uniforms = "exponentMultiplier : f32, denominator: f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = n, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.component = e, this.shaderKey = `fft_${e}`;
	}
	getUserCode() {
		return `
    fn unaryOpComplex(real: f32, expR: f32, imag: f32, expI: f32) -> f32 {
      ${this.component === "real" ? "return real * expR - imag * expI;" : "return real * expI + imag * expR;"}
    }

    fn mulMatDFT(batch: i32, index: i32) -> f32 {
      let indexRatio = f32(index) / f32(uniforms.realShape[1]);
      let exponentMultiplierTimesIndexRatio =
          uniforms.exponentMultiplier * indexRatio;

      var result = 0.0;

      for (var i = 0; i < uniforms.realShape[1]; i = i + 1) {
        // x = (-2|2 * PI / N) * index * i;
        let x = exponentMultiplierTimesIndexRatio * f32(i);
        let expR = cos(x);
        let expI = sin(x);
        let real = getReal(batch, i);
        let imag = getImag(batch, i);

        result = result +
            unaryOpComplex(real, expR, imag, expI) / uniforms.denominator;
      }

      return result;
    }

    ${i("index")} {
      if (index < uniforms.size) {
        let coords = getOutputCoords();
        setOutputAtIndex(index, mulMatDFT(coords[0], coords[1]));
      }
    }
  `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/FFT_impl.js
function f3(e, t, n) {
	let r = n.tensorMap.get(e.dataId), i = P(e.shape), a = e.shape[e.shape.length - 1], o = i / a, s = [], c = R({
		inputs: { x: e },
		backend: n,
		attrs: { shape: [o, a] }
	});
	s.push(c);
	let l = c.shape, u = new d3("real", l), d = new d3("imag", l), f = [{
		dataId: r.complexTensorInfos.real.dataId,
		dtype: r.complexTensorInfos.real.dtype,
		shape: l
	}, {
		dataId: r.complexTensorInfos.imag.dataId,
		dtype: r.complexTensorInfos.imag.dtype,
		shape: l
	}], p = t ? 2 * Math.PI : -2 * Math.PI, m = t ? l[1] : 1, h = [{
		type: "float32",
		data: [p]
	}, {
		type: "float32",
		data: [m]
	}], g = n.runWebGPUProgram(u, f, "float32", h);
	s.push(g);
	let _ = n.runWebGPUProgram(d, f, "float32", h);
	s.push(_);
	let v = G({
		inputs: {
			real: g,
			imag: _
		},
		backend: n
	});
	s.push(v);
	let y = R({
		inputs: { x: v },
		backend: n,
		attrs: { shape: e.shape }
	});
	return s.forEach((e) => n.disposeData(e.dataId)), y;
}
var p3 = {
	kernelName: "FFT",
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/FFT.js
	function(e) {
		let { inputs: t, backend: n } = e, { input: r } = t;
		return f3(r, !1, n);
	}
}, m3 = class {
	constructor(e) {
		this.outputShape = [], this.variableNames = ["x"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "flipLeftRight";
	}
	getUserCode() {
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          let coordX = uniforms.xShape[2] - coords[2] - 1;
          let outputValue = getX(coords[0], coords[1], coordX, coords[3]);
          setOutputAtIndex(index, outputValue);
        }
      }
    `;
	}
}, h3 = {
	kernelName: y,
	backendName: "webgpu",
	kernelFunc: ({ inputs: e, backend: t }) => {
		let { image: n } = e, r = t, i = new m3(n.shape);
		return r.runWebGPUProgram(i, [n], n.dtype);
	}
}, g3 = q({
	opType: z.FLOOR,
	cpuKernelImpl: th
}), _3 = {
	kernelName: ia,
	backendName: "webgpu",
	kernelFunc: g3
}, e6 = J({
	opType: L.FLOOR_DIV,
	cpuKernelImpl: nh,
	dtype: "int32"
}), t6 = {
	kernelName: lt,
	backendName: "webgpu",
	kernelFunc: e6
}, n6 = class {
	constructor(e, n, r = !1) {
		this.pixelsOpType = m.FROM_PIXELS, this.outputShape = [0], this.variableNames = [], this.workgroupSize = [
			256,
			1,
			1
		], this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			n,
			1,
			1
		]), this.importVideo = r, this.shaderKey = `fromPixels_${this.importVideo}`;
	}
	getUserCode() {
		let e = this.importVideo ? "textureLoad(src, vec2<i32>(coords.yx));" : "textureLoad(src, vec2<i32>(coords.yx), 0)";
		return `
      @binding(1) @group(0) var src: ${this.importVideo ? "texture_external" : "texture_2d<f32>"};
      ${i("index")} {
        let flatIndex = index * uniforms.numChannels;
        if (flatIndex < uniforms.size) {
          let coords = getCoordsFromIndex(flatIndex);
          let values = ${e};
          for (var i = 0; i < uniforms.numChannels; i = i + 1) {
            result[flatIndex + i] = i32(floor(255.0 * values[i]));
          }
        }
      }
  `;
	}
}, r6 = {
	kernelName: pt,
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { pixels: i } = t, { numChannels: a } = r;
		if (i == null) throw Error("pixels passed to tf.browser.fromPixels() can not be null");
		let o = typeof HTMLVideoElement < "u" && i instanceof HTMLVideoElement, s = typeof HTMLImageElement < "u" && i instanceof HTMLImageElement, c = typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof OffscreenCanvas < "u" && i instanceof OffscreenCanvas, l = typeof ImageBitmap < "u" && i instanceof ImageBitmap, [u, d] = o ? [i.videoWidth, i.videoHeight] : [i.width, i.height], f = [
			d,
			u,
			a
		], p = j().getBool("WEBGPU_IMPORT_EXTERNAL_TEXTURE") && o, m = o || s;
		if (l || c || m) {
			let e;
			if (p) e = n.device.importExternalTexture({ source: i });
			else {
				if (m) {
					let e = j().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");
					(Q == null || e !== i6) && (i6 = e, Q = document.createElement("canvas").getContext("2d", { willReadFrequently: i6 })), Q.canvas.width = u, Q.canvas.height = d, Q.drawImage(i, 0, 0, u, d), i = Q.canvas;
				}
				let t = GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING, r = n.textureManager.acquireTexture(f[1], f[0], "rgba8unorm", t);
				n.queue.copyExternalImageToTexture({ source: i }, { texture: r }, [f[1], f[0]]), e = r;
			}
			let t = P(f), r = ft(f), o = new n6(f, a, p), s = [
				{
					type: "uint32",
					data: [t]
				},
				{
					type: "uint32",
					data: [a]
				},
				{
					type: "uint32",
					data: [...r]
				}
			], c = n.makeTensorInfo([d, u], "int32"), l = n.tensorMap.get(c.dataId);
			l.resource = e;
			let h = n.runWebGPUProgram(o, [c], "int32", s);
			return n.disposeData(c.dataId), h;
		}
		let h = i.data, g = h;
		if (a != null && a !== 4) {
			g = new Uint8Array(i.width * i.height * a);
			let e = h.length, t = 0;
			for (let n = 0; n < e; n++) n % 4 < a && (g[t++] = h[n]);
		}
		let _ = n.makeTensorInfo(f, "int32", new Int32Array(g));
		return n.uploadToGPU(_.dataId), _;
	}
}, Q, i6 = j().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU"), a6 = class {
	constructor(e, n, r, i, o) {
		this.uniforms = "varianceEpsilon : f32,", this.workgroupSize = [
			128,
			1,
			1
		], this.size = !0, this.variableNames = [
			"x",
			"mean",
			"variance"
		], N(e, n), N(e, r), this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), i != null && (N(e, i), this.variableNames.push("offset")), o != null && (N(e, o), this.variableNames.push("scale")), this.offsetShape = i, this.scaleShape = o, this.shaderKey = "batchNorm";
	}
	getUserCode() {
		let e = "0.0";
		this.offsetShape != null && (e = "getOffsetByOutputIndex(index)");
		let t = "1.0";
		return this.scaleShape != null && (t = "getScaleByOutputIndex(index)"), `
      ${i("index")} {
        if (index < uniforms.size)
        {
          let xValue = getXByOutputIndex(index);
          let meanValue = getMeanByOutputIndex(index);
          let varianValue = getVarianceByOutputIndex(index);
          let offsetValue = ${e};
          let scaleValue = ${t};
          let inv = scaleValue * inverseSqrt(varianValue + f32(uniforms.varianceEpsilon));
          setOutputAtIndex(index,dot(vec3<f32>(xValue, -meanValue, offsetValue), vec3<f32>(inv, inv, 1.0)));
        }
      }
  `;
	}
}, o6 = {
	kernelName: _t,
	backendName: "webgpu",
	kernelFunc: ({ inputs: e, attrs: t, backend: n }) => {
		let { x: r, scale: i, offset: a, mean: o, variance: s } = e, { varianceEpsilon: c } = t, l = n, u = [
			r,
			o,
			s
		], d = null;
		a != null && (d = a.shape, u.push(a));
		let f = null;
		i != null && (f = i.shape, u.push(i));
		let p = new a6(r.shape, o.shape, s.shape, d, f), m = [{
			type: "float32",
			data: [c]
		}];
		return l.runWebGPUProgram(p, u, r.dtype, m);
	}
}, s6 = {
	kernelName: ne,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/FusedConv2D.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, filter: a, bias: o, preluActivationWeights: s } = t, { strides: c, pad: l, dataFormat: u, dilations: d, dimRoundingMode: f, activation: p, leakyreluAlpha: m } = r, h = hc(u);
		return ry({
			x: i,
			filter: a,
			convInfo: F(i.shape, a.shape, c, d, l, f, !1, h),
			backend: n,
			bias: o,
			preluActivationWeights: s,
			leakyreluAlpha: m,
			activation: p
		});
	}
}, c6 = {
	kernelName: pe,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/FusedDepthwiseConv2D.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, filter: a, bias: o, preluActivationWeights: s } = t, { strides: c, pad: l, dilations: u, dimRoundingMode: d, activation: f, leakyreluAlpha: p } = r, m = u;
		m ??= [1, 1], E(hl(c, m), () => `Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${c} and dilations '${m}'`);
		let h = F(i.shape, a.shape, c, m, l, d, !0), g = [i, a], _ = o != null, v = s != null;
		_ && g.push(o), v && g.push(s);
		let y = [{
			type: "int32",
			data: [h.padInfo.top, h.padInfo.left]
		}, {
			type: "int32",
			data: [h.inHeight, h.inWidth]
		}], b;
		return h.outHeight > 4 && h.outWidth > 4 && h.strideWidth <= 2 && h.inChannels === h.outChannels && h.dilationHeight === 1 && h.dilationWidth === 1 && h.inChannels % 4 == 0 ? (b = new h2(h, _, f, v), y.push({
			type: "int32",
			data: [b.virtualWidth]
		})) : (b = new g2(h, _, f, v), y.push({
			type: "int32",
			data: [h.filterHeight]
		}, {
			type: "int32",
			data: [h.filterWidth]
		}, {
			type: "int32",
			data: [h.strideHeight, h.strideWidth]
		}, {
			type: "int32",
			data: [h.dilationHeight, h.dilationWidth]
		})), f === "leakyrelu" && (y.push({
			type: "float32",
			data: [p]
		}), b.uniforms += " alpha : f32,"), n.runWebGPUProgram(b, g, "float32", y);
	}
}, l6 = class {
	constructor(e, n) {
		this.variableNames = ["A", "indices"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = n, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = `gathernd_${e}`, this.sliceDim = e, this.uniforms = `sliceDim : i32, strides : ${r(e)},`;
	}
	getUserCode() {
		let e;
		return e = this.sliceDim > 1 ? "uniforms.strides[j]" : "uniforms.strides", `
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          var flattenIndex = 0;
          for (var j = 0; j < uniforms.sliceDim; j = j + 1) {
            let indexTemp = i32(round(getIndices(coords[0], j)));
            let strideNum = ${e};
            flattenIndex = flattenIndex + indexTemp * strideNum;
          }

          setOutputAtIndex(index, getA(flattenIndex, coords[1]));
        }
      }
      `;
	}
}, u6 = {
	kernelName: ot,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/GatherNd.js
	function(e) {
		let { inputs: t, backend: n } = e, { params: r, indices: i } = t, a = i.shape, o = a[a.length - 1], s = P(r.shape), [c, l, u, d] = tc(r, i), f = R({
			inputs: { x: i },
			backend: n,
			attrs: { shape: [l, o] }
		}), p = R({
			inputs: { x: r },
			backend: n,
			attrs: { shape: [P(r.shape) / u, u] }
		});
		if (n.shouldExecuteOnCPU([r, i]) || r.dtype === "string") {
			let e = rh(n.readSync(i.dataId), n.bufferSync(r), r.dtype, l, o, u, d, r.shape, s);
			return n.makeTensorInfo(c, r.dtype, e.values);
		}
		let m = new l6(o, [l, u]), h = [{
			type: "int32",
			data: [o]
		}, {
			type: "int32",
			data: d
		}], g = n.runWebGPUProgram(m, [p, f], p.dtype, h), _ = R({
			inputs: { x: g },
			backend: n,
			attrs: { shape: c }
		});
		return n.disposeData(f.dataId), n.disposeData(p.dataId), n.disposeData(g.dataId), _;
	}
}, d6 = class {
	constructor(e, n) {
		this.variableNames = ["A", "indices"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.slice(), this.aShape = e, this.outputShape = n, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "gather";
	}
	getUserCode() {
		let e = f6(this.aShape);
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let resRC = getCoordsFromIndex(index);
          let indexZ = i32(getIndices(resRC.x, resRC.z));
          let inBounds = select(0.0, 1.0, indexZ >= 0 && indexZ < uniforms.aShape[2]);
          setOutputAtIndex(index, inBounds * getA(${e}));
        }
      }
    `;
	}
};
function f6(e) {
	let t = [
		"resRC.x",
		"resRC.y",
		"resRC.z",
		"resRC.w"
	], n = [];
	for (let r = 0; r < e.length; r++) r === 2 ? n.push("indexZ") : n.push(`${t[r]}`);
	return n.join();
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/GatherV2.js
function p6(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i, indices: a } = t, { axis: o, batchDims: s } = r, c = M(o, i.shape)[0], l = dl(i, a, c, s), u = P(a.shape), d = [], f = R({
		inputs: { x: i },
		backend: n,
		attrs: { shape: [
			l.batchSize,
			l.outerSize,
			l.dimSize,
			l.sliceSize
		] }
	}), p = R({
		inputs: { x: a },
		backend: n,
		attrs: { shape: [l.batchSize, u / l.batchSize] }
	});
	d.push(f), d.push(p);
	let m = [
		l.batchSize,
		l.outerSize,
		u / l.batchSize,
		l.sliceSize
	];
	if (n.shouldExecuteOnCPU([i, a])) {
		let e = n.tensorMap.get(p.dataId).values, t = ce(p.shape, p.dtype, e), r = n.tensorMap.get(f.dataId).values, i = ih(ce(f.shape, f.dtype, r), t, m);
		return d.forEach((e) => n.disposeData(e.dataId)), n.makeTensorInfo(l.outputShape, i.dtype, i.values);
	}
	let h = new d6(f.shape, m), g = n.runWebGPUProgram(h, [f, p], f.dtype);
	d.push(g);
	let _ = R({
		inputs: { x: g },
		backend: n,
		attrs: { shape: l.outputShape }
	});
	return d.forEach((e) => n.disposeData(e.dataId)), _;
}
var m6 = {
	kernelName: on,
	backendName: "webgpu",
	kernelFunc: p6
}, h6 = J({
	opType: L.GREATER,
	cpuKernelImpl: oh,
	dtype: "bool"
}), g6 = {
	kernelName: gs,
	backendName: "webgpu",
	kernelFunc: h6
}, _6 = J({
	opType: L.GREATER_EQUAL,
	dtype: "bool",
	cpuKernelImpl: ah
}), eb = {
	kernelName: x,
	backendName: "webgpu",
	kernelFunc: _6
}, tb = {
	kernelName: er,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/IFFT.js
	function(e) {
		let { inputs: t, backend: n } = e, { input: r } = t;
		return f3(r, !0, n);
	}
}, nb = q({
	opType: z.IS_FINITE,
	dtype: "bool"
}), rb = {
	kernelName: rr,
	backendName: "webgpu",
	kernelFunc: nb
}, ib = q({
	opType: z.IS_INF,
	dtype: "bool"
}), ab = {
	kernelName: ae,
	backendName: "webgpu",
	kernelFunc: ib
}, ob = q({
	opType: z.IS_NAN,
	dtype: "bool"
}), sb = {
	kernelName: nt,
	backendName: "webgpu",
	kernelFunc: ob
}, cb = {
	kernelName: _e,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/LeakyRelu.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { alpha: a } = r, o = [{
			type: "float32",
			data: [a]
		}], s = new K(i.shape, z.LEAKYRELU, "alpha : f32,");
		return n.runWebGPUProgram(s, [i], "float32", o);
	}
}, lb = J({
	opType: L.LESS,
	dtype: "bool",
	cpuKernelImpl: ch
}), ub = {
	kernelName: lr,
	backendName: "webgpu",
	kernelFunc: lb
}, db = J({
	opType: L.LESS_EQUAL,
	dtype: "bool",
	cpuKernelImpl: sh
}), fb = {
	kernelName: or,
	backendName: "webgpu",
	kernelFunc: db
}, pb = class {
	constructor(e) {
		this.variableNames = [], this.outputShape = [], this.uniforms = "start : f32, step : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = [e], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "linSpace";
	}
	getUserCode() {
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          setOutputAtIndex(index, uniforms.start + f32(index) * uniforms.step);
        }
      }
    `;
	}
}, mb = {
	kernelName: dr,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/LinSpace.js
	function(e) {
		let { backend: t, attrs: n } = e, { start: r, stop: i, num: a } = n, o = (i - r) / (a - 1), s = new pb(a), c = [{
			type: "float32",
			data: [r]
		}, {
			type: "float32",
			data: [o]
		}];
		return t.runWebGPUProgram(s, [], "float32", c);
	}
}, hb = {
	kernelName: "Log",
	backendName: "webgpu",
	kernelFunc: q({
		opType: z.LOG,
		cpuKernelImpl: lh
	})
}, gb = q({ opType: z.LOG1P }), _b = {
	kernelName: nn,
	backendName: "webgpu",
	kernelFunc: gb
}, e8 = J({
	opType: L.LOGICAL_AND,
	dtype: "bool"
}), t8 = {
	kernelName: ui,
	backendName: "webgpu",
	kernelFunc: e8
}, n8 = q({ opType: z.LOGICAL_NOT }), r8 = {
	kernelName: _o,
	backendName: "webgpu",
	kernelFunc: n8
}, i8 = J({ opType: L.LOGICAL_OR }), a8 = {
	kernelName: _a,
	backendName: "webgpu",
	kernelFunc: i8
}, o8 = "\n  var powValue = 0.0;\n  let basis = uniforms.bias + uniforms.alpha * sum;\n  if (uniforms.beta == 0.5) {\n    powValue = inverseSqrt(basis);\n  } else if (uniforms.beta == 1.0) {\n    powValue = 1.0 / basis;\n  } else {\n    powValue = exp(log(basis) * (-uniforms.beta));\n  }\n", s8 = class {
	constructor(e) {
		this.outputShape = [], this.variableNames = ["x"], this.uniforms = "radius : i32, bias : f32, alpha : f32, beta : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "lrn";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if (index < uniforms.size) {
        let coords = getOutputCoords();
        let b = coords[0];
        let r = coords[1];
        let c = coords[2];
        let d = coords[3];

        let x = getX(b, r, c, d);
        var sum = 0.0;
        for (var i = -uniforms.radius; i <= uniforms.radius; i = i + 1) {
          let idx = d + i;
          if (idx >= 0 && idx < uniforms.xShape[3]) {
            let z = getX(b, r, c, idx);
            sum = sum + z * z;
          }
        }
        ${o8}

        setOutputAtIndex(index, x * powValue);
      }
    }
  `;
	}
}, c8 = class {
	constructor(e, t) {
		this.outputShape = [], this.variableNames = ["x"], this.uniforms = "radius : i32, bias : f32, alpha : f32, beta : f32,", this.workgroupSize = [
			256,
			1,
			1
		], this.maxAllowRadius = 16, E(t <= this.maxAllowRadius, () => `Radius must be less than or equal to ${this.maxAllowRadius}, current radius is ${t}`), this.outputShape = e, this.elementsPerWorkgroup = this.workgroupSize[0] - 2 * this.maxAllowRadius, this.dispatchLayout = {
			x: [3],
			y: [2],
			z: [0, 1]
		}, this.dispatch = a(this.dispatchLayout, this.outputShape, [
			this.elementsPerWorkgroup,
			this.workgroupSize[1],
			this.workgroupSize[2]
		]), this.shaderKey = "lrn_shared";
	}
	getUserCode() {
		return `
    var <workgroup>lrnSub: array<f32, ${this.workgroupSize[0]}>;
    const elementsPerWorkgroup = ${this.elementsPerWorkgroup};
    const maxAllowRadius = ${this.maxAllowRadius};

    ${i()} {
      let localDepth = i32(localId.x);
      let workgroupDepth = i32(workgroupId.x) * elementsPerWorkgroup;
      let xDepth = workgroupDepth + localDepth - maxAllowRadius;
      let b = i32(globalId.z) / uniforms.xShape[1];
      let r = i32(globalId.z) - b * uniforms.xShape[1];
      let c = i32(globalId.y);
      let d = workgroupDepth + localDepth;

      var x = 0.0;
      if (xDepth >= 0 && xDepth < uniforms.xShape[3]) {
        x = getX(b, r, c, xDepth);
      }
      lrnSub[localDepth] = x;
      workgroupBarrier();

      if (localDepth < elementsPerWorkgroup && d < uniforms.outShape[3]) {
        var sum = 0.0;
        let index = localDepth + maxAllowRadius;
        for (var i = -uniforms.radius; i <= uniforms.radius; i = i + 1) {
          let z = lrnSub[index + i];
          sum = sum + z * z;
        }
        ${o8}

        setOutputAtCoords(b, r, c, d, lrnSub[index] * powValue);
      }
    } `;
	}
}, l8 = {
	kernelName: "LRN",
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/LRN.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { depthRadius: a, bias: o, alpha: s, beta: c } = r, l;
		l = a > 16 ? new s8(i.shape) : new c8(i.shape, a);
		let u = [
			{
				type: "int32",
				data: [a]
			},
			{
				type: "float32",
				data: [o]
			},
			{
				type: "float32",
				data: [s]
			},
			{
				type: "float32",
				data: [c]
			}
		];
		return n.runWebGPUProgram(l, [i], i.dtype, u);
	}
}, u8 = class {
	constructor(e) {
		this.outputShape = [], this.variableNames = [
			"inputImage",
			"outputImage",
			"dy"
		], this.uniforms = "depthRadius : i32, bias : f32, alpha : f32, beta : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "lrn_grad";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if (index < uniforms.size) {
        let coords = getOutputCoords();
        let b = coords[0];
        let r = coords[1];
        let c = coords[2];

        let MIN_DEPTH_BEGIN = 0;
        let MAX_DEPTH_END = uniforms.outShape[3];
        var result = 0.0;
        for (var d = MIN_DEPTH_BEGIN; d < MAX_DEPTH_END; d++) {
          let depthBegin = max(MIN_DEPTH_BEGIN, d - uniforms.depthRadius);
          let depthEnd = min(MAX_DEPTH_END, d + uniforms.depthRadius + 1);

          var norm = 0.0;
          for (var k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; k++) {
            if (k < depthBegin) {
              continue;
            } else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            } else {
              break;
            }
          }

          norm = uniforms.alpha * norm + uniforms.bias;

          for (var k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; k++) {
            if (k < depthBegin) {
              continue;
            } else if (k >= depthBegin && k < depthEnd) {
              var dyi = -2.0 * uniforms.alpha * uniforms.beta
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d) / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * uniforms.beta);
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            } else {
              break;
            }
          }
        }

        setOutputAtIndex(index, result);
      }
    }
  `;
	}
}, d8 = {
	kernelName: ao,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/LRNGrad.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i, y: a, dy: o } = t, { depthRadius: s, bias: c, alpha: l, beta: u } = r, d = new u8(i.shape), f = [
			{
				type: "int32",
				data: [s]
			},
			{
				type: "float32",
				data: [c]
			},
			{
				type: "float32",
				data: [l]
			},
			{
				type: "float32",
				data: [u]
			}
		];
		return n.runWebGPUProgram(d, [
			i,
			a,
			o
		], i.dtype, f);
	}
}, f8 = J({
	opType: L.MAX,
	cpuKernelImpl: dh
}), p8 = {
	kernelName: ai,
	backendName: "webgpu",
	kernelFunc: f8
}, m8 = {
	kernelName: uo,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/MaxPool.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { filterSize: a, strides: o, pad: s, dimRoundingMode: c } = r;
		return d1(i, I(i.shape, a, o, 1, s, c), "max", n);
	}
}, h8 = {
	kernelName: ra,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/MaxPool3D.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { filterSize: a, strides: o, pad: s, dataFormat: c, dimRoundingMode: l } = r, u = ac(i.shape, a, o, [
			1,
			1,
			1
		], s, l, c), d = new o1(u, "max"), f = [
			{
				type: "int32",
				data: [
					u.strideDepth,
					u.strideHeight,
					u.strideWidth
				]
			},
			{
				type: "int32",
				data: [
					u.padInfo.front,
					u.padInfo.top,
					u.padInfo.left
				]
			},
			{
				type: "int32",
				data: [
					u.inDepth,
					u.inHeight,
					u.inWidth
				]
			},
			{
				type: "int32",
				data: [
					u.effectiveFilterDepth,
					u.effectiveFilterHeight,
					u.effectiveFilterWidth
				]
			}
		];
		return n.runWebGPUProgram(d, [i], i.dtype, f);
	}
}, g8 = class {
	constructor(e) {
		this.variableNames = ["dy", "maxPos"], this.uniforms = "strides : vec2<i32>, pads : vec2<i32>, dilations : vec2<i32>, filterDims : vec2<i32>,\n       outHeight : i32, outWidth : i32", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.inShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "maxPool2DBackprop";
	}
	getUserCode() {
		return `
      ${i("index")} {
      if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let batch = coords[0];
        let d = coords[3];

        let dyRCCorner = vec2<i32>(coords.yz) - uniforms.pads;
        let dyRCorner = dyRCCorner.x;
        let dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        var dotProd = 0.0;
        let lastIndex = uniforms.filterDims[0] * uniforms.filterDims[1] - 1;
        for (var wR = 0; wR < uniforms.filterDims[0]; wR += uniforms.dilations[0]) {
          let dyR = f32(dyRCorner + wR) / f32(uniforms.strides[0]);

          if (dyR < 0.0 || dyR >= f32(uniforms.outHeight) || fract(dyR) > 0.0) {
            continue;
          }
          let idyR = i32(dyR);

          for (var wC = 0; wC < uniforms.filterDims[1]; wC += uniforms.dilations[1]) {
            let dyC = f32(dyCCorner + wC) / f32(uniforms.strides[1]);

            if (dyC < 0.0 || dyC >= f32(uniforms.outWidth) || fract(dyC) > 0.0) {
              continue;
            }
            let idyC = i32(dyC);

            let dyValue = getDy(batch, idyR, idyC, d);
            let maxPosValue = lastIndex - i32(getMaxPos(batch, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            let curPosValue = wR * uniforms.filterDims[1] + wC;
            let mask = select(0.0, 1.0, maxPosValue == curPosValue);
            dotProd += dyValue * mask;
          }
        }
        setOutputAtIndex(index, dotProd);
      }
    }
    `;
	}
}, _8 = class {
	constructor(e) {
		this.variableNames = ["dy", "maxPos"], this.uniforms = "strides : vec3<i32>, pads : vec3<i32>, filterDims : vec3<i32>,\n      outDepth : i32, outHeight : i32, outWidth : i32", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e.inShape, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "maxPool3DBackprop";
	}
	getUserCode() {
		return `
      ${i("index")} {
      if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
        let batch = coords.x;
        let ch = coords.u;

        let dyCorner = vec3<i32>(coords.y, coords.z, coords.w) - uniforms.pads;
        let dyDCorner = dyCorner.x;
        let dyRCorner = dyCorner.y;
        let dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        var dotProd = 0.0;
        let lastIndex = uniforms.filterDims[0] * uniforms.filterDims[1] * uniforms.filterDims[2] - 1;

        for (var wD = 0; wD < uniforms.filterDims[0]; wD++) {
          let dyD = f32(dyDCorner + wD) / f32(uniforms.strides[0]);

          if (dyD < 0.0 || dyD >= f32(uniforms.outDepth) || fract(dyD) > 0.0) {
            continue;
          }
          let idyD = i32(dyD);

          for (var wR = 0; wR < uniforms.filterDims[1]; wR++) {
            let dyR = f32(dyRCorner + wR) / f32(uniforms.strides[1]);

            if (dyR < 0.0 || dyR >= f32(uniforms.outHeight) || fract(dyR) > 0.0) {
              continue;
            }
            let idyR = i32(dyR);

            for (var wC = 0; wC < uniforms.filterDims[2]; wC++) {
              let dyC = f32(dyCCorner + wC) / f32(uniforms.strides[2]);

              if (dyC < 0.0 || dyC >= f32(uniforms.outWidth) || fract(dyC) > 0.0) {
                continue;
              }
              let idyC = i32(dyC);

              let dyValue = getDy(batch, idyD, idyR, idyC, ch);
              let maxPosValue = lastIndex - i32(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              let curPosValue = wD * uniforms.filterDims[1] * uniforms.filterDims[2] + wR * uniforms.filterDims[2] + wC;
              let mask = select(0.0, 1.0, maxPosValue == curPosValue);
              dotProd += dyValue * mask;
            }
          }
        }

        setOutputAtIndex(index, dotProd);
      }
    }
    `;
	}
}, ex = {
	kernelName: ti,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/MaxPool3DGrad.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { dy: i, input: a } = t, o = a, { filterSize: s, strides: c, pad: l, dimRoundingMode: u } = r, d = ac(o.shape, s, c, [
			1,
			1,
			1
		], l, u), f = new o1(d, "max", !0), p = [
			{
				type: "int32",
				data: [
					d.strideDepth,
					d.strideHeight,
					d.strideWidth
				]
			},
			{
				type: "int32",
				data: [
					d.padInfo.front,
					d.padInfo.top,
					d.padInfo.left
				]
			},
			{
				type: "int32",
				data: [
					d.inDepth,
					d.inHeight,
					d.inWidth
				]
			},
			{
				type: "int32",
				data: [
					d.effectiveFilterDepth,
					d.effectiveFilterHeight,
					d.effectiveFilterWidth
				]
			}
		], m = n.runWebGPUProgram(f, [o], "int32", p), h = new _8(d);
		p = [
			{
				type: "int32",
				data: [
					d.strideDepth,
					d.strideHeight,
					d.strideWidth
				]
			},
			{
				type: "int32",
				data: [
					d.effectiveFilterDepth - 1 - d.padInfo.front,
					d.effectiveFilterHeight - 1 - d.padInfo.top,
					d.effectiveFilterWidth - 1 - d.padInfo.left
				]
			},
			{
				type: "int32",
				data: [
					d.effectiveFilterDepth,
					d.effectiveFilterHeight,
					d.effectiveFilterWidth
				]
			},
			{
				type: "int32",
				data: [d.outDepth]
			},
			{
				type: "int32",
				data: [d.outHeight]
			},
			{
				type: "int32",
				data: [d.outWidth]
			}
		];
		let g = n.runWebGPUProgram(h, [i, m], o.dtype, p);
		return n.disposeData(m.dataId), g;
	}
}, tx = {
	kernelName: no,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/MaxPoolGrad.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { dy: i, input: a, output: o } = t, s = a;
		d([a, o], "maxPoolGrad");
		let { filterSize: c, strides: l, pad: u, dimRoundingMode: f } = r, p = I(s.shape, c, l, 1, u, f), m = new a1(p, "max", !0), h = [
			{
				type: "int32",
				data: [p.strideHeight, p.strideWidth]
			},
			{
				type: "int32",
				data: [p.padInfo.top, p.padInfo.left]
			},
			{
				type: "int32",
				data: [p.dilationHeight, p.dilationWidth]
			},
			{
				type: "int32",
				data: [p.inHeight, p.inWidth]
			},
			{
				type: "int32",
				data: [p.effectiveFilterHeight, p.effectiveFilterWidth]
			}
		], g = n.runWebGPUProgram(m, [s], "int32", h), _ = new g8(p);
		h = [
			{
				type: "int32",
				data: [p.strideHeight, p.strideWidth]
			},
			{
				type: "int32",
				data: [p.effectiveFilterHeight - 1 - p.padInfo.top, p.effectiveFilterWidth - 1 - p.padInfo.left]
			},
			{
				type: "int32",
				data: [p.dilationHeight, p.dilationWidth]
			},
			{
				type: "int32",
				data: [p.effectiveFilterHeight, p.effectiveFilterWidth]
			},
			{
				type: "int32",
				data: [p.outHeight]
			},
			{
				type: "int32",
				data: [p.outWidth]
			}
		];
		let v = n.runWebGPUProgram(_, [i, g], s.dtype, h);
		return n.disposeData(g.dataId), v;
	}
}, nx = {
	kernelName: mo,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/MaxPoolWithArgmax.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { filterSize: i, strides: a, pad: o, includeBatchInIndex: s } = r, { x: c } = t;
		E(c.shape.length === 4, () => `Error in maxPool: input must be rank 4 but got rank ${c.shape.length}.`);
		let l = [1, 1];
		E(hl(a, l), () => `Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);
		let u = I(c.shape, i, a, l, o), d = [
			{
				type: "int32",
				data: [u.strideHeight, u.strideWidth]
			},
			{
				type: "int32",
				data: [u.padInfo.top, u.padInfo.left]
			},
			{
				type: "int32",
				data: [u.dilationHeight, u.dilationWidth]
			},
			{
				type: "int32",
				data: [u.inHeight, u.inWidth]
			},
			{
				type: "int32",
				data: [u.effectiveFilterHeight, u.effectiveFilterWidth]
			}
		], f = new a1(u, "max", !1), p = n.runWebGPUProgram(f, [c], c.dtype, d);
		return f = new a1(u, "max", !0, !0, s), [p, n.runWebGPUProgram(f, [c], "int32", d)];
	}
}, rx = {
	kernelName: "Min",
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Min.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { axis: a, keepDims: o } = r;
		return X(i, a, o, "min", n);
	}
}, ix = J({
	opType: L.MIN,
	cpuKernelImpl: fh
}), ax = {
	kernelName: rs,
	backendName: "webgpu",
	kernelFunc: ix
}, ox = class {
	constructor(e, n, r) {
		this.uniforms = "", this.variableNames = ["x"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = n.map((t, n) => t[0] + e[n] + t[1]), this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.xShape = e, n.map((e, t) => {
			this.uniforms += ` pad${t} : vec2<i32>,`;
		}), this.offset = r === "reflect" ? 0 : 1, this.shaderKey = `mirrorPad_${r}`;
	}
	getUserCode() {
		let e = this.xShape.length, t = this.xShape.map((e, t) => `uniforms.pad${t}[0]`).join(","), n = this.xShape.map((t, n) => `uniforms.pad${n}[0] + uniforms.xShape${e > 1 ? `[${n}]` : ""}`).join(","), a = e === 1 ? "start" : "start[i]", o = e === 1 ? "end" : "end[i]", s = e === 1 ? "outC" : "outC[i]", c = r(e), l = e > 1 ? [
			"coords[0]",
			"coords[1]",
			"coords[2]",
			"coords[3]"
		].slice(0, e) : "coords";
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let start = ${c}(${t});
          let end = ${c}(${n});
          var outC = getCoordsFromIndex(index);
          for (var i = 0; i < ${e}; i = i + 1) {
            if (${s} < ${a}) {
              ${s} = ${a} * 2 - ${s} - ${this.offset};
            } else if(${s} >= ${o}) {
              ${s} = (${o} - 1) * 2 - ${s} + ${this.offset};
            }
          }
          let coords = outC - start;
          setOutputAtIndex(index, getX(${l}));
        }
      }
    `;
	}
}, sx = {
	kernelName: ci,
	backendName: "webgpu",
	kernelFunc: ({ inputs: e, attrs: t, backend: n }) => {
		let { x: r } = e, { paddings: i, mode: a } = t, o = n, s = i.map((e) => ({
			type: "int32",
			data: [e[0], e[1]]
		})), c = new ox(r.shape, i, a);
		return o.runWebGPUProgram(c, [r], r.dtype, s);
	}
}, cx = {
	kernelName: "Mod",
	backendName: "webgpu",
	kernelFunc: J({ opType: L.MOD })
}, lx = class {
	constructor(e, n) {
		this.variableNames = ["probs"], this.outputShape = [], this.uniforms = "seed : f32, numOutcomes: i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = [e, n], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "multinomial";
	}
	getUserCode() {
		return `
    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    fn random (seed : f32, resultUV : vec2<f32>) -> f32 {
      let HASHSCALE1 = 443.8975;
      let p = resultUV * seed;
      var p3  = fract(vec3<f32>(p.xyx) * HASHSCALE1);
      p3 = p3 + dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${i("index")} {
      if (index < uniforms.size) {
        let coords = getOutputCoords();
        let batch = coords[0];

        let resUV = vec2<f32>(f32(coords[1]) / f32(uniforms.outShape[1]),
            f32(coords[0]) / f32(uniforms.outShape[0]));
        let r = random(uniforms.seed, resUV);
        var cdf = 0.0;
        for (var i = 0; i < uniforms.numOutcomes - 1; i = i + 1) {
          cdf = cdf + getProbs(batch, i);

          if (r < cdf) {
            setOutputAtIndexI32(index, i);
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutputAtIndexI32(index, uniforms.numOutcomes - 1);
      }
    }
  `;
	}
}, ux = class {
	constructor(e) {
		this.variableNames = ["logits"], this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = [
			this.outputShape[0],
			1,
			1
		], this.workgroupSize = this.outputShape[1] >= 4096 ? [
			256,
			1,
			1
		] : [
			64,
			1,
			1
		], this.shaderKey = "softmax";
	}
	getUserCode() {
		return `
    var<workgroup> buf : array<f32, ${this.workgroupSize[0]}>;
    var<workgroup> rowMaxShared : f32;
    var<workgroup> rowSumShared : f32;
    const blockSize = ${this.workgroupSize[0]};
    ${i("index")} {
      let row = index / blockSize;
      let tid = i32(localId.x);
      let cols = uniforms.outShape[1];

      var threadMax = -3.402823e+38f;
      for (var col = tid; col < cols; col += blockSize) {
        let value = getLogits(row, col);
        threadMax = max(threadMax, value);
      }
      if (tid < cols) {
        buf[tid] = threadMax;
      }
      workgroupBarrier();

      var reduceSize = min(cols, blockSize);
      for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
        reduceSize = currSize + (reduceSize & 1);
        if (tid < currSize) {
          buf[tid] = max(buf[tid], buf[tid + reduceSize]);
        }
        workgroupBarrier();
      }

      if (tid == 0) {
        rowMaxShared = buf[0];
      }
      workgroupBarrier();

      var threadSum = 0.0;
      for (var col = tid; col < cols; col += blockSize) {
        let subExp = exp(getLogits(row, col) - rowMaxShared);
        threadSum += subExp;
      }
      buf[tid] = threadSum;
      workgroupBarrier();

      for (var currSize = blockSize >> 1;  currSize > 0; currSize = currSize >> 1) {
        if (tid < currSize) {
          buf[tid] = buf[tid] + buf[tid + currSize];
        }
        workgroupBarrier();
      }

      if (tid == 0) {
        rowSumShared = buf[0];
      }
      workgroupBarrier();

      for (var col = tid; col < cols; col += blockSize) {
        let value = exp(getLogits(row, col) - rowMaxShared) / rowSumShared;
        setOutputAtCoords(row, col, value);
      }
  }
    `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Softmax.js
function dx(e) {
	let { inputs: t, backend: n, attrs: r } = e, { logits: i } = t, { dim: a } = r, o = R({
		inputs: { x: i },
		backend: n,
		attrs: { shape: [P(i.shape) / i.shape[a], i.shape[a]] }
	}), s = new ux(o.shape), c = n.runWebGPUProgram(s, [o], i.dtype), l = R({
		inputs: { x: c },
		backend: n,
		attrs: { shape: i.shape }
	});
	return n.disposeData(o.dataId), n.disposeData(c.dataId), l;
}
var fx = {
	kernelName: sr,
	backendName: "webgpu",
	kernelFunc: dx
}, px = {
	kernelName: fi,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Multinomial.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { logits: i } = t, { numSamples: a, seed: o, normalized: s } = r, c = s ? i : dx({
			inputs: { logits: i },
			backend: n,
			attrs: { dim: i.shape.length - 1 }
		}), l = c.shape[0], u = c.shape[1], d = new lx(l, a), f = [{
			type: "float32",
			data: [o]
		}, {
			type: "int32",
			data: [u]
		}], p = n.runWebGPUProgram(d, [c], "int32", f);
		return s || n.disposeData(c.dataId), p;
	}
}, mx = {
	kernelName: "Neg",
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Neg.js
	function(e) {
		let { inputs: t, backend: n } = e, { x: r } = t;
		if (n.shouldExecuteOnCPU([r])) {
			let [e, t] = mh(n.tensorMap.get(r.dataId).values, r.shape, r.dtype);
			return n.makeTensorInfo(t, r.dtype, e);
		}
		let i = new K(r.shape, z.NEG);
		return n.runWebGPUProgram(i, [r], r.dtype);
	}
}, hx = {
	kernelName: ma,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/NonMaxSuppressionV3.js
	function(e) {
		console.warn("tf.nonMaxSuppression() in webgpu locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");
		let { inputs: t, backend: n, attrs: r } = e, { boxes: i, scores: a } = t, { maxOutputSize: o, iouThreshold: s, scoreThreshold: c } = r, l = n.readSync(i.dataId), u = n.readSync(a.dataId), { selectedIndices: d } = du(l, u, o, s, c);
		return n.makeTensorInfo([d.length], "int32", new Int32Array(d));
	}
}, gx = {
	kernelName: hi,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/NonMaxSuppressionV5.js
	function(e) {
		console.warn("tf.nonMaxSuppression() in webgpu locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");
		let { inputs: t, backend: n, attrs: r } = e, { boxes: i, scores: a } = t, { maxOutputSize: o, iouThreshold: s, scoreThreshold: c, softNmsSigma: l } = r, u = n.readSync(i.dataId), d = n.readSync(a.dataId), { selectedIndices: f, selectedScores: p } = uu(u, d, o, s, c, l);
		return [n.makeTensorInfo([f.length], "int32", new Int32Array(f)), n.makeTensorInfo([p.length], "float32", new Float32Array(p))];
	}
}, _x = class {
	constructor(e, n) {
		this.variableNames = ["x"], this.uniforms = "onValue : f32, offValue : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = [e, n], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "onehot";
	}
	getUserCode() {
		return `
      ${i("index")} {
        if(index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          setOutputAtIndex(index, mix(uniforms.offValue, uniforms.onValue,
                                      f32(i32(round(getX(coords.x))) == coords.y)));
        }
      }
    `;
	}
}, e5 = {
	kernelName: os,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/OneHot.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { indices: i } = t, { dtype: a, depth: o, onValue: s, offValue: c } = r, l = P(i.shape), u = new _x(l, o), d = R({
			inputs: { x: i },
			backend: n,
			attrs: { shape: [l] }
		}), f = [{
			type: "float32",
			data: [s]
		}, {
			type: "float32",
			data: [c]
		}], p = n.runWebGPUProgram(u, [d], a, f);
		n.disposeData(d.dataId);
		let m = [...i.shape, o], h = R({
			inputs: { x: p },
			backend: n,
			attrs: { shape: m }
		});
		return n.disposeData(p.dataId), h;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ZerosLike.js
function t5(e) {
	let { inputs: t, backend: n } = e, { x: r } = t;
	if (r.dtype === "complex64") {
		let e = m0({
			inputs: { input: r },
			backend: n
		}), t = t5({
			inputs: { x: e },
			backend: n
		}), i = lv({
			inputs: { input: r },
			backend: n
		}), a = t5({
			inputs: { x: i },
			backend: n
		}), o = G({
			inputs: {
				real: t,
				imag: a
			},
			backend: n
		});
		return n.disposeData(e.dataId), n.disposeData(t.dataId), n.disposeData(i.dataId), n.disposeData(a.dataId), o;
	}
	return U({
		attrs: {
			shape: r.shape,
			dtype: r.dtype,
			value: r.dtype === "string" ? "" : 0
		},
		backend: n
	});
}
var n5 = {
	kernelName: C,
	backendName: "webgpu",
	kernelFunc: t5
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/OnesLike.js
function r5(e) {
	let { inputs: t, backend: n } = e, { x: r } = t;
	if (r.dtype === "string") throw Error("onesLike is not supported under string dtype");
	if (r.dtype === "complex64") {
		let e = m0({
			inputs: { input: r },
			backend: n
		}), t = r5({
			inputs: { x: e },
			backend: n
		}), i = lv({
			inputs: { input: r },
			backend: n
		}), a = t5({
			inputs: { x: i },
			backend: n
		}), o = G({
			inputs: {
				real: t,
				imag: a
			},
			backend: n
		});
		return n.disposeData(e.dataId), n.disposeData(t.dataId), n.disposeData(i.dataId), n.disposeData(a.dataId), o;
	}
	return U({
		attrs: {
			shape: r.shape,
			dtype: r.dtype,
			value: 1
		},
		backend: n
	});
}
var i5 = {
	kernelName: ms,
	backendName: "webgpu",
	kernelFunc: r5
}, a5 = {
	kernelName: ri,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Pack.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { axis: i } = r;
		if (t.length === 1) return s3({
			inputs: { input: t[0] },
			backend: n,
			attrs: { dim: i }
		});
		let a = t[0].shape, o = t[0].dtype;
		t.forEach((e) => {
			v(a, e.shape, "All tensors passed to stack must have matching shapes"), E(o === e.dtype, () => "All tensors passed to stack must have matching dtypes");
		});
		let s = [], c = fv({
			inputs: t.map((e) => {
				let t = s3({
					inputs: { input: e },
					backend: n,
					attrs: { dim: i }
				});
				return s.push(t), t;
			}),
			backend: n,
			attrs: { axis: i }
		});
		return s.forEach((e) => n.disposeData(e.dataId)), c;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/pad_webgpu.js
function o5(e, t = !1) {
	let n = e.length, i = r(n), a = e.map((e, t) => `uniforms.pad${t}[0]`).join(","), o = e.map((e, t) => `uniforms.pad${t}[0] + uniforms.xShape${n > 1 ? `[${t}]` : ""}`).join(","), s = n > 1 ? `${i}(${a})` : `${a}`, c = n > 1 ? `${i}(${o})` : `${o}`, l = n > 1 ? "any(paddedCoords < start)" : "paddedCoords < start", u = n > 1 ? "any(paddedCoords >= end)" : "paddedCoords >= end", d = n > 1 ? [
		"coords[0]",
		"coords[1]",
		"coords[2]",
		"coords[3]"
	].slice(0, n) : "coords";
	return `
        let start = ${s};
        let end = ${c};
        if (${l} || ${u}) {
          setOutputAtIndex(index, ${t ? 0 : "uniforms.constantValue"});
        } else {
          let coords = paddedCoords - start;
          setOutputAtIndex(index, getX(${d}));
        }
  `;
}
var s5 = class {
	constructor(e, n) {
		this.variableNames = ["x"], this.uniforms = "constantValue : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = n.map((t, n) => t[0] + e[n] + t[1]), this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), n.map((e, t) => {
			this.uniforms += ` pad${t} : vec2<i32>,`;
		}), this.xShape = e, this.shaderKey = "pad";
	}
	getUserCode() {
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let paddedCoords = getCoordsFromIndex(index);
          ${o5(this.xShape)}
        }
      }
    `;
	}
}, c5 = {
	kernelName: ds,
	backendName: "webgpu",
	kernelFunc: (e) => {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { paddings: a, constantValue: o } = r;
		if (a.every((e) => O(e, [0, 0]))) return W({
			inputs: { x: i },
			backend: n
		});
		if (P(i.shape) === 0) return U({
			backend: n,
			attrs: {
				shape: a.map((e, t) => e[0] + i.shape[t] + e[1]),
				value: o,
				dtype: i.dtype
			}
		});
		let s = [{
			type: "float32",
			data: [o]
		}];
		a.map((e) => s.push({
			type: "int32",
			data: [e[0], e[1]]
		}));
		let c = new s5(i.shape, a);
		return n.runWebGPUProgram(c, [i], i.dtype, s);
	}
}, l5 = {
	kernelName: "Pow",
	backendName: "webgpu",
	kernelFunc: J({ opType: L.POW })
}, u5 = {
	kernelName: dn,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Prelu.js
	function(e) {
		let { inputs: t, backend: n } = e, { x: r, alpha: i } = t, a = new lm(L.PRELU, r.shape, i.shape);
		return n.runWebGPUProgram(a, [r, i], "float32");
	}
}, d5 = {
	kernelName: T,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Prod.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { axis: a, keepDims: o } = r;
		return X(i, a, o, "prod", n);
	}
}, f5 = {
	kernelName: te,
	backendName: "webgpu",
	kernelFunc: (e) => {
		let { backend: t, attrs: n } = e, { start: r, stop: i, step: a, dtype: o } = n, s = _h(r, i, a, o);
		return t.makeTensorInfo([s.length], o, s);
	}
}, p5 = J({ opType: L.DIV }), m5 = {
	kernelName: sa,
	backendName: "webgpu",
	kernelFunc: p5
}, h5 = q({ opType: z.RECIPROCAL }), g5 = {
	kernelName: b,
	backendName: "webgpu",
	kernelFunc: h5
}, _5 = q({ opType: z.RELU }), e7 = {
	kernelName: aa,
	backendName: "webgpu",
	kernelFunc: _5
}, t7 = q({ opType: z.RELU6 }), n7 = {
	kernelName: ut,
	backendName: "webgpu",
	kernelFunc: t7
}, r7 = class {
	constructor(e, n, r) {
		this.variableNames = ["x"], this.uniforms = "adjustHeightWidth : vec2<f32>, halfPixelCenters : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = [
			e[0],
			n,
			r,
			e[3]
		], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "resizeBilinear";
	}
	getUserCode() {
		return `
      ${i("index")} {
        if (index < uniforms.size) {
        let coords = getCoordsFromIndex(index);
          let b = coords[0];
          let d = coords[3];
          let rc = coords.yz;

          let effectiveInSize = vec2<f32>(
            f32(uniforms.xShape.y) - uniforms.adjustHeightWidth[0],
            f32(uniforms.xShape.z) - uniforms.adjustHeightWidth[1]);

          let effectiveOutSize = vec2<f32>(
            f32(uniforms.outShape.y) - uniforms.adjustHeightWidth[0],
            f32(uniforms.outShape.z) - uniforms.adjustHeightWidth[1]);

          let effectiveInputOverOutputRatioRC =
              effectiveInSize / effectiveOutSize;

          // Fractional source index
          let sourceFracIndexRC =
            (vec2<f32>(rc) + vec2<f32>(uniforms.halfPixelCenters)) *
            effectiveInputOverOutputRatioRC - vec2<f32>(uniforms.halfPixelCenters);

          // Compute the four integer indices.
          let sourceFloorRC = vec2<i32>(sourceFracIndexRC);
          let sourceCeilRC = vec2<i32>(
            min(vec2<f32>(uniforms.xShape.yz) - vec2<f32>(1.0), ceil(sourceFracIndexRC)));

          let topLeft = getX(b, sourceFloorRC.x, sourceFloorRC.y, d);
          let bottomLeft = getX(b, sourceCeilRC.x, sourceFloorRC.y, d);
          let topRight = getX(b, sourceFloorRC.x, sourceCeilRC.y, d);
          let bottomRight = getX(b, sourceCeilRC.x, sourceCeilRC.y, d);

          let fracRC = sourceFracIndexRC - vec2<f32>(sourceFloorRC);

          let top = topLeft + (topRight - topLeft) * fracRC.y;
          let bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
          let newValue = top + (bottom - top) * fracRC.x;

          setOutputAtIndex(index, newValue);
        }
      }
    `;
	}
}, i7 = {
	kernelName: en,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ResizeBilinear.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { images: i } = t, { alignCorners: a, size: o, halfPixelCenters: s } = r, [c, l] = o, u = [{
			type: "float32",
			data: [a && c > 1 ? 1 : 0, a && l > 1 ? 1 : 0]
		}, {
			type: "float32",
			data: [s ? .5 : 0]
		}], d = new r7(i.shape, c, l);
		return n.runWebGPUProgram(d, [i], "float32", u);
	}
}, a7 = class {
	constructor(e, n) {
		this.variableNames = ["dy"], this.uniforms = "effectiveXSize : vec2<i32>, effectiveYSize : vec2<i32>, heightScale : f32, widthScale : f32,\n       invHeightScale : f32, invWidthScale : f32, winHeight : i32, winWidth : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.alignCorners = n, this.shaderKey = `resizeBilinearBackprop_${n}`;
	}
	getUserCode() {
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getOutputCoords();
          let b = coords[0];
          let d = coords[3];
          let r = coords[1];
          let c = coords[2];

          var accumulator = 0.0;

          // Compute bounds for where in dy we will look
          let startRLerp = floor(f32(r) * uniforms.invHeightScale);
          let startDyR = i32(startRLerp - f32(uniforms.winHeight / 2));

          let startCLerp = floor(f32(c) * uniforms.invWidthScale);
          let startDyC = i32(startCLerp - f32(uniforms.winWidth / 2));

          // Loop over dy
          for (var dyROffset = 0; dyROffset < uniforms.winHeight; dyROffset++) {
            let dyR = startDyR + dyROffset;

            // Guard against the window exceeding the bounds of dy
            if (dyR < 0 || dyR >= uniforms.dyShape[1]) {
              continue;
            }

            for (var dyCOffset = 0; dyCOffset < uniforms.winWidth; dyCOffset++) {
              let dyC = startDyC + dyCOffset;

              // Guard against the window exceeding the bounds of dy
              if (dyC < 0 || dyC >= uniforms.dyShape[2]) {
                continue;
              }

              let dxR = f32(dyR) * uniforms.heightScale;
              let topDxRIndex = i32(floor(dxR));
              let bottomDxRIndex = i32(min(ceil(dxR), f32(uniforms.outShape[1] - 1)));
              let dxRLerp = dxR - f32(topDxRIndex);
              let inverseDxRLerp = 1.0 - dxRLerp;

              let dxC = f32(dyC) * uniforms.widthScale;
              let leftDxCIndex = i32(floor(dxC));
              let rightDxCIndex = i32(min(ceil(dxC), f32(uniforms.outShape[2] - 1)));
              let dxCLerp = dxC - f32(leftDxCIndex);
              let inverseDxCLerp = 1.0 - dxCLerp;

              if (r == topDxRIndex && c == leftDxCIndex) {
                // topLeft
                accumulator +=
                  getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
              }

              if (r == topDxRIndex && c == rightDxCIndex) {
                // topRight
                accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
              }

              if (r == bottomDxRIndex && c == leftDxCIndex) {
                // bottomLeft
                accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
              }

              if (r == bottomDxRIndex && c == rightDxCIndex) {
                // bottomRight
                accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
              }
            }
          }
          // End loop over dy

          setOutputAtIndex(index, accumulator);
        }
      }
    `;
	}
}, o7 = {
	kernelName: re,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ResizeBilinearGrad.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { images: i, dy: a } = t, { alignCorners: o } = r, [, s, c] = i.shape, [, l, u] = a.shape, d = [o && l > 1 ? s - 1 : s, o && u > 1 ? c - 1 : c], f = [o && l > 1 ? l - 1 : l, o && u > 1 ? u - 1 : u], p = d[0] / f[0], m = d[1] / f[1], h = 1 / p, g = 1 / m, _ = Math.ceil(h) * 2 + 2, v = Math.ceil(g) * 2 + 2, y = new a7(i.shape, o), b = [
			{
				type: "int32",
				data: d
			},
			{
				type: "int32",
				data: f
			},
			{
				type: "float32",
				data: [p]
			},
			{
				type: "float32",
				data: [m]
			},
			{
				type: "float32",
				data: [h]
			},
			{
				type: "float32",
				data: [g]
			},
			{
				type: "int32",
				data: [_]
			},
			{
				type: "int32",
				data: [v]
			}
		];
		return n.runWebGPUProgram(y, [a], a.dtype, b);
	}
}, s7 = class {
	constructor(e, n, r, i) {
		this.variableNames = ["x"], this.uniforms = "adjustHeightWidth : vec2<f32>, roundBase : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = [
			e[0],
			n,
			r,
			e[3]
		], this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.halfPixelCenters = i, this.shaderKey = `resizeNearest_${i}`;
	}
	getUserCode() {
		let e;
		return e = this.halfPixelCenters ? "max((vec2<f32>(rc) + vec2<f32>(0.5)) * effectiveInputOverOutputRatioRC, vec2<f32>(0.0))" : "vec2<f32>(rc) * effectiveInputOverOutputRatioRC", `
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          let b = coords[0];
          let d = coords[3];
          let rc = coords.yz;

          let effectiveInSize = vec2<f32>(
            f32(uniforms.xShape.y) - uniforms.adjustHeightWidth[0],
            f32(uniforms.xShape.z) - uniforms.adjustHeightWidth[1]);

          let effectiveOutSize = vec2<f32>(
            f32(uniforms.outShape.y) - uniforms.adjustHeightWidth[0],
            f32(uniforms.outShape.z) - uniforms.adjustHeightWidth[1]);

          let effectiveInputOverOutputRatioRC =
              effectiveInSize / effectiveOutSize;

          // Fractional source index
          let sourceFracIndexRC = ${e};

          // Compute the coordinators of nearest neighbor point.
          let inputShapeRC = vec2<f32>(f32(uniforms.xShape.y), f32(uniforms.xShape.z));
          let sourceNearestRC = vec2<i32>(
            min(inputShapeRC - 1.0, floor(sourceFracIndexRC + uniforms.roundBase)));
          let newValue = getX(b, sourceNearestRC.x, sourceNearestRC.y, d);

          setOutputAtIndex(index, newValue);
        }
      }
    `;
	}
}, c7 = {
	kernelName: me,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ResizeNearestNeighbor.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { images: i } = t, { alignCorners: a, halfPixelCenters: o, size: s } = r, [c, l] = s, u = [{
			type: "float32",
			data: [a && c > 1 ? 1 : 0, a && l > 1 ? 1 : 0]
		}, {
			type: "float32",
			data: [a ? .5 : 0]
		}], d = new s7(i.shape, c, l, o);
		return n.runWebGPUProgram(d, [i], i.dtype, u);
	}
}, l7 = class {
	constructor(e, n) {
		this.variableNames = ["dy"], this.uniforms = "effectiveXSize : vec2<i32>, effectiveYSize : vec2<i32>, invHeightScale : f32, invWidthScale : f32,\n       winHeight : i32, winWidth : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.alignCorners = n, this.shaderKey = `resizeNearestNeigborBackprop_${n}`;
	}
	getUserCode() {
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getOutputCoords();
          let b = coords[0];
          let d = coords[3];
          let r = coords[1];
          let c = coords[2];

          var accumulator = 0.0;

          // Compute bounds for where in dy we will look
          let startRLerp = floor(f32(r) * uniforms.invHeightScale);
          let startDyR = i32(floor(startRLerp - f32(uniforms.winHeight / 2)));

          let startCLerp = floor(f32(c) * uniforms.invWidthScale);
          let startDyC = i32(floor(startCLerp - f32(uniforms.winWidth / 2)));

          // Loop over dy
          for (var dyROffset = 0; dyROffset < uniforms.winHeight; dyROffset++) {
            let dyR = startDyR + dyROffset;

            // Guard against the window exceeding the bounds of dy
            if (dyR < 0 || dyR >= uniforms.dyShape[1]) {
              continue;
            }

            for (var dyCOffset = 0; dyCOffset < uniforms.winWidth; dyCOffset++) {
              let dyC = startDyC + dyCOffset;

              // Guard against the window exceeding the bounds of dy
              if (dyC < 0 || dyC >= uniforms.dyShape[2]) {
                continue;
              }

              let sourceFracRow = f32(uniforms.effectiveXSize[0]) *
                  (f32(dyR) / f32(uniforms.effectiveYSize[0]));

              let sourceFracCol = f32(uniforms.effectiveXSize[1]) *
                  (f32(dyC) / f32(uniforms.effectiveYSize[1]));

              let sourceNearestRow =
                  i32(min(f32(uniforms.outShape[1] - 1),
                  ${this.alignCorners ? "floor(sourceFracRow + 0.5)" : "floor(sourceFracRow)"}));

              let sourceNearestCol =
                  i32(min(f32(uniforms.outShape[2] - 1),
                  ${this.alignCorners ? "floor(sourceFracCol + 0.5)" : "floor(sourceFracCol)"}));

              if (r == sourceNearestRow && c == sourceNearestCol) {
                accumulator += getDy(b, dyR, dyC, d);
              }
            }
          }
          // End loop over dy

          setOutputAtIndex(index, accumulator);
        }
      }
    `;
	}
}, u7 = {
	kernelName: st,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ResizeNearestNeighborGrad.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { images: i, dy: a } = t, { alignCorners: o } = r, [, s, c] = i.shape, [, l, u] = a.shape, d = [o && l > 1 ? s - 1 : s, o && u > 1 ? c - 1 : c], f = [o && l > 1 ? l - 1 : l, o && u > 1 ? u - 1 : u], p = d[0] / f[0], m = d[1] / f[1], h = 1 / p, g = 1 / m, _ = Math.ceil(h) * 2 + 2, v = Math.ceil(g) * 2 + 2, y = new l7(i.shape, o), b = [
			{
				type: "int32",
				data: d
			},
			{
				type: "int32",
				data: f
			},
			{
				type: "float32",
				data: [h]
			},
			{
				type: "float32",
				data: [g]
			},
			{
				type: "int32",
				data: [_]
			},
			{
				type: "int32",
				data: [v]
			}
		];
		return n.runWebGPUProgram(y, [a], a.dtype, b);
	}
}, d7 = class {
	constructor(e) {
		this.variableNames = ["x"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.uniforms = " axis : vec4<i32>,", this.shaderKey = "reverse";
	}
	getUserCode() {
		return `
      
      // Using uniform variables as judging conditions, so the function has
      // coherent execution within all threads.
      fn getReverseCoords(coords : vec4<i32>) -> vec4<i32> {
        var reverseCoords = coords;
        if (uniforms.axis[0] == 1) {
          reverseCoords[0] = uniforms.xShape[0] - coords[0] - 1;
        }
        if (uniforms.axis[1] == 1) {
          reverseCoords[1] = uniforms.xShape[1] - coords[1] - 1;
        }
        if (uniforms.axis[2] == 1) {
          reverseCoords[2] = uniforms.xShape[2] - coords[2] - 1;
        }
        if (uniforms.axis[3] == 1) {
          reverseCoords[3] = uniforms.xShape[3] - coords[3] - 1;
        }

        return reverseCoords;
      }
    
      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          let reverseCoords = getReverseCoords(coords);
          setOutputAtIndex(index, getX(reverseCoords[0],
              reverseCoords[1], reverseCoords[2], reverseCoords[3]));
        }
      }
    `;
	}
}, f7 = {
	kernelName: sn,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Reverse.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { dims: a } = r, o = i.shape.length;
		if (o === 0) return W({
			inputs: { x: i },
			backend: n
		});
		let s = i.shape, c = [
			1,
			1,
			1,
			1
		];
		s.forEach((e, t) => {
			let n = t + 4 - o;
			c[n] = e;
		});
		let l = M(a, i.shape), u = [
			0,
			0,
			0,
			0
		];
		l.forEach((e) => {
			let t = e + 4 - o;
			u[t] = 1;
		});
		let d = [{
			type: "int32",
			data: u
		}], f = R({
			inputs: { x: i },
			backend: n,
			attrs: { shape: c }
		}), p = new d7(c), m = n.runWebGPUProgram(p, [f], f.dtype, d);
		n.disposeData(f.dataId);
		let h = R({
			inputs: { x: m },
			backend: n,
			attrs: { shape: s }
		});
		return n.disposeData(m.dataId), h;
	}
}, p7 = class {
	constructor(e, n) {
		this.outputShape = [], this.variableNames = ["x"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.uniforms = "centerX : f32, centerY : f32, sinRadians : f32,\n          cosRadians : f32,", this.shaderKey = "rotate", this.outputShape = e, typeof n == "number" ? (this.uniforms += " fillValue : f32,", this.fillSnippet = "var outputValue = uniforms.fillValue;", this.shaderKey += "_float") : (this.uniforms += " fillValue : vec3<f32>,", this.fillSnippet = "var outputValue = uniforms.fillValue[coords[3]];", this.shaderKey += "_vec3");
	}
	getUserCode() {
		return `
        ${i("index")} {
          if (index < uniforms.size) {
            let coords = getCoordsFromIndex(index);
            let coordXFloat = (f32(coords[2]) - uniforms.centerX) *
                uniforms.cosRadians - (f32(coords[1]) - uniforms.centerY) *
                uniforms.sinRadians;
            let coordYFloat = (f32(coords[2]) - uniforms.centerX) *
                uniforms.sinRadians + (f32(coords[1]) - uniforms.centerY) *
                uniforms.cosRadians;
            let coordX = i32(round(coordXFloat + uniforms.centerX));
            let coordY = i32(round(coordYFloat + uniforms.centerY));
            ${this.fillSnippet}
            if(coordX >= 0 && coordX < uniforms.xShape[2] && coordY >= 0 &&
                coordY < uniforms.xShape[1]) {
              outputValue = getX(coords[0], coordY, coordX, coords[3]);
            }
            setOutputAtIndex(index, outputValue);
          }
        }
      `;
	}
}, m7 = {
	kernelName: _s,
	backendName: "webgpu",
	kernelFunc: ({ inputs: e, attrs: t, backend: n }) => {
		let { image: r } = e, { radians: i, fillValue: a, center: o } = t, s = n, c = new p7(r.shape, a), [l, u] = el(o, r.shape[1], r.shape[2]), d = [
			{
				type: "float32",
				data: [l]
			},
			{
				type: "float32",
				data: [u]
			},
			{
				type: "float32",
				data: [Math.sin(i)]
			},
			{
				type: "float32",
				data: [Math.cos(i)]
			}
		];
		return typeof a == "number" ? d.push({
			type: "float32",
			data: [Number.parseFloat(a.toFixed(2))]
		}) : d.push({
			type: "float32",
			data: a
		}), s.runWebGPUProgram(c, [r], r.dtype, d);
	}
}, h7 = q({ opType: z.ROUND }), g7 = {
	kernelName: S,
	backendName: "webgpu",
	kernelFunc: h7
}, _7 = q({
	opType: z.RSQRT,
	cpuKernelImpl: eg
}), e9 = {
	kernelName: tr,
	backendName: "webgpu",
	kernelFunc: _7
}, t9 = class {
	constructor(e, n, i, o, s, c, l, u = !0) {
		this.variableNames = ["updates", "indices"], this.workgroupSize = [
			64,
			1,
			1
		], this.atomic = !0, this.outputShape = c, this.type = l, this.sumDupeIndices = u, this.dispatchLayout = t(e), this.dispatch = a(this.dispatchLayout, e, this.workgroupSize), this.sliceDimGreaterThanOne = n > 1, this.shaderKey = `scatter_${i}_${o}_${this.sliceDimGreaterThanOne}_${l}_${u}_${s.length}`;
		let d = r(s.length);
		this.uniforms = `sliceDim : i32, strides: ${d}, updatesSize: i32,`, this.updatesRank = o, this.indicesRank = i;
	}
	getUserCode() {
		let e = "";
		this.indicesRank === 1 ? e = "coords[0]" : this.indicesRank === 2 && (e = "coords[0], j");
		let t = `getIndices(${e})`, r = this.sliceDimGreaterThanOne ? "uniforms.strides[j]" : "uniforms.strides", a = "", o = "";
		this.dispatchLayout.x.length === 1 ? (a = "flattenedIndex", o = "\n      fn getUpdatesCoordsFromFlatIndex(index : i32) -> i32 {\n        return index;\n      }\n      ") : this.dispatchLayout.x.length === 2 && (a = "vec2<i32>(flattenedIndex, coords[1])", o = "\n      fn getUpdatesCoordsFromFlatIndex(index : i32) -> vec2<i32> {\n        // N.B. |updates| could be a scalar tensor, conceptually representing a\n        // 2D tensor with all values equal to that. By design, its size must be\n        // the same as |outShape[1]| in one dimension, and |indicesShape[0]|\n        // gives the other.\n        let sliceSize = uniforms.outShape[1];\n        let d0 = index / sliceSize;\n        let d1 = index - d0 * sliceSize;\n        return vec2<i32>(d0, d1);\n      }\n      ");
		let s = `getUpdates(${Array.from({ length: this.updatesRank }, (e, t) => `coords[${t}]`).join(", ")})`;
		return `
    ${o}
      ${i("index")} {
        if (index < uniforms.updatesSize) {
          let coords = getUpdatesCoordsFromFlatIndex(index);
          var flattenedIndex = 0;
          for (var j = 0; j < uniforms.sliceDim; j = j + 1) {
            let indexInside = i32(round(${t}));
            flattenedIndex = flattenedIndex + indexInside * ${r};
          }
          let updateValue =
              ${n(this.type)}(${s});
          let flatIndex = getOutputIndexFromCoords(${a});

          ${this.sumDupeIndices ? g("&result[flatIndex]", "updateValue", this.type) : "atomicStore(&result[flatIndex], bitcast<i32>(updateValue));"}
        }
      }`;
	}
}, n9 = {
	kernelName: ue,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/ScatterNd.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { indices: i, updates: a } = t, { shape: o } = r, { sliceRank: s, numUpdates: c, sliceSize: l, strides: u, outputSize: d } = fl(a, i, o), f = [d / l, l];
		if (d === 0) return n.makeTensorInfo(o, i.dtype);
		let p = R({
			inputs: { x: i },
			backend: n,
			attrs: { shape: [c, s] }
		}), m = R({
			inputs: { x: a },
			backend: n,
			attrs: { shape: [c, l] }
		}), h = m.dtype, g = U({
			backend: n,
			attrs: {
				shape: f,
				value: 0,
				dtype: h
			}
		}), _ = P(m.shape), v = [
			{
				type: "int32",
				data: [s]
			},
			{
				type: "int32",
				data: u
			},
			{
				type: "int32",
				data: [_]
			}
		], y = new t9(m.shape, s, p.shape.length, m.shape.length, u, f, h), b = n.runWebGPUProgram(y, [m, p], h, v, g), x = R({
			inputs: { x: b },
			backend: n,
			attrs: { shape: o }
		});
		return n.disposeData(p.dataId), n.disposeData(m.dataId), n.disposeData(b.dataId), x;
	}
}, r9 = class {
	constructor(e, n) {
		this.outputShape = [], this.variableNames = ["sortedSequence", "values"], this.uniforms = "numInputs : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.side = n, this.shaderKey = `search_sorted_${n}`;
	}
	getUserCode() {
		return `
      fn findBound(batch: i32, value: f32) -> i32 {
        var left = i32(0);
        var right = uniforms.numInputs;
        while (left < right) {
          var mid = (left + right) / 2;
          if (getSortedSequence(batch, mid) ${this.side === "left" ? "<" : "<="} value) {
            left = mid + 1;
          } else {
            right = mid;
          }
        }
        return right;
      }

      ${i("index")} {
        if (index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          let value = getValuesByOutputIndex(index);
          setOutputAtIndexI32(index, findBound(coords[0], value));
        }
      }
    `;
	}
}, i9 = {
	kernelName: gn,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/SearchSorted.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { sortedSequence: i, values: a } = t, { side: o } = r, s = new r9([a.shape[0], a.shape[1]], o), c = [{
			type: "int32",
			data: [i.shape[1]]
		}];
		return n.runWebGPUProgram(s, [i, a], "int32", c);
	}
}, a9 = class {
	constructor(e, n, r) {
		this.variableNames = [
			"c",
			"a",
			"b"
		], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = n, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.cRank = e, this.rank = r, this.shaderKey = "select";
	}
	getUserCode() {
		let e, t;
		if (this.rank > 4) throw Error(`Where for rank ${this.rank} is not yet supported`);
		if (this.rank === 1) e = t = "resRC";
		else {
			let n = [
				"resRC.x",
				"resRC.y",
				"resRC.z",
				"resRC.w"
			], r = [], i = [];
			for (let e = 0; e < this.outputShape.length; e++) i.push(`${n[e]}`), e < this.cRank && r.push(`${n[e]}`);
			e = r.join(), t = i.join();
		}
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let resRC = getCoordsFromIndex(index);
          let cVal = getC(${e});
          if (cVal >= 1.0) {
            setOutputAtIndex(index, getA(${t}));
          } else {
            setOutputAtIndex(index, getB(${t}));
          }
        }
      }
    `;
	}
}, o9 = {
	kernelName: ir,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Select.js
	function(e) {
		let { inputs: t, backend: n } = e, { condition: r, t: i, e: a } = t, o = new a9(r.shape.length, i.shape, i.shape.length);
		return n.runWebGPUProgram(o, [
			r,
			i,
			a
		], gr(i.dtype, a.dtype));
	}
}, s9 = q({ opType: z.SELU }), c9 = {
	kernelName: oe,
	backendName: "webgpu",
	kernelFunc: s9
}, l9 = q({ opType: z.SIGMOID }), u9 = {
	kernelName: rt,
	backendName: "webgpu",
	kernelFunc: l9
}, d9 = q({ opType: z.SIGN }), f9 = {
	kernelName: oo,
	backendName: "webgpu",
	kernelFunc: d9
}, p9 = {
	kernelName: "Sin",
	backendName: "webgpu",
	kernelFunc: q({ opType: z.SIN })
}, m9 = q({ opType: z.SINH }), h9 = {
	kernelName: et,
	backendName: "webgpu",
	kernelFunc: m9
}, g9 = q({ opType: z.SOFTPLUS }), _9 = {
	kernelName: fr,
	backendName: "webgpu",
	kernelFunc: g9
}, eS = class {
	constructor(e, n, i, o, s, c) {
		this.variableNames = ["x"], this.outputShape = [], this.uniforms = "", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0;
		let l = Array(o.length);
		for (let e = 0; e < l.length; e++) l[e] = o[s[e]];
		this.outputShape = l, this.newDim = s, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.xShape = e, this.paddedXShape = n, this.uniforms += `reshapedPaddedXShape : ${r(o.length)}, paddedXShapeStrides : ${r(c)}, `, i.map((e, t) => {
			this.uniforms += ` pad${t} : vec2<i32>,`;
		}), this.shaderKey = `spaceToBatchND_${s}`;
	}
	getUserCode() {
		let e = r(this.outputShape.length), t = r_(this.newDim);
		return `
      ${u(this.paddedXShape, "PaddedX")}
      ${i("index")} {
        if(index < uniforms.size) {
          let coords = getCoordsFromIndex(index);
          let switchedIndex = getIndexFromCoords${this.outputShape.length}D(${e}(${t}), uniforms.reshapedPaddedXShape);
          let paddedCoords = getPaddedXCoordsFromIndex(switchedIndex);
          ${o5(this.xShape, !0)}
        }
      }
    `;
	}
}, tS = {
	kernelName: rn,
	backendName: "webgpu",
	kernelFunc: (e) => {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { blockShape: a, paddings: o } = r;
		E(i.shape.length <= 4, () => "spaceToBatchND for rank > 4 with a WebGPU backend not implemented yet");
		let s = a.reduce((e, t) => e * t), c = [[0, 0]];
		c.push(...o);
		for (let e = 1 + a.length; e < i.shape.length; ++e) c.push([0, 0]);
		let l = c.map((e, t) => e[0] + i.shape[t] + e[1]), u = gc(l, a, s, !1), d = pc(u.length, a.length, !1), f = sc(l, a, s, !1), p = ft(l), m = new eS(i.shape, l, c, u, d, p.length), h = [{
			type: "int32",
			data: u
		}, {
			type: "int32",
			data: p
		}];
		c.map((e) => h.push({
			type: "int32",
			data: [e[0], e[1]]
		}));
		let g = n.runWebGPUProgram(m, [i], i.dtype, h), _ = R({
			inputs: { x: g },
			backend: n,
			attrs: { shape: f }
		});
		return n.disposeData(g.dataId), _;
	}
}, nS = class {
	constructor(e, n, r) {
		this.variableNames = [
			"input",
			"indices",
			"segmentIds"
		], this.outputShape = [], this.uniforms = "segmentSize : i32, sparseSize : i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.atomic = !0, this.outputShape = e, this.type = r, this.dispatchLayout = t([n]), this.dispatch = a(this.dispatchLayout, [n], this.workgroupSize), this.shaderKey = "sparseSegmentSum";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if (index < uniforms.sparseSize) {
        let indexInSegmentIds = index / uniforms.segmentSize;
        let indexInSegment = index % uniforms.segmentSize;
        let indexInInput = indices[indexInSegmentIds];
        let segmentId = segmentIds[indexInSegmentIds];

        let value = input[indexInInput * uniforms.segmentSize + indexInSegment];
        let outIndex = segmentId * uniforms.segmentSize + indexInSegment;
        ${g("&result[outIndex]", "value", this.type)}
      }
    }
  `;
	}
}, rS = class {
	constructor(e, n) {
		this.variableNames = ["segmentIds"], this.outputShape = [], this.workgroupSize = [
			64,
			1,
			1
		], this.atomic = !0, this.outputShape = [e], this.dispatchLayout = t(n), this.dispatch = a(this.dispatchLayout, n, this.workgroupSize), this.shaderKey = "sparseSegmentIdCountProgram";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if (index < uniforms.segmentIdsShape) {
        let segmentId = segmentIds[index];
        ${g("&result[segmentId]", "1", "int32")}
      }
    }
  `;
	}
}, iS = class {
	constructor(e, n) {
		this.variableNames = ["segmentSum", "sameSegmentIdCount"], this.outputShape = [], this.uniforms = "segmentSize : i32", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.type = n, this.dispatchLayout = t(e), this.dispatch = a(this.dispatchLayout, e, this.workgroupSize), this.shaderKey = "sparseSegmentMean";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if (index < uniforms.size) {
        let segmentId = index / uniforms.segmentSize;
        let count = sameSegmentIdCount[segmentId];
        if (count != 0) {
          ${this.type === "float32" ? "setOutputAtIndex(index, segmentSum[index] / f32(count));" : "setOutputAtIndexI32(index, segmentSum[index] / count);"}
        }
      }
    }
  `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernel_utils/sparse_segment_reduce.js
function aS(e, t, n, r = !1, i) {
	let a = P(e.shape) / e.shape[0], o = e.dtype, s = P(t.shape), c = i.readSync(n.dataId), l = s > 0 ? c[s - 1] + 1 : 0, u, d = e.shape.slice();
	d[0] = l;
	let f = s * a, p = U({
		backend: i,
		attrs: {
			shape: d,
			value: 0,
			dtype: o
		}
	});
	u = new nS(d, f, o);
	let m = [{
		type: "int32",
		data: [a]
	}, {
		type: "int32",
		data: [f]
	}], h = i.runWebGPUProgram(u, [
		e,
		t,
		n
	], o, m, p);
	if (r) return h;
	let g = U({
		backend: i,
		attrs: {
			shape: [l],
			value: 0,
			dtype: "int32"
		}
	});
	u = new rS(l, n.shape);
	let _ = i.runWebGPUProgram(u, [n], "int32", null, g), v = U({
		backend: i,
		attrs: {
			shape: d,
			value: 0,
			dtype: o
		}
	});
	u = new iS(d, o), m = [{
		type: "int32",
		data: [a]
	}];
	let y = i.runWebGPUProgram(u, [h, _], o, m, v);
	return i.disposeData(h.dataId), i.disposeData(_.dataId), y;
}
var oS = {
	kernelName: ho,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/SparseSegmentMean.js
	function(e) {
		let { inputs: t, backend: n } = e, { data: r, indices: i, segmentIds: a } = t;
		return aS(r, i, a, !1, n);
	}
}, sS = {
	kernelName: ha,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/SparseSegmentSum.js
	function(e) {
		let { inputs: t, backend: n } = e, { data: r, indices: i, segmentIds: a } = t;
		return aS(r, i, a, !0, n);
	}
}, cS = class {
	constructor(e, n) {
		this.variableNames = ["A"], this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0;
		let r = Array(e.length);
		for (let t = 0; t < r.length; t++) r[t] = e[t] * n[t];
		this.outputShape = r, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.rank = this.outputShape.length, this.shaderKey = "tile";
	}
	getUserCode() {
		let e = lS(this.rank, "uniforms.");
		return `
      ${i("index")} {
        if (index < uniforms.size) {
          let resRC = getCoordsFromIndex(index);
          setOutputAtIndex(index, getA(${e}));
        }
      }
    `;
	}
};
function lS(e, t = "") {
	if (e >= 5) throw Error(`Tile for rank ${e} is not yet supported`);
	if (e === 1) return `(resRC % ${t}aShape)`;
	let n = [
		"resRC.x",
		"resRC.y",
		"resRC.z",
		"resRC.w"
	], r = [];
	for (let i = 0; i < e; i++) r.push(`(${n[i]} % ${t}aShape[${i}])`);
	return r.join();
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Tile.js
function uS(e) {
	let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { reps: a } = r;
	if (n.shouldExecuteOnCPU([i]) || i.dtype === "string" || i.shape.length >= 5) {
		let e = n.readSync(i.dataId), t = i.dtype === "string" ? e.map((e) => fn(e)) : e, r = sg(ce(i.shape, i.dtype, t), a);
		return n.makeTensorInfo(r.shape, r.dtype, r.values);
	}
	let o = new cS(i.shape, a);
	return n.runWebGPUProgram(o, [i], i.dtype);
}
var dS = {
	kernelName: pi,
	backendName: "webgpu",
	kernelFunc: uS
}, fS = {
	kernelName: co,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/SparseToDense.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { sparseIndices: i, sparseValues: a, defaultValue: o } = t, { outputShape: s } = r, { sliceRank: c, numUpdates: l, sliceSize: u, strides: d, outputSize: f } = fl(a, i, s);
		if (a.dtype === "string") {
			let e = tg(n.bufferSync(i), n.bufferSync(a), s, f, u, l, c, d, fn(n.readSync(o.dataId)[0]), !1);
			return n.makeTensorInfo(s, e.dtype, e.values);
		}
		let p = [f / u, u], m = R({
			inputs: { x: i },
			backend: n,
			attrs: { shape: [l, c] }
		}), h = a.shape.length ? R({
			inputs: { x: a },
			backend: n,
			attrs: { shape: [l, u] }
		}) : W({
			inputs: { x: a },
			backend: n
		}), g = h.dtype, _ = n.makeTensorInfo([], g, ge(1, g)), v = R({
			inputs: { x: o },
			backend: n,
			attrs: { shape: Array(p.length).fill(1) }
		}), y = uS({
			inputs: { x: v },
			backend: n,
			attrs: { reps: p }
		}), b = P([l, u]), x = [
			{
				type: "int32",
				data: [c]
			},
			{
				type: "int32",
				data: d
			},
			{
				type: "int32",
				data: [b]
			}
		];
		switch (l) {
			case 0: break;
			case 1:
				{
					let e = new t9([l, u], c, m.shape.length, h.shape.length, d, p, g, !1);
					n.runWebGPUProgram(e, [h, m], g, x, y);
				}
				break;
			default:
				{
					let e = new t9([l, u], c, m.shape.length, _.shape.length, d, p, g, !1);
					n.runWebGPUProgram(e, [_, m], g, x, y);
				}
				{
					let e = new t9([l, u], c, m.shape.length, h.shape.length, d, p, g);
					n.runWebGPUProgram(e, [h, m], g, x, y);
				}
		}
		let S = R({
			inputs: { x: y },
			backend: n,
			attrs: { shape: s }
		});
		return n.disposeData(m.dataId), n.disposeData(h.dataId), n.disposeData(v.dataId), n.disposeData(_.dataId), n.disposeData(y.dataId), S;
	}
}, pS = {
	kernelName: ta,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/SplitV.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { numOrSizeSplits: a, axis: o } = r, s = M(o, i.shape)[0], c = su(i, a, s), l = i.shape.length, u = Array(l).fill(0), d = i.shape.slice();
		return c.map((e) => {
			let t = [...d];
			t[s] = e;
			let r = Z({
				inputs: { x: i },
				backend: n,
				attrs: {
					begin: u,
					size: t
				}
			});
			return u[s] += e, r;
		});
	}
}, mS = q({ opType: z.SQRT }), hS = {
	kernelName: _r,
	backendName: "webgpu",
	kernelFunc: mS
}, gS = {
	kernelName: eo,
	backendName: "webgpu",
	kernelFunc: ({ inputs: e, backend: t }) => {
		let { x: n } = e, r = t, i = new K(n.shape, z.SQUARE);
		return r.runWebGPUProgram(i, [n], n.dtype);
	}
}, _S = J({ opType: L.SQUARED_DIFFERENCE }), eC = {
	kernelName: fo,
	backendName: "webgpu",
	kernelFunc: _S
}, tC = {
	kernelName: la,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Step.js
	function({ inputs: e, attrs: t, backend: n }) {
		let { x: r } = e, i = new K(r.shape, z.STEP, "stepAlpha : f32,"), a = [{
			type: "float32",
			data: [t.alpha]
		}];
		return n.runWebGPUProgram(i, [r], r.dtype, a);
	}
}, nC = class {
	constructor(e) {
		this.variableNames = ["x"], this.workPerThread = 1, this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]);
		let n = r(this.outputShape.length);
		this.uniforms = `begin : ${n},  strides : ${n}, `, this.shaderKey = "stridedSlice";
	}
	getUserCode() {
		let e = this.outputShape.length, t = "";
		if (e === 1) t = "coords * uniforms.strides + uniforms.begin";
		else {
			let e = 0;
			t = this.outputShape.map((t, n) => (e++, this.outputShape.length === 1 ? `coords * uniforms.strides[${n}] + uniforms.begin[${n}]` : `coords[${e - 1}] * uniforms.strides[${n}] + uniforms.begin[${n}]`)).join(",");
		}
		return `
       ${i("index")} {
         if (index < uniforms.size) {
           let coords = getCoordsFromIndex(index);
           setOutputAtIndex(index, getX(${t}));
         }
       }
     `;
	}
}, rC = {
	kernelName: ts,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/StridedSlice.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { begin: a, end: o, strides: s, beginMask: c, endMask: l, ellipsisMask: u, newAxisMask: d, shrinkAxisMask: f } = r, { finalShapeSparse: p, finalShape: m, isIdentity: h, sliceDim0: g, isSimpleSlice: _, begin: v, end: y, strides: b } = _c(i.shape, a, o, s, c, l, u, d, f), x;
		if (h) x = R({
			inputs: { x: i },
			backend: n,
			attrs: { shape: m }
		});
		else if (g || _) {
			E(i.shape.length >= 1, () => `Input must have rank at least 1, got: ${i.shape.length}`);
			let e = il(v, y, b), t = Z({
				inputs: { x: i },
				backend: n,
				attrs: {
					begin: v,
					size: e
				}
			});
			x = R({
				inputs: { x: t },
				backend: n,
				attrs: { shape: m }
			}), n.disposeData(t.dataId);
		} else if (n.shouldExecuteOnCPU([i])) {
			let e = n.readSync(i.dataId), t = ig(p, ce(i.shape, i.dtype, e), b, v);
			x = n.makeTensorInfo(m, i.dtype, t.values);
		} else {
			let e = new nC(p), t = [{
				type: "int32",
				data: v
			}, {
				type: "int32",
				data: b
			}], r = n.runWebGPUProgram(e, [i], i.dtype, t);
			x = R({
				inputs: { x: r },
				backend: n,
				attrs: { shape: m }
			}), n.disposeData(r.dataId);
		}
		return x;
	}
}, iC = {
	kernelName: oi,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/StringNGrams.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { separator: i, nGramWidths: a, leftPad: o, rightPad: s, padWidth: c, preserveShortSequences: l } = r, { data: u, dataSplits: d } = t, [f, p] = ag(n.readSync(u.dataId), n.readSync(d.dataId), i, a, o, s, c, l);
		return [n.makeTensorInfo([f.length], "string", f), n.makeTensorInfo(d.shape, "int32", p)];
	}
}, aC = {
	kernelName: "Sub",
	backendName: "webgpu",
	kernelFunc: J({
		opType: L.SUB,
		cpuKernelImpl: og,
		supportsComplex: !0
	})
}, oC = {
	kernelName: "Tan",
	backendName: "webgpu",
	kernelFunc: q({ opType: z.TAN })
}, sC = q({ opType: z.TANH }), cC = {
	kernelName: fa,
	backendName: "webgpu",
	kernelFunc: sC
}, lC = {
	kernelName: _i,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/TensorScatterUpdate.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { tensor: i, indices: a, updates: o } = t, {} = r, { sliceRank: s, numUpdates: c, sliceSize: l, strides: u, outputSize: d } = fl(o, a, i.shape), f = [d / l, l];
		if (d === 0) return n.makeTensorInfo(i.shape, a.dtype);
		let p = [], m = R({
			inputs: { x: a },
			backend: n,
			attrs: { shape: [c, s] }
		});
		p.push(m);
		let h = R({
			inputs: { x: o },
			backend: n,
			attrs: { shape: [c, l] }
		});
		p.push(h);
		let g = R({
			inputs: { x: i },
			backend: n,
			attrs: { shape: f }
		});
		p.push(g);
		let _ = uS({
			inputs: { x: g },
			backend: n,
			attrs: { reps: Array(f.length).fill(1) }
		}), v = new t9([c, l], s, m.shape.length, h.shape.length, u, f, i.dtype, !1), y = P([c, l]), b = [
			{
				type: "int32",
				data: [s]
			},
			{
				type: "int32",
				data: u
			},
			{
				type: "int32",
				data: [y]
			}
		], x = n.runWebGPUProgram(v, [h, m], g.dtype, b, _);
		p.push(x);
		let S = R({
			inputs: { x },
			backend: n,
			attrs: { shape: i.shape }
		});
		return p.forEach((e) => n.disposeData(e.dataId)), S;
	}
}, uC = class {
	constructor(e) {
		this.variableNames = ["x", "indices"], this.workgroupSize = [
			256,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.uniforms = "inputSize : i32, firstPass : i32, negativeInf : f32,\n        dir : i32, inc : i32,", this.shaderKey = "swap";
	}
	getUserCode() {
		return `
        ${i("index")} {
          if (index < uniforms.size) {
            let outC = getCoordsFromIndex(index);
            let batch = outC[0];
            let elemIdx = outC[1];
            // We compare elements pair-wise within a group of size 2 * inc.
            // The comparing rule for each group alternates between ascending
            // and descending. Within each group, we compare each pair at
            // positions i and i+inc. To decide whether an element at position i
            // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
            // inc, it is in the first half of the group, we denote it as x0,
            // otherwise we denote it as x1.
            // For example, as shown in the Bitonic top K paper referenced
            // above, Figure5(a) shows that element[1] is in the second half of
            // the group when group size is 2, but it is in the first half of
            // the group when group size is 4.
            let isFirstInPair = elemIdx % (2 * uniforms.inc) < uniforms.inc;
            var i = 0;
            if (isFirstInPair) {
              i = elemIdx;
            } else {
              i = elemIdx - uniforms.inc;
            }

            var i0 = 0;
            if (uniforms.firstPass == 1) {
              i0 = i;
            } else {
              i0 = i32(getIndices(batch, i));
            }

            var i1 = 0;
            if (uniforms.firstPass == 1) {
              i1 = i + uniforms.inc;
            } else {
              i1 = i32(getIndices(batch, i + uniforms.inc));
            }

            var x0 = f32(0.0);
            var x1 = f32(0.0);
            if (i0 < uniforms.inputSize) {
              x0 = getX(batch, i0);
            } else {
              x0 = uniforms.negativeInf;
            }
            if (i1 < uniforms.inputSize) {
              x1 = getX(batch, i1);
            } else {
              x1 = uniforms.negativeInf;
            }

            let reverse = elemIdx % (2 * uniforms.dir) >= uniforms.dir;
            let isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
            if (reverse == isGreater) {
              // Elements in opposite order of direction
              let iTemp = i0;
              i0 = i1;
              i1 = iTemp;
            }
            if (isFirstInPair) {
              setOutputAtIndex(index, f32(i0));
            } else {
              setOutputAtIndex(index, f32(i1));
            }
          }
        }
      `;
	}
}, dC = class {
	constructor(e) {
		this.variableNames = ["x", "indices"], this.workgroupSize = [
			256,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.uniforms = "inputSize : i32, firstPass : i32, k : i32,", this.shaderKey = "merge";
	}
	getUserCode() {
		return `
        ${i("index")} {
          if (index < uniforms.size) {
            let outC = getCoordsFromIndex(index);
            let batch = outC[0];
            let elemIdx = outC[1];
            // The output size is half of the previous size.
            // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _
            // (k=4), we only need to output the indices at positions |, the
            // indices at positions _ can be thrown away, see Figure5(b) After
            // Phase 2 (Merge phase) in the Bitonic Top K paper referenced
            // above.
            // For example, the paper shows we only need to output the orange
            // bars. The output sequence should look like this | | | | | | | |.
            // Because the sequence is halved, to map the output index back to
            // the previous sequence to find the corresponding value, we need
            // to double the index. When we double the index, we basically
            // interpolate a position, so 2i looks like
            // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k
            // position of each 2k positions by - elemIdx % k. E.g. for output
            // at index 4,5,6,7, we want to get the corresponding element at
            // original index 8,9,10,11, for output at index 8,9,10,11,
            // we want to get the corresponding element at original index
            // 16,17,18,19, so on and so forth.

            var i = 0;
            if (elemIdx < uniforms.k) {
              i = elemIdx;
            } else {
              i = elemIdx * 2 - elemIdx % uniforms.k;
            }
            var i0 = 0;
            if (uniforms.firstPass == 1) {
              i0 = i;
            } else {
              i0 = i32(getIndices(batch, i));
            }
            var i1 = 0;
            if (uniforms.firstPass == 1) {
              i1 = i + uniforms.k;
            } else {
              i1 = i32(getIndices(batch, i + uniforms.k));
            }

            let x0 = getX(batch, i0);
            var x1 = f32(0.0);
            if (i1 < uniforms.inputSize) {
              x1 = getX(batch, i1);
            } else {
              x1 = x0;
            }

            if (x0 >= x1) {
              setOutputAtIndex(index, f32(i0));
            } else {
              setOutputAtIndex(index, f32(i1));
            }
          }
        }
      `;
	}
};
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/TopK.js
function $(e, t) {
	t !== null && e.disposeData(t.dataId);
}
function fC(e) {
	let t = 1;
	for (; t < e;) t *= 2;
	return t;
}
var pC = {
	kernelName: pr,
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { k: a, sorted: o } = r, s = i.shape, c = s[s.length - 1];
		if (n.shouldExecuteOnCPU([i])) {
			let [e, t] = cg(n.readSync(i.dataId), s, i.dtype, a, o);
			return [n.makeTensorInfo(e.shape, e.dtype, e.values), n.makeTensorInfo(t.shape, t.dtype, t.values)];
		}
		if (a === 0) return s[s.length - 1] = 0, [n.makeTensorInfo(s, i.dtype, []), n.makeTensorInfo(s, "int32", [])];
		if (c === 1) return [i, U({
			attrs: {
				shape: s,
				dtype: "int32",
				value: 0
			},
			backend: n
		})];
		let l = P(s) / c, u = R({
			inputs: { x: i },
			attrs: { shape: [l, c] },
			backend: n
		}), d = fC(a), f = fC(c), p = null, m = () => p === null ? [u, u] : [u, p], h = (e, t, r) => {
			let i = m(), a = new uC(r), o = [
				{
					type: "int32",
					data: [c]
				},
				{
					type: "int32",
					data: [+(p === null)]
				},
				{
					type: "float32",
					data: [-1e400]
				},
				{
					type: "int32",
					data: [e]
				},
				{
					type: "int32",
					data: [t]
				}
			], s = p;
			p = n.runWebGPUProgram(a, i, "int32", o), $(n, s);
		};
		for (let e = 1; e < d; e *= 2) {
			let t = e * 2;
			for (let n = e; n >= 1; n /= 2) h(t, n, [l, f]);
		}
		for (let e = f; e > d; e /= 2) {
			let t = m(), r = new dC([l, e / 2]), i = [
				{
					type: "int32",
					data: [c]
				},
				{
					type: "int32",
					data: [+(p === null)]
				},
				{
					type: "int32",
					data: [d]
				}
			], a = p;
			p = n.runWebGPUProgram(r, t, "int32", i), $(n, a);
			let o = d / 2, s = o * 2;
			for (let e = o; e >= 1; e /= 2) h(s, e, p.shape);
		}
		let g = p;
		p = Z({
			inputs: { x: p },
			backend: n,
			attrs: {
				begin: 0,
				size: [l, a]
			}
		}), $(n, g);
		let _ = p6({
			inputs: {
				x: u,
				indices: p
			},
			backend: n,
			attrs: {
				axis: 1,
				batchDims: 1
			}
		});
		$(n, u);
		let v = s.slice(0, -1);
		v.push(a), g = p, p = R({
			inputs: { x: p },
			attrs: { shape: v },
			backend: n
		}), $(n, g);
		let y = _;
		return _ = R({
			inputs: { x: _ },
			attrs: { shape: v },
			backend: n
		}), $(n, y), [_, p];
	}
}, mC = class {
	constructor(e) {
		this.variableNames = ["Image", "Transforms"], this.uniforms = "interpolationModeId : i32, fillModeId : i32, fillValue : f32,", this.workgroupSize = [
			64,
			1,
			1
		], this.size = !0, this.outputShape = e, this.dispatchLayout = t(this.outputShape), this.dispatch = a(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "transform";
	}
	getUserCode() {
		return `
          fn mapCoord(outCoord : f32, len : f32) -> f32{
            var inCoord = outCoord;
            if(uniforms.fillModeId == 2) {
              if (inCoord < 0.0) {
                if (len <= 1.0) {
                  inCoord = 0.0;
                } else {
                  let sz2 = 2.0 * len;
                  if (inCoord < sz2) {
                    inCoord = sz2 * f32(i32(f32(-inCoord / sz2))) +
                    inCoord;
                  }
                  if (inCoord < -len) {
                    inCoord = inCoord + sz2;
                  } else {
                    inCoord = -inCoord - 1.0;
                  }
                }
              } else if (inCoord > len - 1.0) {
                if (len <= 1.0) {
                  inCoord = 0.0;
                } else {
                  let sz2 = 2.0 * len;
                  inCoord = inCoord - sz2 * f32(i32(f32(inCoord / sz2)));
                  if (inCoord >= len) {
                    inCoord = sz2 - inCoord - 1.0;
                  }
                }
              }
              return clamp(inCoord, 0.0, len - 1.0);
            } else if (uniforms.fillModeId == 3) {
              if (inCoord < 0.0) {
                if (len <= 1.0) {
                  inCoord = 0.0;
                } else {
                  let sz = len - 1.0;
                  inCoord = inCoord + len * (f32(i32(f32(-inCoord / sz))) + 1.0);
                }
              } else if (inCoord > len - 1.0) {
                if (len <= 1.0) {
                  inCoord = 0.0;
                } else {
                  let sz = len - 1.0;
                  inCoord = inCoord - len * f32(i32(f32(inCoord / sz)));
                }
              }
              return clamp(inCoord, 0.0, len - 1.0);
            } else if (uniforms.fillModeId == 4) {
              return clamp(outCoord, 0.0, len - 1.0);
            }
            return outCoord;
          }
          fn readWithFillValue(batch : i32, coordY : i32, coordX : i32,
            channel : i32) -> f32 {
            var outputValue : f32;
            if (0 <= coordY && coordY < uniforms.imageShape[1] && 0 <= coordX && coordX < uniforms.imageShape[2]) {
                outputValue = getImage(batch, coordY, coordX, channel);
            } else {
              outputValue = uniforms.fillValue;
            }
            return outputValue;
          }

          ${i("index")} {
            if (index < uniforms.size) {
              let coords = getCoordsFromIndex(index);
              var outputValue : f32;
              let batch = coords[0];
              let x = coords[2];
              let y = coords[1];
              let channel = coords[3];
              let xf = f32(x);
              let yf = f32(y);
              let a1 = getTransforms(batch, 0);
              let a2 = getTransforms(batch, 1);
              let a3 = getTransforms(batch, 2);
              let b1 = getTransforms(batch, 3);
              let b2 = getTransforms(batch, 4);
              let b3 = getTransforms(batch, 5);
              let c1 = getTransforms(batch, 6);
              let c2 = getTransforms(batch, 7);
              let projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = uniforms.fillValue;
              } else {
                let inX = (a1 * xf + a2 * yf + a3) / projection;
                let inY = (b1 * xf + b2 * yf + b3) / projection;
                let mapX = mapCoord(inX, f32(uniforms.imageShape[2]));
                let mapY = mapCoord(inY, f32(uniforms.imageShape[1]));

                if (uniforms.interpolationModeId == 1) {
                  let coordY = i32(round(mapY));
                  let coordX = i32(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  let yFloor = floor(mapY);
                  let xFloor = floor(mapX);
                  let yCeil = yFloor + 1.0;
                  let xCeil = xFloor + 1.0;
                  let valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, i32(yFloor), i32(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, i32(yFloor), i32(xCeil), channel);
                  let valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, i32(yCeil), i32(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, i32(yCeil), i32(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutputAtIndex(index, outputValue);
            }
          }
        `;
	}
}, hC = {
	kernelName: is,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Transform.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { image: i, transforms: a } = t, { interpolation: o, fillMode: s, fillValue: c, outputShape: l } = r, [u, d, f, p] = i.shape, [m, h] = l ?? [d, f], g = new mC([
			u,
			m,
			h,
			p
		]), _ = o === "nearest" ? 1 : 2, v;
		switch (s) {
			case "constant":
				v = 1;
				break;
			case "reflect":
				v = 2;
				break;
			case "wrap":
				v = 3;
				break;
			case "nearest":
				v = 4;
				break;
			default: v = 1;
		}
		let y = [
			{
				type: "int32",
				data: [_]
			},
			{
				type: "int32",
				data: [v]
			},
			{
				type: "float32",
				data: [c]
			}
		];
		return n.runWebGPUProgram(g, [i, a], "float32", y);
	}
}, gC = {
	kernelName: ls,
	backendName: "webgpu",
	kernelFunc: 
	// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Unpack.js
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { value: i } = t, { axis: a } = r;
		a < 0 && (a += i.shape.length);
		let o = i, s = o.shape.length, c = i.shape[a], l = Array(s - 1), u = 0;
		for (let e = 0; e < s; e++) e !== a && (l[u++] = o.shape[e]);
		let d = [], f = Array(s).fill(0), p = o.shape.slice();
		p[a] = 1;
		let m = Array(c);
		for (let e = 0; e < m.length; e++) {
			f[a] = e;
			let t = Z({
				inputs: { x: o },
				backend: n,
				attrs: {
					begin: f,
					size: p
				}
			}), r = R({
				inputs: { x: t },
				backend: n,
				attrs: { shape: l }
			});
			m[e] = r, d.push(t);
		}
		return d.forEach((e) => n.disposeData(e.dataId)), m;
	}
}, _C = class {
	constructor(e, n, r) {
		if (this.outputShape = [], this.variableNames = ["x", "segmentIds"], this.uniforms = "numSegments : i32, xSize: i32,", this.workgroupSize = [
			64,
			1,
			1
		], this.atomic = !0, this.outputShape = n, this.dispatchLayout = t(e), this.dispatch = a(this.dispatchLayout, e, this.workgroupSize), r !== "float32" && r !== "int32") throw Error(`UnsortedSegmentSum only supports float32 and int32
              types, does not support ${r} type.`);
		this.type = r, this.shaderKey = "unsortedSegmentSum";
	}
	getUserCode() {
		return `
    ${i("index")} {
      if (index < uniforms.xSize) {
        let coords = getXCoordsFromIndex(index);
        let b = coords[0];
        let inCol = coords[1];

        let segmentId = i32(getSegmentIds(inCol));
        if (segmentId >= 0) {
          let flatIndex = b * uniforms.numSegments + segmentId % uniforms.numSegments;
          let value = getX(b, inCol);

          ${g("&result[flatIndex]", "value", this.type)}
        }
      }
    }
  `;
	}
}, ew = [
	sm,
	dg,
	pg,
	hg,
	gg,
	e_,
	s_,
	c_,
	u_,
	d_,
	p_,
	h_,
	__,
	t1,
	r1,
	f1,
	p1,
	g1,
	_1,
	e0,
	a0,
	l0,
	d0,
	_0,
	tv,
	iv,
	dm,
	sv,
	pv,
	iy,
	ly,
	fy,
	my,
	hy,
	gy,
	_y,
	t2,
	r2,
	l2,
	u2,
	d2,
	p2,
	n4,
	r4,
	_2,
	a4,
	s4,
	u4,
	d4,
	p4,
	e3,
	t3,
	n3,
	i3,
	a3,
	o3,
	c3,
	u3,
	p3,
	am,
	h3,
	r6,
	_3,
	t6,
	o6,
	s6,
	c6,
	u6,
	m6,
	g6,
	eb,
	um,
	tb,
	uv,
	rb,
	ab,
	sb,
	cb,
	ub,
	fb,
	mb,
	_b,
	hb,
	t8,
	r8,
	a8,
	l8,
	d8,
	c1,
	p8,
	m8,
	tx,
	h8,
	ex,
	nx,
	u1,
	rx,
	ax,
	sx,
	cx,
	px,
	h4,
	mx,
	hx,
	gx,
	p0,
	e5,
	i5,
	a5,
	c5,
	l5,
	u5,
	d5,
	f5,
	h0,
	m5,
	g5,
	e7,
	n7,
	lu,
	i7,
	o7,
	c7,
	u7,
	f7,
	m7,
	g7,
	e9,
	n9,
	i9,
	o9,
	c9,
	u9,
	f9,
	p9,
	h9,
	i0,
	tC,
	rC,
	iC,
	fx,
	_9,
	tS,
	oS,
	sS,
	fS,
	pS,
	hS,
	gS,
	eC,
	aC,
	_4,
	oC,
	cC,
	lC,
	dS,
	pC,
	hC,
	i_,
	gC,
	{
		kernelName: ln,
		backendName: "webgpu",
		kernelFunc: 
		// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/UnsortedSegmentSum.js
		function(e) {
			let { inputs: t, backend: n, attrs: r } = e, { x: i, segmentIds: a } = t, { numSegments: o } = r, s = i.shape.length, c = [], l = 0, u = ll([l], s), d = i;
			u != null && (d = Y({
				inputs: { x: i },
				backend: n,
				attrs: { perm: u }
			}), c.push(d), l = ol(1, s)[0]);
			let f = sl(d.shape, l, o), p = P([d.shape[l]]), m = R({
				inputs: { x: d },
				backend: n,
				attrs: { shape: [-1, p] }
			});
			c.push(m);
			let h = i.dtype, g = [m.shape[0], o], _ = U({
				backend: n,
				attrs: {
					shape: g,
					value: 0,
					dtype: h
				}
			}), v = new _C(m.shape, g, h), y = [{
				type: "int32",
				data: [o]
			}, {
				type: "int32",
				data: [P(m.shape)]
			}], b = n.runWebGPUProgram(v, [m, a], h, y, _), x = R({
				inputs: { x: b },
				backend: n,
				attrs: { shape: f }
			});
			c.push(b);
			let S = x;
			if (u != null) {
				c.push(x);
				let e = ru(u);
				S = Y({
					inputs: { x: S },
					backend: n,
					attrs: { perm: e }
				});
			}
			return c.forEach((e) => n.disposeData(e.dataId)), S;
		}
	},
	n5
];
for (let e of ew) ca(e);
