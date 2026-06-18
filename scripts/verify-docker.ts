import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { buildDockerImage, runDockerContainer } from "@/services/dockerService";
import { dockerConnection } from "@/lib/dockerClient";

async function main() {
  await dockerConnection.ping();

  const workDir = await fs.mkdtemp(path.join(os.tmpdir(), "flowforge-docker-"));
  const imageTag = `flowforge-verification:${randomUUID().slice(0, 8)}`;
  const containerName = `flowforge-verification-${randomUUID().slice(0, 8)}`;

  await fs.writeFile(
    path.join(workDir, "Dockerfile"),
    [
      "FROM node:20-alpine",
      "WORKDIR /app",
      "COPY server.js /app/server.js",
      'EXPOSE 3000',
      'CMD ["node", "server.js"]',
      ""
    ].join("\n")
  );

  await fs.writeFile(
    path.join(workDir, "server.js"),
    [
      "const http = require('http');",
      "const port = 3000;",
      "http.createServer((req, res) => {",
      "  res.writeHead(200, { 'content-type': 'text/plain' });",
      "  res.end('flowforge docker verification ok\\n');",
      "}).listen(port, '0.0.0.0', () => {",
      "  console.log(`server listening on ${port}`);",
      "});",
      ""
    ].join("\n")
  );

  console.log(`Building image ${imageTag} from ${workDir}`);
  const buildResult = await buildDockerImage({
    contextPath: workDir,
    tag: imageTag,
    onProgress: (line) => console.log(line)
  });

  console.log(`Built image id: ${buildResult.imageId}`);

  const containerResult = await runDockerContainer({
    image: imageTag,
    name: containerName,
    portMapping: {
      containerPort: 3000,
      hostPort: 3001
    }
  });

  console.log(`Container started: ${containerResult.containerId}`);
  console.log("Verification complete. Open http://127.0.0.1:3001 or run `docker ps` to confirm the container is running.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
