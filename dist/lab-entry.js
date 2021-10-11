import { area } from './narrowing.js';
import { first, pick } from './generics.js';
import { readTextInput } from './dom-typing.js';
const user = { name: 'ada', role: 'dev' };
const lines = [];
lines.push(`pick role → ${pick(user, 'role')}`);
lines.push(`first [1,2] → ${first([1, 2])}`);
lines.push(`area circle → ${area({ kind: 'circle', r: 2 }).toFixed(2)}`);
const out = document.getElementById('out');
if (out) {
    const input = document.getElementById('probe');
    if (input)
        input.addEventListener('input', () => {
            try {
                lines[3] = `readTextInput → ${readTextInput('probe')}`;
                out.textContent = lines.join('\n');
            }
            catch (err) {
                out.textContent = String(err);
            }
        });
    out.textContent = lines.join('\n');
}
