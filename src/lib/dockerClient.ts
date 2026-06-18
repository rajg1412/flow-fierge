import Docker from "dockerode";

function resolveDockerSocketPath() {
  if (process.env.DOCKER_HOST_SOCKET) {
    return process.env.DOCKER_HOST_SOCKET;
  }

  if (process.platform === "win32") {
    return "//./pipe/docker_engine";
  }

  return "/var/run/docker.sock";
}

function createDockerConnectionError(socketPath: string, cause?: unknown) {
  const detail = cause instanceof Error ? cause.message : "Docker socket is not accessible.";
  return new Error(
    `Unable to connect to Docker at ${socketPath}. Make sure Docker Desktop/Engine is running and the socket is mounted or accessible. ${detail}`
  );
}

export function createDockerClient() {
  const socketPath = resolveDockerSocketPath();
  const client = new Docker({ socketPath });

  client.modem?.setTimeout?.(30_000);

  return {
    client,
    socketPath,
    async ping() {
      try {
        await client.ping();
        return true;
      } catch (error) {
        throw createDockerConnectionError(socketPath, error);
      }
    }
  };
}

export const dockerConnection = createDockerClient();
