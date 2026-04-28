migrate((app) => {
    try {
        const existing = app.findCollectionByNameOrId("targets");
        if (existing) {
            console.log("Collection 'targets' is existing, pass create collection.");
            return;
        }
    } catch (e) {
    }
    const collection = new Collection({
        "name": "targets",
        "type": "base",
        "fields": [
            {
                "autogeneratePattern": "[a-z0-9]{15}",
                "help": "",
                "hidden": false,
                "id": "text3208210256",
                "max": 15,
                "min": 15,
                "name": "id",
                "pattern": "^[a-z0-9]+$",
                "presentable": false,
                "primaryKey": true,
                "required": true,
                "system": true,
                "type": "text"
            },
            {
                "autogeneratePattern": "",
                "help": "",
                "hidden": false,
                "id": "text_tgt_addr",
                "max": 0,
                "min": 0,
                "name": "target_address",
                "pattern": "",
                "presentable": true,
                "primaryKey": false,
                "required": true,
                "system": false,
                "type": "text"
            },
            {
                "help": "",
                "hidden": false,
                "id": "sel_job_type",
                "maxSelect": 1,
                "name": "job_type",
                "presentable": false,
                "required": true,
                "system": false,
                "type": "select",
                "values": [
                    "node_exporter",
                    "windows_exporter",
                    "cadvisor",
                    "snmp_exporter",
                    "ipmi_exporter",
                    "blackbox_http",
                    "blackbox_tcp",
                    "blackbox_icmp",
                    "ssl_expiry",
                    "postgres_exporter",
                    "mysql_exporter",
                    "redis_exporter",
                    "rabbitmq_exporter",
                    "nginx_exporter",
                    "app_metrics_fast",
                    "app_metrics_slow",
                    "prometheus_self"
                ]
            },
            {
                "help": "",
                "hidden": false,
                "id": "sel_env",
                "maxSelect": 1,
                "name": "env",
                "presentable": false,
                "required": true,
                "system": false,
                "type": "select",
                "values": [
                    "prod",
                    "infra",
                    "pre-prod",
                    "staging",
                    "dev",
                    "test"
                ]
            },
            {
                "help": "",
                "hidden": false,
                "id": "sel_tier",
                "maxSelect": 1,
                "name": "tier",
                "presentable": false,
                "required": true,
                "system": false,
                "type": "select",
                "values": [
                    "core-infra",
                    "db",
                    "app",
                    "frontend"
                ]
            },
            {
                "help": "",
                "hidden": false,
                "id": "sel_location",
                "maxSelect": 1,
                "name": "location",
                "presentable": false,
                "required": true,
                "system": false,
                "type": "select",
                "values": [
                    "dc-1",
                    "dc-2",
                    "cloud-aws",
                    "cloud-gcp"
                ]
            },
            {
                "autogeneratePattern": "",
                "help": "",
                "hidden": false,
                "id": "text_desc",
                "max": 0,
                "min": 0,
                "name": "description",
                "pattern": "",
                "presentable": false,
                "primaryKey": false,
                "required": false,
                "system": false,
                "type": "text"
            },
            {
                "hidden": false,
                "id": "autodate_created",
                "name": "created",
                "onCreate": true,
                "onUpdate": false,
                "presentable": false,
                "system": true,
                "type": "autodate"
            },
            {
                "hidden": false,
                "id": "autodate_updated",
                "name": "updated",
                "onCreate": true,
                "onUpdate": true,
                "presentable": false,
                "system": true,
                "type": "autodate"
            }
        ],
        "indexes": [
            "CREATE INDEX `idx_target_job` ON `targets` (`target_address`, `job_type`)"
        ],
        "system": false,
        "listRule": "",
        "viewRule": "",
        "createRule": null,
        "updateRule": null,
        "deleteRule": null
    });
    return app.save(collection);
}, (db) => {
    const collection = app.findCollectionByNameOrId("targets");
    return app.delete(collection);
})