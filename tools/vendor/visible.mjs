// Writes the invisible characters in the files given as escapes, so a reader sees them.
import fs from 'node:fs'
for (const file of process.argv.slice(2)) {
  const was = fs.readFileSync(file, 'utf8')
  const now = was.replace(/[\u00ad\u061c\u180e\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufe00-\ufe0f\ufeff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))
  if (now !== was) fs.writeFileSync(file, now)
}
