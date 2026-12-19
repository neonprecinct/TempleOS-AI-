import { tt as e } from "./dist-Di5OaxMT.js";
import { t } from "./webgpu_backend-CXTdiUk_.js";
import { n } from "./device-CZPGtQBU.js";
// lib/patches/webgpu_base.ts
function r(r) {
	e("webgpu", async () => {
		let e = { powerPreference: r?.powerPreference ?? "high-performance" };
		console.log("Using custom WebGPU backend with power preference:", e.powerPreference);
		let i = await navigator.gpu.requestAdapter(e), a = {}, o = [];
		i.features.has("timestamp-query") && o.push("timestamp-query"), i.features.has("bgra8unorm-storage") && o.push(["bgra8unorm-storage"]), !r?.disableSubgroups && i.features.has("subgroups") && o.push("subgroups"), a.requiredFeatures = o;
		let s = i.limits;
		a.requiredLimits = {
			maxComputeWorkgroupStorageSize: s.maxComputeWorkgroupStorageSize,
			maxComputeWorkgroupsPerDimension: s.maxComputeWorkgroupsPerDimension,
			maxStorageBufferBindingSize: s.maxStorageBufferBindingSize,
			maxBufferSize: s.maxBufferSize,
			maxComputeWorkgroupSizeX: s.maxComputeWorkgroupSizeX,
			maxComputeInvocationsPerWorkgroup: s.maxComputeInvocationsPerWorkgroup
		};
		let c = await i.requestDevice(a), l = "info" in i ? i.info : "requestAdapterInfo" in i ? await i.requestAdapterInfo() : void 0;
		return n(c), new t(c, l);
	}, 3);
}
export { r as registerWebGPUBackend };
