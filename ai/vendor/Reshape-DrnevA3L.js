import { Bi as e, Di as t, Nr as n, ta as r } from "./dist-Di5OaxMT.js";
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/binary_op_util.js
var i;
{
	let e = i ||= {};
	e[e.ADD = 0] = "ADD", e[e.ATAN2 = 1] = "ATAN2", e[e.COMPLEX_MULTIPLY_IMAG = 2] = "COMPLEX_MULTIPLY_IMAG", e[e.COMPLEX_MULTIPLY_REAL = 3] = "COMPLEX_MULTIPLY_REAL", e[e.DIV = 4] = "DIV", e[e.ELU_DER = 5] = "ELU_DER", e[e.EQUAL = 6] = "EQUAL", e[e.FLOOR_DIV = 7] = "FLOOR_DIV", e[e.GREATER = 8] = "GREATER", e[e.GREATER_EQUAL = 9] = "GREATER_EQUAL", e[e.LESS = 10] = "LESS", e[e.LESS_EQUAL = 11] = "LESS_EQUAL", e[e.LOGICAL_AND = 12] = "LOGICAL_AND", e[e.LOGICAL_OR = 13] = "LOGICAL_OR", e[e.MAX = 14] = "MAX", e[e.MIN = 15] = "MIN", e[e.MOD = 16] = "MOD", e[e.MUL = 17] = "MUL", e[e.NOT_EQUAL = 18] = "NOT_EQUAL", e[e.POW = 19] = "POW", e[e.PRELU = 20] = "PRELU", e[e.SQUARED_DIFFERENCE = 21] = "SQUARED_DIFFERENCE", e[e.SUB = 22] = "SUB";
}
var a = "let resultTemp = a + b;", o = "let resultTemp = atan2(a, b);", s = "let resultTemp = areal * breal - aimag * bimag;", c = "let resultTemp = areal * bimag + aimag * breal;", l = "let resultTemp = a / b;", u = "let resultTemp = select(a * (b + 1.0), a, b >= b - b);", d = "\n  let zero = sign(a) * 0 + 0;\n  let one = sign(b) * 0 + 1;\n  let resultTemp = select(zero, one, a == b);\n", f = "\n  let remainder =\n      select(a % b, round(a % b), (round(a) == a) & (round(b) == b));\n  let quotient = (a - remainder) / b;\n  let resultTemp =\n      round(select(quotient, quotient - 1, sign(remainder) == -sign(b)));\n", p = "\n  let zero = sign(a) * 0 + 0;\n  let one = sign(b) * 0 + 1;\n  let resultTemp = select(zero, one, a > b);\n", m = "\n  let zero = sign(a) * 0 + 0;\n  let one = sign(b) * 0 + 1;\n  let resultTemp = select(zero, one, a >= b);\n", h = "\n  let zero = sign(a) * 0 + 0;\n  let one = sign(b) * 0 + 1;\n  let resultTemp = select(zero, one, a < b);\n", g = "\n  let zero = sign(a) * 0 + 0;\n  let one = sign(b) * 0 + 1;\n  let resultTemp = select(zero, one, a <= b);\n", _ = "return f32(a >= 1.0 && b >= 1.0);", v = "return (vec4<f32>(a >= vec4<f32>(1.0)) *\n  vec4<f32>(b >= vec4<f32>(1.0)));", y = "return f32(a >= 1.0 || b >= 1.0);", b = "return min(vec4<f32>(a >= vec4<f32>(1.0)) +\n  vec4<f32>(b >= vec4<f32>(1.0)), vec4<f32>(1.0));", x = "let resultTemp = max(a, b);", S = "let resultTemp = min(a, b);", C = "\n  let isNaN = b == 0.;\n  var resultTemp = a % b;\n  resultTemp = select((resultTemp + b) % b, resultTemp,\n      (a < 0. && b < 0.) || (a >= 0. && b > 0.));\n", w = "\n  let isNaN = !vec4<bool>(b);\n  var resultTemp = vec4<f32>(a % b);\n  if (!((a[0] < 0. && b[0] < 0.) || (a[0] >= 0. && b[0] > 0.))) {\n    resultTemp[0] = (resultTemp[0] + b[0]) % b[0];\n  }\n  if (!((a[1] < 0. && b[1] < 0.) || (a[1] >= 0. && b[1] > 0.))) {\n    resultTemp[1] = (resultTemp[1] + b[1]) % b[1];\n  }\n  if (!((a[2] < 0. && b[2] < 0.) || (a[2] >= 0. && b[2] > 0.))) {\n    resultTemp[2] = (resultTemp[2] + b[2]) % b[2];\n  }\n  if (!((a[3] < 0. && b[3] < 0.) || (a[3] >= 0. && b[3] > 0.))) {\n    resultTemp[3] = (resultTemp[3] + b[3]) % b[3];\n  }\n", T = "let resultTemp = a * b;", E = "\n  var resultTemp = f32(a != b);\n  let valueForNaN = 1.0;\n", D = "\n  var resultTemp = vec4<f32>(a != b);\n  let valueForNaN = 1.0;\n", O = "\n  let isNaN = a < 0.0 && floor(b) < b;\n  if (b == 0.0) {\n    return 1.0;\n  }\n  var resultTemp = select(sign(a) * pow(abs(a), b), pow(abs(a), b),\n      round(abs(b) % 2.0) != 1.0);\n", k = "\n  let isModRound1Bool = vec4<i32>(round(abs(b) % vec4<f32>(2.0))) == vec4<i32>(1);\n  let isModRound1 = vec4<f32>(isModRound1Bool);\n  let multiplier = sign(a) * isModRound1 + (vec4<f32>(1.0) - isModRound1);\n  var resultTemp = multiplier * pow(abs(a), b);\n\n  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS\n  let isExpZero = b == vec4<f32>(0.0);\n  if (isExpZero.r) {\n    resultTemp.r = 1.0;\n  }\n  if (isExpZero.g) {\n    resultTemp.g = 1.0;\n  }\n  if (isExpZero.b) {\n    resultTemp.b = 1.0;\n  }\n  if (isExpZero.a) {\n    resultTemp.a = 1.0;\n  }\n  let isNaN = (a < vec4<f32>(0.0)) & (floor(b) < b);\n", A = "if (a < 0.0) { return b * a; }  return a;", j = "\n  let aLessThanZero = vec4<f32>(a < vec4<f32>(0.0));\n  return (aLessThanZero * (b * a)) + ((vec4<f32>(1.0) - aLessThanZero) * a);\n", M = "let resultTemp = (a - b) * (a - b);", N = "let resultTemp = a - b;";
function P(e, t) {
	let n;
	do {
		switch (e) {
			case i.ATAN2:
				n = o;
				break;
			case i.MAX:
				n = x;
				break;
			case i.MIN:
				n = S;
				break;
			case i.MOD:
				n = t ? w : C;
				break;
			case i.NOT_EQUAL:
				n = t ? D : E;
				break;
			case i.POW:
				n = t ? k : O;
				break;
			default: continue;
		}
		let r, a, s;
		return t ? (r = "isnanVec4", a = "vec4<f32>", s = "vec4<bool>") : (r = "isnan", a = "f32", s = "bool"), `
      let aIsNaN = ${r}(a);
      let aPostLegalization = select(a, ${a}(42), aIsNaN);
      let bIsNaN = ${r}(b);
      let bPostLegalization = select(b, ${a}(42), bIsNaN);
      let isNaN = false;
      let valueForNaN = uniforms.NAN;
      {
        let a = aPostLegalization;
        let b = bPostLegalization;
        ${n}
        return select(
            resultTemp, ${a}(valueForNaN),
            ${s}(isNaN) | aIsNaN | bIsNaN);
      }
    `;
	} while (0);
	switch (e) {
		case i.ADD:
			n = a;
			break;
		case i.COMPLEX_MULTIPLY_IMAG:
			n = c;
			break;
		case i.COMPLEX_MULTIPLY_REAL:
			n = s;
			break;
		case i.DIV:
			n = l;
			break;
		case i.ELU_DER:
			n = u;
			break;
		case i.EQUAL:
			n = d;
			break;
		case i.FLOOR_DIV:
			n = f;
			break;
		case i.GREATER:
			n = p;
			break;
		case i.GREATER_EQUAL:
			n = m;
			break;
		case i.LESS:
			n = h;
			break;
		case i.LESS_EQUAL:
			n = g;
			break;
		case i.LOGICAL_AND: return t ? v : _;
		case i.LOGICAL_OR: return t ? b : y;
		case i.MUL:
			n = T;
			break;
		case i.PRELU: return t ? j : A;
		case i.SQUARED_DIFFERENCE:
			n = M;
			break;
		case i.SUB: n = N;
	}
	return `
    ${n}
    return resultTemp;
  `;
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/kernels/Reshape.js
function F(n) {
	let { inputs: i, attrs: a } = n, { x: o } = i, { shape: s } = a, c = r(o.shape), l = e(s, c), u = r(l);
	return t(c === u, () => `The new shape (${l}) has ${u} elements and the old shape (${o.shape}) has ${c} elements. The new shape and old shape must have the same number of elements.`), n.backend.incRef(o.dataId), {
		dataId: o.dataId,
		shape: l,
		dtype: o.dtype
	};
}
var I = {
	kernelName: n,
	backendName: "webgpu",
	kernelFunc: F
};
export { P as i, I as n, i as r, F as t };
