@group(0) @binding(0) var<storage,read> a:array<i32>;
@group(0) @binding(1) var<storage,read> b:array<i32>;
@group(0) @binding(2) var<storage,read_write> out:array<i32>;
@compute @workgroup_size(1)
fn main(@builtin(global_invocation_id) p:vec3<u32>) {
  var sum=0i;
  for(var k=0u;k<3u;k++) { sum+=a[p.y*3u+k]*b[k*2u+p.x]; }
  out[p.y*2u+p.x]=sum;
}
