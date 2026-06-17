# Local Kubernetes Deployment

This frontend is a static Vue app served by Nginx. It does not need a Node build step.

## Deploy

From `kindred_grove_vue`:

```bash
./scripts/deploy-local-k8s.sh
```

Then open a local port:

```bash
kubectl -n kindred-grove port-forward svc/kindred-grove-vue 8088:80
```

Visit `http://localhost:8088`.

You can also deploy and keep port-forward running in one command:

```bash
./scripts/deploy-local-k8s.sh --port-forward
```

## Useful Overrides

```bash
NAMESPACE=demo IMAGE=kindred-grove-vue:dev LOCAL_PORT=8090 ./scripts/deploy-local-k8s.sh --port-forward
```

## Clean Up

```bash
./scripts/delete-local-k8s.sh
```
