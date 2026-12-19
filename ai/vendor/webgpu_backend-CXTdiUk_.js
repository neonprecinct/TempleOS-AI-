import { Di as e, Ei as t, Ii as n, M as r, Ti as i, ta as a } from "./dist-Di5OaxMT.js";
import { _ as o, b as s, d as c, f as l, g as u, m as d, p as f, t as p, v as m } from "./webgpu-GL5nM6pe.js";
// lib/patches/webgpu_program.ts
var h = (e, t, n, r, a) => {
	let o = g(n, {
		dtype: r.dtype,
		shape: r.shape
	}, t), s = e.createShaderModule({
		code: o,
		label: t.constructor.name
	}), c = i().get("WEBGPU_PRINT_SHADER");
	if (c !== "") {
		c = c.toLowerCase();
		let e = c.split(",");
		(c === "all" || e.some((e) => t.shaderKey.toLowerCase().includes(e))) && (console.group(t.shaderKey), console.debug(o), console.groupEnd());
	}
	return a ? e.createComputePipelineAsync({
		compute: {
			module: s,
			entryPoint: "_start"
		},
		label: t.constructor.name,
		layout: "auto"
	}) : e.createComputePipeline({
		compute: {
			module: s,
			entryPoint: "_start"
		},
		label: t.constructor.name,
		layout: "auto"
	});
};
function g(e, t, n) {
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
        ${n.dispatch[1] === 1 && n.dispatch[2] === 1 ? "  return i32(globalId.x);" : `  return i32((workgroupId.z * numWorkgroups.x * numWorkgroups.y +
                workgroupId.y * numWorkgroups.x + workgroupId.x) * ${i}u +
                localIndex);
        `}
      }
    `), n.pixelsOpType != null) {
		let i = n.pixelsOpType === 0 ? `@group(0) @binding(0) var<storage, read_write> result: array<${c(t.dtype, n.outputComponent)}>;` : `@group(0) @binding(1) var<storage, read> inBuf : array<${c(e[0].dtype, n.outputComponent)}>;`, a = t.shape.length === 3 ? "vec2<i32>" : "i32";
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
		let o = w(n);
		return [
			_,
			r.join("\n"),
			f(t.shape),
			n.getUserCode(),
			T(o, n)
		].join("\n");
	}
	let a, o, s = "struct Uniforms { NAN : f32, INFINITY : f32, ";
	n.variableNames.forEach((t, n) => {
		let r = l(e[n].shape.length);
		s += `${t.charAt(0).toLowerCase() + t.slice(1)}Shape : ${r}, `, a = e[n].shape.length - 1, o = l(a), s += `${t.charAt(0).toLowerCase() + t.slice(1)}ShapeStrides: ${o}, `;
	});
	let u = l(t.shape.length);
	s += `outShape : ${u}, `, a = t.shape.length - 1, o = l(a), s += `
         outShapeStrides: ${o}, `, n.size && (s += "size : i32, "), n.uniforms && (s += n.uniforms), s += "};", s = function(e) {
		return e = e.replace(/(\w+)\s*:\s*vec(5|6)/g, (e) => "@align(16) " + e), e = e.replace(/vec(5|6)\s*,\s*(\w+)/g, (e, t, n) => `vec${t}, @align(16) ${n}`);
	}(s), r.push(s), n.atomic ? r.push("\n      @group(0) @binding(0) var<storage, read_write> result: array<atomic<i32>>;\n    ") : r.push(`
      @group(0) @binding(0) var<storage, read_write> result: array<${c(t.dtype, n.outputComponent)}>;
    `), n.variableNames.forEach((t, i) => {
		r.push(`
      @group(0) @binding(${1 + i}) var<storage, ${n.auxiliaryOutputs?.some((e) => e.name === t) ? "read_write" : "read"}> ${t}: array<${n.variableComponents ? c(e[i].dtype, n.variableComponents[i]) : c(e[i].dtype, n.outputComponent)}>;
        `);
	}), s !== "" && r.push(`
      @group(0) @binding(${1 + n.variableNames.length}) var<uniform> uniforms: Uniforms;
      `);
	let d = x(t.shape, n.dispatchLayout), p = [
		n.subgroups ? "enable subgroups;" : "",
		_,
		r.join("\n") + v,
		f(t.shape),
		d,
		S(t.shape.length)
	];
	n.atomic || p.push(C(t.shape, t.dtype, n.outputComponent)), n.variableNames.forEach((t, n) => {
		p.push(`${f(e[n].shape, t)}`);
	});
	let m = e.map((e, r) => function(e, t, n, r) {
		let i = y(e, n);
		return e.shape.length <= t.length && (i += b(e, t, n, r)), i;
	}(e, t.shape, n.variableComponents ? n.variableComponents[r] : n.outputComponent, n.dispatchLayout.x.length === t.shape.length)).join("\n");
	p.push(m), p.push(n.getUserCode());
	let h = w(n);
	return p.push(T(h, n)), p.join("\n");
}
var _ = "\n  struct vec5 {x: i32, y: i32, z: i32, w: i32, u: i32};\n  struct vec6 {x: i32, y: i32, z: i32, w: i32, u: i32, v: i32};\n\n  // Checks whether coordinates lie within the bounds of the shape.\n  fn coordsInBounds2D(coord : vec2<i32>, shape : vec2<i32>) -> bool {\n    return all(coord >= vec2<i32>(0)) && all(coord < shape);\n  }\n  fn coordsInBounds3D(coord : vec3<i32>, shape : vec3<i32>) -> bool {\n    return all(coord >= vec3<i32>(0)) && all(coord < shape);\n  }\n  fn coordsInBounds4D(coord : vec4<i32>, shape : vec4<i32>) -> bool {\n    return all(coord >= vec4<i32>(0)) && all(coord < shape);\n  }\n\n  fn getIndexFromCoords1D(coord : i32, shape : i32) -> i32 {\n    return coord;\n  }\n  fn getIndexFromCoords2D(coords : vec2<i32>, shape : vec2<i32>) -> i32 {\n    return dot(coords, vec2<i32>(shape.y, 1));\n  }\n  fn getIndexFromCoords3D(coords : vec3<i32>, shape : vec3<i32>) -> i32 {\n    return dot(coords, vec3<i32>(shape.y * shape.z, shape.z, 1));\n  }\n  fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {\n    return dot(coords, vec4<i32>(\n        shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));\n  }\n  fn getIndexFromCoords5D(coords : vec5, shape : vec5) -> i32 {\n    let shapeStrides: vec5 = vec5(shape.y * shape.z * shape.w * shape.u, shape.z * shape.w * shape.u, shape.w * shape.u, shape.u, 1);\n    return coords.x*shapeStrides.x + coords.y*shapeStrides.y + coords.z*shapeStrides.z + coords.w*shapeStrides.w + coords.u*shapeStrides.u;\n  }\n  fn getIndexFromCoords6D(coords : vec6, shape : vec6) -> i32 {\n    let shapeStrides: vec6 = vec6(shape.y * shape.z * shape.w * shape.u * shape.v, shape.z * shape.w * shape.u * shape.v, shape.w * shape.u * shape.v, shape.u * shape.v, shape.v, 1);\n    return coords.x*shapeStrides.x + coords.y*shapeStrides.y + coords.z*shapeStrides.z + coords.w*shapeStrides.w + coords.u*shapeStrides.u + coords.v*shapeStrides.v;\n  }\n\n  // NaN defination in IEEE 754-1985 is :\n  //   - sign = either 0 or 1.\n  //   - biased exponent = all 1 bits.\n  //   - fraction = anything except all 0 bits (since all 0 bits represents infinity).\n  // https://en.wikipedia.org/wiki/IEEE_754-1985#Representation_of_non-numbers\n  fn isnan(val: f32) -> bool {\n    let floatToUint: u32 = bitcast<u32>(val);\n    return (floatToUint & 0x7fffffffu) > 0x7f800000u;\n  }\n  fn isnanVec4(val : vec4<f32>) -> vec4<bool> {\n    let floatToUint: vec4<u32> = bitcast<vec4<u32>>(val);\n    return (floatToUint & vec4<u32>(0x7fffffffu)) > vec4<u32>(0x7f800000u);\n  }\n", v = "\n  fn isinf(val: f32) -> bool {\n    return abs(val) == uniforms.INFINITY;\n  }\n";
function y(e, t) {
	let n = e.name, r = e.shape.length, i = l(r), a = "get" + n.charAt(0).toUpperCase() + n.slice(1), o = [
		"d0",
		"d1",
		"d2",
		"d3",
		"d4",
		"d5"
	].slice(0, r), s = o.map((e) => `${e} : i32`).join(", ");
	if (r < 1) return `
      fn ${a}() -> ${m(t)} {
        return ${m(t)}(${n}[0]);
      }
    `;
	let c = `uniforms.${n.charAt(0).toLowerCase() + n.slice(1)}Shape`, u = `${r}D`;
	return r === 0 && (u = "1D"), `
    fn ${a}(${s}) -> ${m(t)} {
      return ${m(t)}(${n}[getIndexFromCoords${u}(${i}(${o.join(",")}),
        ${c})${t === 1 ? "" : ` / ${t}`}]);
    }
   `;
}
function b(e, n, i, a) {
	let o = e.name, s = o.charAt(0).toUpperCase() + o.slice(1), c = "get" + s + "ByOutput", u = e.shape.length, f = n.length, p = l(f);
	if (t(e.shape, n) && a) return `
    fn ${c}Index(globalIndex : i32) -> ${m(i)} {
      return ${m(i)}(${o}[globalIndex]);
    }

    fn ${c}Coords(coords : ${p}) -> ${m(i)} {
      return ${m(i)}(${o}[${f > 1 ? "getOutputIndexFromCoords(coords)" : "coords"}${i === 1 ? "" : ` / ${i}`}]);
    }
    `;
	let h = r(e.shape, n), g = f - u, _, v;
	if (u === 0) return `
    fn ${c}Index(globalIndex : i32) -> ${m(i)}{
      return get${s}();
    }

    fn ${c}Coords(coords : ${p}) -> ${m(i)}{
      return get${s}();
    }
  `;
	_ = f < 2 && h.length >= 1 ? "coords = 0;" : h.map((e) => `coords.${d(e + g)} = 0;`).join("\n"), v = f < 2 && u > 0 ? "coords" : f > 1 ? `${l(u)}(${e.shape.map((e, t) => `coords.${d(t + g)}`).join(", ")})` : "coords";
	let y = `uniforms.${o.charAt(0).toLowerCase() + o.slice(1)}Shape`, b = `${u}D`;
	return `
  fn ${c}Index(globalIndex : i32) -> ${m(i)} {
    var coords = getCoordsFromIndex(globalIndex);
    ${_}
    return ${m(i)}(${o}[getIndexFromCoords${b}(${v}, ${y})${i === 1 ? "" : ` / ${i}`}]);
  }

  fn ${c}Coords(coordsIn : ${p}) -> ${m(i)} {
    var coords = coordsIn;
    ${_}
    return ${m(i)}(${o}[getIndexFromCoords${b}(${v}, ${y})${i === 1 ? "" : ` / ${i}`}]);
  }
