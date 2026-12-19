import { Ct as e, Di as t, Ei as n, H as r, Ii as i, M as a, Ni as o, Pi as s, St as c, Ti as l, Wi as u, X as d, ca as f, ia as p, s as m, sa as h, ta as g, wt as _ } from "./dist-Di5OaxMT.js";
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/shader_util.js
function v(e, t) {
	if (Math.max(...e) > 5) throw Error("Cannot symbolically compute strides for rank > 6 tensor.");
	let n = e.length, r = e.map((e) => `${t}.${"xyzwuv"[e]}`), i = Array(n - 1);
	i[n - 2] = r[n - 1];
	for (let e = n - 3; e >= 0; --e) i[e] = `(${i[e + 1]} * ${r[e + 1]})`;
	return i;
}
var y = (e, t, n) => n === "int32" ? `atomicAdd(${e}, bitcast<i32>(${t}));` : `
          {
            var oldValue = 0;
            loop {
              let newValueF32 = bitcast<f32>(oldValue) + (${t});
              let newValue = bitcast<i32>(newValueF32);
              let res = atomicCompareExchangeWeak(${e}, oldValue, newValue);
              if res.exchanged {
                break;
              }
              oldValue = res.old_value;
            }
          }`, b;
{
	let e = b ||= {};
	e[e.FROM_PIXELS = 0] = "FROM_PIXELS", e[e.DRAW = 1] = "DRAW";
}
var ee = (e, t, n, r, i) => {
	let a = ne(n, {
		dtype: r.dtype,
		shape: r.shape
	}, t), o = e.createShaderModule({
		code: a,
		label: t.constructor.name
	}), s = l().get("WEBGPU_PRINT_SHADER");
	if (s !== "") {
		s = s.toLowerCase();
		let e = s.split(",");
		(s === "all" || e.some((e) => t.shaderKey.toLowerCase().includes(e))) && (console.group(t.shaderKey), console.debug(a), console.groupEnd());
	}
	return i ? e.createComputePipelineAsync({
		compute: {
			module: o,
			entryPoint: "_start"
		},
		label: t.constructor.name,
		layout: "auto"
	}) : e.createComputePipeline({
		compute: {
			module: o,
			entryPoint: "_start"
		},
		label: t.constructor.name,
		layout: "auto"
	});
}, x = (e, t = "f32") => {
	switch (e) {
		case 1: return `${t}`;
		case 2: return `vec2<${t}>`;
		case 3: return `vec3<${t}>`;
		case 4: return `vec4<${t}>`;
		default: throw Error(`${e}-component ${t} is not supported.`);
	}
};
function S(e) {
	if (e <= 1) return "i32";
	if (e === 2) return "vec2<i32>";
	if (e === 3) return "vec3<i32>";
	if (e === 4) return "vec4<i32>";
	if (e === 5) return "vec5";
	if (e === 6) return "vec6";
	throw Error(`GPU for rank ${e} is not yet supported`);
}
function C(e) {
	if (e === 0) return "x";
	if (e === 1) return "y";
	if (e === 2) return "z";
	if (e === 3) return "w";
	if (e === 4) return "u";
	if (e === 5) return "v";
	throw Error(`Index ${e} is not yet supported`);
}
function te(...e) {
	let t;
	switch (e.length) {
		case 0:
			t = "\n        fn main()\n      ";
			break;
		case 1:
			t = `
        fn main(${e[0]} : i32)
      `;
			break;
		default: throw Error("Unreachable");
	}
	return t;
}
function w(e, t) {
	return `
     ${T(t)}
      fn _start(@builtin(local_invocation_id) LocalId : vec3<u32>,
                @builtin(global_invocation_id) GlobalId : vec3<u32>,
                @builtin(local_invocation_index) LocalIndex: u32,
                @builtin(workgroup_id) WorkgroupId : vec3<u32>,
                ${t.subgroupBuiltins ? "@builtin(subgroup_invocation_id) SubgroupInvocationId : u32," : ""}
                ${t.subgroupBuiltins ? "@builtin(subgroup_size) SubgroupSize : u32," : ""}
                @builtin(num_workgroups) NumWorkgroups : vec3<u32>) {
        localId = LocalId;
        localIndex = LocalIndex;
        globalId = GlobalId;
        numWorkgroups = NumWorkgroups;
        workgroupId = WorkgroupId;
        ${t.subgroupBuiltins ? "subgroupInvocationId = SubgroupInvocationId" : ""};
        ${t.subgroupBuiltins ? "subgroupSize = SubgroupSize" : ""};
        ${e ? "main(getGlobalIndex());" : "main();"};
      }
    `;
}
function T(e) {
	return `
  @compute @workgroup_size(${e.workgroupSize[0]}, ${e.workgroupSize[1]}, ${e.workgroupSize[2]})
`;
}
function ne(e, t, n) {
	let r = [], i = n.workgroupSize[0] * n.workgroupSize[1] * n.workgroupSize[2];
	if (n.outputComponent = n.outputComponent ? n.outputComponent : 1, r.push(`

      var<private> localId: vec3<u32>;
      var<private> localIndex: u32;
      var<private> globalId: vec3<u32>;
      var<private> numWorkgroups: vec3<u32>;
      var<private> workgroupId: vec3<u32>;
      ${n.subgroupBuiltins ? "var<private> subgroupInvocationId: u32;" : ""}
      ${n.subgroupBuiltins ? "var<private> subgroupSize: u32;" : ""}

      // Only used when the y/z dimension of workgroup size is 1.
      fn getGlobalIndex() -> i32 {
        ${P(n) ? "  return i32(globalId.x);" : `  return i32((workgroupId.z * numWorkgroups.x * numWorkgroups.y +
                workgroupId.y * numWorkgroups.x + workgroupId.x) * ${i}u +
                localIndex);
        `}
      }
    `), n.pixelsOpType != null) {
		let i = n.pixelsOpType === b.FROM_PIXELS ? `@group(0) @binding(0) var<storage, read_write> result: array<${F(t.dtype, n.outputComponent)}>;` : `@group(0) @binding(1) var<storage, read> inBuf : array<${F(e[0].dtype, n.outputComponent)}>;`, a = t.shape.length === 3 ? "vec2<i32>" : "i32";
		r.push(`
        struct Uniform {
          outShapeStrides : ${a},
          size            : i32,
          numChannels     : i32,
          alpha           : f32,
        };

        ${i}
        @group(0) @binding(2) var<uniform> uniforms: Uniform;
      `);
		let o = I(n);
		return [
			D,
			r.join("\n"),
			k(t.shape),
			n.getUserCode(),
			w(o, n)
		].join("\n");
	}
	let a, o, s = "struct Uniforms { NAN : f32, INFINITY : f32, ";
	n.variableNames.forEach((t, n) => {
		let r = S(e[n].shape.length);
		s += `${t.charAt(0).toLowerCase() + t.slice(1)}Shape : ${r}, `, a = e[n].shape.length - 1, o = S(a), s += `${t.charAt(0).toLowerCase() + t.slice(1)}ShapeStrides: ${o}, `;
	});
	let c = S(t.shape.length);
	s += `outShape : ${c}, `, a = t.shape.length - 1, o = S(a), s += `
         outShapeStrides: ${o}, `, n.size && (s += "size : i32, "), n.uniforms && (s += n.uniforms), s += "};", s = function(e) {
		return e = e.replace(/(\w+)\s*:\s*vec(5|6)/g, (e) => "@align(16) " + e), e = e.replace(/vec(5|6)\s*,\s*(\w+)/g, (e, t, n) => `vec${t}, @align(16) ${n}`);
	}(s), r.push(s), n.atomic ? r.push("\n      @group(0) @binding(0) var<storage, read_write> result: array<atomic<i32>>;\n    ") : r.push(`
      @group(0) @binding(0) var<storage, read_write> result: array<${F(t.dtype, n.outputComponent)}>;
    `), n.variableNames.forEach((t, i) => {
		r.push(`
      @group(0) @binding(${1 + i}) var<storage, read> ${t}: array<${n.variableComponents ? F(e[i].dtype, n.variableComponents[i]) : F(e[i].dtype, n.outputComponent)}>;
        `);
	}), s !== "" && r.push(`
      @group(0) @binding(${1 + n.variableNames.length}) var<uniform> uniforms: Uniforms;
      `);
	let l = M(t.shape, n.dispatchLayout), u = [
		n.subgroups ? "enable subgroups;" : "",
		D,
		r.join("\n") + O,
		k(t.shape),
		l,
		N(t.shape.length)
	];
	n.atomic || u.push(re(t.shape, t.dtype, n.outputComponent)), n.variableNames.forEach((t, n) => {
		u.push(`${k(e[n].shape, t)}`);
	});
	let d = e.map((e, r) => function(e, t, n, r) {
		let i = A(e, n);
		return e.shape.length <= t.length && (i += j(e, t, n, r)), i;
	}(e, t.shape, n.variableComponents ? n.variableComponents[r] : n.outputComponent, n.dispatchLayout.x.length === t.shape.length)).join("\n");
	u.push(d), u.push(n.getUserCode());
	let f = I(n);
	return u.push(w(f, n)), u.join("\n");
}
function E(e, t, r) {
	let i = e.shaderKey;
	if (e.pixelsOpType != null) return i;
	let o = [], s = [];
	t.forEach((e) => {
		o.push(e.shape), s.push(e.dtype);
	}), o.push(r.shape), s.push(r.dtype);
	let c = t.map((e) => a(e.shape, r.shape)), l = t.map((e) => n(e.shape, r.shape)).join("_"), u = c.map((e) => e.join("_")).join(";"), d = P(e) ? "flatDispatch" : "";
	return i += "_" + (e.workgroupSize ? e.workgroupSize.join(",") : "") + o.map((e) => e.length).join(",") + s.join(",") + e.variableNames.join(",") + u + l + d;
}
var D = "\n  struct vec5 {x: i32, y: i32, z: i32, w: i32, u: i32};\n  struct vec6 {x: i32, y: i32, z: i32, w: i32, u: i32, v: i32};\n\n  // Checks whether coordinates lie within the bounds of the shape.\n  fn coordsInBounds2D(coord : vec2<i32>, shape : vec2<i32>) -> bool {\n    return all(coord >= vec2<i32>(0)) && all(coord < shape);\n  }\n  fn coordsInBounds3D(coord : vec3<i32>, shape : vec3<i32>) -> bool {\n    return all(coord >= vec3<i32>(0)) && all(coord < shape);\n  }\n  fn coordsInBounds4D(coord : vec4<i32>, shape : vec4<i32>) -> bool {\n    return all(coord >= vec4<i32>(0)) && all(coord < shape);\n  }\n\n  fn getIndexFromCoords1D(coord : i32, shape : i32) -> i32 {\n    return coord;\n  }\n  fn getIndexFromCoords2D(coords : vec2<i32>, shape : vec2<i32>) -> i32 {\n    return dot(coords, vec2<i32>(shape.y, 1));\n  }\n  fn getIndexFromCoords3D(coords : vec3<i32>, shape : vec3<i32>) -> i32 {\n    return dot(coords, vec3<i32>(shape.y * shape.z, shape.z, 1));\n  }\n  fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {\n    return dot(coords, vec4<i32>(\n        shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));\n  }\n  fn getIndexFromCoords5D(coords : vec5, shape : vec5) -> i32 {\n    let shapeStrides: vec5 = vec5(shape.y * shape.z * shape.w * shape.u, shape.z * shape.w * shape.u, shape.w * shape.u, shape.u, 1);\n    return coords.x*shapeStrides.x + coords.y*shapeStrides.y + coords.z*shapeStrides.z + coords.w*shapeStrides.w + coords.u*shapeStrides.u;\n  }\n  fn getIndexFromCoords6D(coords : vec6, shape : vec6) -> i32 {\n    let shapeStrides: vec6 = vec6(shape.y * shape.z * shape.w * shape.u * shape.v, shape.z * shape.w * shape.u * shape.v, shape.w * shape.u * shape.v, shape.u * shape.v, shape.v, 1);\n    return coords.x*shapeStrides.x + coords.y*shapeStrides.y + coords.z*shapeStrides.z + coords.w*shapeStrides.w + coords.u*shapeStrides.u + coords.v*shapeStrides.v;\n  }\n\n  // NaN defination in IEEE 754-1985 is :\n  //   - sign = either 0 or 1.\n  //   - biased exponent = all 1 bits.\n  //   - fraction = anything except all 0 bits (since all 0 bits represents infinity).\n  // https://en.wikipedia.org/wiki/IEEE_754-1985#Representation_of_non-numbers\n  fn isnan(val: f32) -> bool {\n    let floatToUint: u32 = bitcast<u32>(val);\n    return (floatToUint & 0x7fffffffu) > 0x7f800000u;\n  }\n  fn isnanVec4(val : vec4<f32>) -> vec4<bool> {\n    let floatToUint: vec4<u32> = bitcast<vec4<u32>>(val);\n    return (floatToUint & vec4<u32>(0x7fffffffu)) > vec4<u32>(0x7f800000u);\n  }\n", O = "\n  fn isinf(val: f32) -> bool {\n    return abs(val) == uniforms.INFINITY;\n  }\n";
function k(e, t = "") {
	let n = e.length, r = t === "" ? "getCoordsFromIndex" : `get${t.charAt(0).toUpperCase() + t.slice(1)}CoordsFromIndex`, i = t === "" ? "outShapeStrides" : `${t.charAt(0).toLowerCase() + t.slice(1)}ShapeStrides`;
	if (n <= 1) return `fn ${r}(index : i32) -> i32 { return index; }`;
	let a = o(e), s = S(n), c = [], l;
	for (let e = 0; e < n; e++) c.push(`d${e}`);
	return a.length === 1 ? `    fn ${r}(index : i32) -> vec2<i32> {
      let d0 = index / uniforms.${i}; let d1 = index - d0 * uniforms.${i};
      return vec2<i32>(d0, d1);
    }` : (l = "var index2 = index;" + a.map((e, t) => `let ${c[t]} = index2 / uniforms.${i}.${C(t)}; ${t === a.length - 1 ? `let ${c[t + 1]} = index2 - ${c[t]} * uniforms.${i}.${C(t)}` : `index2 = index2 - ${c[t]} * uniforms.${i}.${C(t)}`};`).join(""), `
    fn ${r}(index : i32) -> ${s} {
      ${l}
      return ${s}(${c.join(",")});
    }
  `);
}
function A(e, t) {
	let n = e.name, r = e.shape.length, i = S(r), a = "get" + n.charAt(0).toUpperCase() + n.slice(1), o = [
		"d0",
		"d1",
		"d2",
		"d3",
		"d4",
		"d5"
	].slice(0, r), s = o.map((e) => `${e} : i32`).join(", ");
	if (r < 1) return `
      fn ${a}() -> ${x(t)} {
        return ${x(t)}(${n}[0]);
      }
    `;
	let c = `uniforms.${n.charAt(0).toLowerCase() + n.slice(1)}Shape`, l = `${r}D`;
	return r === 0 && (l = "1D"), `
    fn ${a}(${s}) -> ${x(t)} {
      return ${x(t)}(${n}[getIndexFromCoords${l}(${i}(${o.join(",")}),
        ${c})${t === 1 ? "" : ` / ${t}`}]);
    }
   `;
}
function j(e, t, r, i) {
	let o = e.name, s = o.charAt(0).toUpperCase() + o.slice(1), c = "get" + s + "ByOutput", l = e.shape.length, u = t.length, d = S(u);
	if (n(e.shape, t) && i) return `
    fn ${c}Index(globalIndex : i32) -> ${x(r)} {
      return ${x(r)}(${o}[globalIndex]);
    }

    fn ${c}Coords(coords : ${d}) -> ${x(r)} {
      return ${x(r)}(${o}[${u > 1 ? "getOutputIndexFromCoords(coords)" : "coords"}${r === 1 ? "" : ` / ${r}`}]);
    }
    `;
	let f = a(e.shape, t), p = u - l, m = "";
	if (l === 0) return `
    fn ${c}Index(globalIndex : i32) -> ${x(r)}{
      return get${s}();
    }

    fn ${c}Coords(coords : ${d}) -> ${x(r)}{
      return get${s}();
    }
  `;
	m = u < 2 && f.length >= 1 ? "coords = 0;" : f.map((e) => `coords.${C(e + p)} = 0;`).join("\n");
	let h = "";
	h = u < 2 && l > 0 ? "coords" : u > 1 ? `${S(l)}(${e.shape.map((e, t) => `coords.${C(t + p)}`).join(", ")})` : "coords";
	let g = `uniforms.${o.charAt(0).toLowerCase() + o.slice(1)}Shape`, _ = `${l}D`;
	return `
  fn ${c}Index(globalIndex : i32) -> ${x(r)} {
    var coords = getCoordsFromIndex(globalIndex);
    ${m}
    return ${x(r)}(${o}[getIndexFromCoords${_}(${h}, ${g})${r === 1 ? "" : ` / ${r}`}]);
  }

  fn ${c}Coords(coordsIn : ${d}) -> ${x(r)} {
    var coords = coordsIn;
    ${m}
    return ${x(r)}(${o}[getIndexFromCoords${_}(${h}, ${g})${r === 1 ? "" : ` / ${r}`}]);
  }
`;
}
function M(e, t) {
	let { x: n, y: r = [], z: i = [] } = t, a = e.length, o = n.length + r.length + i.length;
	if (o !== a) return "";
	if (n.length === a) return `fn getOutputCoords() -> ${S(a)}{
    let globalIndex = getGlobalIndex();
    return getCoordsFromIndex(globalIndex);
  }
  `;
	let s = "", c = [
		n,
		r,
		i
	];
	for (let e = 0; e < c.length; e++) {
		let t = c[e];
		if (t.length !== 0) {
			if (t.length === 1) s += `let d${t[0]} = i32(globalId[${e}]);`;
			else {
				let n = v(t, "uniforms.outShape");
				s += `var index${e} = i32(globalId[${e}]);`;
				for (let r = 0; r < n.length; r++) s += `let d${t[r]} = index${e} / ${n[r]};`, r === n.length - 1 ? s += `let d${t[r + 1]} = index${e} - d${t[r]} * ${n[r]};` : s += `index${e} = index${e} - d${t[r]} * ${n[r]};`;
			}
		}
	}
	let l = [];
	for (let e = 0; e < o; e++) l.push(`d${e}`);
	let u = S(o), d = `fn getOutputCoords() -> ${u} {
  ${s}
`;
	return l.length === 0 ? d += `return ${u}(0); }` : d += `return ${u}(${l.join(",")}); }`, d;
}
function N(e) {
	let n = "";
	switch (e) {
		case 0:
		case 1:
			n += "\n        fn getOutputIndexFromCoords(coords : i32) -> i32 {\n          return coords;\n        }\n        ";
			break;
		case 2:
			n += "\n        fn getOutputIndexFromCoords(coords : vec2<i32>) -> i32 {\n          return dot(coords, vec2<i32>(uniforms.outShapeStrides, 1));\n        }\n        ";
			break;
		case 3:
			n += "\n        fn getOutputIndexFromCoords(coords : vec3<i32>) -> i32 {\n          return dot(coords, vec3<i32>(uniforms.outShapeStrides.x, uniforms.outShapeStrides.y, 1));\n        }\n        ";
			break;
		case 4:
			n += "\n        fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {\n          return dot(coords, vec4<i32>(\n            uniforms.outShapeStrides.x, uniforms.outShapeStrides.y, uniforms.outShapeStrides.z, 1));\n        }\n        ";
			break;
		case 5:
			n += "\n        fn getOutputIndexFromCoords(coords : vec5) -> i32 {\n          return coords.x * uniforms.outShapeStrides.x +\n              coords.y * uniforms.outShapeStrides.y +\n              coords.z * uniforms.outShapeStrides.z +\n              coords.w * uniforms.outShapeStrides.w +\n              coords.u;\n        }\n        ";
			break;
		case 6:
			n += "\n        fn getOutputIndexFromCoords(coords : vec6) -> i32 {\n          return coords.x * uniforms.outShapeStrides.x +\n              coords.y * uniforms.outShapeStrides.y +\n              coords.z * uniforms.outShapeStrides.z +\n              coords.w * uniforms.outShapeStrides.w +\n              coords.u * uniforms.outShapeStrides.u +\n              coords.v;\n        }\n        ";
			break;
		default: t(!1, () => `Unsupported ${e}D shape`);
	}
	return n;
}
function P(e) {
	return e.dispatch[1] === 1 && e.dispatch[2] === 1;
}
function F(e, t = 1) {
	if (e === "float32") return x(t, "f32");
	if (e === "int32" || e === "bool" || e === "packedF16") return x(t, "i32");
	throw Error(`type ${e} is not supported.`);
}
function re(e, t, n) {
	let r = e.length, i = F(t, n), a = `fn setOutputAtIndex(flatIndex : i32, value : ${x(n)}) {
      result[flatIndex] = ${i}(value);
    }

    fn setOutputAtIndexI32(flatIndex : i32, value : ${x(n, "i32")}) {
      result[flatIndex] = ${i}(value);
    }
    `;
	if (r >= 2) {
		let e = [
			"d0",
			"d1",
			"d2",
			"d3",
			"d4",
			"d5"
		].slice(0, r), t = S(r);
		a += `
      fn setOutputAtCoords(${e.map((e) => `${e} : i32`).join(", ")}, value : ${x(n)}) {
        let flatIndex = getOutputIndexFromCoords(${t}(${e.join(", ")}));
        setOutputAtIndex(flatIndex${n === 1 ? "" : ` / ${n}`}, value);
      }
      fn setOutputAtCoordsI32(${e.map((e) => `${e} : i32`).join(", ")}, value : ${x(n, "i32")}) {
        let flatIndex = getOutputIndexFromCoords(${t}(${e.join(", ")}));
        setOutputAtIndexI32(flatIndex${n === 1 ? "" : ` / ${n}`}, value);
      }
    `;
	}
	return a;
}
function I(e) {
	return !(e.dispatchLayout.hasOwnProperty("y") && e.dispatchLayout.y.length !== 0 || e.dispatchLayout.hasOwnProperty("z") && e.dispatchLayout.z.length !== 0);
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/webgpu_util.js
var L = (e) => {
	let t = 1;
	for (let n = 0; n < e.length; n++) t *= e[n];
	return t;
};
function R(e, t, n = [
	1,
	1,
	1
], r = [
	1,
	1,
	1
]) {
	let [i, a, o] = [
		Math.ceil(L(e.x.map((e) => t[e])) / (n[0] * r[0])),
		e.y ? Math.ceil(L(e.y.map((e) => t[e])) / (n[1] * r[1])) : 1,
		e.z ? Math.ceil(L(e.z.map((e) => t[e])) / (n[2] * r[2])) : 1
	];
	return [
		i,
		a,
		o
	];
}
function z(e, t, n, r = !1) {
	let i = [
		8,
		8,
		1
	], a = [
		4,
		4,
		1
	];
	return r || (e <= 8 && (a[1] = 1), t <= 16 && n <= 16 && (i[0] = 4)), {
		workgroupSize: i,
		elementsPerThread: a
	};
}
function B(e, t, n = !1) {
	if (n) return [
		8,
		8,
		1
	];
	let r = L(e.x.map((e) => t[e])), i = L(e.y.map((e) => t[e]));
	return r <= 4 ? [
		4,
		16,
		1
	] : i <= 4 ? [
		16,
		4,
		1
	] : [
		16,
		16,
		1
	];
}
function V(e, t, n = !1) {
	if (n) return [
		4,
		4,
		1
	];
	let r = L(e.x.map((e) => t[e])), i = L(e.y.map((e) => t[e]));
	return r <= 4 ? [
		1,
		2,
		1
	] : i <= 4 ? [
		2,
		1,
		1
	] : [
		2,
		2,
		1
	];
}
function H(e) {
	return { x: e.map((e, t) => t) };
}
function U(e) {
	if (e === "float32" || e === "int32" || e === "bool" || e === "string" || e === "packedF16") return 4;
	if (e === "complex64") return 8;
	throw Error(`Unknown dtype ${e}`);
}
function W() {
	return !!(typeof globalThis < "u" && globalThis.navigator && globalThis.navigator.gpu);
}
function G(e, n) {
	Array.isArray(e) || (e = [e]), e.forEach((e) => {
		e != null && t(e.dtype !== "complex64", () => `${n} does not support complex64 tensors in the WebGPU backend.`);
	});
}
var K;
{
	let e = K ||= {};
	e[e.MatMulReduceProgram = 0] = "MatMulReduceProgram", e[e.MatMulSplitKProgram = 1] = "MatMulSplitKProgram", e[e.MatMulSmallOutputSizeProgram = 2] = "MatMulSmallOutputSizeProgram", e[e.MatMulPackedProgram = 3] = "MatMulPackedProgram", e[e.MatMulMax = 4] = "MatMulMax";
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/flags_webgpu.js
var q = l();
q.registerFlag("WEBGPU_DEFERRED_SUBMIT_BATCH_SIZE", () => 15), q.registerFlag("WEBGPU_CPU_FORWARD", () => !0), q.registerFlag("WEBGPU_MATMUL_PROGRAM_TYPE", () => -1), q.registerFlag("WEBGPU_USE_NAIVE_CONV2D_TRANSPOSE", () => !0), q.registerFlag("WEBGPU_USE_LOW_POWER_GPU", () => !1), q.registerFlag("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD", () => 1e3), q.registerFlag("WEBGPU_USE_PROFILE_TOOL", () => !1), q.registerFlag("WEBGPU_IMPORT_EXTERNAL_TEXTURE", () => !0), q.registerFlag("WEBGPU_USE_NAIVE_CONV2D_DEBUG", () => !1), q.registerFlag("WEBGPU_THRESHOLD_TO_INCREASE_WORKGROUPS_FOR_MATMUL", () => -1), q.registerFlag("WEBGPU_CONV_SEPARATE_IM2COL_SHADER", () => !1), q.registerFlag("WEBGPU_PRINT_SHADER", () => ""), q.registerFlag("WEBGPU_ENGINE_COMPILE_ONLY", () => !1);
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/adapter_info.js
var J = class {
	constructor(e) {
		e && (this.vendor = e.vendor, this.architecture = e.architecture, this.intelGPUGeneration = this.getIntelGPUGeneration());
	}
	getIntelGPUGeneration() {
		if (this.isIntel()) {
			if (this.architecture.startsWith("gen")) return Number(this.architecture.match(/\d+/));
			if (this.architecture.startsWith("xe")) return 12;
		}
		return 0;
	}
	isIntel() {
		return this.vendor === "intel";
	}
}, Y = class {
	constructor(e) {
		this.device = e, this.numUsedBuffers = 0, this.numFreeBuffers = 0, this.freeBuffers = /* @__PURE__ */ new Map(), this.usedBuffers = /* @__PURE__ */ new Map(), this.numBytesUsed = 0, this.numBytesAllocated = 0;
	}
	acquireBuffer(e, t, n = !1, r = !0) {
		let i, a = X(e, t);
		return r ? (this.freeBuffers.has(a) || this.freeBuffers.set(a, []), this.freeBuffers.get(a).length > 0 ? (i = this.freeBuffers.get(a).pop(), this.numFreeBuffers--) : (i = this.device.createBuffer({
			size: e,
			usage: t,
			mappedAtCreation: n
		}), this.numBytesAllocated += e)) : (i = this.device.createBuffer({
			size: e,
			usage: t,
			mappedAtCreation: n
		}), this.numBytesAllocated += e), this.usedBuffers.has(a) || this.usedBuffers.set(a, []), this.usedBuffers.get(a).push(i), this.numUsedBuffers++, this.numBytesUsed += e, i;
	}
	releaseBuffer(e, t = !0) {
		if (this.freeBuffers.size === 0) return;
		let n = e.size, r = X(n, e.usage), i = this.usedBuffers.get(r), a = i.indexOf(e);
		if (a < 0) throw Error("Cannot find the buffer in buffer manager");
		i[a] = i[i.length - 1], i.pop(), this.numUsedBuffers--, this.numBytesUsed -= n, t ? (this.freeBuffers.get(r).push(e), this.numFreeBuffers++) : (e.destroy(), this.numBytesAllocated -= n);
	}
	getNumUsedBuffers() {
		return this.numUsedBuffers;
	}
	getNumFreeBuffers() {
		return this.numFreeBuffers;
	}
	dispose() {
		this.freeBuffers.forEach((e, t) => {
			e.forEach((e) => {
				e.destroy();
			});
		}), this.usedBuffers.forEach((e, t) => {
			e.forEach((e) => {
				e.destroy();
			});
		}), this.freeBuffers = /* @__PURE__ */ new Map(), this.usedBuffers = /* @__PURE__ */ new Map(), this.numUsedBuffers = 0, this.numFreeBuffers = 0, this.numBytesUsed = 0, this.numBytesAllocated = 0;
	}
};
function X(e, t) {
	return `${e}_${t}`;
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/texture_manager.js
var ie = class {
	constructor(e) {
		this.device = e, this.numUsedTextures = 0, this.numFreeTextures = 0, this.freeTextures = /* @__PURE__ */ new Map(), this.usedTextures = /* @__PURE__ */ new Map(), this.numBytesUsed = 0, this.numBytesAllocated = 0;
	}
	acquireTexture(e, t, n, r) {
		let i = Q(n), a = e * t * i, o = Z(e, t, n, r);
		if (this.freeTextures.has(o) || this.freeTextures.set(o, []), this.usedTextures.has(o) || this.usedTextures.set(o, []), this.numBytesUsed += a, this.numUsedTextures++, this.freeTextures.get(o).length > 0) {
			this.numFreeTextures--;
			let e = this.freeTextures.get(o).shift();
			return this.usedTextures.get(o).push(e), e;
		}
		this.numBytesAllocated += a;
		let s = this.device.createTexture({
			size: [e, t],
			format: n,
			usage: r
		});
		return this.usedTextures.get(o).push(s), s;
	}
	releaseTexture(e) {
		if (this.freeTextures.size === 0) return;
		let t = e.width, n = e.height, r = e.format, i = Z(t, n, r, e.usage);
		this.freeTextures.has(i) || this.freeTextures.set(i, []), this.freeTextures.get(i).push(e), this.numFreeTextures++, this.numUsedTextures--;
		let a = this.usedTextures.get(i), o = a.indexOf(e);
		if (o < 0) throw Error("Cannot release a texture that was never provided by this texture manager");
		a.splice(o, 1);
		let s = Q(r), c = t * n * s;
		this.numBytesUsed -= c;
	}
	getNumUsedTextures() {
		return this.numUsedTextures;
	}
	getNumFreeTextures() {
		return this.numFreeTextures;
	}
	dispose() {
		this.freeTextures.forEach((e, t) => {
			e.forEach((e) => {
				e.destroy();
			});
		}), this.usedTextures.forEach((e, t) => {
			e.forEach((e) => {
				e.destroy();
			});
		}), this.freeTextures = /* @__PURE__ */ new Map(), this.usedTextures = /* @__PURE__ */ new Map(), this.numUsedTextures = 0, this.numFreeTextures = 0, this.numBytesUsed = 0, this.numBytesAllocated = 0;
	}
};
function Z(e, t, n, r) {
	return `${e}_${t}_${n}_${r}`;
}
function Q(e) {
	if (e === "rgba8unorm") return 16;
	throw Error(`${e} is not supported!`);
}
// node_modules/@tensorflow/tfjs-backend-webgpu/dist/backend_webgpu.js
var ae = l().getNumber("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD"), oe = (e, n) => {
	let r = e.limits.maxComputeWorkgroupsPerDimension, i = n.dispatchLayout, a = n.dispatch;
	if (a.every((e) => e <= r)) return a;
	t(a[0] > r && i.y === void 0 && i.z === void 0, () => "Dispatch size exceeds WebGPU limits in Y or Z dimension.");
	let o = Math.ceil(Math.sqrt(a[0]));
	return o > r ? (o = Math.ceil(Math.cbrt(a[0])), t(o <= r, () => "Total dispatch size exceeds WebGPU maximum."), [
		o,
		o,
		o
	]) : [
		o,
		o,
		1
	];
}, $ = class n extends f {
	nextDataId() {
		return n.nextDataId++;
	}
	constructor(e, t) {
		if (super(), this.commandQueueOwnedIds = /* @__PURE__ */ new WeakSet(), this.dispatchCountInPass = 0, this.disposed = !1, this.downloadWaitMs = 0, this.tensorDataPendingDisposal = [], this.queryResolveBuffer = null, this.querySet = null, this.querySetCount = 2, this.stagingPendingDisposal = [], this.uniformPendingDisposal = [], this.uploadWaitMs = 0, this.hasReadSyncWarned = !1, this.hasTimestampQueryWarned = !1, !W()) throw Error("WebGPU is not supported on this device");
		this.pipelineCache = {}, this.device = e, this.queue = e.queue, this.commandEncoder = null, this.computePassEncoder = null, this.adapterInfo = new J(t), this.supportTimestampQuery = this.device.features.has("timestamp-query"), this.thresholdToIncreaseWorkgroups = this.adapterInfo.intelGPUGeneration >= 12 ? 16 : 8, this.bufferManager = new Y(this.device), this.textureManager = new ie(this.device), this.tensorMap = new h(this, d()), l().getBool("WEBGPU_USE_PROFILE_TOOL") && (this.dummyCanvas = document.createElement("canvas"), this.dummyCanvas.width = 1, this.dummyCanvas.height = 1, this.dummyContext = this.dummyCanvas.getContext("webgpu"), this.dummyContext.configure({
			device: e,
			format: "bgra8unorm"
		}), document.body.appendChild(this.dummyCanvas));
	}
	floatPrecision() {
		return 32;
	}
	disposeData(e, t = !1) {
		if (!this.tensorMap.has(e)) return !0;
		let n = this.tensorMap.get(e);
		return t ? n.refCount = 0 : n.refCount--, n.refCount > 0 ? !1 : (n.complexTensorInfos != null && (this.disposeData(n.complexTensorInfos.real.dataId), this.disposeData(n.complexTensorInfos.imag.dataId)), this.commandQueueOwnedIds.has(e) ? (this.tensorDataPendingDisposal.push(e), !0) : (this.releaseResource(e), this.tensorMap.delete(e), !0));
	}
	memory() {
		return {
			numBytesInGPU: this.bufferManager.numBytesUsed,
			numBytesAllocatedInGPU: this.bufferManager.numBytesAllocated,
			unreliable: !1
		};
	}
	releaseResource(e) {
		let t = this.tensorMap.get(e);
		t && t.resource && (t.external || (t.resource instanceof GPUBuffer ? this.bufferManager.releaseBuffer(t.resource) : t.resource instanceof GPUTexture && this.textureManager.releaseTexture(t.resource)), t.resource = null);
	}
	refCount(e) {
		return this.tensorMap.has(e) ? this.tensorMap.get(e).refCount : 0;
	}
	incRef(e) {
		let t = this.tensorMap.get(e);
		t.refCount++;
	}
	decRef(e) {
		if (this.tensorMap.has(e)) {
			let t = this.tensorMap.get(e);
			t.refCount--;
		}
	}
	write(e, t, n) {
		if (n === "complex64" && e != null) throw Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");
		let r = { id: this.nextDataId() };
		return this.tensorMap.set(r, {
			dtype: n,
			shape: t,
			values: e,
			refCount: 1
		}), r;
	}
	move(e, t, n, r, i) {
		if (r === "complex64") throw Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");
		this.tensorMap.set(e, {
			dtype: r,
			shape: n,
			values: t,
			refCount: i
		});
	}
	submitQueue() {
		this.queue.submit([this.commandEncoder.finish()]), this.commandEncoder = null, this.dispatchCountInPass = 0, this.commandQueueOwnedIds = /* @__PURE__ */ new WeakSet(), this.tensorDataPendingDisposal.forEach((e) => {
			this.releaseResource(e), this.tensorMap.delete(e);
		}), this.uniformPendingDisposal.forEach((e) => this.bufferManager.releaseBuffer(e)), this.stagingPendingDisposal.forEach((e) => this.bufferManager.releaseBuffer(e, !1)), this.tensorDataPendingDisposal = [], this.uniformPendingDisposal = [], this.stagingPendingDisposal = [];
	}
	ensureCommandEncoderReady() {
		this.commandEncoder ||= this.device.createCommandEncoder();
	}
	endComputePassEncoder() {
		this.computePassEncoder &&= (this.computePassEncoder.end(), null);
	}
	async checkCompileCompletionAsync() {
		let e;
		try {
			e = await Promise.all(Object.values(this.pipelineCache));
		} catch (e) {
			throw Error(e.message);
		}
		Object.keys(this.pipelineCache).map((t, n) => {
			this.pipelineCache[t] = e[n];
		});
	}
	async getBufferData(e) {
		if (l().getBool("WEBGPU_ENGINE_COMPILE_ONLY")) return console.warn("The data may be invalid since WEBGPU_ENGINE_COMPILE_ONLY is true, this can only be called when WEBGPU_ENGINE_COMPILE_ONLY is false"), null;
		let n = e.size, r = this.bufferManager.acquireBuffer(n, GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ);
		this.ensureCommandEncoderReady(), this.endComputePassEncoder(), this.commandEncoder.copyBufferToBuffer(e, 0, r, 0, n), this.submitQueue(), await r.mapAsync(GPUMapMode.READ);
		let i = r.getMappedRange().slice(0);
		return r.unmap(), r != null && this.bufferManager.releaseBuffer(r), l().getBool("WEBGPU_USE_PROFILE_TOOL") && (t(this.dummyContext !== void 0, () => "Fail to get context for profiling tool"), this.dummyContext.getCurrentTexture()), i;
	}
	convertAndCacheOnCPU(e, t) {
		let n = this.tensorMap.get(e);
		return n.values = t, n.values;
	}
	readSync(e) {
		let n = this.tensorMap.get(e), { values: r, complexTensorInfos: i } = n;
		if (r != null || n.dtype === "string") return r;
		if (n.dtype === "complex64") {
			let t = this.readSync(i.real.dataId), n = this.readSync(i.imag.dataId), r = s(m(t, n).buffer, "float32");
			return this.convertAndCacheOnCPU(e, r), r;
		}
		this.hasReadSyncWarned || (this.hasReadSyncWarned = !0, console.warn("The performance of synchronously reading data from GPU to CPU is poor on the webgpu backend, please use asynchronous APIs instead."));
		let a = ["opaque", "premultiplied"], o = n.resource, c = o.size;
		t(c % 4 == 0, () => "Because there is 4 bytes for one pixel, buffer size must be multiple of 4.");
		let l = c / 4, u = new ArrayBuffer(c), d = a.map((e) => new OffscreenCanvas(256, 256)), f = new OffscreenCanvas(256, 256);
		this.endComputePassEncoder(), d.map((e, t) => {
			let n = e.getContext("webgpu");
			return n.configure({
				device: this.device,
				format: "bgra8unorm",
				usage: GPUTextureUsage.COPY_DST,
				alphaMode: a[t]
			}), n.getCurrentTexture();
		}).map((e, t) => {
			let n = (n, r, i) => {
				this.ensureCommandEncoderReady(), this.commandEncoder.copyBufferToTexture({
					buffer: o,
					bytesPerRow: 1024,
					offset: i
				}, { texture: e }, {
					width: n,
					height: r
				}), this.submitQueue();
				let s = f.getContext("2d", { willReadFrequently: !0 });
				s.clearRect(0, 0, n, r), s.drawImage(d[t], 0, 0);
				let c = s.getImageData(0, 0, n, r).data, l = a[t], p = new Uint8ClampedArray(u, i, n * r * 4);
				for (let e = 0; e < p.length; e += 4) if (l === "premultiplied") p[e + 3] = c[e + 3];
				else {
					let t = c[e];
					p[e] = c[e + 2], p[e + 1] = c[e + 1], p[e + 2] = t;
				}
			}, r = Math.floor(l / 65536), i = 256, s = 256, c = 0;
			for (let e = 0; e < r; e++) n(i, s, c), c += 262144;
			let p = l % 65536;
			(s = Math.floor(p / 256)) > 0 && (n(i, s, c), c += s * 1024), (i = p % 256) > 0 && n(i, 1, c);
		});
		let p = s(u, n.dtype);
		return this.convertAndCacheOnCPU(e, p), p;
	}
	async read(e) {
		if (!this.tensorMap.has(e)) throw Error(`Tensor ${e} was not registered!`);
		let t = this.tensorMap.get(e), { values: n } = t, r;
		if (n != null) return n;
		if (t.dtype === "complex64") {
			let e = await Promise.all([this.read(t.complexTensorInfos.real.dataId), this.read(t.complexTensorInfos.imag.dataId)]), n = e[0], i = e[1];
			r = m(n, i);
		} else {
			let e = await this.getBufferData(t.resource);
			r = s(e, t.dtype);
		}
		return this.convertAndCacheOnCPU(e, r), r;
	}
	copyBuffer(e) {
		let t = e.size, n = e.usage, r = this.bufferManager.acquireBuffer(t, n);
		return this.ensureCommandEncoderReady(), this.endComputePassEncoder(), this.commandEncoder.copyBufferToBuffer(e, 0, r, 0, t), this.submitQueue(), r;
	}
	createTensorFromGPUData(e, t, n) {
		let r = e.buffer;
		if (n === "complex64") throw Error("Cannot write to a complex64 dtype. ");
		let i = { id: this.nextDataId() };
		this.tensorMap.set(i, {
			dtype: n,
			shape: t,
			values: null,
			refCount: 1,
			external: e.zeroCopy
		});
		let a = this.tensorMap.get(i), o = U(a.dtype) * g(a.shape);
		if (e.buffer.size < o) throw Error(`GPUBuffer size(${e.buffer.size}) is smaller than tensor size(${o})!`);
		if ((e.buffer.usage & (GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC)) !== (GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC)) throw Error("GPUBuffer.usage should include GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC!");
		return e.zeroCopy !== !0 && (r = this.copyBuffer(r)), a.resource = r, d().makeTensorFromDataId(i, t, n, this);
	}
	readToGPU(e) {
		let { values: t, dtype: n, shape: r, resource: i } = this.tensorMap.get(e);
		if (n === "complex64") throw Error("Does not support reading buffer for complex64 dtype.");
		if (i == null) throw Error(t == null ? "There is no data on GPU or CPU." : "Data is not on GPU but on CPU.");
		let a = i, o = a.size, s = a.usage, c = this.bufferManager.acquireBuffer(o, s);
		this.ensureCommandEncoderReady(), this.endComputePassEncoder(), this.commandEncoder.copyBufferToBuffer(i, 0, c, 0, o), this.submitQueue();
		let l = this.makeTensorInfo(r, n), u = d().makeTensorFromTensorInfo(l), f = this.tensorMap.get(l.dataId);
		return f.resource = c, {
			tensorRef: u,
			buffer: c
		};
	}
	bufferSync(e) {
		let t = this.readSync(e.dataId);
		if (e.dtype === "string") try {
			let n = t.map((e) => c(e));
			return r(e.shape, e.dtype, n);
		} catch {
			throw Error("Failed to decode encoded string bytes into utf-8");
		}
		return r(e.shape, e.dtype, t);
	}
	async time(e) {
		!this.supportTimestampQuery && !this.hasTimestampQueryWarned && (console.warn("This device doesn't support timestamp-query extension. Start Chrome browser with flag --enable-dawn-features=allow_unsafe_apis to try it again. Otherwise, zero will be shown for the kernel time when profiling mode is enabled."), this.hasTimestampQueryWarned = !0);
		let t = this.activeTimers, n = [], r = !1;
		this.programTimersStack == null ? (this.programTimersStack = n, r = !0) : this.activeTimers.push(n), this.activeTimers = n, e();
		let i = _(this.activeTimers.map((e) => e.query)).filter((e) => e != null), a = _(this.activeTimers.map((e) => e.name)).filter((e) => e != null);
		this.activeTimers = t, r && (this.programTimersStack = null);
		let o = {
			uploadWaitMs: this.uploadWaitMs,
			downloadWaitMs: this.downloadWaitMs,
			kernelMs: null,
			wallMs: null
		}, s = await Promise.all(i);
		return o.kernelMs = p(s), o.getExtraProfileInfo = () => s.map((e, t) => ({
			name: a[t],
			ms: e
		})).map((e) => `${e.name}: ${e.ms}`).join(", "), this.uploadWaitMs = 0, this.downloadWaitMs = 0, o;
	}
	makeTensorInfo(t, n, r) {
		return n === "string" && r != null && r.length > 0 && u(r[0]) && (r = r.map((t) => e(t))), {
			dataId: this.write(r, t, n),
			shape: t,
			dtype: n
		};
	}
	tensorToBinding(e) {
		if (!e) return null;
		let t = this.tensorMap.get(e.dataId).resource;
		return t instanceof GPUBuffer ? { buffer: t } : t instanceof GPUTexture ? t.createView() : t;
	}
	uploadToGPU(e) {
		let t = this.tensorMap.get(e);
		if (t.resource != null) return;
		let n = U(t.dtype) * g(t.shape), r, i = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST;
		if (t.values) {
			if ((r = this.bufferManager.acquireBuffer(n, i, !0)).mapState === "unmapped") {
				let e = this.bufferManager.acquireBuffer(n, GPUBufferUsage.MAP_WRITE | GPUBufferUsage.COPY_SRC, !0, !1), i = e.getMappedRange();
				t.dtype === "int32" || t.dtype === "packedF16" || t.dtype === "bool" ? new Int32Array(i).set(t.values) : new Float32Array(i).set(t.values), e.unmap(), this.ensureCommandEncoderReady(), this.endComputePassEncoder(), this.commandEncoder.copyBufferToBuffer(e, 0, r, 0, n), this.stagingPendingDisposal.push(e);
			} else {
				let e = r.getMappedRange();
				t.dtype === "int32" || t.dtype === "packedF16" || t.dtype === "bool" ? new Int32Array(e).set(t.values) : new Float32Array(e).set(t.values), r.unmap();
			}
			t.values = null;
		} else r = this.bufferManager.acquireBuffer(n, i);
		t.resource = r;
	}
	makeUniforms(e) {
		let n = 0, r = 0, i = [], a = 1;
		e.forEach((e) => {
			e.data.length === 0 && (e.data = [1]);
			let o;
			switch (e.data.length) {
				case 1:
					o = 4;
					break;
				case 2:
					o = 8;
					break;
				case 3:
				case 4:
				case 5:
				case 6:
					o = 16;
					break;
				default: t(!1, () => `Unsupported ${e.data.length}D shape`);
			}
			(r === 5 || r === 6) && (o = 16), o > a && (a = o), n = Math.ceil(n / o) * o, r = e.data.length, i.push(n), n += e.data.length * 4;
		}), n = Math.ceil(n / a) * a;
		let o = new ArrayBuffer(n);
		e.forEach((e, t) => {
			let n = i[t];
			e.type === "int32" ? new Int32Array(o, n, e.data.length).set(e.data) : e.type === "uint32" ? new Uint32Array(o, n, e.data.length).set(e.data) : new Float32Array(o, n, e.data.length).set(e.data);
		});
		let s = this.bufferManager.acquireBuffer(n, GPUBufferUsage.COPY_DST | GPUBufferUsage.UNIFORM);
		return this.queue.writeBuffer(s, 0, o, 0, n), this.uniformPendingDisposal.push(s), {
			offset: 0,
			size: n,
			buffer: s
		};
	}
	runWebGPUProgram(e, t, n, r, a) {
		if (a ||= this.makeTensorInfo(e.outputShape, n), g(a.shape) === 0) return this.tensorMap.get(a.dataId).values = i(a.dtype, 0), a;
		this.uploadToGPU(a.dataId), e.dispatch = oe(this.device, e);
		let o = t.map((t, n) => {
			if (t.dtype === "complex64") throw Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");
			return this.uploadToGPU(t.dataId), {
				dtype: this.tensorMap.get(t.dataId).dtype,
				shape: t.shape,
				name: e.variableNames[n]
			};
		});
		e.shaderKey = E(e, o, a);
		let s = l().getBool("WEBGPU_ENGINE_COMPILE_ONLY");
		return e.shaderKey in this.pipelineCache || (this.pipelineCache[e.shaderKey] = ee(this.device, e, o, a, s)), e.pipeline = this.pipelineCache[e.shaderKey], s || this.recordAndSubmit(e, a, t, r), a;
	}
	recordAndSubmit(e, t, n, r) {
		if (e.pipeline instanceof Promise) throw Error("Please call checkCompileCompletionAsync to ensure parallel compilation is done!");
		let i = [], a = [], s = "int32";
		if (e.pixelsOpType == null) {
			i.push({
				type: "float32",
				data: [NaN]
			}, {
				type: "float32",
				data: [1e400]
			}), a = n.concat(t).map((e) => e.shape);
			let e = "int32";
			a.map((t) => {
				i.push({
					type: e,
					data: t
				});
				let n = o(t);
				i.push({
					type: e,
					data: n
				});
			});
		} else {
			let e = o(t.shape);
			i.push({
				type: s,
				data: e
			});
		}
		if (e.size) {
			let t = g(e.outputShape);
			i.push({
				type: s,
				data: [e.outputComponent ? t / e.outputComponent : t]
			});
		}
		r && (i = [...i, ...r]);
		let c = [
			this.tensorToBinding(t),
			...n.map((e) => this.tensorToBinding(e)),
			this.makeUniforms(i)
		];
		n.forEach((e) => {
			this.commandQueueOwnedIds.add(e.dataId);
		}), this.commandQueueOwnedIds.add(t.dataId);
		let u = this.device.createBindGroup({
			layout: e.pipeline.getBindGroupLayout(0),
			entries: c.map((e, t) => ({
				binding: t,
				resource: e
			}))
		}), d = this.activeTimers != null;
		this.ensureCommandEncoderReady();
		let f = {};
		d && this.supportTimestampQuery ? (this.endComputePassEncoder(), this.querySet ??= this.device.createQuerySet({
			type: "timestamp",
			count: this.querySetCount
		}), f.timestampWrites = {
			querySet: this.querySet,
			beginningOfPassWriteIndex: 0,
			endOfPassWriteIndex: 1
		}, this.computePassEncoder = this.commandEncoder.beginComputePass(f)) : this.computePassEncoder ||= this.commandEncoder.beginComputePass(f), this.computePassEncoder.setPipeline(e.pipeline), this.computePassEncoder.setBindGroup(0, u), this.computePassEncoder.dispatchWorkgroups(e.dispatch[0], e.dispatch[1], e.dispatch[2]), this.dispatchCountInPass++, (d || l().get("WEBGPU_DEFERRED_SUBMIT_BATCH_SIZE") <= this.dispatchCountInPass || e.pixelsOpType === b.DRAW) && (this.endComputePassEncoder(), d ? this.activeTimers.push({
			name: e.constructor.name,
			query: this.getQueryTime()
		}) : this.submitQueue());
	}
	async getQueryTime() {
		if (!this.supportTimestampQuery) return 0;
		this.queryResolveBuffer ??= this.bufferManager.acquireBuffer(this.querySetCount * 8, GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST | GPUBufferUsage.QUERY_RESOLVE), this.commandEncoder.resolveQuerySet(this.querySet, 0, this.querySetCount, this.queryResolveBuffer, 0);
		let e = this.bufferManager.acquireBuffer(this.querySetCount * 8, GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST);
		this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer, 0, e, 0, this.querySetCount * 8), this.submitQueue(), await e.mapAsync(GPUMapMode.READ);
		let t = new BigUint64Array(e.getMappedRange()), n = Number(t[1] - t[0]) / 1e6;
		return e.unmap(), this.bufferManager.releaseBuffer(e), n;
	}
	shouldExecuteOnCPU(e, t = ae) {
		return l().getBool("WEBGPU_CPU_FORWARD") && e.every((e) => this.tensorMap.get(e.dataId).resource == null && g(e.shape) < t);
	}
	numDataIds() {
		return this.tensorMap.numDataIds() - this.tensorDataPendingDisposal.length;
	}
	dispose() {
		this.disposed ||= (this.querySet != null && this.querySet.destroy(), this.bufferManager.dispose(), this.textureManager.dispose(), !0);
	}
};
$.nextDataId = 0;
export { E as _, V as a, v as b, H as c, F as d, S as f, T as g, te as h, R as i, W as l, C as m, K as n, z as o, k as p, G as r, B as s, $ as t, b as u, x as v, y };
