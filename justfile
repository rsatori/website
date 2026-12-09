# rsatori website — Astro 7 static site (rsatori.com)

deploy_branch := env('DEPLOY_BRANCH', 'main')
health := 'https://rsatori.com/'

# list recipes
default:
    @just --list

# astro check
check:
    bun --bun run check

# production build (runs check first)
build: check
    bun --bun run build

# check + build + prettier check
release-check:
    bun --bun run release:check

# guards, release-check, wrangler deploy, health check, push
deploy:
    #!/usr/bin/env bash
    set -euo pipefail

    branch="$(git rev-parse --abbrev-ref HEAD)"
    if [ "$branch" != "{{ deploy_branch }}" ]; then
        echo "deploy only from {{ deploy_branch }} (current: $branch)" >&2
        exit 1
    fi
    if [ -n "$(git status --porcelain)" ]; then
        echo 'working tree is dirty; commit first' >&2
        exit 1
    fi

    bun --bun run release:check
    bun --bun x wrangler deploy

    ok=""
    for i in $(seq 1 10); do
        if curl -fsS --max-time 10 -o /dev/null "{{ health }}"; then
            ok=1
            break
        fi
        echo "health check $i/10 failed, retrying..."
        sleep 2
    done
    if [ -z "$ok" ]; then
        echo "health check failed: {{ health }}" >&2
        exit 1
    fi
    echo "health OK: {{ health }}"

    git push origin "$branch"
    echo "website deployed: $(git rev-parse --short HEAD)"

# push without deploying
push:
    git push origin "$(git rev-parse --abbrev-ref HEAD)"
