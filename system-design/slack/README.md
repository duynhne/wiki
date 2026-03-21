# How Slack uses Apache Kafka

## Slack 🤝 Kafka Job Queue

![Slack Job Queue 1](../../images/slack-1.avif)

![Slack Job Queue 2](../../images/slack-2.png)

Slack started their Kafka journey with… Redis.

They initially used Redis as a queue for async processing of any tasks that were too slow for a web request - e.g unfurling links, notifications, search index updates, etc.


They had a big incident.

A database slowdown lead to a:

job execution slowdown which lead to:

Redis hitting its memory limit.

When Redis exhausts memory, it doesn’t allow you to enqueue new jobs. Slack lost data during this incident (the jobs they couldn’t enqueue).

And ultimately - Redis got completely stuck. It turns out dequeueing something from Redis requires a tiny amount of memory too. 😬


They solved this by migrating to Kafka. Incrementally.

They first placed Kafka in front of Redis to act as a durable store.

kafkagate, an HTTP proxy, was written & placed in front of Kafka for their PHP web apps to interface with.
Kafkagate exposes a simple HTTP POST interface whereby each request contains a Kafka topic, partition, and content. Using the Sarama golang driver for Kafka, it simply relays the incoming HTTP request into Kafka and returns the success/failure of the operation. 
https://github.com/IBM/sarama

https://slack.engineering/scaling-slacks-job-queue/





## Kafka 🤝 Slack’s Data Warehouse

![Slack Data Warehouse](../../images/slack-3.avif)

In 2017, Slack shared that Kafka is also used to collect data (logs, jobs, etc) & push it to their data warehouse in S3.

They used Pinterest’s Secor library as the service that persists Kafka messages to S3. (really a sink connector equivalent)




## Kafka 🤝 Slack’s Distributed Tracing Events

Another use case they have is shepherding distributed tracing events into the appropriate data stores for visualization purposes.

This is at the following scale:

310M traces a day (3587/s)

8.5 spans a day (98.3k/s)







