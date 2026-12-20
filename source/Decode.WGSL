// Generic blocked matrix-vector multiply for the TempleOS GPU driver.
// Each work item computes one row. No knowledge of model, tokens or sampling.
@group(0) @binding(0) var<storage,read> matrix:array<u32>;
@group(0) @binding(1) var<storage,read> vector:array<f32>;
@group(0) @binding(2) var<storage,read_write> output:array<f32>;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid:vec3<u32>){
  let row=gid.x;
  let count=arrayLength(&vector)/32u;
  if (row>=arrayLength(&output)) {return;}
  var sum=0.0;
  for(var j=0u;j<count;j++){
    let p=(row*count+j)*10u;
    let scale=bitcast<f32>(matrix[p]);
    let bias=bitcast<f32>(matrix[p+1u]);
    var acc=0.0;
    var total=0.0;
    for(var k=0u;k<8u;k++){
      let word=matrix[p+2u+k];
      let q=vec4<f32>(bitcast<vec4<i32>>(vec4<u32>(word)<<vec4<u32>(24,16,8,0))>>vec4<u32>(24));
      let idx=j*32u+k*4u;
      let v=vec4<f32>(vector[idx],vector[idx+1u],vector[idx+2u],vector[idx+3u]);
      acc+=dot(v,q);
      total+=dot(v,vec4<f32>(1));
    }
    sum+=acc*scale+bias*total;
  }
  output[row]=sum;
}
