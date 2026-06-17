#!/usr/bin/env bash
set -euo pipefail

APP_NAME="kindred-grove-vue"
NAMESPACE="${NAMESPACE:-kindred-grove}"
IMAGE="${IMAGE:-kindred-grove-vue:local}"
LOCAL_PORT="${LOCAL_PORT:-8088}"
BUILD_IMAGE=true
LOAD_KIND_IMAGE=true
PORT_FORWARD=false

usage() {
  cat <<USAGE
Usage: $(basename "$0") [options]

Build and deploy the Kindred Grove Vue static frontend to the current local Kubernetes context.

Options:
  --no-build       Skip docker build and only apply Kubernetes manifests.
  --skip-kind-load Skip loading the image into a kind cluster.
  --port-forward  Keep a kubectl port-forward open after deployment.
  -h, --help      Show this help message.

Environment:
  NAMESPACE   Kubernetes namespace. Default: kindred-grove
  IMAGE       Local image tag. Default: kindred-grove-vue:local
  LOCAL_PORT  Port used by --port-forward. Default: 8088
USAGE
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --no-build)
      BUILD_IMAGE=false
      shift
      ;;
    --skip-kind-load)
      LOAD_KIND_IMAGE=false
      shift
      ;;
    --port-forward)
      PORT_FORWARD=true
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

require_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "Missing required command: $1" >&2
    exit 1
  fi
}

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
K8S_DIR="$APP_DIR/k8s"

require_cmd kubectl
if [[ "$BUILD_IMAGE" == true ]]; then
  require_cmd docker
fi

KUBE_CONTEXT="$(kubectl config current-context)"
echo "Using Kubernetes context: $KUBE_CONTEXT"

if [[ "$BUILD_IMAGE" == true ]]; then
  if [[ "$KUBE_CONTEXT" == minikube* ]] && command -v minikube >/dev/null 2>&1; then
    echo "Building image inside minikube Docker daemon: $IMAGE"
    eval "$(minikube docker-env)"
  else
    echo "Building local image: $IMAGE"
  fi

  docker build -t "$IMAGE" "$APP_DIR"

  if [[ "$KUBE_CONTEXT" == kind-* && "$LOAD_KIND_IMAGE" == true ]]; then
    require_cmd kind
    KIND_CLUSTER="${KUBE_CONTEXT#kind-}"
    echo "Loading image into k8ind cluster: $KIND_CLUSTER"
    kind load docker-image "$IMAGE" --name "$KIND_CLUSTER"
  fi
fi

echo "Applying manifests to namespace: $NAMESPACE"
kubectl create namespace "$NAMESPACE" --dry-run=client -o yaml | kubectl apply -f -
kubectl -n "$NAMESPACE" apply -f "$K8S_DIR/deployment.yaml" -f "$K8S_DIR/service.yaml"
kubectl -n "$NAMESPACE" set image "deployment/$APP_NAME" "web=$IMAGE"
kubectl -n "$NAMESPACE" rollout status "deployment/$APP_NAME"

echo
echo "Deployment is ready."
echo "Open it locally with:"
echo "  kubectl -n $NAMESPACE port-forward svc/$APP_NAME $LOCAL_PORT:80"
echo "  http://localhost:$LOCAL_PORT"

if [[ "$PORT_FORWARD" == true ]]; then
  echo
  echo "Starting port-forward on http://localhost:$LOCAL_PORT ..."
  kubectl -n "$NAMESPACE" port-forward "svc/$APP_NAME" "$LOCAL_PORT:80"
fi
