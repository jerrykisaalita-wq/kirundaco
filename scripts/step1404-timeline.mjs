import fs from 'fs';

const text = fs.readFileSync('C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4/.system_generated/logs/transcript_full.jsonl', 'utf8');
const lines = text.split('\n');

const obj = JSON.parse(lines[1404]);
const c = obj.tool_calls[0].args.Content;
const idx = c.indexOf('STEP 2 -> STEP 3');
console.log(c.substring(idx, idx + 2500));
