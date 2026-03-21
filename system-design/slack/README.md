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

----
### Context & Problem(vi)
![Slack Job Queue 2](../../images/old_redis_architecture.svg)

- Slack dùng job queue cho mọi thứ: message post, push notification, URL unfurl, billing — xử lý hơn 1.4 tỷ jobs/ngày, peak 33,000 jobs/giây.
- Hệ thống cũ dùng Redis-only. Vấn đề nổ ra khi có production outage: resource contention ở database layer làm job xử lý chậm lại → Redis đầy memory → không enqueue được job mới. Tệ hơn nữa là để dequeue cũng cần một chút free memory, nên khi DB contention giải quyết xong, job queue vẫn bị lock và phải manual intervention để recover.
- Sau post-mortem, họ xác định 5 vấn đề cốt lõi:
- 1. Memory cliff — Redis không có headroom, enqueue nhanh hơn dequeue một chút là chết
- 2. Complete bipartite graph — mọi client phải kết nối tới mọi Redis instance, operational nightmare
- 3. Worker scaling paradox — thêm worker = thêm polling = Redis càng bị overload
- 4. O(n) dequeue — dequeue tốn công sức tỷ lệ với độ dài queue, queue dài càng khó empty
- 5. Unclear semantics — engineer không dám dùng vì behavior không predictable


### Solution: Kafka làm buffer trước Redis

![Slack Job Queue 2](../../images/new_kafka_redis_architecture.svg)

- Thay vì rewrite toàn bộ, Slack chọn hướng incremental — thêm Kafka phía trước Redis thay vì replace Redis. Lý do: thay Redis bằng Kafka outright sẽ cần thay đổi toàn bộ application logic cho scheduling, deduplication, execution.
- Họ xây 2 component mới bằng Go: Kafkagate (HTTP gateway để web app PHP enqueue vào Kafka) và JQRelay (service relay job từ Kafka sang Redis với rate limiting).

- Một số quyết định thiết kế thú vị:
  
- Kafkagate ưu tiên availability over consistency — chỉ chờ leader acknowledge, không chờ replication. Giảm latency nhưng có risk mất job nếu broker die trước khi replicate.
- JQRelay dùng Consul lock để self-configure — mỗi instance tự acquire lock trên Kafka topic; nếu mất lock thì release và restart để instance khác pick up. Chạy trên EC2 auto-scaling group nên failure tự heal.
- AZ-aware routing — Kafkagate instances được route ưu tiên trong cùng availability zone để giảm latency và inter-AZ transfer cost.
- Rollout không có downtime — họ double-write vào cả Redis và Kafka song song, JQRelay chạy "shadow mode" drop jobs, rồi dần dần verify correctness qua heartbeat canaries cho 1600 Kafka partitions trước khi fully switch.

  

## Kafka 🤝 Slack’s Data Warehouse

![Slack Data Warehouse](../../images/slack-3.avif)

In 2017, Slack shared that Kafka is also used to collect data (logs, jobs, etc) & push it to their data warehouse in S3.

They used Pinterest’s Secor library as the service that persists Kafka messages to S3. (really a sink connector equivalent)




## Kafka 🤝 Slack’s Distributed Tracing Events

Another use case they have is shepherding distributed tracing events into the appropriate data stores for visualization purposes.

This is at the following scale:

310M traces a day (3587/s)

8.5 spans a day (98.3k/s)







