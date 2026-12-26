import {test} from 'node:test';
import assert from 'node:assert/strict';
import {profile} from '../src/paper.js';
import {project} from '../src/orbit.js';

test('the paper wraps the roller without stretching or dipping into the stack',()=>{
  for(let n=0;n<100;n++){
    for(let phase=0;phase<12;phase++){
      const points=profile(n,phase);
      const rest=.782+.0062*(n+1);
      let length=0;
      points.forEach(([y,z],i)=>{
        assert(Number.isFinite(y)&&Number.isFinite(z));
        assert(z>=rest-1e-6);
        if(i)length+=Math.hypot(y-points[i-1][0],z-points[i-1][1]);
      });
      assert(Math.abs(length-5.42/2.1)<.005);
      if(phase>=8)assert.deepEqual(points[0],[-3.388,rest]);
    }
  }
});
test('every loose sheet rises in the paper layer at every machine angle',()=>{
  for(let yaw=-16;yaw<=16;yaw++){
    const {point}=project(yaw);
    for(const x of [-2.71,2.71])for(const y of [-3.388,-3.388+5.42/2.1]){
      let previous=point(x,y,.782).y;
      for(let count=1;count<=99;count++){
        const p=point(x,y,.782+.0062*count);
        assert(p.x>.125&&p.x<.875&&p.y>.5&&p.y<.90);
        assert(p.y<previous);
        previous=p.y;
      }
    }
  }
});
