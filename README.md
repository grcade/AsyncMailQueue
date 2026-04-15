# Async Task Processing with Queues (Node.js + BullMQ)



This project is less about sending emails and more about understanding how real systems behave under load.
The email sending is just a placeholder for any external, slow operation that you wouldn’t want to block your API with.

## Overview

This project started as a simple experiment to understand why synchronous systems fail under load and how queues actually solve real backend problems.

Instead of just reading theory, I built the same flow twice:

* first without queues (blocking, slow, fragile)
* then with queues (async, scalable, fault-tolerant)

The difference in behavior is the whole point of this project.

---

## What this project does

A simple task creation API where each task triggers an email sending process.

But instead of sending the email directly inside the request:

* tasks are pushed to a queue
* workers process them in the background
* failures are handled with retries

---

## Tech Stack

* Node.js (Express)
* Redis
* BullMQ

---

## Architecture

### Before (synchronous)

Request → DB → Email (blocking) → Response

Problems:

* high latency (~3s)
* low throughput
* request fails if email fails
* no retry mechanism

---

### After (queue-based)

Request → DB → Queue → Response
↓
Worker → Email

What changed:

* API no longer waits for email
* failures are isolated
* system handles load much better

---

## Features implemented

### 1. Background Job Processing

* Email sending moved to a worker
* API stays fast and non-blocking

---

### 2. Retry Mechanism

* Automatic retries for temporary failures (you can also add exponential backoff)

Example:

* attempt 1 → fail
* attempt 2 → retry after delay
* attempt 3 → final attempt

---

### 3. Failure Classification

Simulated two types of failures:

* temporary (network-like issues)
* permanent (invalid email)

System handles them differently:

* temporary → retried
* permanent → marked failed (no retries)

---



### 4. Load Testing

Used autocannon to simulate concurrent users.

Observations:

Without queue:

* latency ~3000ms
* ~1–15 req/sec
* system blocks

With queue:

* latency ~1000ms (email removed from request path)
* ~40–50 req/sec
* system stable under load

---

## Key Learnings

* async ≠ faster, it means decoupled
* queues don’t reduce work, they control when and how it happens
* retries are useless without failure classification
* coupling external systems (like email) to request lifecycle is a bad idea
* increasing concurrency does not fix bad architecture
* systems fail in subtle ways under load (logging, blocking, etc.)

---

## How to run

### 1. Start Redis

```bash
docker run -d -p 6379:6379 redis
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run API

```bash
node server.js
```

### 4. Run worker

```bash
node worker.js
```

---

## Load Testing

```bash
autocannon -c 50 -d 10 \
  -m POST \
  -H "Content-Type: application/json" \
  http://localhost:3000/task
```

---
