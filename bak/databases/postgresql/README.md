# just use postgres

The argument in 2-minute summary is:

If your team is already using Postgres, then before adding another system to your stack, check if Postgres can support it. Chances are - it can. (unless you’re at Google scale)
Because Postgres is so extendable and mature, a lot of features that compete with auxiliary systems have been introduced:

Redis → CREATE UNLOGGED TABLE

MongoDB → jsonb (https://github.com/databendlabs/jsonb)

ElasticSearch → tsvector / tsquery

Snowflake/OLAP → pg_lake / pg_duckdb / pg_mooncake

AI Vector DBs → pgvector / pgai

Queues → pgmq

Clickhouse → timescaledb 2

## The Missing Link
Kafka is immensely powerful, and very useful! It has a lot of features Postgres doesn’t - the Connect ecosystem, the schema evolution, tiered storage, Diskless.

But… if you don’t need those features - isn’t Postgres just as good?

Yes and no.

Yes: technically, the storage engine is good enough.

No: the UX isn’t there. You need to build your own client (SQL INSERT statements) and your own table setup. It isn’t that much work (I did this in my tests), but rolling your own contraption isn’t everyone’s cup of tea

I am on record saying someone should create a pg_kafka extension. Until then, we have the following projects:

- queen (brand new, looks promising): [github.com/smartpricing/queen](https://github.com/smartpricing/queen)
- message-db (last commit was 3y ago): [github.com/message-db/message-db](https://github.com/message-db/message-db)
- Tansu - a diskless Kafka broker that can use Postgres as a storage back end (Kafka API). I recorded a 3hr30m podcast with the creator recently: [github.com/tansu-io/tansu](https://github.com/tansu-io/tansu)