# 🎯 Targets-SSoT

**Targets-SSoT** (Single Source of Truth) is a lightweight control plane for managing Prometheus targets. It provides a user-friendly Web UI for endpoint administration and automatically synchronizes them with Prometheus configuration via File Service Discovery.

[![License: BSD-3](https://img.shields.io/badge/License-BSD--3--Clause-blue.svg)](LICENSE)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](docker-compose.yml)
[![Prometheus](https://img.shields.io/badge/Prometheus-SD-orange.svg)](https://prometheus.io/)

## 📖 Concept
In large-scale infrastructures, editing static Prometheus configs or scattered JSON files leads to human error and "configuration drift". **Targets-SSoT** acts as the definitive source of truth:

1. **Input data via UI:** Define IP addresses, job types, locations, and environments.
2. **Instant Generation:** The system generates optimized JSON files for Prometheus `file_sd_configs` in milliseconds.
3. **Auto-Discovery:** Prometheus picks up changes automatically without requiring a reload.

## ✨ Key Features
- 🖼️ **Web Interface:** Manage targets without touching JSON/YAML syntax.
- ⚡ **Zero Latency:** Files are updated immediately after clicking "Save" thanks to JS Hooks.
- 🏷️ **Rich Metadata:** Every metric is enriched with `env`, `tier`, and `location` labels automatically.
- 🛡️ **Validation:** Select-fields prevent typos in environment names or job types.
- 📦 **Zero-Config:** Database schema and automation logic deploy automatically on the first run.

## 🚦 SRE Impact Matrix
Targets-SSoT is designed to support business-aligned monitoring and alerting:

| Environment | Impact Tier | Description |
| :--- | :--- | :--- |
| `prod` / `infra` | 🔴 **OUTAGE** | Core infrastructure down. Alerting 24/7. |
| `prod` | 🟠 **DEGRADED** | Service degradation or loss of redundancy. |
| `staging` | 🟡 **DISRUPTION** | Staging issues blocking development/QA. |
| `dev` / `test` | 🔵 **NOTICE** | Technical notifications, no business impact. |


## 🚀 Quick Start
### 1. Clone repo
```bash
git clone https://github.com/darthGit/targets-ssot.git
cd targets-ssot
```

### 2. Run via Docker Compose
```bash
docker compose up -d
```

### 2. Configure Prometheus
Add the path to the generated files folder in your `prometheus.yml`:
```yaml
scrape_configs:
  - job_name: 'node_exporter'
    file_sd_configs:
      - files: ['/etc/prometheus/targets/targets_node_exporter.json']
```

### 3. Add Your First Target
Navigate to `http://localhost:8080/_/`, create an admin account, and add a record to the `targets` collection.

## 🛠 Technical Stack
- **Engine:** [PocketBase](https://pocketbase.io/) (SQLite + Go)
- **Processing:** Bash + JQ
- **Service Discovery:** Prometheus File SD
- **Orchestration:** Docker


# License

Targets-SSoT is licensed under the **BSD-3-Clause** license.

See [LICENSE.md](https://github.com/darthGit/targets-ssot/blob/main/LICENSE.md) for full license text.
