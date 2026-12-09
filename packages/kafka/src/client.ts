
import { Kafka, logLevel } from "kafkajs";

export const createKafkaClient = (service: string) => {
  const brokers = (
    process.env.KAFKA_BROKERS ||
    "127.0.0.1:9094,127.0.0.1:9095,127.0.0.1:9096"
  )
    .split(",")
    .map((broker) => broker.trim())
    .filter(Boolean);

  return new Kafka({
    clientId: service,
    brokers,

    connectionTimeout: 10000,
    requestTimeout: 30000,

    retry: {
      initialRetryTime: 1000,
      maxRetryTime: 30000,
      retries: 10,
    },

    logLevel: logLevel.INFO,

    socketFactory: ({ host, port, ssl, onConnect }) => {
      // Sử dụng IPv4 cho Kafka chạy trên máy local.
      const hostname =
        host === "localhost" ? "127.0.0.1" : host;

      if (ssl) {
        return tls.connect(
          {
            host: hostname,
            port,
            ...(typeof ssl === "object" ? ssl : {}),
          },
          onConnect
        );
      }

      return net.connect(
        {
          host: hostname,
          port,
        },
        onConnect
      );
    },
  });
};

import net from "node:net";
import tls from "node:tls";
