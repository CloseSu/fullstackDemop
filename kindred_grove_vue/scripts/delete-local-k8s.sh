#!/usr/bin/env bash
set -euo pipefail

APP_NAME="kindred-grove-vue"
NAMESPACE="${NAMESPACE:-kindred-grove}"

kubectl -n "$NAMESPACE" delete service "$APP_NAME" --ignore-not-found
kubectl -n "$NAMESPACE" delete deployment "$APP_NAME" --ignore-not-found

echo "Deleted $APP_NAME resources from namespace $NAMESPACE."
