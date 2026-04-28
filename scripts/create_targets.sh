#!/bin/bash

DB_PATH="/pb/pb_data/data.db"

cd $TARGETS_PATH || exit 1

RAW_DATA=$(sqlite3 "file:$DB_PATH?mode=ro" "SELECT json_group_array(json_object('target_address', target_address, 'job_type', job_type, 'env', env, 'tier', tier, 'location', location, 'description' , description)) FROM targets;")

EXISTING_FILES=$(ls targets_*.json 2>/dev/null)

CURRENT_JOBS=$(echo "$RAW_DATA" | jq -r '.[].job_type' | sort -u)

for JOB in $CURRENT_JOBS; do
  echo "$RAW_DATA" | jq --arg job "$JOB" '[
    .[] | select(.job_type == $job) | {
      targets: [.target_address],
      labels: { env: .env, tier: .tier,  location: .location, description: .description}
    }
  ]' > "targets_${JOB}.json"
done

CURRENT_JOBS_SPACE=$(echo "$CURRENT_JOBS" | tr '\n' ' ')

for FILE in $EXISTING_FILES; do
  JOB_NAME=$(echo "$FILE" | sed 's/targets_//;s/.json//')
  
  if [[ ! " $CURRENT_JOBS_SPACE " =~ " $JOB_NAME " ]]; then
    echo "[]" > "$FILE"
    echo "Job $JOB_NAME no longer in DB, clearing $FILE"
  fi
done