`;
}
function x(e, t) {
	let { x: n, y: r = [], z: i = [] } = t, a = e.length, o = n.length + r.length + i.length;
	if (o !== a) return "";
	if (n.length === a) return `fn getOutputCoords() -> ${l(a)}{
    let globalIndex = getGlobalIndex();
    return getCoordsFromIndex(globalIndex);
  }
  `;
	let c = "", u = [
		n,
		r,
		i
	];
	for (let e = 0; e < u.length; e++) {
		let t = u[e];
		if (t.length !== 0) {
			if (t.length === 1) c += `let d${t[0]} = i32(globalId[${e}]);`;
			else {
				let n = s(t, "uniforms.outShape");
				c += `var index${e} = i32(globalId[${e}]);`;
				for (let r = 0; r < n.length; r++) c += `let d${t[r]} = index${e} / ${n[r]};`, r === n.length - 1 ? c += `let d${t[r + 1]} = index${e} - d${t[r]} * ${n[r]};` : c += `index${e} = index${e} - d${t[r]} * ${n[r]};`;
			}
		}
	}
	let d = [];
	for (let e = 0; e < o; e++) d.push(`d${e}`);
	let f = l(o), p = `fn getOutputCoords() -> ${f} {
  ${c}
`;
	return d.length === 0 ? p += `return ${f}(0); }` : p += `return ${f}(${d.join(",")}); }`, p;
}
function S(t) {
	let n = "";
	switch (t) {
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
		default: e(!1, () => `Unsupported ${t}D shape`);
	}
	return n;
}
function C(e, t, n) {
	let r = e.length, i = c(t, n), a = `fn setOutputAtIndex(flatIndex : i32, value : ${m(n)}) {
      result[flatIndex] = ${i}(value);
    }

    fn setOutputAtIndexI32(flatIndex : i32, value : ${m(n, "i32")}) {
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
		].slice(0, r), t = l(r);
		a += `
      fn setOutputAtCoords(${e.map((e) => `${e} : i32`).join(", ")}, value : ${m(n)}) {
        let flatIndex = getOutputIndexFromCoords(${t}(${e.join(", ")}));
        setOutputAtIndex(flatIndex${n === 1 ? "" : ` / ${n}`}, value);
      }
      fn setOutputAtCoordsI32(${e.map((e) => `${e} : i32`).join(", ")}, value : ${m(n, "i32")}) {
        let flatIndex = getOutputIndexFromCoords(${t}(${e.join(", ")}));
        setOutputAtIndexI32(flatIndex${n === 1 ? "" : ` / ${n}`}, value);
      }
    `;
	}
	return a;
}
function w(e) {
	return !(e.dispatchLayout.hasOwnProperty("y") && e.dispatchLayout.y?.length !== 0 || e.dispatchLayout.hasOwnProperty("z") && e.dispatchLayout.z?.length !== 0);
}
function T(e, t) {
	return `
     ${u(t)}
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
// lib/patches/webgpu_backend.ts
var E = (t, n) => {
	let r = t.limits.maxComputeWorkgroupsPerDimension, i = n.dispatchLayout, a = n.dispatch;
	if (a.every((e) => e <= r)) return a;
	e(a[0] > r && i.y === void 0 && i.z === void 0, () => "Dispatch size exceeds WebGPU limits in Y or Z dimension.");
	let o = Math.ceil(Math.sqrt(a[0]));
	return o > r ? (o = Math.ceil(Math.cbrt(a[0])), e(o <= r, () => "Total dispatch size exceeds WebGPU maximum."), [
		o,
		o,
		o
	]) : [
		o,
		o,
		1
	];
}, D = class extends p {
	subgroupMaxSize;
	subgroupMinSize;
	constructor(e, t) {
		super(e, t), this.subgroupMaxSize = t?.subgroupMaxSize ?? 0, this.subgroupMinSize = t?.subgroupMinSize ?? 0;
	}
	runWebGPUProgramWithOutputs(t, r, i, o) {
		let s = t.auxiliaryOutputs ?? [];
		e(t.variableNames.length === r.length + s.length && s.every((e, n) => e.name === t.variableNames[r.length + n]), () => "Auxiliary outputs must match the final WebGPU variable bindings."), e(1 + t.variableNames.length <= this.device.limits.maxStorageBuffersPerShaderStage, () => "WebGPU program exceeds the storage buffer binding limit."), e(a(t.outputShape) !== 0 || s.every((e) => a(e.shape) === 0), () => "Empty primary outputs require empty auxiliary outputs.");
		let c = [];
		try {
			return c.push(this.makeTensorInfo(t.outputShape, i)), s.forEach((e) => {
				c.push(this.makeTensorInfo(e.shape, e.dtype));
			}), this.runWebGPUProgram(t, [...r, ...c.slice(1)], i, o, c[0]), a(t.outputShape) === 0 && c.slice(1).forEach((e) => {
				if (e.dtype === "string" || e.dtype === "complex64") throw Error(`Unsupported WebGPU auxiliary output dtype: ${e.dtype}`);
				this.tensorMap.get(e.dataId).values = n(e.dtype, 0);
			}), c;
		} catch (e) {
			throw c.forEach((e) => this.disposeData(e.dataId)), e;
		}
	}
	runWebGPUProgram(e, t, r, s, c) {
		if (c ||= this.makeTensorInfo(e.outputShape, r), a(c.shape) === 0) return this.tensorMap.get(c.dataId).values = n(c.dtype, 0), c;
		this.uploadToGPU(c.dataId), e.dispatch = E(this.device, e);
		let l = t.map((t, n) => {
			if (t.dtype === "complex64") throw Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");
			return this.uploadToGPU(t.dataId), {
				dtype: this.tensorMap.get(t.dataId).dtype,
				shape: t.shape,
				name: e.variableNames[n]
			};
		});
		e.shaderKey = o(e, l, c) + (e.auxiliaryOutputs?.length ? `_outputs:${e.auxiliaryOutputs.map((e) => e.name).join(",")}_components:${e.outputComponent ?? 1}:${e.variableComponents?.join(",") ?? ""}` : "");
		let u = i().getBool("WEBGPU_ENGINE_COMPILE_ONLY");
		return e.shaderKey in this.pipelineCache || (this.pipelineCache[e.shaderKey] = h(this.device, e, l, c, u)), e.pipeline = this.pipelineCache[e.shaderKey], u || this.recordAndSubmit(e, c, t, s), c;
	}
};
export { D as t };
