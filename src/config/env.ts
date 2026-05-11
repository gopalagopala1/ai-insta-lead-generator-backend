import dotenv from "dotenv";

dotenv.config();

const parsePort = (value: string | undefined): number => {
  const port = Number(value);

  if (!Number.isInteger(port) || port <= 0) {
    return 5001;
  }

  return port;
};

export const env = {
  port: parsePort(process.env.PORT)
};
