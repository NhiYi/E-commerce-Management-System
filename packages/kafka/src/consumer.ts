
import type { Kafka, Consumer } from "kafkajs";

type TopicConfig = {
  topicName: string;
  topicHandler: (message: any) => Promise<void>;
};

export const createConsumer = (
  kafka: Kafka,
  groupId: string
) => {
  const consumer: Consumer = kafka.consumer({
    groupId,
    allowAutoTopicCreation: false,
    sessionTimeout: 30000,
    heartbeatInterval: 3000,
  });

  let isConnected = false;

  const connect = async () => {
    if (isConnected) return;

    await consumer.connect();

    isConnected = true;

    console.log(
      `[Kafka] Consumer connected: ${groupId}`
    );
  };

  const subscribe = async (topics: TopicConfig[]) => {
    if (!isConnected) {
      await connect();
    }

    if (!topics.length) {
      throw new Error("Kafka topic list is empty");
    }

    const topicNames = topics.map(
      (topic) => topic.topicName
    );

    console.log(
      `[Kafka] Subscribing ${groupId}:`,
      topicNames
    );

    await consumer.subscribe({
      topics: topicNames,
      fromBeginning: true,
    });

    console.log(
      `[Kafka] Subscription successful: ${groupId}`
    );

    await consumer.run({
      eachMessage: async ({
        topic,
        partition,
        message,
      }) => {
        const topicConfig = topics.find(
          (item) => item.topicName === topic
        );

        if (!topicConfig) return;

        const value = message.value?.toString();

        if (!value) return;

        try {
          const data = JSON.parse(value);

          await topicConfig.topicHandler(data);

          console.log(
            `[Kafka] Processed ${topic} - partition ${partition}`
          );
        } catch (error) {
          console.error(
            `[Kafka] Error processing ${topic}:`,
            error
          );

          throw error;
        }
      },
    });
  };

  const disconnect = async () => {
    if (!isConnected) return;

    await consumer.disconnect();

    isConnected = false;

    console.log(
      `[Kafka] Consumer disconnected: ${groupId}`
    );
  };

  return {
    connect,
    subscribe,
    disconnect,
  };
};
