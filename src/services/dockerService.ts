import fs from "node:fs";
import path from "node:path";
import { createDockerClient } from "@/lib/dockerClient";

export type DockerBuildProgressHandler = (line: string) => void;

const { client, socketPath } = createDockerClient();

async function ensureDockerReady() {
  try {
    await client.ping();
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Docker is not responding.";
    throw new Error(`Unable to reach Docker at ${socketPath}. ${detail}`);
  }
}

export function getDockerSocketPath() {
  return socketPath;
}

function streamBuildOutput(stream: NodeJS.ReadableStream, onProgress?: DockerBuildProgressHandler) {
  return new Promise<void>((resolve, reject) => {
    let buffered = "";

    stream.on("data", (chunk: Buffer | string) => {
      buffered += chunk.toString();

      let newlineIndex = buffered.indexOf("\n");
      while (newlineIndex >= 0) {
        const line = buffered.slice(0, newlineIndex).trim();
        buffered = buffered.slice(newlineIndex + 1);

        if (line) {
          onProgress?.(line);
        }

        newlineIndex = buffered.indexOf("\n");
      }
    });

    stream.on("end", () => {
      const tail = buffered.trim();
      if (tail) {
        onProgress?.(tail);
      }
      resolve();
    });

    stream.on("error", reject);
  });
}

export async function buildDockerImage({
  contextPath,
  tag,
  onProgress
}: {
  contextPath: string;
  tag: string;
  onProgress?: DockerBuildProgressHandler;
}) {
  const absoluteContextPath = path.resolve(contextPath);
  if (!fs.existsSync(absoluteContextPath)) {
    throw new Error(`Build context does not exist: ${absoluteContextPath}`);
  }

  await ensureDockerReady();

  const buildStream = await new Promise<NodeJS.ReadableStream>((resolve, reject) => {
    client.buildImage(
      {
        context: absoluteContextPath,
        src: ["Dockerfile"]
      },
      {
        t: tag
      },
      (error, stream) => {
        if (error) {
          reject(error);
          return;
        }

        if (!stream) {
          reject(new Error("Docker did not return a build stream."));
          return;
        }

        resolve(stream);
      }
    );
  });

  await streamBuildOutput(buildStream, onProgress);

  const image = client.getImage(tag);
  const inspect = await image.inspect().catch(() => null);

  return {
    imageId: inspect?.Id ?? tag,
    tag
  };
}

export async function runDockerContainer({
  image,
  portMapping,
  name
}: {
  image: string;
  portMapping: {
    containerPort: number;
    hostPort: number;
    hostIp?: string;
  };
  name?: string;
}) {
  await ensureDockerReady();

  const container = await client.createContainer({
    Image: image,
    name,
    HostConfig: {
      PortBindings: {
        [`${portMapping.containerPort}/tcp`]: [
          {
            HostIp: portMapping.hostIp || "127.0.0.1",
            HostPort: String(portMapping.hostPort)
          }
        ]
      }
    },
    ExposedPorts: {
      [`${portMapping.containerPort}/tcp`]: {}
    }
  });

  await container.start();

  return {
    containerId: container.id
  };
}
