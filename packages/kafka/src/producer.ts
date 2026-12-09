
import { Partitioners } from "kafkajs";
import type { Kafka, Producer } from "kafkajs";

export const createProducer = (kafka: Kafka) => {
  const producer: Producer = kafka.producer({
    createPartitioner: Partitioners.LegacyPartitioner,
    allowAutoTopicCreation: false,
  });

  let isConnected = false;

  const connect = async () => {
    if (isConnected) return;

    await producer.connect();

    isConnected = true;

    console.log("[Kafka] Producer connected");
  };

  const send = async (
    topic: string,
    message: object
  ) => {
    if (!topic.trim()) {
      throw new Error("Kafka topic is required");
    }

    if (!isConnected) {
      await connect();
    }

    try {
      await producer.send({
        topic,
        acks: -1,
        messages: [
          {
            value: JSON.stringify(message),
          },
        ],
      });

      console.log(`[Kafka] Message sent: ${topic}`);
    } catch (error) {
      console.error(
        `[Kafka] Failed to send ${topic}:`,
        error
      );

      throw error;
    }
  };

  const disconnect = async () => {
    if (!isConnected) return;

    await producer.disconnect();

    isConnected = false;

    console.log("[Kafka] Producer disconnected");
  };

  return {
    connect,
    send,
    disconnect,
  };
};
