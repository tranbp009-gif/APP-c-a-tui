import { copyFile, mkdir } from "node:fs/promises";

await mkdir("dist", { recursive: true });

for (const file of ["weather.html", "weather.css", "weather.js"]) {
  await copyFile(file, `dist/${file}`);
}

await copyFile("weather.html", "dist/index.html");
console.log("Weather site built in dist/");
