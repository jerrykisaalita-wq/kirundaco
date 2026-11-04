import fs from 'fs';
import readline from 'readline';

async function getCanvas() {
  const fileStream = fs.createReadStream('C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4/.system_generated/logs/transcript_full.jsonl');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });
  for await (const line of rl) {
    if (line.includes('LadyJusticeCanvas.tsx') && line.includes('write_file')) {
      const parsed = JSON.parse(line);
      if (parsed.step_index < 1100 && parsed.step_index >= 900) {
        const tc = parsed.tool_calls.find(t => t.name === 'write_file' && t.args.Path.includes('LadyJusticeCanvas.tsx'));
        if (tc) {
          console.log('Found in step', parsed.step_index, 'Total length:', tc.args.Content.length);
          fs.writeFileSync('scripts/initial_canvas_backup.tsx', tc.args.Content);
          break;
        }
      }
    }
  }
}
getCanvas();

