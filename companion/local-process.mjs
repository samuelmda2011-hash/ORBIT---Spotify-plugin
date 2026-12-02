import {spawn} from 'node:child_process';

export function runLocal(executable, args, {signal, timeout=10000, input, limit=240000, cwd, env}={}) {
  const bound = AbortSignal.any([signal, AbortSignal.timeout(timeout)].filter(Boolean));
  return new Promise((resolve, reject) => {
    const child = spawn(executable, args, {signal:bound,cwd,env,windowsHide:true,stdio:['pipe','pipe','pipe']});
    let stdout = '', stderr = '';
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', chunk => {
      stdout += chunk;
      if (stdout.length > limit) {
        child.kill();
        reject(new Error('Saída local excedeu o limite.'));
      }
    });
    child.stderr.on('data', chunk => { stderr = (stderr + chunk).slice(-5000); });
    child.on('error', reject);
    child.stdin.on('error', () => {});
    child.on('close', code => {
      if (bound.aborted) reject(bound.reason);
      else resolve({code,stdout,stderr});
    });
    child.stdin.end(input,'utf8');
  });
}
