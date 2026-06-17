# Local Kubernetes Deployment

This frontend is a Vue 3 + Vite + TypeScript app. The Docker image builds the Vite `dist/` output with Node, then serves the static files with Nginx.

## Local Development

From `kindred_grove_vue`:

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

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
