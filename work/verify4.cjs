module.exports=async({qa,assert,log})=>{
const info=await qa(`(()=>{for(const k of ['wood','steel','track','tile'])for(let i=0;i<3;i++)sample(k,i);
for(const k of ['hinge','metal','breath','radio'])foley(k,...eye,.1);return [audio.state,bank.size,[...bank.values()].every(b=>b.duration>=1&&b.duration<=2)]})()`);log(JSON.stringify(info));assert(info[1]>=16&&info[2])}
