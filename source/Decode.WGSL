// One workgroup decodes one character using the v1 TempleGPT-1M layout.
@group(0) @binding(0) var<storage,read> w:array<f32>;
@group(0) @binding(1) var<storage,read> input:array<u32>;
@group(0) @binding(2) var<storage,read_write> kv:array<f32>;
@group(0) @binding(3) var<storage,read_write> output:array<u32>;
var<workgroup> x:array<f32,128>;
var<workgroup> norm:array<f32,128>;
var<workgroup> qkv:array<f32,384>;
var<workgroup> hidden:array<f32,512>;
var<workgroup> scores:array<f32,1024>;
var<workgroup> logits:array<f32,128>;

fn rms(i:u32,offset:u32) {
  var sum=0.0;
  for(var j=0u;j<128u;j++){sum+=x[j]*x[j];}
  norm[i]=x[i]*inverseSqrt(sum/128.0+1e-8)*w[offset+i];
}
fn linear(offset:u32,stride:u32)->f32 {
  var sum=0.0;
  for(var j=0u;j<128u;j++){sum+=norm[j]*w[offset+j*stride];}
  return sum;
}
fn rotate(i:u32,t:u32)->f32 {
  let a=f32(t)*pow(10000.0,-f32(i&30u)/32.0);
  let sign=select(-1.0,1.0,(i&1u)==1u);
  return qkv[i]*cos(a)+sign*qkv[i^1u]*sin(a);
}
@compute @workgroup_size(128)
fn main(@builtin(local_invocation_index) i:u32) {
  let t=min(input[1],255u);
  let head=i/32u;
  x[i]=w[128u*min(input[0],127u)+i];
  for(var layer=0u;layer<5u;layer++){
    let b=16384u+layer*196864u;
    let cache=layer*65536u;
    workgroupBarrier();
    rms(i,b);
    workgroupBarrier();
    for(var z=0u;z<384u;z+=128u){
      qkv[z+i]=linear(b+128u+z+i,384u);
    }
    workgroupBarrier();
    let query=rotate(i,t);
    kv[cache+t*256u+i]=rotate(i+128u,t);
    kv[cache+t*256u+128u+i]=qkv[256u+i];
    storageBarrier();
    norm[i]=query;
    workgroupBarrier();
    for(var p=i%32u;p<=t;p+=32u){
      var s=0.0;
      for(var j=0u;j<32u;j++){
        let c=head*32u+j;
        s+=norm[c]*kv[cache+p*256u+c];
      }
      scores[head*256u+p]=s*0.1767766953;
    }
    workgroupBarrier();
    var peak=-1e30;
    for(var j=0u;j<=t;j++){peak=max(peak,scores[head*256u+j]);}
    var sum=0.0;
    var weighted=0.0;
    for(var j=0u;j<=t;j++){
      let a=exp(scores[head*256u+j]-peak);
      sum+=a;
      weighted+=a*kv[cache+j*256u+128u+i];
    }
    norm[i]=weighted/sum;
    workgroupBarrier();
    x[i]+=linear(b+49280u+i,128u);
    workgroupBarrier();
    rms(i,b+65664u);
    workgroupBarrier();
    for(var j=i;j<512u;j+=128u){
      let h=linear(b+131328u+j,512u);
      hidden[j]=0.5*h*(1.0+tanh(0.7978845608*(h+0.044715*h*h*h)));
    }
    workgroupBarrier();
    var delta=0.0;
    for(var j=0u;j<512u;j++){delta+=hidden[j]*w[b+65792u+j*128u+i];}
    x[i]+=delta;
  }
  workgroupBarrier();
  rms(i,1000704u);
  workgroupBarrier();
  logits[i]=linear(i*128u,1u);
  output[i+1u]=bitcast<u32>(logits[i]);
  workgroupBarrier();
  if(i==0u){
    var best=0u;
    for(var j=10u;j<=104u;j++){
      if(logits[j]>logits[best]){best=j;}
    }
    output[0]=best;
  }
}
