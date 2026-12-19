import { Ai as e, Di as t, E as n, I as r, O as i, Ui as a, X as o, Zi as s, j as c, kt as l, ta as u } from "./dist-Di5OaxMT.js";
import { G as d, K as f, Z as p, ct as m, ft as h, gt as g, mt as _, q as v, ut as y, xt as b } from "./backend_util-wAk0jKKw.js";
import { Jt as ee, Wt as x, Yt as S, a as te, c as ne, d as C, f as w, i as T, o as re, p as E, r as D, t as O, u as k } from "./matMul16-BMxqG8cZ.js";
import { c as A, f as j, h as M, i as N, m as P } from "./webgpu-GL5nM6pe.js";
import { t as F } from "./webgpu_backend-CXTdiUk_.js";
import { i as I, r as L, t as R } from "./Reshape-DrnevA3L.js";
// lib/ops/webgpu/attentionMask32_program.ts
var ie = class {
	variableNames = ["q", "k"];
	outputShape;
	shaderKey = "AttentionMask";
	dispatchLayout;
	dispatch;
	uniforms = "divisor: f32, pastLen: i32, inf: f32, queryLen: i32";
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	hs;
	nh;
	T1;
	T2;
	constructor(e, t, n, r, i) {
		if (this.shaderKey = `AttentionMask_${i}`, this.outputShape = [
			e,
			t,
			n,
			r
		], this.hs = i, this.nh = t, this.T1 = n, this.T2 = r, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize), i % 4 != 0) throw Error("Head size must be a multiple of 4 for AttentionMaskProgram");
	}
	getUserCode() {
		return `
            ${M("index")} {
                
                let coords = getCoordsFromIndex(index);
                let b = coords[0];
                let h = coords[1];
                let t1 = coords[2];
                let t2 = coords[3];

                if (index < uniforms.size) {
                    // Rows may hold several query heads of a GQA group
                    if (t2 > (t1 % uniforms.queryLen) + uniforms.pastLen) {
                        setOutputAtIndex(index, uniforms.inf);
                        return;
                    }

                    let q0 = getIndexFromCoords4D(vec4<i32>(b, h, t1, 0), uniforms.qShape);
                    let k0 = getIndexFromCoords4D(vec4<i32>(b, h, t2, 0), uniforms.kShape);
                    
                    var sum: f32 = 0.0;
                    for (var i: i32 = 0; i < ${this.hs}; i = i + 4) {
                        let qv = vec4<f32>(q[q0 + i], q[q0 + i + 1], q[q0 + i + 2], q[q0 + i + 3]);
                        let kv = vec4<f32>(k[k0 + i], k[k0 + i + 1], k[k0 + i + 2], k[k0 + i + 3]);
                        sum = sum + dot(qv, kv);
                    }
                    let scaled = sum * uniforms.divisor;
                    setOutputAtIndex(index, scaled);
                }
            }
        `;
	}
};
l({
	kernelName: "AttentionMask",
	backendName: "webgpu",
	kernelFunc: 
	// lib/ops/webgpu/attentionMask.ts
	function(t) {
		let { q: n, k: r, mask: i } = t.inputs, { divisor: a, pastLen: o, groupSize: s = 1 } = t.attrs, c = t.backend, l = E(n) && E(r), u = n.shape[2] / s;
		if (l) return O(n, r, !1, !0, {
			causalMask: !0,
			pastLen: o,
			scale: a,
			causalPeriod: u
		}, i);
		let d = n.shape[0], f = n.shape[2], p = r.shape[2], m = n.shape[1], h = n.shape[3];
		if (e(r.shape, [
			d,
			m,
			p,
			h
		], "Error in AttentionMask: "), a === 0) throw Error("Divisor must be non-zero in AttentionMask");
		if (o < 0) throw Error("pastLen must be non-negative in AttentionMask");
		let g = new ie(d, m, f, p, h), _ = [
			{
				type: "float32",
				data: [a]
			},
			{
				type: "int32",
				data: [o]
			},
			{
				type: "float32",
				data: [-1e400]
			},
			{
				type: "int32",
				data: [u]
			}
		], v = n.dtype;
		return c.runWebGPUProgram(g, [n, r], v, _);
	}
});
// lib/ops/webgpu/utils/reductions.ts
function z(e, t, n, r, i) {
	return e && !t ? "\n            bestValue = subgroupAdd(bestValue);\n        " : e ? `
            bestValue = subgroupAdd(bestValue);
            let lane = localId.x % subgroupSize;
            if (lane == 0) {
                bestValues[localId.x / subgroupSize] = bestValue;
            }
            workgroupBarrier();
            let numSubgroups = ${i ? `(${n}u + subgroupSize - 1u) / subgroupSize` : `${n} / subgroupSize`};
            bestValue = select(${r ? "vec2<f32>(0.0f)" : "0.0f"}, bestValues[lane], lane < numSubgroups);
            bestValue = subgroupAdd(bestValue);
        ` : `
            bestValues[localId.x] = bestValue;
            workgroupBarrier();

            var reduceSize = min(u32(Length), ${n}u);
            for (var currentSize = reduceSize / 2u; reduceSize > 1u;
                currentSize = reduceSize / 2u) {
                let interval = DIV_CEIL(reduceSize, 2u);
                if (localId.x < currentSize) {
                    let candidate = bestValues[localId.x + interval];
                    bestValue = bestValue + candidate;
                    bestValues[localId.x] = bestValue;
                }
                reduceSize = interval;
                workgroupBarrier();
            }

            bestValue = bestValues[0];
        `;
}
function B(e) {
	let t = `${e.workgroupSizeX}`, n = e.subgroups && !e.variableSubgroups ? "" : `
             var<workgroup> bestValues : array<f32, ${e.workgroupSizeX}>;
           `, r = z(e.subgroups, e.variableSubgroups, e.workgroupSizeX, !1, e.partialSubgroup);
	return `
           fn DIV_CEIL(a : u32, b : u32) -> u32 {
            return ((a - 1u) / b + 1u);
           }

            fn readInput(index: i32) -> vec2<f32> {
                ${e.inputReadSnippet ? e.inputReadSnippet : "\n                let packed = u32(x[index]);\n                return unpack2x16float(packed);\n                "}
            }

           ${n}
           ${e.utilityFunctions ?? ""}
    
           ${M("index")} {
                let outputIndex = index / ${t};
                let offset = outputIndex * uniforms.reduceSize;
                var bestValue = 0.0f;
                let Length = uniforms.reduceSize;
                let tid = i32(localId.x);
    
                for (var k = tid; k < Length;
                    k = k + ${t}) {
                    var candidate = readInput(offset + k);
                    ${e.inputSnippet}
                    bestValue = bestValue + candidate.x + candidate.y;
                }

                ${r}
                bestValue = bestValue ${e.reductionOp === "mean" ? "/ f32(uniforms.reduceSize * 2i)" : ""};

                ${e.reducedSnippet ? e.reducedSnippet : ""}

                for (var k = tid; k < Length;
                    k = k + ${t}) {
                    ${e.outputSnippet}
                }
           }
         `;
}
function V(e) {
	let t = `${e.workgroupSizeX}`, n = e.subgroups && !e.variableSubgroups ? "" : `
             var<workgroup> bestValues : array<vec2<f32>, ${e.workgroupSizeX}>;
           `, r = z(e.subgroups, e.variableSubgroups, e.workgroupSizeX, !0, e.partialSubgroup);
	return `
           fn DIV_CEIL(a : u32, b : u32) -> u32 {
            return ((a - 1u) / b + 1u);
           }

           fn readInput(index: i32) -> vec2<f32> {
                ${e.inputReadSnippet ? e.inputReadSnippet : "\n                let packed = u32(x[index]);\n                return unpack2x16float(packed);\n                "}
            }

            ${n}
            ${e.utilityFunctions ?? ""}
    
           ${M("index")} {
                let outputIndex = index / ${t};
                let offset1 = outputIndex * 2 * uniforms.reduceSize;
                let offset2 = offset1 + uniforms.reduceSize;
                var bestValue = vec2<f32>(0.0f, 0.0f);
                let Length = uniforms.reduceSize;
                let tid = i32(localId.x);
    
                for (var k = tid; k < Length;
                    k = k + ${t}) {
                    var candidate = readInput(offset1 + k);
                    ${e.inputSnippet}
                    let bv1 = candidate.x + candidate.y;

                    candidate = readInput(offset2 + k);
                    ${e.inputSnippet}
                    let bv2 = candidate.x + candidate.y;

                    bestValue = bestValue + vec2<f32>(bv1, bv2);
                }
                ${r}
                bestValue = bestValue ${e.reductionOp === "mean" ? "/ f32(uniforms.reduceSize * 2i)" : ""};

                ${e.reducedSnippet ?? ""}
                ${e.outputSnippet}
           }
         `;
}
function H(e) {
	return e.elementwise ? B(e) : V(e);
}
function U(e) {
	let t = `${e.workgroupSizeX}`, n = e.subgroups && !e.variableSubgroups ? "" : `
             var<workgroup> bestValues : array<f32, ${e.workgroupSizeX}>;
           `, r = z(e.subgroups, e.variableSubgroups, e.workgroupSizeX, !1, e.partialSubgroup);
	return `
           fn DIV_CEIL(a : u32, b : u32) -> u32 {
            return ((a - 1u) / b + 1u);
           }

           fn readInput(index: i32) -> f32 {
                ${e.inputReadSnippet ? e.inputReadSnippet : "\n                return x[index];\n                "}
            }

           ${n}
              ${e.utilityFunctions ?? ""}
    
           ${M("index")} {
                let outputIndex = index / ${e.workgroupSizeX};
                let offset = outputIndex * uniforms.reduceSize;
                var bestValue = 0.0f;
                let Length = uniforms.reduceSize;
                let tid = i32(localId.x);
    
                for (var k = tid; k < Length;
                    k = k + ${e.workgroupSizeX}) {
                    var candidate = readInput(offset + k);
                    ${e.inputSnippet}
                    bestValue = bestValue + candidate;
                }
                ${r}

                bestValue = bestValue ${e.reductionOp === "mean" ? "/ f32(uniforms.reduceSize)" : ""};

                ${e.reducedSnippet}

                ${e.elementwise ? `for (var k = tid; k < Length;
                    k = k + ${t}) {
                    ${e.outputSnippet}
                }` : `${e.outputSnippet}`}
           }
         `;
}
function W(e, t) {
	let n = e[0], r = s(t, n.shape), [, i] = _(n.shape, r), a = u(i), o = u(n.shape) / a;
	return {
		windowSize: a,
		inSize: a,
		batchSize: o,
		outSize: o
	};
}
var G = class {
	atomic = !1;
	outputShape;
	shaderKey = "reduce16";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	variableNames = ["x"];
	uniforms = "reduceSize : i32,";
	inputShape;
	size = !1;
	packed = !0;
	outputComponent;
	variableComponents;
	elementwise;
	subgroups = !1;
	subgroupBuiltins = !1;
	deviceInfo;
	params;
	utilityFunctions;
	constructor(e, t, n, r) {
		this.params = n, this.inputShape = [t.batchSize, t.inSize], this.deviceInfo = e, this.packed = r;
		let i = n.forceWorkgroupSize ? n.forceWorkgroupSize : t.inSize % 64 == 0 ? 64 : 32;
		e.subgroupsSupported && !n.forceWorkgroupSize ? (this.workgroupSize = [
			Math.min(i, e.subgroupMaxSize),
			1,
			1
		], this.subgroups = !0, e.variableSubgroups && (this.subgroupBuiltins = !0)) : this.workgroupSize[0] = i, this.outputShape = n.elementwise ? [t.batchSize, t.inSize] : r ? [t.outSize / 2] : [t.outSize], this.dispatchLayout = A(this.outputShape), this.dispatch = [
			n.elementwise ? t.batchSize : r ? t.batchSize / 2 : t.batchSize,
			1,
			1
		], this.outputComponent = 1, this.variableComponents = [1], this.elementwise = n.elementwise === !0;
	}
	getWriteSnippet() {
		return this.packed ? "result[outputIndex] = i32(pack2x16float(bestValue));" : "result[outputIndex] = bestValue;";
	}
	getPreprocessSnippet() {
		return "";
	}
	getPostprocessSnippet() {
		return "";
	}
	getReadSnippet() {
		return this.packed ? "\n                let packed = u32(x[index]);\n                return unpack2x16float(packed);\n                " : "return f32(x[index]);";
	}
	getUserCode() {
		let e = this.workgroupSize[0], t = this.subgroups && this.deviceInfo.variableSubgroups && e < this.deviceInfo.subgroupMaxSize;
		return this.packed ? H({
			...this.params,
			workgroupSizeX: e,
			subgroups: this.subgroups,
			variableSubgroups: this.deviceInfo.variableSubgroups,
			partialSubgroup: t,
			inputReadSnippet: this.getReadSnippet(),
			inputSnippet: this.getPreprocessSnippet(),
			outputSnippet: this.getWriteSnippet(),
			reducedSnippet: this.getPostprocessSnippet(),
			utilityFunctions: this.utilityFunctions
		}) : U({
			...this.params,
			workgroupSizeX: e,
			subgroups: this.subgroups,
			variableSubgroups: this.deviceInfo.variableSubgroups,
			partialSubgroup: t,
			inputReadSnippet: this.getReadSnippet(),
			inputSnippet: this.getPreprocessSnippet(),
			outputSnippet: this.getWriteSnippet(),
			reducedSnippet: this.getPostprocessSnippet(),
			utilityFunctions: this.utilityFunctions
		});
	}
};
function K(e, t, n, r, i) {
	let a = t[0], s = [{
		type: "int32",
		data: [e.inputShape[e.inputShape.length - 1]]
	}, ...r ?? []], c = i;
	!i && e.atomic && (c = y(e.outputShape, "int32"));
	let l = n.runWebGPUProgram(e, t, e.packed ? "packedF16" : e.atomic ? "int32" : "float32", s, c), u = o().makeTensorFromTensorInfo(l);
	if (e.outputShape.length === 1 && e.outputShape[0] <= 2) return u;
	let d = C(u, e.elementwise ? a.shape : e.packed ? [...a.shape.slice(0, -2), a.shape[a.shape.length - 2] / 2] : [...a.shape.slice(0, -2), a.shape[a.shape.length - 2]]);
	return u.dispose(), d;
}
// lib/ops/webgpu/normRMS16_program.ts
var ae = class extends G {
	epsilon;
	hasGamma;
	constructor(e, t, n = !1, r = 1e-8) {
		super(e, t, {
			reductionOp: "mean",
			elementwise: !0
		}, !0), this.epsilon = r, this.shaderKey = `RMSNorm16_${n ? "Gamma" : "NoGamma"}_${this.epsilon}`, n && this.variableNames.push("gamma"), this.variableComponents = [1, 1], this.hasGamma = n;
	}
	getPreprocessSnippet() {
		return "candidate = candidate * candidate;";
	}
	getPostprocessSnippet() {
		return `bestValue = inverseSqrt(bestValue + ${this.epsilon});`;
	}
	getWriteSnippet() {
		return `
            let X = unpack2x16float(u32(x[offset + k]));
            ${this.hasGamma ? "let gamma = unpack2x16float(u32(gamma[k]));" : ""}
            let normalized = X * bestValue;
            let outVal = normalized ${this.hasGamma ? " * gamma" : ""};
            result[offset + k] = i32(pack2x16float(outVal));
        `;
	}
}, oe = class extends G {
	epsilon;
	hasGamma;
	constructor(e, t, n = !1, r = 1e-8) {
		super(e, t, {
			reductionOp: "mean",
			elementwise: !0
		}, !1), this.epsilon = r, this.shaderKey = `RMSNorm32_${n ? "Gamma" : "NoGamma"}_${this.epsilon}`, n && this.variableNames.push("gamma"), this.variableComponents = [1, 1], this.hasGamma = n;
	}
	getPreprocessSnippet() {
		return "candidate = candidate * candidate;";
	}
	getPostprocessSnippet() {
		return `bestValue = inverseSqrt(bestValue + ${this.epsilon});`;
	}
	getWriteSnippet() {
		return `
            let X = f32(x[offset + k]);
            ${this.hasGamma ? "let gamma = gamma[k];" : ""}
            let normalized = X * bestValue;
            let outVal = normalized ${this.hasGamma ? " * gamma" : ""};
            result[offset + k] = f32(outVal);
        `;
	}
};
// lib/ops/webgpu/utils/deviceInfo.ts
function q(e) {
	let t = e.device.features.has("subgroups");
	return {
		subgroupsSupported: t,
		subgroupMaxSize: e.subgroupMaxSize,
		variableSubgroups: e.subgroupMinSize !== e.subgroupMaxSize && t
	};
}
// lib/ops/webgpu/normRMS.ts
function J(t) {
	let { x: n, gamma: r } = t.inputs, i = t.backend, a = t.attrs?.epsilon ?? 1e-8, o = q(i), s = E(n), c = r ? E(r) : !1, l = s || c, u = !l || s ? n : D(n), d = r && (!l || c ? r : D(r)), f = d ? [u, d] : [u], p = W(f, -1), m = l ? new ae(o, p, !!r, a) : new oe(o, p, !!r, a);
	if (d && e(d.shape, [u.shape[u.shape.length - 1]], "Error in RMSNorm: "), n.shape.length !== 3) throw Error(`rmsNormGPU: input rank ${n.shape.length} not supported, only rank 3 is supported`);
	if (p.inSize !== u.shape[u.shape.length - 1]) throw Error(`rmsNormGPU: reduction size ${p.inSize} does not match expected size ${u.shape[u.shape.length - 1]}`);
	if (p.batchSize !== n.shape[0] * n.shape[1]) throw Error(`rmsNormGPU: batch size ${p.batchSize} does not match expected size ${n.shape[0] * n.shape[1]}`);
	let h = K(m, f, i);
	return l && !s && u.dispose(), l && !c && d && d.dispose(), h;
}
l({
	kernelName: "RMSNorm",
	backendName: "webgpu",
	kernelFunc: J
}), l({
	kernelName: "RMSNormNoGamma",
	backendName: "webgpu",
	kernelFunc: J
});
// lib/ops/slice16.ts
function Y(e, t, n) {
	return E(e) ? o().runKernel("Slice16", { x: e }, {
		begin: t,
		size: n
	}) : ee(e, t, n);
}
// lib/ops/webgpu/normRMSGrad.ts
var se = class {
	outputShape;
	shaderKey = "RMSNormGrad";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	variableNames = [
		"x",
		"gamma",
		"dy"
	];
	uniforms = "reduceSize : i32, batchSize: i32";
	inputShape;
	size = !1;
	rowsPerWorkgroup;
	packed = !1;
	outputComponent;
	epsilon;
	constructor(e, t = 4, n = !1, r = 1e-8) {
		if (this.packed = n, this.epsilon = r, this.shaderKey = `RMSNormGrad_${t}_${r}`, this.rowsPerWorkgroup = t, this.inputShape = [e.batchSize, e.inSize], this.outputShape = [e.batchSize + e.batchSize / this.rowsPerWorkgroup, e.inSize], this.dispatchLayout = A(this.outputShape), this.dispatch = [
			e.batchSize / this.rowsPerWorkgroup,
			1,
			1
		], e.batchSize % this.rowsPerWorkgroup !== 0) throw Error(`RMSNormGradProgram: batch size ${e.batchSize} must be divisible by rowsPerWorkgroup ${this.rowsPerWorkgroup}`);
		if (e.inSize > 1024) throw Error(`RMSNormGradProgram: inSize ${e.inSize} exceeds max of 1024`);
	}
	getUserCode() {
		let e = this.workgroupSize[0], t = this.rowsPerWorkgroup, n = `
          var<workgroup> partials : array<vec2<f32>, ${e}>;
          var<workgroup> accumulation: array<${this.packed ? "vec2<f32>" : "f32"}, 1024>;
        `, r = this.packed ? "\n                let X = unpack2x16float(u32(x[offset + k]));\n                let DY = unpack2x16float(u32(dy[offset + k]));\n                let G  = unpack2x16float(u32(gamma[k]));\n                sum_x2 = fma(X.x, X.x, sum_x2);\n                sum_x2 = fma(X.y, X.y, sum_x2);\n                sum_dygx = fma(DY.x * G.x, X.x, sum_dygx);\n                sum_dygx = fma(DY.y * G.y, X.y, sum_dygx);\n        " : "\n                let X = f32(x[offset + k]);\n                let DY = f32(dy[offset + k]);\n                let G  = f32(gamma[k]);\n                sum_x2 = fma(X, X, sum_x2);\n                sum_dygx = fma(DY * G, X, sum_dygx);\n            ", i = this.packed ? "\n                let X  = unpack2x16float(u32(x[offset + k]));\n                let DY = unpack2x16float(u32(dy[offset + k]));\n                let G  = unpack2x16float(u32(gamma[k]));\n\n                let dyGamma = DY * G;\n                let dx = vec2<f32>(\n                    fma(dyGamma.x, invRMS, -X.x * scale),\n                    fma(dyGamma.y, invRMS, -X.y * scale)\n                );\n\n                result[offset + k] = i32(pack2x16float(dx));\n\n                // dGamma\n                accumulation[k] = fma(DY, X * invRMS, accumulation[k]);\n        " : "\n                let X  = f32(x[offset + k]);\n                let DY = f32(dy[offset + k]);\n                let G  = f32(gamma[k]);\n\n                let dyGamma = DY * G;\n                let dx = fma(dyGamma, invRMS, -X * scale);\n\n                result[offset + k] = dx;\n\n                // dGamma\n                accumulation[k] = fma(DY, X * invRMS, accumulation[k]);\n        ", a = this.packed ? "\n                result[outDgBase + k] = i32(pack2x16float(accumulation[k]));\n        " : "\n                result[outDgBase + k] = accumulation[k];\n        ";
		return `
          fn DIV_CEIL(a : u32, b : u32) -> u32 {
            return ((a - 1u) / b + 1u);
          }

          ${n}

          ${M("index")} {
            // One workgroup per row (batch).
            let Length = uniforms.reduceSize;
            let BatchSize = uniforms.batchSize;
            for (var k = i32(localId.x); k < Length; k = k + ${e}) {
                accumulation[k] = ${this.packed ? "vec2<f32>(0.0f)" : "0.0f"};
            }

            for (var rowOff = 0; rowOff < ${t}; rowOff = rowOff + 1) {
                let row = i32(workgroupId.x) * ${t} + rowOff;
                let offset = row * Length;
                
                var sum_x2 = 0.0f;
                var sum_dygx = 0.0f;

                for (var k = i32(localId.x); k < Length; k = k + ${e}) {
                    ${r}
                }

                partials[localId.x] = vec2<f32>(sum_x2, sum_dygx);
                workgroupBarrier();

                var reduceSize = min(u32(Length), ${e}u);
                for (var currentSize = reduceSize / 2u; reduceSize > 1u; currentSize = reduceSize / 2u) {
                    let interval = DIV_CEIL(reduceSize, 2u);
                    if (localId.x < currentSize) {
                        partials[localId.x] = partials[localId.x] + partials[localId.x + interval];
                    }
                    reduceSize = interval;
                    workgroupBarrier();
                }

                let invN = 1.0f / f32(${this.packed ? "Length * 2" : "Length"});
                let mean_x2   = fma(partials[0].x, invN, ${this.epsilon.toExponential()});
                let mean_dygx = partials[0].y * invN;

                let invRMS = inverseSqrt(mean_x2);
                let scale = (mean_dygx / (mean_x2)) * invRMS;

                // write dx and dGamma.
                for (var k = i32(localId.x); k < Length; k = k + ${e}) {
                    ${i}
                }

                workgroupBarrier();
            }

            // Write out the partially accumulated dGamma
            let outDgBase = BatchSize * Length + i32(workgroupId.x) * Length;
            for (var k = i32(localId.x); k < Length; k = k + ${e}) {
                ${a}
            }
          }
        `;
	}
}, ce = class {
	outputShape;
	shaderKey = "RMSNormGrad";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	variableNames = ["x", "dy"];
	uniforms = "reduceSize : i32, batchSize: i32";
	inputShape;
	size = !1;
	packed = !1;
	outputComponent;
	epsilon;
	constructor(e, t = !1, n = 1e-8) {
		this.packed = t, this.epsilon = n, this.shaderKey = `RMSNormGrad_NoGamma_${n}`, this.inputShape = [e.batchSize, e.inSize], this.outputShape = [e.batchSize, e.inSize], this.dispatchLayout = A(this.outputShape), this.dispatch = [
			e.batchSize,
			1,
			1
		];
	}
	getUserCode() {
		let e = this.workgroupSize[0], t = `
          var<workgroup> partials : array<vec2<f32>, ${e}>;
        `, n = this.packed ? "\n                let X = unpack2x16float(u32(x[offset + k]));\n                let DY = unpack2x16float(u32(dy[offset + k]));\n                sum_x2 = fma(X.x, X.x, sum_x2);\n                sum_x2 = fma(X.y, X.y, sum_x2);\n                sum_dygx = fma(DY.x, X.x, sum_dygx);\n                sum_dygx = fma(DY.y, X.y, sum_dygx);\n        " : "\n                let X = f32(x[offset + k]);\n                let DY = f32(dy[offset + k]);\n                sum_x2 = fma(X, X, sum_x2);\n                sum_dygx = fma(DY, X, sum_dygx);\n            ", r = this.packed ? "\n                let X  = unpack2x16float(u32(x[offset + k]));\n                let DY = unpack2x16float(u32(dy[offset + k]));\n\n                let dx = vec2<f32>(\n                    fma(DY.x, invRMS, -X.x * scale),\n                    fma(DY.y, invRMS, -X.y * scale)\n                );\n\n                result[offset + k] = i32(pack2x16float(dx));\n        " : "\n                let X  = f32(x[offset + k]);\n                let DY = f32(dy[offset + k]);\n\n                let dx = fma(DY, invRMS, -X * scale);\n\n                result[offset + k] = dx;\n        ";
		return `
          fn DIV_CEIL(a : u32, b : u32) -> u32 {
            return ((a - 1u) / b + 1u);
          }

          ${t}

          ${M("index")} {
            // One workgroup per row (batch).
            let Length = uniforms.reduceSize;
            let BatchSize = uniforms.batchSize;

                let row = i32(workgroupId.x);
                let offset = row * Length;
                
                var sum_x2 = 0.0f;
                var sum_dygx = 0.0f;

                for (var k = i32(localId.x); k < Length; k = k + ${e}) {
                    ${n}
                }

                partials[localId.x] = vec2<f32>(sum_x2, sum_dygx);
                workgroupBarrier();

                var reduceSize = min(u32(Length), ${e}u);
                for (var currentSize = reduceSize / 2u; reduceSize > 1u; currentSize = reduceSize / 2u) {
                    let interval = DIV_CEIL(reduceSize, 2u);
                    if (localId.x < currentSize) {
                        partials[localId.x] = partials[localId.x] + partials[localId.x + interval];
                    }
                    reduceSize = interval;
                    workgroupBarrier();
                }

                let invN = 1.0f / f32(${this.packed ? "Length * 2" : "Length"});
                let mean_x2   = fma(partials[0].x, invN, ${this.epsilon.toExponential()});
                let mean_dygx = partials[0].y * invN;

                let invRMS = inverseSqrt(mean_x2);
                let scale = (mean_dygx / (mean_x2)) * invRMS;

                // write dx and dGamma.
                for (var k = i32(localId.x); k < Length; k = k + ${e}) {
                    ${r}
                }
          }
        `;
	}
};
l({
	kernelName: "RMSNormGrad",
	backendName: "webgpu",
	kernelFunc: function(t) {
		let { dy: n, x: r, gamma: i } = t.inputs, a = t.attrs?.epsilon ?? 1e-8;
		e(r.shape, n.shape, "Error in RMSNormGrad dy: ");
		let s = E(r), c = i ? E(i) : !1, l = E(n), u = s || c || l, d = !u || s ? r : D(r), f = !u || c || !i ? i : D(i), p = !u || l ? n : D(n);
		f && e(f.shape, [d.shape[d.shape.length - 1]], "Error in RMSNormGrad gamma: ");
		let m = t.backend, h = W(f ? [
			d,
			f,
			p
		] : [d, p], -1), g = i ? new se(h, 4, u, a) : new ce(h, u, a), _ = [{
			type: "int32",
			data: [g.inputShape[1]]
		}, {
			type: "int32",
			data: [g.inputShape[0]]
		}];
		if (h.inSize > 1024) throw Error(`rmsNormGradGPU: inSize ${h.inSize} exceeds max of 1024`);
		let v = m.runWebGPUProgram(g, f ? [
			d,
			f,
			p
		] : [d, p], u ? "packedF16" : "float32", _);
		u && !s && d.dispose(), u && !c && f && f.dispose(), u && !l && p.dispose();
		let y = o().makeTensorFromTensorInfo(v);
		if (i) {
			let e = Y(y, [0, 0], [h.batchSize, h.inSize]), t = Y(y, [h.batchSize, 0], [h.batchSize / 4, h.inSize]);
			y.dispose();
			let n = C(e, r.shape);
			e.dispose();
			let i = k(t, [0]);
			return t.dispose(), [n, !u || c ? i : T(i)];
		}
		{
			let e = C(y, r.shape);
			return y.dispose(), [e];
		}
	}
});
// lib/ops/webgpu/rope.ts
var le = class {
	variableNames = [
		"x",
		"sin",
		"cos"
	];
	outputShape;
	shaderKey = "Rope";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	uniforms = "pastLen: i32";
	interleaved;
	constructor(e, t, n, r, i = !0) {
		this.shaderKey = `Rope_${r}_${i ? "interleaved" : "split"}`, this.outputShape = [
			e,
			t,
			n,
			r
		], this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize), this.interleaved = i;
	}
	getUserCode() {
		let e = this.outputShape[3];
		return `
        ${M("index")} {
            if (index < uniforms.size) {
                let coords = getCoordsFromIndex(index); // [b, h, t, d]
                let b = coords[0];
                let h = coords[1];
                let t = coords[2];
                let d = coords[3];

                let rotaryDim = ${e};

                var outVal = 0.0;

                let xIdx = b * uniforms.outShapeStrides[0] +
                    h * uniforms.outShapeStrides[1] +
                    t * uniforms.outShapeStrides[2] +
                    d;

                if (d < rotaryDim) {
                    let half = rotaryDim / 2;
                    let idx = (t + uniforms.pastLen + b) * uniforms.cosShape[1] +
                        ${this.interleaved ? "d / 2" : "d % half"};
                    let cos = cos[idx];
                    let sin = sin[idx];

                    let ownX = x[xIdx] * cos;
                    var evenOdd = 0.0;

                    if (${this.interleaved ? "d % 2 == 0" : "d < half"}) {
                        evenOdd = -x[${this.interleaved ? "xIdx + 1" : "xIdx + half"}];
                    } else {
                        evenOdd = x[${this.interleaved ? "xIdx - 1" : "xIdx - half"}];
                    }

                    outVal = fma(evenOdd, sin, ownX);
                } else {
                    // pass through for non-rotary dims
                    outVal = x[xIdx];
                }

                setOutputAtIndex(index, outVal);
            }
        }
        `;
	}
}, ue = class {
	variableNames = [
		"x",
		"sin",
		"cos"
	];
	outputShape;
	shaderKey = "Rope";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	uniforms = "pastLen: i32";
	constructor(e, t, n, r) {
		this.shaderKey = `Rope_${r}_interleaved_packed`, this.outputShape = [
			e,
			t,
			n,
			r / 2
		], this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		return `
        ${M("index")} {
            if (index < uniforms.size) {
                let coords = getCoordsFromIndex(index); // [b, h, t, d]
                let b = coords[0];
                let h = coords[1];
                let t = coords[2];
                let d = coords[3];

                var outVal = vec2<f32>(0.0, 0.0);

                let xIdx = b * uniforms.outShapeStrides[0] +
                    h * uniforms.outShapeStrides[1] +
                    t * uniforms.outShapeStrides[2] +
                    d;

                let xPair = unpack2x16float(u32(x[xIdx]));
                let idx = (t + uniforms.pastLen + b) * uniforms.cosShape[1] + d;
                let cosVal = cos[idx];
                let sinVal = sin[idx];

                outVal = vec2<f32>(
                    fma(-xPair.y, sinVal, xPair.x * cosVal),
                    fma(xPair.x, sinVal, xPair.y * cosVal)
                );

                result[index] = i32(pack2x16float(outVal));
            }
        }
        `;
	}
}, de = class {
	variableNames = [
		"x",
		"sin",
		"cos"
	];
	outputShape;
	shaderKey = "Rope";
	dispatchLayout;
	dispatch;
	workPerThread = 2;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	uniforms = "pastLen: i32";
	constructor(e, t, n, r) {
		this.shaderKey = `Rope_${r}_split_packed`, this.outputShape = [
			e,
			t,
			n,
			r / 2
		], this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]);
	}
	getUserCode() {
		return `
        ${M("index")} {
            let halfPacked = uniforms.outShape[3] / 2;
            for (var i = 0; i < ${this.workPerThread}; i = i + 1) {
                let flatIndex = index * ${this.workPerThread} + i;
                if (flatIndex < uniforms.size) {
                    let coords = getCoordsFromIndex(flatIndex); // [b, h, t, dPacked]
                    let d = coords[3];

                    if (d < halfPacked) {
                        let t = coords[2];
                        let xLow = unpack2x16float(u32(x[flatIndex]));
                        let xHigh = unpack2x16float(u32(x[flatIndex + halfPacked]));

                        let scalar0 = d * 2;
                        let scalar1 = scalar0 + 1;
                        let cacheOffset = (t + uniforms.pastLen + coords[0]) * uniforms.cosShape[1];

                        let cos0 = cos[cacheOffset + scalar0];
                        let sin0 = sin[cacheOffset + scalar0];
                        let cos1 = cos[cacheOffset + scalar1];
                        let sin1 = sin[cacheOffset + scalar1];

                        let outLow = vec2<f32>(
                            fma(-xHigh.x, sin0, xLow.x * cos0),
                            fma(-xHigh.y, sin1, xLow.y * cos1)
                        );
                        let outHigh = vec2<f32>(
                            fma(xLow.x, sin0, xHigh.x * cos0),
                            fma(xLow.y, sin1, xHigh.y * cos1)
                        );

                        result[flatIndex] = i32(pack2x16float(outLow));
                        result[flatIndex + halfPacked] = i32(pack2x16float(outHigh));
                    }
                }
            }
        }
        `;
	}
};
l({
	kernelName: "Rope",
	backendName: "webgpu",
	kernelFunc: function(t) {
		let { x: n } = t.inputs, { pastLen: r, negSin: i, ropeCache: a, interleaved: o } = t.attrs, s = t.backend, c = E(n), l = n.shape[0], u = n.shape[1], d = n.shape[2], f = c ? n.shape[3] * 2 : n.shape[3], p = i ? a.getNegSin() : a.getSin(), m = a.getCos();
		if (e(p.shape, m.shape, "Error in Rope: "), p.shape[0] < d + r) throw Error(`Sin tensor shape ${p.shape} is not compatible with seqLength ${d} and pastLen ${r}.`);
		if (p.shape[1] * 2 < f) throw Error(`Sin tensor shape ${p.shape} is not compatible with feature dimension ${f}.`);
		if (p.shape.length !== 3) throw Error(`Sin tensor must be 3-dimensional, but got shape ${p.shape}.`);
		let h = c ? o ? new ue(l, u, d, f) : new de(l, u, d, f) : new le(l, u, d, f, o), g = [{
			type: "int32",
			data: [r]
		}], _ = c ? "packedF16" : n.dtype;
		return s.runWebGPUProgram(h, [
			n,
			p,
			m
		], _, g);
	}
});
// lib/ops/webgpu/appendCache.ts
var et = class {
	variableNames = ["cache", "item"];
	outputShape;
	shaderKey = "AppendCache";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	uniforms = "cacheT: i32";
	constructor(e, t, n, r, i) {
		let a = Math.min(n + 1, i);
		this.shaderKey = `AppendCache_${a}`, this.outputShape = [
			e,
			t,
			a,
			r
		], this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		let e = this.outputShape[2];
		return `
        ${M("index")} {
            if (index < uniforms.size) {
                let coords = getCoordsFromIndex(index); // [b, h, t, d]
                let b = coords[0];
                let h = coords[1];
                let t = coords[2];
                let d = coords[3];

                let itemT = 1;
                let maxSize = ${e};
                let totalT = uniforms.cacheT + itemT;
                let start = select(0, 1, totalT >= maxSize);

                let srcT = t + start;
                var val = 0.0;
                if (srcT < uniforms.cacheT) {
                    val = getCache(b, h, srcT, d);
                }
                if (srcT == uniforms.cacheT) {
                    val = getItem(b, h, 0, d);
                }

                setOutputAtIndex(index, val);
            }
        }
        `;
	}
}, tt = class {
	variableNames = ["cache", "item"];
	outputShape;
	shaderKey = "AppendCache";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	uniforms = "cacheT: i32";
	constructor(e, t, n, r, i) {
		let a = Math.min(n + 1, i);
		this.shaderKey = `AppendCache_${a}`, this.outputShape = [
			e,
			t,
			a,
			r
		], this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		let e = this.outputShape[2];
		return `
        ${M("index")} {
            if (index < uniforms.size) {
                let coords = getCoordsFromIndex(index); // [b, h, t, d]
                let b = coords[0];
                let h = coords[1];
                let t = coords[2];
                let d = coords[3];

                let itemT = 1;
                let maxSize = ${e};
                let totalT = uniforms.cacheT + itemT;
                let start = select(0, 1, totalT >= maxSize);

                let srcT = t + start;
                var val: i32 = 0i;
                if (srcT < uniforms.cacheT) {
                    val = cache[getIndexFromCoords4D(vec4<i32>(b, h, srcT, d), uniforms.cacheShape)];
                }
                if (srcT == uniforms.cacheT) {
                    val = item[getIndexFromCoords4D(vec4<i32>(b, h, 0, d), uniforms.itemShape)];
                }

                result[index] = val;
            }
        }
        `;
	}
};
l({
	kernelName: "AppendCache",
	backendName: "webgpu",
	kernelFunc: function(t) {
		let { cache: n, item: r } = t.inputs, { maxSize: i, pastLen: a } = t.attrs, o = t.backend, s = E(n), c = n.shape[0], l = n.shape[2], u = n.shape[1];
		if (e(r.shape, [
			c,
			u,
			1,
			r.shape[3]
		], "Error in AppendCache: "), a < 0 || a > i) throw Error(`Invalid pastLen value: ${a}. Must be in the range [0, ${i}].`);
		let d = s ? new tt(c, u, l, r.shape[3], i) : new et(c, u, l, r.shape[3], i), f = [{
			type: "int32",
			data: [a]
		}], p = s ? "packedF16" : n.dtype;
		return o.runWebGPUProgram(d, [n, r], p, f);
	}
});
// lib/ops/webgpu/scatterSub.ts
var nt = class {
	variableNames = [
		"labels",
		"softmaxProbs",
		"dy"
	];
	outputShape;
	shaderKey = "ScatterSub";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	uniforms = "targetWeight: f32";
	constructor(e, t) {
		this.outputShape = [e, t], this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		return `
            ${M("index")} {
                if (index < uniforms.size) {
                    let coords = getCoordsFromIndex(index); // [batch, depth]
                    let idx = i32(labels[coords[0]]);
                    let prob = softmaxProbs[index];
                    let dy = dy[coords[0]];
                    setOutputAtIndex(index, select(prob, prob - uniforms.targetWeight, idx == coords[1]) * dy);
                }
            }
            `;
	}
};
l({
	kernelName: "EfficientScatterSub",
	backendName: "webgpu",
	kernelFunc: function(t) {
		let { logits: n, labels: r, dy: i } = t.inputs, a = t.attrs?.targetWeight ?? 1, o = t.backend, s = r.shape[0], c = n.shape[1];
		e(i.shape, [s], "Error in EfficientScatterSub dy: "), e(n.shape, [s, c], "Error in EfficientScatterSub logits: "), e(r.shape, [s], "Error in EfficientScatterSub labels: ");
		let l = new nt(s, c);
		return o.runWebGPUProgram(l, [
			r,
			n,
			i
		], "float32", [{
			type: "float32",
			data: [a]
		}]);
	}
});
// lib/ops/webgpu/gatherSub.ts
var rt = class {
	variableNames = [
		"labels",
		"logits",
		"values"
	];
	outputShape;
	shaderKey = "GatherSub";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	constructor(e) {
		this.outputShape = [e], this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		return `
        ${M("index")} {
            if (index < uniforms.size) {
                let idx = i32(labels[index]);
                let val = values[index];
                let logit = logits[index * uniforms.logitsShape[1] + idx];
                setOutputAtIndex(index, val - logit);
            }
        }
    `;
	}
};
l({
	kernelName: "EfficientGatherSub",
	backendName: "webgpu",
	kernelFunc: function(t) {
		let { logits: n, labels: r, values: i } = t.inputs, a = t.backend, o = r.shape[0];
		e(i.shape, [o], "Error in EfficientGatherSub: "), e(r.shape, [o], "Error in EfficientGatherSub: ");
		let s = new rt(o);
		return a.runWebGPUProgram(s, [
			r,
			n,
			i
		], "float32");
	}
}), l({
	kernelName: "QKV",
	backendName: "webgpu",
	kernelFunc: 
	// lib/ops/webgpu/qkv.ts
	function(e) {
		let { x: t, kernel: n } = e.inputs, { heads: r } = e.attrs, i = e.attrs?.kvHeads ?? r, a = t.shape[0], o = t.shape[1], s = t.shape[2], c = E(t), l = r + 2 * i;
		if (n.shape[0] !== (c ? s * 2 : s)) throw Error(`Error in QKV: kernel rows ${n.shape[0]} do not match input channels.`);
		let u = n.shape[1];
		if (u % l !== 0) throw Error(`QKV kernel width ${u} must be divisible by ${l} heads.`);
		let d = u / l, f = O(t, n, !1, !1, {
			forceOutputShape: [
				a,
				o,
				l,
				d
			],
			perm: [
				0,
				2,
				1,
				3
			]
		}), p = [
			Y(f, [
				0,
				0,
				0,
				0
			], [
				a,
				r,
				o,
				d
			]),
			Y(f, [
				0,
				r,
				0,
				0
			], [
				a,
				i,
				o,
				d
			]),
			Y(f, [
				0,
				r + i,
				0,
				0
			], [
				a,
				i,
				o,
				d
			])
		];
		return f.dispose(), p;
	}
});
// lib/ops/webgpu/gelu.ts
var X = .7978845608028654, Z = .044715, it = class {
	outputShape;
	shaderKey;
	dispatchLayout;
	dispatch;
	variableNames = ["A"];
	workgroupSize;
	size = !0;
	constructor(e) {
		this.workgroupSize = [
			128,
			1,
			1
		], this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "unary_gelu";
	}
	getUserCode() {
		return `
            // TODO: revisit after https://github.com/gpuweb/gpuweb/issues/4458 is resolved
            fn tanhComplete(x: f32) -> f32 {
                return select(tanh(x), sign(x), abs(x) > 15.0);
            }
            fn unaryOperation(x : f32) -> f32 {
                let x3 = x * x * x;
                var inner = fma(${Z}, x3, x);
                inner = ${X} * inner;
                inner = tanhComplete(inner);
                inner = 0.5 * (1.0 + inner);
                return x * inner;
            }
            ${M("index")} {
                if (index < uniforms.size) {
                let a = getAByOutputIndex(index);
                setOutputAtIndex(index, unaryOperation(a));
                }
            }
      `;
	}
};
l({
	kernelName: "Gelu",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { x: t } = e.inputs, n = e.backend, r = new it(t.shape);
		return n.runWebGPUProgram(r, [t], "float32");
	}
});
var at = class {
	variableNames = ["dy", "x"];
	outputShape;
	shaderKey = "GeluGrad";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		128,
		1,
		1
	];
	size = !0;
	constructor(e) {
		this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		return `
            // TODO: revisit after https://github.com/gpuweb/gpuweb/issues/4458 is resolved
            fn tanhComplete(x: f32) -> f32 {
                return select(tanh(x), sign(x), abs(x) > 15.0);
            }
            fn activationGrad(dy: f32, X: f32) -> f32 {
                let x2 = X * X;
                let x3 = x2 * X;
                let u  = ${X} * (X + ${Z} * x3);
                let t  = tanhComplete(u);
                let sech2 = 1.0 - t * t;
                let du_dx = ${X} * (1.0 + 3.0 * ${Z} * x2);
                let dgelu = 0.5 * (1.0 + t) + 0.5 * X * sech2 * du_dx;
                return dy *dgelu;
            }
            ${M("index")} {
                if (index < uniforms.size) {
                    let X  = unpack2x16float(u32(x[index]));
                    let DY = unpack2x16float(u32(dy[index]));
                    let dgelu = vec2<f32>(
                        activationGrad(DY.x, X.x),
                        activationGrad(DY.y, X.y)
                    );
                    result[index] = i32(pack2x16float(dgelu));
                }
            }`;
	}
}, ot = class {
	variableNames = ["dy", "x"];
	outputShape;
	shaderKey = "GeluGrad";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		128,
		1,
		1
	];
	size = !0;
	constructor(e) {
		this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		return `
            // TODO: revisit after https://github.com/gpuweb/gpuweb/issues/4458 is resolved
            fn tanhComplete(x: f32) -> f32 {
                return select(tanh(x), sign(x), abs(x) > 15.0);
            }
            fn activationGrad(dy: f32, X: f32) -> f32 {
                let x2 = X * X;
                let x3 = x2 * X;
                let u  = ${X} * (X + ${Z} * x3);
                let t  = tanhComplete(u);
                let sech2 = 1.0 - t * t;
                let du_dx = ${X} * (1.0 + 3.0 * ${Z} * x2);
                let dgelu = 0.5 * (1.0 + t) + 0.5 * X * sech2 * du_dx;
                return dy *dgelu;
            }
            ${M("index")} {
                if (index < uniforms.size) {
                    let X  = getXByOutputIndex(index);
                    let DY = getDyByOutputIndex(index);
                    let dgelu = activationGrad(DY, X);
                    setOutputAtIndex(index, dgelu);
                }
            }`;
	}
};
l({
	kernelName: "GeluGrad",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { dy: t, x: n } = e.inputs, r = e.backend, i = E(t), a = i ? new at(n.shape) : new ot(n.shape);
		return r.runWebGPUProgram(a, [t, n], i ? "packedF16" : "float32");
	}
});
// lib/ops/webgpu/adamMoments.ts
var st = class {
	variableNames = [
		"moments",
		"gradient",
		"scaling"
	];
	outputShape;
	shaderKey = "AdamMoments";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	uniforms = "beta1: f32, beta2: f32";
	outputComponent = 2;
	variableComponents = [
		2,
		1,
		1
	];
	constructor(e) {
		this.outputShape = e, this.dispatchLayout = A(this.outputShape.slice(0, -1)), this.dispatch = N(this.dispatchLayout, this.outputShape.slice(0, -1), this.workgroupSize, [
			1,
			1,
			1
		]);
	}
	getUserCode() {
		return `
        ${M("index")} {
            if (index < uniforms.size) {
                let m: vec2<f32> = moments[index];

                // Loss and clip scaling.
                let g: f32 = gradient[index] * scaling[0];

                let newM1 = fma(m.x, uniforms.beta1, g * (1.0 - uniforms.beta1));
                let newM2 = fma(m.y, uniforms.beta2, g * g * (1.0 - uniforms.beta2));

                setOutputAtIndex(index, vec2<f32>(newM1, newM2));
            }
        }
    `;
	}
};
l({
	kernelName: "AdamMoments",
	backendName: "webgpu",
	kernelFunc: function(t) {
		let { moments: n, gradient: r, scaling: i } = t.inputs, { beta1: a, beta2: o } = t.attrs, s = t.backend;
		if (r.dtype !== "float32") throw Error(`Gradient must be float32, but got ${r.dtype}`);
		if (e(n.shape, [...r.shape, 2], "Error in AdamMoments: "), a < 0 || a >= 1) throw Error(`Invalid beta1 value: ${a}. Must be in the range [0, 1).`);
		if (o < 0 || o >= 1) throw Error(`Invalid beta2 value: ${o}. Must be in the range [0, 1).`);
		let c = new st(n.shape), l = [{
			type: "float32",
			data: [a]
		}, {
			type: "float32",
			data: [o]
		}];
		return s.runWebGPUProgram(c, [
			n,
			r,
			i
		], "float32", l);
	}
});
// lib/ops/webgpu/adamAdjust.ts
var ct = class {
	variableNames = ["moments", "value"];
	outputShape;
	shaderKey = "AdamAdjust";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	uniforms = "invbeta1: f32, invbeta2: f32, learningRate: f32, epsilon: f32";
	outputComponent = 1;
	variableComponents = [2, 1];
	useWeightDecay;
	constructor(e, t) {
		this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize), this.useWeightDecay = t, t && (this.uniforms += ", weightDecay: f32");
	}
	getUserCode() {
		return `
        ${M("index")} {
            if (index < uniforms.size) {
                let moments: vec2<f32> = moments[index];
                let value: f32 = value[index];

                let m1Hat = moments.x * uniforms.invbeta1;
                let m2Hat = moments.y * uniforms.invbeta2;

                let invSqrt = inverseSqrt(max(m2Hat, 1e-30));
                let invDenom = invSqrt / fma(uniforms.epsilon, invSqrt, 1.0);
                var adjustedValue = fma(-uniforms.learningRate * m1Hat, invDenom, value);

                ${this.useWeightDecay ? "adjustedValue = adjustedValue - uniforms.learningRate * uniforms.weightDecay * value;" : ""}

                setOutputAtIndex(index, adjustedValue);
            }
        }
    `;
	}
};
l({
	kernelName: "AdamAdjust",
	backendName: "webgpu",
	kernelFunc: function(t) {
		let { moments: n, value: r } = t.inputs, { beta1: i, beta2: a, learningRate: o, epsilon: s, weightDecay: c } = t.attrs, l = t.backend;
		e(n.shape, [...r.shape, 2], "Error in AdamAdjust: ");
		let u = new ct(r.shape, c > 0), d = [
			{
				type: "float32",
				data: [1 / i]
			},
			{
				type: "float32",
				data: [1 / a]
			},
			{
				type: "float32",
				data: [o]
			},
			{
				type: "float32",
				data: [s]
			}
		];
		return c > 0 && d.push({
			type: "float32",
			data: [c]
		}), l.runWebGPUProgram(u, [n, r], "float32", d);
	}
});
// lib/ops/webgpu/adamW.ts
var lt = class {
	outputShape;
	variableNames = [
		"moments",
		"gradient",
		"value",
		"scaling",
		"newMoments"
	];
	auxiliaryOutputs;
	shaderKey = "AdamW";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	outputComponent = 1;
	variableComponents = [
		2,
		1,
		1,
		1,
		2
	];
	uniforms = "beta1: f32, beta2: f32, invbeta1: f32, invbeta2: f32, learningRate: f32, epsilon: f32, weightDecay: f32";
	constructor(e) {
		this.outputShape = e, this.auxiliaryOutputs = [{
			name: "newMoments",
			shape: [...e, 2],
			dtype: "float32"
		}], this.dispatchLayout = A(e), this.dispatch = N(this.dispatchLayout, e, this.workgroupSize);
	}
	getUserCode() {
		return `
        ${M("index")} {
            if (index < uniforms.size) {
                let m = moments[index];
                let g = gradient[index] * scaling[0];
                let newM1 = fma(m.x, uniforms.beta1, g * (1.0 - uniforms.beta1));
                let newM2 = fma(m.y, uniforms.beta2, g * g * (1.0 - uniforms.beta2));
                let oldValue = value[index];
                let m1Hat = newM1 * uniforms.invbeta1;
                let m2Hat = newM2 * uniforms.invbeta2;
                let invSqrt = inverseSqrt(max(m2Hat, 1e-30));
                let invDenom = invSqrt / fma(uniforms.epsilon, invSqrt, 1.0);
                var adjustedValue = fma(-uniforms.learningRate * m1Hat, invDenom, oldValue);
                if (uniforms.weightDecay > 0.0) {
                    adjustedValue = adjustedValue - uniforms.learningRate * uniforms.weightDecay * oldValue;
                }
                newMoments[index] = vec2<f32>(newM1, newM2);
                setOutputAtIndex(index, adjustedValue);
            }
        }`;
	}
};
l({
	kernelName: "AdamW",
	backendName: "webgpu",
	kernelFunc: function(t) {
		let { moments: n, gradient: r, value: i, scaling: a } = t.inputs;
		if (!n || !r || !i || !a) throw Error("AdamW requires moments, gradient, value and scaling inputs.");
		let { beta1: o, beta2: s, oneMinusAccBeta1: c, oneMinusAccBeta2: l, epsilon: d, learningRate: f, weightDecay: p } = t.attrs;
		if (!(t.backend instanceof F)) throw Error("AdamW requires the patched WebGPU backend.");
		for (let [e, t] of Object.entries({
			moments: n,
			gradient: r,
			value: i,
			scaling: a
		})) if (t.dtype !== "float32") throw Error(`AdamW ${e} must be float32, but got ${t.dtype}`);
		if (e(i.shape, r.shape, "Error in AdamW: "), e(n.shape, [...i.shape, 2], "Error in AdamW: "), u(a.shape) < 1) throw Error("AdamW scaling must contain at least one value.");
		for (let [e, t] of [["beta1", o], ["beta2", s]]) if (!Number.isFinite(t) || t < 0 || t >= 1) throw Error(`Invalid ${e} value: ${t}. Must be in the range [0, 1).`);
		for (let e of [c, l]) if (!Number.isFinite(e) || e <= 0 || e > 1) throw Error(`Invalid AdamW bias correction: ${e}. Must be in the range (0, 1].`);
		return t.backend.runWebGPUProgramWithOutputs(new lt(i.shape), [
			n,
			r,
			i,
			a
		], "float32", [
			o,
			s,
			1 / c,
			1 / l,
			f,
			d,
			p
		].map((e) => ({
			type: "float32",
			data: [e]
		})));
	}
});
// lib/ops/webgpu/pack16_program.ts
var ut = class {
	outputShape;
	shaderKey = "Pack16";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	variableNames = ["x"];
	uniforms;
	size = !0;
	outputComponent = 4;
	scaling = !1;
	padding = 0;
	constructor(e, t = 0) {
		if (e[e.length - 1] % 2 != 0 && t === 0) throw Error("Last dimension of output shape must be even to use Pack16.");
		if (t % 4 != 0) throw Error("Padding must be a multiple of 4 to use Pack16.");
		if (this.outputShape = [...e.slice(0, -1), e[e.length - 1]], t > 0) {
			this.shaderKey += `_Padded${t}`, this.padding = t;
			for (let e = this.outputShape.length - 2; e < this.outputShape.length; e++) this.outputShape[e] % this.padding !== 0 && (this.outputShape[e] += this.padding - this.outputShape[e] % this.padding);
			this.outputComponent = 1;
		}
		this.outputShape[this.outputShape.length - 1] /= 2, this.outputShape[this.outputShape.length - 1] % this.outputComponent !== 0 && (this.outputComponent = 1), this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.outputComponent,
			1,
			1
		]);
	}
	useScaling() {
		this.shaderKey += "_Scaled", this.uniforms = "scaling : f32,", this.scaling = !0;
	}
	getUserCode() {
		if (this.padding > 0 && this.outputComponent === 1) {
			let e = this.outputShape.length;
			return `
                ${M("index")} {
                    if (index < uniforms.size) {
                        var coords = getCoordsFromIndex(index);
                        coords[${e} - 1] = coords[${e} - 1] * 2;
                        let row = coords[${e} - 2];
                        let col = coords[${e} - 1];
                        let width = uniforms.xShape[${e} - 1];
                        let height = uniforms.xShape[${e} - 2];
                    
                        var value1 = 0.0f;
                        if (col < width && row < height) {
                            let baseInputIndex = getIndexFromCoords${e}D(coords, uniforms.xShape);
                            value1 = x[baseInputIndex] ${this.scaling ? "* uniforms.scaling" : ""};
                        }
                        var value2 = 0.0f;
                        if (col + 1 < width && row < height) {
                            coords[${e} - 1] = coords[${e} - 1] + 1;
                            let baseInputIndex = getIndexFromCoords${e}D(coords, uniforms.xShape);
                            value2 = x[baseInputIndex] ${this.scaling ? "* uniforms.scaling" : ""};
                        }
                        let packed = i32(pack2x16float(vec2<f32>(value1, value2)));
                        result[index] = packed;
                    }
                }`;
		}
		return this.outputComponent === 1 ? `
                ${M("index")} {
                    if (index < uniforms.size) {
                        let baseInputIndex =  index * 2;
                        let x1 = x[baseInputIndex] ${this.scaling ? "* uniforms.scaling" : ""};
                        let x2 = x[baseInputIndex + 1] ${this.scaling ? "* uniforms.scaling" : ""};
                        let packed = i32(pack2x16float(vec2<f32>(x1, x2)));
                        result[index] = packed;
                    }
                }` : `
                ${M("index")} {
                    if (index < uniforms.size) {
                        let baseInputIndex =  index * 2;
                        let x1 = x[baseInputIndex] ${this.scaling ? "* uniforms.scaling" : ""};
                        let x2 = x[baseInputIndex + 1] ${this.scaling ? "* uniforms.scaling" : ""};
                        let packed = vec4<i32>(
                            i32(pack2x16float(vec2<f32>(x1.x, x1.y))),
                            i32(pack2x16float(vec2<f32>(x1.z, x1.w))),
                            i32(pack2x16float(vec2<f32>(x2.x, x2.y))),
                            i32(pack2x16float(vec2<f32>(x2.z, x2.w)))
                        );
                        result[index] = packed;
                    }
                }`;
	}
};
l({
	kernelName: "Pack16",
	backendName: "webgpu",
	kernelFunc: 
	// lib/ops/webgpu/pack16.ts
	function(e) {
		let { x: t } = e.inputs, { scaling: n, padding: r } = e.attrs, i = e.backend;
		if (t.shape[t.shape.length - 1] % 2 != 0) throw Error("Last dimension of input tensor must be even to use Pack16.");
		e.attrs && (e.attrs.originalShape = t.shape);
		let a = new ut(t.shape, r), o = n !== 1;
		o && a.useScaling();
		let s = [{
			type: "float32",
			data: [n]
		}];
		return i.runWebGPUProgram(a, [t], "packedF16", o ? s : void 0);
	}
});
// lib/ops/webgpu/unpack16.ts
var dt = class {
	outputShape;
	shaderKey = "Unpack16";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	variableNames = ["x"];
	size = !0;
	uniforms;
	outputComponent = 4;
	variableComponents = [2];
	scaling = !1;
	constructor(e) {
		this.outputShape = [...e.slice(0, -1), e[e.length - 1] * 2], this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			4,
			1,
			1
		]);
	}
	useScaling() {
		this.shaderKey += "_Scaled", this.uniforms = "scaling : f32,", this.scaling = !0;
	}
	getUserCode() {
		return `
                ${M("index")} {
                    let outIndex = index;
                    if (outIndex < uniforms.size) {
                        let xvec2 = x[index];
                        let v1 = vec4<f32>(
                            unpack2x16float(u32(xvec2.x)),
                            unpack2x16float(u32(xvec2.y))
                        ) ${this.scaling ? "* uniforms.scaling" : ""};
                        result[outIndex] = v1;
                    }
                }`;
	}
};
l({
	kernelName: "Unpack16",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { x: t } = e.inputs, { scaling: n } = e.attrs, r = e.backend, i = new dt(t.shape), a = n !== 1;
		a && i.useScaling();
		let o = [{
			type: "float32",
			data: [1 / n]
		}];
		return r.runWebGPUProgram(i, [t], "float32", a ? o : void 0);
	}
});
// lib/ops/webgpu/softmax16_program.ts
var en = class {
	variableNames = ["logits"];
	outputShape;
	shaderKey;
	dispatchLayout;
	dispatch;
	workgroupSize;
	constructor(e) {
		this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = [
			this.outputShape[0],
			1,
			1
		], this.workgroupSize = this.outputShape[1] >= 4096 ? [
			256,
			1,
			1
		] : this.outputShape[1] < 64 ? [
			32,
			1,
			1
		] : [
			64,
			1,
			1
		], this.shaderKey = "softmax16";
	}
	getUserCode() {
		return `
        var<workgroup> buf : array<f32, ${this.workgroupSize[0]}>;
        const blockSize = ${this.workgroupSize[0]};
        ${M("index")} {
            let row = index / blockSize;
            let tid = i32(localId.x);
            let cols = uniforms.outShape[1];
            let rowIdx = row * cols;

            var threadMax = -3.402823e+38f;
            for (var col = tid; col < cols; col += blockSize) {
                let value = unpack2x16float(u32(logits[rowIdx + col]));
                threadMax = max(threadMax, max(value.x, value.y));
            }
            buf[tid] = threadMax;
            workgroupBarrier();

            for (var currSize = blockSize >> 1;  currSize > 0; currSize = currSize >> 1) {
                if (tid < currSize) {
                    buf[tid] = max(buf[tid], buf[tid + currSize]);
                }
                workgroupBarrier();
            }

            let rowMaxShared: f32 = buf[0];
            workgroupBarrier();

            var threadSum = 0.0f;
            for (var col = tid; col < cols; col += blockSize) {
                let value = unpack2x16float(u32(logits[rowIdx + col]));
                let subExp = exp(value.x - rowMaxShared);
                threadSum += subExp;
                let subExpY = exp(value.y - rowMaxShared);
                threadSum += subExpY;
            }
            buf[tid] = threadSum;
            workgroupBarrier();

            for (var currSize = blockSize >> 1;  currSize > 0; currSize = currSize >> 1) {
                if (tid < currSize) {
                    buf[tid] = buf[tid] + buf[tid + currSize];
                }
                workgroupBarrier();
            }

            let rowSumShared: f32 = buf[0];

            for (var col = tid; col < cols; col += blockSize) {
                let value = unpack2x16float(u32(logits[rowIdx + col]));
                let value1: f32 = exp(value.x - rowMaxShared) / rowSumShared;
                let value2: f32 = exp(value.y - rowMaxShared) / rowSumShared;
                result[rowIdx + col] = i32(pack2x16float(vec2<f32>(value1, value2)));
            }
        }
      `;
	}
}, tn = class {
	variableNames = ["logits"];
	outputShape;
	shaderKey;
	dispatchLayout;
	dispatch;
	workgroupSize;
	minSubgroupSize;
	maxSubgroupSize;
	subgroups = !0;
	subgroupBuiltins = !1;
	constructor(e, t, n) {
		this.minSubgroupSize = t, this.maxSubgroupSize = n, this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = [
			this.outputShape[0],
			1,
			1
		], this.workgroupSize = [
			Math.min(64, n),
			1,
			1
		], t !== n && (this.subgroupBuiltins = !0, this.workgroupSize = [
			64,
			1,
			1
		]), this.shaderKey = "softmax16subgroup";
	}
	getUserCode() {
		let e = this.maxSubgroupSize !== this.minSubgroupSize;
		return `
        ${e ? `var<workgroup> bestValues : array<f32, ${this.workgroupSize[0]}>;` : ""}
        const blockSize = ${this.workgroupSize[0]};
        ${M("index")} {
            let row = index / blockSize;
            let tid = i32(localId.x);
            let cols = uniforms.outShape[1];
            let rowIdx = row * cols;

            var threadMax = -3.402823e+38f;
            for (var col = tid; col < cols; col += blockSize) {
                let value = unpack2x16float(u32(logits[rowIdx + col]));
                threadMax = max(threadMax, max(value.x, value.y));
            }

            threadMax = subgroupMax(threadMax);
            ${e ? "\n                let lane = localId.x % subgroupSize;\n                if (lane == 0) {\n                    bestValues[localId.x / subgroupSize] = threadMax;\n                }\n                workgroupBarrier();\n                let numSubgroups = blockSize / subgroupSize;\n                threadMax = select(-3.402823e+38f, bestValues[lane], lane < numSubgroups);\n                threadMax = subgroupMax(threadMax);\n                workgroupBarrier();    \n            " : ""}

            var threadSum = 0.0f;
            for (var col = tid; col < cols; col += blockSize) {
                let value = unpack2x16float(u32(logits[rowIdx + col]));
                let subExp = exp(value - threadMax);
                threadSum += subExp.x + subExp.y;
            }

            threadSum = subgroupAdd(threadSum);
            ${e ? "\n                if (lane == 0) {\n                    bestValues[localId.x / subgroupSize] = threadSum;\n                }\n                workgroupBarrier();\n                threadSum = select(0.0f, bestValues[lane], lane < numSubgroups);\n                threadSum = subgroupAdd(threadSum);    \n            " : ""}

            for (var col = tid; col < cols; col += ${e ? "i32(subgroupSize)" : "blockSize"}) {
                let value = unpack2x16float(u32(logits[rowIdx + col]));
                let valuePair: vec2<f32> = exp(value - threadMax) / threadSum;
                result[rowIdx + col] = i32(pack2x16float(valuePair));
            }
        }
      `;
	}
};
l({
	kernelName: "Softmax16",
	backendName: "webgpu",
	kernelFunc: 
	// lib/ops/webgpu/softmax16.ts
	function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { logits: i } = t, { dim: a } = r, s = n.subgroupMinSize, c = n.subgroupMaxSize, l = q(n).subgroupsSupported, d = b(i, [u(i.shape) / i.shape[a], i.shape[a]]), f = l ? new tn(d.shape, s, c) : new en(d.shape), p = n.runWebGPUProgram(f, [d], "packedF16");
		d.dispose();
		let m = o().makeTensorFromTensorInfo(p), h = C(m, i.shape);
		return m.dispose(), h;
	}
});
// lib/ops/webgpu/matMul16_program.ts
var nn = class {
	variableNames = ["A", "B"];
	outputShape;
	shaderKey = "MatMul16TB";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		8,
		8,
		1
	];
	dimInner;
	transposeA = !1;
	transposeB = !0;
	broadcastBatch = !0;
	tileInner = 32;
	uniforms;
	scale = !1;
	scaleA = !1;
	scaleB = !1;
	activation;
	causalMask = !1;
	hasMask = !1;
	outputComponent;
	variableComponents;
	outputIndexSnippet;
	outputStrideSnippet;
	constructor(e, t, n, r, i, a = !1, o = !1, s = !1) {
		if (this.hasMask = s, this.transposeA = a, this.transposeB = o, this.variableComponents = [2, 2], this.outputComponent = 2, this.shaderKey = `MatMul16TB_${t}_${n}_${r}_${i}_${a ? "TA" : ""}${o ? "TB" : ""}${s ? "HM" : ""}`, a) {
			if (this.outputShape = [
				e,
				r,
				i / 2
			], this.dimInner = t, t !== n) throw Error("Inner dimensions of A and B must match for MatMul16 transposeA");
		} else if (o) {
			if (this.outputShape = [
				e,
				t,
				n / 2
			], this.dimInner = i, i !== r) throw Error("Inner dimensions of A and B must match for MatMul16 transposeB");
		} else if (this.outputShape = [
			e,
			t,
			i / 2
		], this.dimInner = r, r !== n) throw Error("Inner dimensions of A and B must match for MatMul16");
		if (this.dimInner % this.tileInner !== 0) throw Error(`Inner dimension ${this.dimInner} must be multiple of ${this.tileInner}`);
		if (this.dispatchLayout = {
			x: [2],
			y: [1],
			z: [0]
		}, this.dispatch = [
			Math.ceil(this.outputShape[2] / (this.workgroupSize[0] * 2)),
			Math.ceil(this.outputShape[1] / (this.workgroupSize[1] * 4)),
			this.outputShape[0]
		], i % 32 != 0 || r % 32 != 0) throw Error("Head size must be even for MatMul16 transposeB");
		if (t % 32 != 0 || n % 32 != 0) throw Error("Sequence length must be multiple of 32 for MatMul16 transposeB");
		this.outputIndexSnippet = "var idx0 = getOutputIndexFromCoords(vec3<i32>(batch, gRow, gColPacked));", this.outputStrideSnippet = "idx0 = idx0 + uniforms.outShapeStrides[1];  // Next row", this.hasMask && (this.variableComponents.push(1), this.variableNames.push("mask"));
	}
	addUniform(e) {
		this.uniforms ? this.uniforms += `, ${e}` : this.uniforms = e;
	}
	setOutputShape(e, t) {
		let n = u(e), r = u(this.outputShape);
		if (n !== r) throw Error(`New shape size ${n} must match current size ${r}`);
		function i(e, t) {
			return [`${e} / ${t}`, `${e} % ${t}`];
		}
		let a = this.outputShape, o = [], s;
		if (e.length === a.length + 1) {
			if (e[0] * e[1] === a[0]) o = [
				...i("batch", e[1]),
				"gRow",
				"gColPacked"
			], this.shaderKey += `_batchSplit_${e[1]}`;
			else if (e[e.length - 2] * e[e.length - 1] === a[a.length - 1]) o = [
				"batch",
				"gRow",
				...i("gColPacked", e[e.length - 1])
			], this.shaderKey += `_colSplit_${e[e.length - 1]}`;
			else throw Error("Unsupported output shape split");
		} else if (e.length === a.length) o = [
			"batch",
			"gRow",
			"gColPacked"
		];
		else if (e.length === 2 && a[0] === 1) o = ["gRow", "gColPacked"], this.shaderKey += "_batchRemoved";
		else throw Error(`Unsupported output shape rank change: ${a.length} -> ${e.length}}`);
		if (t) {
			if (t.length !== e.length) throw Error("Permutation length must match output rank");
			s = t.map((e) => o[e]), this.shaderKey += `_perm_${t.join("")}`;
		} else s = o;
		let c = s.findIndex((e) => e === "gRow"), l = `vec${e.length}<i32>(${s.join(", ")})`;
		this.outputIndexSnippet = `var idx0: i32 = getOutputIndexFromCoords(${l});`, this.outputStrideSnippet = `idx0 = idx0 + uniforms.outShapeStrides${c === 0 ? "" : `[${c}]`}; `, this.outputShape = t ? t.map((t) => e[t]) : e;
	}
	useScale() {
		this.addUniform("scale: f32"), this.scale = !0, this.shaderKey += "_scaled";
	}
	useScaleA() {
		this.addUniform("scaleA: f32"), this.scaleA = !0, this.shaderKey += "_scaledA";
	}
	useScaleB() {
		this.addUniform("scaleB: f32"), this.scaleB = !0, this.shaderKey += "_scaledB";
	}
	useActivation(e) {
		this.activation = e, this.shaderKey += `_${e}`;
	}
	useCausalMask() {
		this.causalMask = !0, this.addUniform("pastLen: i32, causalPeriod: i32"), this.shaderKey += "_causalMask";
	}
	activationSnippet() {
		return this.activation === "gelu" ? "\n                // TODO: revisit after https://github.com/gpuweb/gpuweb/issues/4458 is resolved\n                fn tanhComplete(x: vec4<f32>) -> vec4<f32> {\n                    return vec4<f32>(\n                        select(tanh(x.x), sign(x.x), abs(x.x) > 15.0f),\n                        select(tanh(x.y), sign(x.y), abs(x.y) > 15.0f),\n                        select(tanh(x.z), sign(x.z), abs(x.z) > 15.0f),\n                        select(tanh(x.w), sign(x.w), abs(x.w) > 15.0f),\n                    );\n                }\n                fn activation(x : vec4<f32>) -> vec4<f32> {\n                    let x3 = x * x * x;\n                    var inner = fma(vec4<f32>(0.044715f), x3, x);\n                    inner = 0.7978845608028654f * inner;\n                    inner = tanhComplete(inner);\n                    inner = 0.5f * (1.0f + inner);\n                    return x * inner;\n                }\n                " : this.activation === "relu2" ? "\n                fn activation(x : vec4<f32>) -> vec4<f32> {\n                    let y = max(x, vec4<f32>(0.0));\n                    return y * y;\n                }\n                " : this.activation === "relu" ? "\n                fn activation(x : vec4<f32>) -> vec4<f32> {\n                    return max(x, vec4<f32>(0.0));\n                }\n                " : this.activation === "silu" ? "\n                fn activation(x : vec4<f32>) -> vec4<f32> {\n                    return x * (1.0 / (1.0 + exp(-x)));\n                }\n                " : "";
	}
	readASnippet() {
		let e = `
            var col = i32(localId.x);
            var row = i32(localId.y) * 4;
            var packedA: vec2<i32> = A[offsetA + row * strideA + col];
            var Arow1 = vec4<f32>(
                unpack2x16float(u32(packedA.x)),
                unpack2x16float(u32(packedA.y))
            );
            packedA = A[offsetA + (row + 1) * strideA + col];
            var Arow2 = vec4<f32>(
                unpack2x16float(u32(packedA.x)),
                unpack2x16float(u32(packedA.y))
            );
            packedA = A[offsetA + (row + 2) * strideA + col];
            var Arow3 = vec4<f32>(
                unpack2x16float(u32(packedA.x)),
                unpack2x16float(u32(packedA.y))
            );
            packedA = A[offsetA + (row + 3) * strideA + col];
            var Arow4 = vec4<f32>(
                unpack2x16float(u32(packedA.x)),
                unpack2x16float(u32(packedA.y))
            );
            
            ${this.scaleA ? "Arow1 = Arow1 * uniforms.scaleA;" : ""}
            ${this.scaleA ? "Arow2 = Arow2 * uniforms.scaleA;" : ""}
            ${this.scaleA ? "Arow3 = Arow3 * uniforms.scaleA;" : ""}
            ${this.scaleA ? "Arow4 = Arow4 * uniforms.scaleA;" : ""}
        `;
		return this.transposeA ? `{
                ${e}
                mm_Asub[row][col] = Arow1;
                mm_Asub[row + 1][col] = Arow2;
                mm_Asub[row + 2][col] = Arow3;
                mm_Asub[row + 3][col] = Arow4;
        }` : `{
                ${e}
                
                col = i32(localId.x) * 4;
                row = i32(localId.y);
                
                mm_Asub[col][row] = vec4<f32>(Arow1.x, Arow2.x, Arow3.x, Arow4.x);
                mm_Asub[col + 1][row] = vec4<f32>(Arow1.y, Arow2.y, Arow3.y, Arow4.y);
                mm_Asub[col + 2][row] = vec4<f32>(Arow1.z, Arow2.z, Arow3.z, Arow4.z);
                mm_Asub[col + 3][row] = vec4<f32>(Arow1.w, Arow2.w, Arow3.w, Arow4.w);
        }`;
	}
	readBSnippet() {
		let e = `
            var col = i32(localId.x);
            var row = i32(localId.y) * 4;
            var packedB: vec2<i32> = B[offsetB + row * strideB + col];
            var Brow1 = vec4<f32>(
                unpack2x16float(u32(packedB.x)),
                unpack2x16float(u32(packedB.y))
            );
            packedB = B[offsetB + (row + 1) * strideB + col];
            var Brow2 = vec4<f32>(
                unpack2x16float(u32(packedB.x)),
                unpack2x16float(u32(packedB.y))
            );
            packedB = B[offsetB + (row + 2) * strideB + col];
            var Brow3 = vec4<f32>(
                unpack2x16float(u32(packedB.x)),
                unpack2x16float(u32(packedB.y))
            );
            packedB = B[offsetB + (row + 3) * strideB + col];
            var Brow4 = vec4<f32>(
                unpack2x16float(u32(packedB.x)),
                unpack2x16float(u32(packedB.y))
            );
            
            ${this.scaleB ? "Brow1 = Brow1 * uniforms.scaleB;" : ""}
            ${this.scaleB ? "Brow2 = Brow2 * uniforms.scaleB;" : ""}
            ${this.scaleB ? "Brow3 = Brow3 * uniforms.scaleB;" : ""}
            ${this.scaleB ? "Brow4 = Brow4 * uniforms.scaleB;" : ""}
        `;
		return this.transposeB ? `{
                ${e}
                
                col = i32(localId.x) * 4;
                row = i32(localId.y);
                
                mm_Bsub[col][row] = vec4<f32>(Brow1.x, Brow2.x, Brow3.x, Brow4.x);
                mm_Bsub[col + 1][row] = vec4<f32>(Brow1.y, Brow2.y, Brow3.y, Brow4.y);
                mm_Bsub[col + 2][row] = vec4<f32>(Brow1.z, Brow2.z, Brow3.z, Brow4.z);
                mm_Bsub[col + 3][row] = vec4<f32>(Brow1.w, Brow2.w, Brow3.w, Brow4.w);
            }` : `{
                ${e}
                mm_Bsub[row][col] = Brow1;
                mm_Bsub[row + 1][col] = Brow2;
                mm_Bsub[row + 2][col] = Brow3;
                mm_Bsub[row + 3][col] = Brow4;
            }`;
	}
	baseIndexSnippets() {
		let e, t;
		return e = this.transposeB ? "let baseB = getIndexFromCoords3D(vec3<i32>(batchB, globalColStart, 0), vec3<i32>(uniforms.bShape.x, uniforms.bShape.y, strideB));" : "let baseB = getIndexFromCoords3D(vec3<i32>(batchB, 0, globalColStart / 4), vec3<i32>(uniforms.bShape.x, uniforms.bShape.y, strideB));", t = this.transposeA ? "let baseA = getIndexFromCoords3D(vec3<i32>(batchA, 0, globalRowStart / 4), vec3<i32>(uniforms.aShape.x, uniforms.aShape.y, strideA));" : "let baseA = getIndexFromCoords3D(vec3<i32>(batchA, globalRowStart, 0), vec3<i32>(uniforms.aShape.x, uniforms.aShape.y, strideA));", `
            
            let strideA = uniforms.aShape.z / 2;
            let strideB = uniforms.bShape.z / 2;
        
            ${t}
            ${e}
        `;
	}
	offsetSnippets() {
		let e, t;
		return e = this.transposeA ? "let offsetA = baseA + kStart * strideA;" : "let offsetA = baseA + kStart / 4;", t = this.transposeB ? "let offsetB = baseB + kStart / 4;" : "let offsetB = baseB + kStart * strideB;", `
            ${e}
            ${t}
        `;
	}
	getUserCode() {
		let e = this.transposeA, t = this.tileInner, n = this.workgroupSize[1] * 4, r = this.workgroupSize[0] * 4, i = e ? n : t, a = e ? t : n, o = this.dimInner, s = Math.ceil(o / t);
		return `
            var<workgroup> mm_Asub : array<array<vec4<f32>, ${i / 4 + +!this.transposeA}>, ${a}>;
            var<workgroup> mm_Bsub : array<array<vec4<f32>, ${r / 4 + +!!this.transposeB}>, ${t}>;

            ${this.activation ? this.activationSnippet() : ""}

            ${M()} {
                let batch = i32(globalId.z);
                let batchA = ${this.broadcastBatch ? "batch % uniforms.aShape[0]" : "batch"};
                let batchB = ${this.broadcastBatch ? "batch % uniforms.bShape[0]" : "batch"};
                var kStart = 0;
                let localRow = i32(localId.y);
                let localCol = i32(localId.x);
                let globalRowStart = i32(workgroupId.y) * ${n};
                let globalColStart = i32(workgroupId.x) * ${r};

                // 4 rows x 4 cols accumulator
                // acc[i] holds row i (4 cols)
                var acc = array<vec4<f32>, 4>(
                    vec4<f32>(0.0), vec4<f32>(0.0), vec4<f32>(0.0), vec4<f32>(0.0)
                );

                ${this.baseIndexSnippets()}

                for (var t = 0; t < ${s}; t++) {
                    ${this.offsetSnippets()}

                    ${this.readASnippet()}
                    ${this.readBSnippet()}

                    kStart = kStart + ${t};
                    workgroupBarrier();

                    for (var k = 0; k < ${t}; k++) {
                        // Load 4 columns of B as a vec4
                        let bVec = mm_Bsub[k][localCol];
                        let aVec = mm_Asub[k][localRow];

                        // Compute 4 rows
                        for (var r = 0; r < 4; r = r + 1) {
                            acc[r] = fma(vec4<f32>(aVec[r]), bVec, acc[r]);
                        }
                    }
                    workgroupBarrier();
                }

                // Write out 4 rows x 2 packed cols (4 unpacked cols)
                let gRow = globalRowStart + localRow * 4;
                let gColPacked = i32(workgroupId.x) * ${this.workgroupSize[0] * 2} + localCol * 2;
                
                ${this.outputIndexSnippet}
                for (var i = 0; i < 4; i = i + 1) {
                    ${this.causalMask ? `
                    // Causal Masking: mask if col > row + pastLen
                    // Rows wrap every causalPeriod so folded GQA query heads share the same mask
                    let r = (gRow + i) % uniforms.causalPeriod;
                    let cBase = gColPacked * 2;
                    let cVec = vec4<i32>(cBase, cBase + 1, cBase + 2, cBase + 3);
                    let positionMask = cVec > vec4<i32>(r + uniforms.pastLen);
                    ${this.hasMask ? "\n                    let additionalMask = vec4<bool>(\n                        positionMask.x || mask[cVec.x] == 1,\n                        positionMask.y || mask[cVec.y] == 1,\n                        positionMask.z || mask[cVec.z] == 1,\n                        positionMask.w || mask[cVec.w] == 1\n                    );\n                    acc[i] = select(acc[i], vec4<f32>(-uniforms.INFINITY), additionalMask);\n                    " : "\n                    acc[i] = select(acc[i], vec4<f32>(-uniforms.INFINITY), positionMask);\n                    "}
                    ` : ""}

                    ${this.activation ? "acc[i] = activation(acc[i]);" : ""}
                    ${this.scale ? "acc[i] = acc[i] * uniforms.scale;" : ""}
                    result[idx0 / 2] = vec2<i32>(
                        i32(pack2x16float(acc[i].xy)),
                        i32(pack2x16float(acc[i].zw))
                    );

                    ${this.outputStrideSnippet}
                }
            }
        `;
	}
};
l({
	kernelName: "MatMul16",
	backendName: "webgpu",
	kernelFunc: 
	// lib/ops/webgpu/matMul16.ts
	function(e) {
		let { A: t, B: a, mask: o } = e.inputs, { transposeA: s, transposeB: l, scale: d, activation: f, scaleA: p, scaleB: h, forceOutputShape: g, perm: _, causalMask: v, pastLen: y, causalPeriod: ee } = e.attrs, w = e.backend, T = !E(t), D = !E(a);
		if (T && D) {
			let e = p === void 0 ? t : r(t, i(p)), o = h === void 0 ? a : r(a, i(h)), c;
			if (v) throw Error("Causal mask is not supported for unpacked MatMul16.");
			if (f === "gelu") c = te(e, o);
			else if (f === "relu2") {
				let t = S(e, o, s, l), r = m(t);
				t.dispose(), c = n(r), r.dispose();
			} else if (f === "relu") {
				if (c = m(S(e, o, s, l)), d !== void 0) {
					let e = r(c, i(d));
					c.dispose(), c = e;
				}
			} else if (f === "silu") {
				if (c = ne(S(e, o, s, l)), d !== void 0) {
					let e = r(c, i(d));
					c.dispose(), c = e;
				}
			} else c = d === void 0 ? S(e, o, s, l) : re(e, o, i(d), s, l);
			if (_) {
				if (g) {
					let e = b(c, g);
					c.dispose();
					let t = x(e, _);
					return e.dispose(), t;
				}
				{
					let e = x(c, _);
					return c.dispose(), e;
				}
			}
			if (g) {
				let e = b(c, g);
				return c.dispose(), e;
			}
			return c;
		}
		if (T && !D) throw Error("When using mixed precision, A must be packed if B is packed.");
		if (!T && D) throw Error("When using mixed precision, B must be packed if A is packed.");
		let O = t.shape.length, k = a.shape.length, A = t.shape.slice(0, -2), j = a.shape.slice(0, -2), M = u(A), N = u(j), P = c(t.shape.slice(0, -2), a.shape.slice(0, -2)), F = Math.max(M, N), I = t.shape[O - 2], L = a.shape[k - 2], R = t.shape[O - 1] * 2, ie = a.shape[k - 1] * 2, z = C(t, [
			M,
			t.shape[O - 2],
			t.shape[O - 1]
		]), B = C(a, [
			N,
			a.shape[k - 2],
			a.shape[k - 1]
		]), V = new nn(F, I, L, R, ie, s, l, !!o), H = [];
		d !== void 0 && (V.useScale(), H.push({
			type: "float32",
			data: [d]
		})), p !== void 0 && (V.useScaleA(), H.push({
			type: "float32",
			data: [p]
		})), h !== void 0 && (V.useScaleB(), H.push({
			type: "float32",
			data: [h]
		})), f !== void 0 && V.useActivation(f), v && (V.useCausalMask(), H.push({
			type: "int32",
			data: [y || 0]
		}), H.push({
			type: "int32",
			data: [ee || V.outputShape[1]]
		}));
		let U = V.outputShape.length;
		g && (e.attrs.originalShape = V.outputShape);
		let W = g ?? P.concat([V.outputShape[U - 2], V.outputShape[U - 1]]);
		V.setOutputShape(W, _);
		let G = w.runWebGPUProgram(V, o ? [
			z,
			B,
			o
		] : [z, B], "packedF16", H.length > 0 ? H : void 0);
		return z.dispose(), B.dispose(), G;
	}
});
// lib/ops/webgpu/transpose16_shared_program.ts
var rn = class {
	variableNames = ["A"];
	outputShape;
	shaderKey;
	dispatchLayout;
	dispatch;
	workgroupSize = [
		8,
		8,
		1
	];
	constructor(e, t) {
		let n = e.length, r = Array(n), i = e.slice();
		i[i.length - 1] *= 2;
		for (let e = 0; e < r.length; e++) r[e] = i[t[e]];
		r[r.length - 1] /= 2, this.outputShape = r, this.dispatchLayout = n === 2 ? {
			x: [0],
			y: [1]
		} : {
			x: [1],
			y: [2],
			z: [0]
		}, this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			2,
			1,
			1
		]), this.shaderKey = `transposeShared16_${n}`;
	}
	getUserCode() {
		let e = this.outputShape.length;
		t(this.workgroupSize[0] === this.workgroupSize[1], () => `Must be a square tile, current tile shape is ${this.workgroupSize[0]} x ${this.workgroupSize[1]}`);
		let n = this.workgroupSize[0] * 2;
		return `
      var<workgroup> tile : array<array<f32, ${n + 1}>, ${n}>;
      ${M()} {
        var x = i32(workgroupId.x) * ${n / 2} + i32(localId.x);
        var y = i32(workgroupId.y) * ${n} + i32(localId.y);
        let batch = ${e === 3 ? "i32(workgroupId.z)" : "0"};
        let batchOffsetA = ${e === 3 ? "batch * uniforms.aShapeStrides[0]" : "0"};
        let batchOffsetOut = ${e === 3 ? "batch * uniforms.outShapeStrides[0]" : "0"};

        let inputWidth = uniforms.outShape[${e === 3 ? "1" : "0"}] / 2; // Output height
        let inputHeight = uniforms.outShape[${e === 3 ? "2" : "1"}] * 2; // Output width
        if (x < inputWidth && y < inputHeight) {
            let unpackedA = unpack2x16float(u32(A[batchOffsetA + y * inputWidth + x]));
            tile[localId.y][localId.x * 2] = unpackedA.x;
            tile[localId.y][localId.x * 2 + 1] = unpackedA.y;
        }
        // Second load to cover the tile
        y = y + ${this.workgroupSize[0]};
        if (x < inputWidth && y < inputHeight) {
            let unpackedA = unpack2x16float(u32(A[batchOffsetA + y * inputWidth + x]));
            tile[localId.y + ${this.workgroupSize[0]}][localId.x * 2] = unpackedA.x;
            tile[localId.y + ${this.workgroupSize[0]}][localId.x * 2 + 1] = unpackedA.y;
        }
        workgroupBarrier();

        let outputWidth = uniforms.outShape[${e === 3 ? "2" : "1"}]; // Output width
        let outputHeight = uniforms.outShape[${e === 3 ? "1" : "0"}] * 2; // Output height
        x = i32(workgroupId.y) * ${n / 2} + i32(localId.x);
        y = i32(workgroupId.x) * ${n} + i32(localId.y);
        if (x < outputWidth && y < outputHeight) {
          result[batchOffsetOut + y * outputWidth + x] = i32(pack2x16float(vec2<f32>(tile[localId.x * 2][localId.y], tile[localId.x * 2 + 1][localId.y])));
        }
        // Second store to cover the tile
        y = y + ${this.workgroupSize[0]};
        if (x < outputWidth && y < outputHeight) {
          result[batchOffsetOut + y * outputWidth + x] = i32(pack2x16float(vec2<f32>(tile[localId.x * 2][localId.y + ${this.workgroupSize[0]}], tile[localId.x * 2 + 1][localId.y + ${this.workgroupSize[0]}])));
        }
      }
    `;
	}
};
// lib/ops/webgpu/transpose16_program.ts
function an(e) {
	let t = e.length;
	if (t > 6) throw Error(`Transpose for rank ${t} is not yet supported`);
	let n = Array(t);
	for (let t = 0; t < e.length; t++) n[e[t]] = `coords.${P(t)}`;
	return n.join();
}
var on = class {
	variableNames = ["A"];
	shaderKey;
	outputShape;
	dispatchLayout;
	dispatch;
	workPerThread = 1;
	workgroupSize = [
		64,
		1,
		1
	];
	newDim;
	size = !0;
	constructor(e, t) {
		let n = Array(e.length);
		for (let r = 0; r < n.length; r++) n[r] = e[t[r]];
		this.outputShape = n, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]), this.newDim = t, this.shaderKey = `transpose16_${t}`;
	}
	getUserCode() {
		let e = j(this.outputShape.length), t = an(this.newDim);
		return `
      ${M("index")} {
        for(var i = 0; i < ${this.workPerThread}; i = i + 1) {
          let flatIndex = index * ${this.workPerThread} + i;
          if(flatIndex < uniforms.size) {
            let coords = getCoordsFromIndex(flatIndex);
            result[flatIndex] = A[getIndexFromCoords${this.outputShape.length}D(
              ${e}(${t}), uniforms.aShape)];
          }
        }
      }
    `;
	}
};
l({
	kernelName: "Transpose16",
	backendName: "webgpu",
	kernelFunc: 
	// lib/ops/webgpu/transpose16.ts
	function(e) {
		let { inputs: t, attrs: n } = e, { x: r } = t, { perm: i } = n, a = e.backend, s = E(r);
		if (s && i[i.length - 1] !== r.shape.length - 1) {
			let e = r.shape.length, t = e === 4 ? i.map((e) => e - 1).filter((e) => e >= 0) : i, n = e === 4 ? C(r, [
				r.shape[0] * r.shape[1],
				r.shape[2],
				r.shape[3]
			]) : r, s = new rn(n.shape, t), c = a.runWebGPUProgram(s, [n], "packedF16");
			if (e === 4) {
				n.dispose();
				let e = o().makeTensorFromTensorInfo(c), t = C(e, [
					r.shape[0],
					r.shape[1],
					c.shape[1],
					c.shape[2]
				]);
				return e.dispose(), t;
			}
			return c;
		}
		if (s) {
			let e = new on(r.shape, i);
			return a.runWebGPUProgram(e, [r], "packedF16");
		}
		return x(r, i);
	}
});
// lib/ops/webgpu/sum16.ts
var sn = class extends G {
	shaderKey = "sum16";
	constructor(e, t, n) {
		super(e, t, {
			reductionOp: "sum",
			elementwise: !1
		}, n), n && (this.shaderKey += "_packed");
	}
};
l({
	kernelName: "Sum16",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { x: t } = e.inputs, { axis: n, keepDims: r } = e.attrs, i = e.backend, a = [], o = q(i), c = E(t);
		if (!c) return h(t, n, r);
		let l = s(n ?? -1, t.shape), u = g(l, t.shape.length), d = t;
		u != null && (d = w(t, u), a.push(d));
		let f = K(new sn(o, W([d], -1), c), [d], i);
		return a.forEach((e) => e.dispose()), f;
	}
});
// lib/ops/webgpu/slice16.ts
function cn(e) {
	switch (e) {
		case 1: return "1D";
		case 2: return "2D";
		case 3: return "3D";
		case 4: return "4D";
	}
	return "";
}
var ln = class {
	variableNames = ["source"];
	uniforms;
	outputShape;
	shaderKey;
	rank;
	dispatchLayout;
	dispatch;
	workPerThread = 1;
	workgroupSize = [
		64,
		1,
		1
	];
	start;
	size = !0;
	constructor(e, t) {
		this.outputShape = t, this.rank = t.length, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]), this.start = e, this.uniforms = `start : ${j(e.length)}, `, this.shaderKey = "slice";
	}
	getUserCode() {
		let e = j(this.rank), t;
		return t = this.start.length === 1 ? this.outputShape.map(() => "sourceLoc = uniforms.start + coords;") : this.outputShape.map((e, t) => `sourceLoc.${un[t]} = uniforms.start.${P(t)} + coords.${un[t]};`), `
      ${M("index")} {
        if (index < uniforms.size) {
          var sourceLoc : ${e};
          let coords = getCoordsFromIndex(index);
          ${t.join("\n")}
          result[index] = source[getIndexFromCoords${cn(this.rank)}(sourceLoc, uniforms.sourceShape)];
        }
      }
    `;
	}
}, un = [
	"x",
	"y",
	"z",
	"w",
	"u",
	"v"
];
l({
	kernelName: "Slice16",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { x: i } = t, { begin: a, size: o } = r, [s, c] = p(i, a, o);
		if (v(i, s, c), u(c) === 0) return n.makeTensorInfo(c, i.dtype, []);
		let l = new ln(s, c), d = [{
			type: "int32",
			data: s
		}];
		return n.runWebGPUProgram(l, [i], i.dtype, d);
	}
});
// lib/ops/webgpu/utils/binary_op.ts
var Q = class {
	dispatch;
	dispatchLayout;
	outputComponent;
	op;
	outputShape;
	shaderKey;
	size = !0;
	variableNames = ["A", "B"];
	workgroupSize;
	variableComponents;
	constructor(e, t, n) {
		this.outputShape = c(t, n), this.dispatchLayout = A(this.outputShape), this.op = e;
		let r = t.length > 0 && t[t.length - 1] % 4 == 0, i = n.length > 0 && n[n.length - 1] % 4 == 0;
		if (r && i) this.outputComponent = 4, this.variableComponents = [4, 4];
		else if (r && (a(n) || n[n.length - 1] === 1) || i && (a(t) || t[t.length - 1] === 1)) throw Error("Cannot broadcast 16-bit float binary ops with mixed vector sizes");
		else throw Error("16-bit float binary ops require inner dimension to be multiple of 4");
		this.shaderKey = `binary_${e}_${this.variableComponents}`, this.workgroupSize = [
			128,
			1,
			1
		], this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.outputComponent,
			1,
			1
		]);
	}
	getUserCode() {
		let e = this.outputComponent === 4 ? "vec4<f32>" : "f32";
		return `
       
    fn binaryOperation(a : ${e}, b : ${e}) -> ${e} {
      ${I(this.op, this.outputComponent === 4)}
    };
    
       ${M("index")} {
         if (index < uniforms.size) {
            let a = A[index];
            let b = B[index];

            let v4a1 = vec4<f32>(
                unpack2x16float(u32(a.x)),
                unpack2x16float(u32(a.y))
            );
            let v4a2 = vec4<f32>(
                unpack2x16float(u32(a.z)),
                unpack2x16float(u32(a.w))
            );
            let v4b1 = vec4<f32>(
                unpack2x16float(u32(b.x)),
                unpack2x16float(u32(b.y))
            );
            let v4b2 = vec4<f32>(
                unpack2x16float(u32(b.z)),
                unpack2x16float(u32(b.w))
            );

            let v4res1 = binaryOperation(v4a1, v4b1);
            let v4res2 = binaryOperation(v4a2, v4b2);

            let res = vec4<i32>(
                i32(pack2x16float(v4res1.xy)),
                i32(pack2x16float(v4res1.zw)),
                i32(pack2x16float(v4res2.xy)),
                i32(pack2x16float(v4res2.zw))
            );

            result[index] = res;
         }
       }
       `;
	}
}, dn = class {
	dispatch;
	dispatchLayout;
	outputComponent;
	op;
	outputShape;
	shaderKey;
	size = !0;
	variableNames = ["A", "B"];
	workgroupSize;
	variableComponents;
	constructor(e, t) {
		if (this.outputShape = t, this.dispatchLayout = A(this.outputShape), this.op = e, t.length > 0 && t[t.length - 1] % 4 == 0) this.outputComponent = 4, this.variableComponents = [4, 1];
		else throw Error("16-bit float binary ops require inner dimension to be multiple of 4");
		this.shaderKey = `binary_scal_${e}_${this.variableComponents}`, this.workgroupSize = [
			128,
			1,
			1
		], this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.outputComponent,
			1,
			1
		]);
	}
	getUserCode() {
		let e = this.outputComponent === 4 ? "vec4<f32>" : "f32";
		return `
       
    fn binaryOperation(a : ${e}, b : ${e}) -> ${e} {
      ${I(this.op, this.outputComponent === 4)}
    };
    
       ${M("index")} {
         if (index < uniforms.size) {
            let a = A[index];
            let b = B[0];

            let v4a1 = vec4<f32>(
                unpack2x16float(u32(a.x)),
                unpack2x16float(u32(a.y))
            );
            let v4a2 = vec4<f32>(
                unpack2x16float(u32(a.z)),
                unpack2x16float(u32(a.w))
            );

            let v4res1 = binaryOperation(v4a1, vec4<f32>(b));
            let v4res2 = binaryOperation(v4a2, vec4<f32>(b));

            let res = vec4<i32>(
                i32(pack2x16float(v4res1.xy)),
                i32(pack2x16float(v4res1.zw)),
                i32(pack2x16float(v4res2.xy)),
                i32(pack2x16float(v4res2.zw))
            );

            result[index] = res;
         }
       }
       `;
	}
};
l({
	kernelName: "Add16",
	backendName: "webgpu",
	kernelFunc: 
	// lib/ops/webgpu/add16.ts
	function(e) {
		let { a: t, b: n } = e.inputs, r = e.backend, i = new Q(L.ADD, t.shape, n.shape);
		return r.runWebGPUProgram(i, [t, n], "packedF16");
	}
});
// lib/ops/webgpu/concat16.ts
var er = class {
	outputShape;
	shaderKey;
	dispatchLayout;
	dispatch;
	variableNames;
	uniforms = "";
	workPerThread = 1;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	offsetLength;
	constructor(e) {
		this.outputShape = f(e, 1), this.variableNames = e.map((e, t) => `T${t}`), this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize, [
			this.workPerThread,
			1,
			1
		]), this.offsetLength = e.length - 1;
		for (let e = 0; e < this.offsetLength; e++) this.uniforms += `offset${e} : i32,`;
		this.shaderKey = "concat16";
	}
	getUserCode() {
		let e = [];
		if (this.offsetLength > 0) {
			e.push("if (yC < uniforms.offset0){ result[getIndexFromCoords2D(coords, uniforms.outShape)] = T0[getIndexFromCoords2D(vec2<i32>(yR, yC), uniforms.t0Shape)]; }");
			for (let t = 1; t < this.offsetLength; t++) e.push(`else if (yC < uniforms.offset${[t]}){ result[getIndexFromCoords2D(coords, uniforms.outShape)] = T${t}[getIndexFromCoords2D(vec2<i32>(yR, yC - uniforms.offset${t - 1}), uniforms.t${t}Shape)]; }`);
			let t = this.offsetLength, n = this.offsetLength - 1;
			e.push(`else { result[getIndexFromCoords2D(coords, uniforms.outShape)] = T${t}[getIndexFromCoords2D(vec2<i32>(yR, yC - uniforms.offset${n}), uniforms.t${t}Shape)]; }`);
		} else e.push("result[getIndexFromCoords2D(coords, uniforms.outShape)] = T0[getIndexFromCoords2D(vec2<i32>(yR, yC), uniforms.t0Shape)];");
		return `
      ${M("index")} {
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
function $(e, t, n) {
	let r = n.device.limits.maxStorageBuffersPerShaderStage - 1;
	if (e.length > r) {
		let i = [];
		for (let a = 0; a < e.length; a += r) {
			let o = e.slice(a, a + r);
			i.push($(o, t, n));
		}
		let a = $(i, t, n);
		for (let e of i) n.disposeData(e.dataId);
		return a;
	}
	let { tensors2D: i, outShape: a } = function(e, t, n) {
		let r = f(e.map((e) => e.shape), t);
		return {
			tensors2D: e.map((e) => R({
				inputs: { x: e },
				backend: n,
				attrs: { shape: [u(e.shape.slice(0, t)), u(e.shape.slice(t))] }
			})),
			outShape: r
		};
	}(e, t, n), o = i.map((e) => e.shape), s = new er(o), c = [], l = Array(o.length - 1);
	if (l.length > 0) {
		l[0] = o[0][1], c.push({
			type: "int32",
			data: [l[0]]
		});
		for (let e = 1; e < l.length; e++) l[e] = l[e - 1] + o[e][1], c.push({
			type: "int32",
			data: [l[e]]
		});
	}
	let d = n.runWebGPUProgram(s, i, i[0].dtype, c);
	i.forEach((e) => n.disposeData(e.dataId));
	let p = R({
		inputs: { x: d },
		backend: n,
		attrs: { shape: a }
	});
	return n.disposeData(d.dataId), p;
}
l({
	kernelName: "Concat16",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { inputs: t, backend: n, attrs: r } = e, { axis: i } = r, a = s(i, t[0].shape)[0], o = t.map((e) => e.shape);
		d(o, a);
		let c = f(t.map((e) => e.shape), a);
		return u(c) === 0 ? n.makeTensorInfo(c, t[0].dtype, []) : $(t.filter((e) => u(e.shape) > 0), a, n);
	}
}), l({
	kernelName: "Mul16",
	backendName: "webgpu",
	kernelFunc: 
	// lib/ops/webgpu/mul16.ts
	function(e) {
		let { a: t, b: n } = e.inputs, r = e.backend, i = n.shape.length === 0 ? new dn(L.MUL, t.shape) : new Q(L.MUL, t.shape, n.shape);
		return r.runWebGPUProgram(i, [t, n], "packedF16");
	}
}), l({
	kernelName: "Sub16",
	backendName: "webgpu",
	kernelFunc: 
	// lib/ops/webgpu/sub16.ts
	function(e) {
		let { a: t, b: n } = e.inputs, r = e.backend, i = new Q(L.SUB, t.shape, n.shape);
		return r.runWebGPUProgram(i, [t, n], "packedF16");
	}
});
// lib/ops/webgpu/softmax16grad.ts
var tr = class extends G {
	constructor(e, t) {
		super(e, t, {
			reductionOp: "sum",
			elementwise: !0
		}, !0), this.shaderKey = "SoftmaxGrad16", this.variableNames = ["dy", "softmaxOutput"], this.variableComponents = [1, 1];
	}
	getReadSnippet() {
		return "\n            let d: vec2<f32> = unpack2x16float(u32(dy[index]));\n            let l: vec2<f32> = unpack2x16float(u32(softmaxOutput[index]));\n            return d * l;\n        ";
	}
	getWriteSnippet() {
		return "\n            let d: vec2<f32> = unpack2x16float(u32(dy[offset + k]));\n            let l: vec2<f32> = unpack2x16float(u32(softmaxOutput[offset + k]));\n            let outVal = l * (d - bestValue);\n            result[offset + k] = i32(pack2x16float(outVal));\n        ";
	}
};
l({
	kernelName: "Softmax16Grad",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { dy: t, softmaxOutput: n } = e.inputs, r = e.backend, i = q(r), a = E(t), o = E(n);
		if (!(a && o)) throw Error("softmaxGradGPU: dy and softmaxOutput must be packed tensors");
		let s = [t, n];
		return K(new tr(i, W(s, -1)), s, r);
	}
});
// lib/ops/webgpu/norm2.ts
var nr = class extends G {
	shaderKey = "norm2";
	atomic = !0;
	utilityFunctions = "\n        fn atomicAddF32(sum: ptr<storage, atomic<i32>, read_write>, value: f32) -> f32 {\n            var old = atomicLoad(sum);\n            loop {\n                let new_value = value + bitcast<f32>(old);\n                let exchange_result = atomicCompareExchangeWeak(sum, old, bitcast<i32>(new_value));\n                if (exchange_result.exchanged) {\n                    return new_value;\n                }\n                old = exchange_result.old_value;\n            }\n        }\n    ";
	constructor(e, t, n) {
		super(e, t, {
			reductionOp: "sum",
			elementwise: !1,
			forceWorkgroupSize: n
		}, !1), this.uniforms += "lossScaling: f32, index: i32";
	}
	getPreprocessSnippet() {
		return "\n            candidate = candidate * uniforms.lossScaling;\n            candidate = candidate * candidate;\n        ";
	}
	getWriteSnippet() {
		return "\n            if (tid == 0) {\n                atomicAddF32(&result[uniforms.index], bestValue);\n            }\n        ";
	}
};
l({
	kernelName: "Norm2",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { x: t, output: n } = e.inputs, { invLossScaling: r, index: i } = e.attrs, a = e.backend, o = [], s = q(a), c = Math.min(512, a.device.limits.maxComputeWorkgroupSizeX), l = u(t.shape);
		for (; l % (c * 4) != 0 && c > 1;) c /= 2;
		if (c === 1) throw Error(`Cannot find suitable workgroup size for Norm2Program with reduce size ${l}`);
		let d = K(new nr(s, {
			inSize: c * 4,
			outSize: 1,
			batchSize: l / (c * 4),
			windowSize: c
		}, c), [t], a, [{
			type: "float32",
			data: [r]
		}, {
			type: "int32",
			data: [i]
		}], n);
		return o.forEach((e) => e.dispose()), d;
	}
});
// lib/ops/webgpu/clipScale.ts
var rr = class extends G {
	shaderKey = "clipscale";
	constructor(e, t, n) {
		super(e, t, {
			reductionOp: "sum",
			elementwise: !1,
			forceWorkgroupSize: n
		}, !1), this.uniforms += "scaling: f32, clipNorm: f32";
	}
	getReadSnippet() {
		return "\n            return bitcast<f32>(u32(x[index]));\n        ";
	}
	getWriteSnippet() {
		return "\n            if (tid == 0) {\n                let cnorm = uniforms.clipNorm;\n                let gradNorm = sqrt(max(bestValue, 0.0));\n                result[0] = (cnorm / max(cnorm, gradNorm)) * uniforms.scaling;\n                result[1] = gradNorm;\n            }\n        ";
	}
};
l({
	kernelName: "ClipScale",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { x: t } = e.inputs, { invLossScaling: n, clipNorm: r } = e.attrs, i = e.backend, a = [];
		if (t.shape.length !== 1) throw Error(`ClipScaleProgram requires 1D input, but got shape ${t.shape}`);
		let o = q(i), s = 128, c = 1, l = t.shape[0];
		l <= 16 ? s = 16 : l <= 32 ? s = 32 : l <= 64 && (s = 64), l > 128 && (c = Math.ceil(l / 128));
		let u = K(new rr(o, {
			inSize: s * c,
			outSize: 2,
			batchSize: 1,
			windowSize: s
		}, s), [t], i, [{
			type: "float32",
			data: [n]
		}, {
			type: "float32",
			data: [r]
		}]);
		return a.forEach((e) => e.dispose()), u;
	}
});
// lib/ops/webgpu/dropout16.ts
var ir = class {
	variableNames = ["x"];
	outputShape;
	shaderKey = "Dropout16";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	uniforms = "dropout: f32, seed: f32";
	constructor(e) {
		this.shaderKey = "Dropout16", this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		return `

        fn random(coords: vec3<i32>) -> vec2<f32> {
            let x1 = f32(coords.x * 4096 + coords.y * 256 + coords.z * 2 * 16);
            let x2 = f32(coords.x * 4096 + coords.y * 256 + (coords.z * 2 + 1) * 16);
            return vec2<f32>(fract(sin(uniforms.seed + x1) * 43758.5453123), fract(sin(uniforms.seed + x2) * 43758.5453123));
        }

        ${M("index")} {
            if (index < uniforms.size) {
                let coords = getCoordsFromIndex(index);
                let values = unpack2x16float(u32(x[index]));
                let keepProb = 1.0 - uniforms.dropout;
                let rand = random(coords);
                let mask = step(rand, vec2<f32>(keepProb));
                let outVal = values * mask / keepProb;
                result[index] = i32(pack2x16float(outVal));
            }
        }
        `;
	}
};
l({
	kernelName: "Dropout16",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { x: t } = e.inputs, { dropout: n, seed: r } = e.attrs, i = e.backend, a = new ir(t.shape), o = [{
			type: "float32",
			data: [n]
		}, {
			type: "float32",
			data: [r]
		}];
		return i.runWebGPUProgram(a, [t], "packedF16", o);
	}
});
// lib/ops/webgpu/silu.ts
var ar = class {
	outputShape;
	shaderKey;
	dispatchLayout;
	dispatch;
	variableNames = ["A"];
	workgroupSize;
	size = !0;
	constructor(e) {
		this.workgroupSize = [
			128,
			1,
			1
		], this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = "unary_silu";
	}
	getUserCode() {
		return `
            fn unaryOperation(x : f32) -> f32 {
                return x / (1.0 + exp(-x));
            }
            ${M("index")} {
                if (index < uniforms.size) {
                let a = getAByOutputIndex(index);
                setOutputAtIndex(index, unaryOperation(a));
                }
            }
      `;
	}
};
l({
	kernelName: "Silu",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { x: t } = e.inputs, n = e.backend, r = new ar(t.shape);
		return n.runWebGPUProgram(r, [t], "float32");
	}
});
var or = class {
	variableNames = ["dy", "x"];
	outputShape;
	shaderKey = "SiluGrad16";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		128,
		1,
		1
	];
	size = !0;
	constructor(e) {
		this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		return `
            fn activationGrad(dy: f32, X: f32) -> f32 {
                let sigmoid = 1.0 / (1.0 + exp(-X));
                return dy * (sigmoid + X * sigmoid * (1.0 - sigmoid));
            }
            ${M("index")} {
                if (index < uniforms.size) {
                    let X  = unpack2x16float(u32(x[index]));
                    let DY = unpack2x16float(u32(dy[index]));
                    let dsilu = vec2<f32>(
                        activationGrad(DY.x, X.x),
                        activationGrad(DY.y, X.y)
                    );
                    result[index] = i32(pack2x16float(dsilu));
                }
            }`;
	}
}, sr = class {
	variableNames = ["dy", "x"];
	outputShape;
	shaderKey = "SiluGrad32";
	dispatchLayout;
	dispatch;
	workgroupSize = [
		128,
		1,
		1
	];
	size = !0;
	constructor(e) {
		this.outputShape = e, this.dispatchLayout = A(this.outputShape), this.dispatch = N(this.dispatchLayout, this.outputShape, this.workgroupSize);
	}
	getUserCode() {
		return `
            fn activationGrad(dy: f32, X: f32) -> f32 {
                let sigmoid = 1.0 / (1.0 + exp(-X));
                return dy * (sigmoid + X * sigmoid * (1.0 - sigmoid));
            }
            ${M("index")} {
                if (index < uniforms.size) {
                    let X  = getXByOutputIndex(index);
                    let DY = getDyByOutputIndex(index);
                    let dsilu = activationGrad(DY, X);
                    setOutputAtIndex(index, dsilu);
                }
            }`;
	}
};
l({
	kernelName: "SiluGrad",
	backendName: "webgpu",
	kernelFunc: function(e) {
		let { dy: t, x: n } = e.inputs, r = e.backend, i = E(t), a = i ? new or(n.shape) : new sr(n.shape);
		return r.runWebGPUProgram(a, [t, n], i ? "packedF16" : "float32");
	}
});
// lib/ops/webgpu/sparseCrossEntropy.ts
var cr = class {
	stage;
	attrs;
	variableNames;
	outputShape;
	shaderKey;
	dispatchLayout;
	dispatch;
	workgroupSize = [
		64,
		1,
		1
	];
	size = !0;
	subgroups;
	subgroupBuiltins;
	constructor(e, t, n) {
		this.stage = e, this.attrs = t;
		let { rows: r, classes: i, groups: a } = t;
		this.subgroups = e !== "Grad" && n.subgroupsSupported, this.subgroupBuiltins = this.subgroups && (n.variableSubgroups || n.subgroupMaxSize === 0), this.subgroups && !this.subgroupBuiltins && (this.workgroupSize = [
			Math.min(64, n.subgroupMaxSize),
			1,
			1
		]), this.variableNames = e === "Stats" ? ["logits", "labels"] : e === "Reduce" ? t.masked ? ["stats", "labels"] : ["stats"] : [
			"logits",
			"labels",
			"stats",
			"reduced",
			"dy"
		], this.outputShape = e === "Stats" ? [r, 3] : e === "Reduce" ? [2, a] : [r, i], this.dispatchLayout = A(this.outputShape), this.dispatch = e === "Stats" ? [
			r,
			1,
			1
		] : e === "Reduce" ? [
			a,
			1,
			1
		] : N(this.dispatchLayout, this.outputShape, this.workgroupSize), this.shaderKey = `SparseCrossEntropy${e}_${JSON.stringify(t)}_${this.subgroups}_${this.subgroupBuiltins}`;
	}
	reduce(e, t, n) {
		let r = this.workgroupSize[0], i = (e, t) => n === "max" ? `max(${e}, ${t})` : `${e} + ${t}`;
		if (!this.subgroups) return `
                ${t}[tid] = ${e};
                workgroupBarrier();
                for (var stride = ${r / 2}; stride > 0; stride /= 2) {
                    if (tid < stride) {
                        ${t}[tid] = ${i(`${t}[tid]`, `${t}[tid + stride]`)};
                    }
                    workgroupBarrier();
                }
                ${e} = ${t}[0];
            `;
		let a = n === "max" ? "subgroupMax" : "subgroupAdd", o = n === "max" ? "-3.402823e38" : "vec2<f32>(0.0)";
		return `
            ${e} = ${a}(${e});
            ${this.subgroupBuiltins ? `
                if (subgroupInvocationId == 0u) {
                    ${t}[localId.x / subgroupSize] = ${e};
                }
                workgroupBarrier();
                ${e} = ${o};
                // Fold subgroup totals even when there are more subgroups than lanes.
                for (var part = subgroupInvocationId;
                    part < (${r}u + subgroupSize - 1u) / subgroupSize;
                    part += subgroupSize) {
                    ${e} = ${i(e, `${t}[part]`)};
                }
                ${e} = ${a}(${e});
                workgroupBarrier();
            ` : ""}
        `;
	}
	getUserCode() {
		let { classes: e, groups: t, groupSize: n, masked: r, smoothing: i } = this.attrs, a = this.workgroupSize[0], o = !this.subgroups || this.subgroupBuiltins;
		return this.stage === "Stats" ? `
                ${o ? `
                    var<workgroup> maxima: array<f32, ${a}>;
                    var<workgroup> sums: array<vec2<f32>, ${a}>;
                ` : ""}
                ${M("index")} {
                    let row = index / ${a};
                    let tid = i32(localId.x);
                    let label = labels[row];
                    var maximum = -3.402823e38;
                    for (var c = tid; c < ${e}; c += ${a}) {
                        maximum = max(maximum, logits[row * ${e} + c]);
                    }
                    ${this.reduce("maximum", "maxima", "max")}
                    let rowMax = maximum;
                    var sum = vec2<f32>(0.0);
                    for (var c = tid; c < ${e}; c += ${a}) {
                        let stable = logits[row * ${e} + c] - rowMax;
                        sum += vec2<f32>(exp(stable), ${i > 0 ? "stable" : "0.0"});
                    }
                    ${this.reduce("sum", "sums", "sum")}
                    if (tid == 0 && row < uniforms.outShape[0]) {
                        var loss = 0.0;
                        if (${r ? "label != 65535" : "true"}) {
                            let targetLogit = logits[row * ${e} + label] - rowMax;
                            loss = log(sum.x) - ${1 - i} * targetLogit
                                - ${i / e} * sum.y;
                        }
                        result[row * 3] = rowMax;
                        result[row * 3 + 1] = 1.0 / sum.x;
                        result[row * 3 + 2] = loss;
                    }
                }` : this.stage === "Reduce" ? `
                ${o ? `var<workgroup> sums: array<vec2<f32>, ${a}>;` : ""}
                ${M("index")} {
                    let group = index / ${a};
                    let tid = i32(localId.x);
                    var sum = vec2<f32>(0.0);
                    for (var r = group * ${n} + tid; r < (group + 1) * ${n}; r += ${a}) {
                        sum.x += stats[r * 3 + 2];
                        sum.y += ${r ? "select(0.0, 1.0, labels[r] != 65535)" : "1.0"};
                    }
                    ${this.reduce("sum", "sums", "sum")}
                    if (tid == 0 && group < uniforms.outShape[1]) {
                        result[group] = select(sum.x / sum.y, uniforms.NAN, sum.y == 0.0);
                        result[${t} + group] = sum.y;
                    }
                }` : `
            ${M("index")} {
                if (index < uniforms.size) {
                    let row = index / ${e};
                    let col = index % ${e};
                    let group = row / ${n};
                    if (reduced[${t} + group] == 0.0) {
                        result[index] = uniforms.NAN;
                        return;
                    }
                    let probability = exp(logits[index] - stats[row * 3]) * stats[row * 3 + 1];
                    let targetWeight = select(0.0, ${1 - i}, labels[row] == col);
                    let valid = ${r ? "select(0.0, 1.0, labels[row] != 65535)" : "1.0"};
                    result[index] = (probability - ${i / e} - targetWeight)
                        * (dy[group] / reduced[${t} + group]) * valid;
                }
            }`;
	}
};
for (let e of [
	"Stats",
	"Reduce",
	"Grad"
]) l({
	kernelName: `SparseCrossEntropy${e}`,
	backendName: "webgpu",
	kernelFunc: ({ inputs: t, attrs: n, backend: r }) => {
		let i = r, a = new cr(e, n, q(i));
		return i.runWebGPUProgram(a, a.variableNames.map((e) => {
			let n = t[e];
			if (!n) throw Error(`Missing sparse cross-entropy input: ${e}`);
			return n;
		}), "float32");
	}
});
