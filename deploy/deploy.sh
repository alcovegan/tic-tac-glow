#!/bin/bash
set -e

# ===========================================
# TicTacGlow Deploy Script (Nuxt 3)
# ===========================================
#
# Использование:
#   ./deploy.sh          - быстрый деплой кода (rsync + pm2 restart)
#   ./deploy.sh lite     - лёгкий деплой (только rsync + reload)
#   ./deploy.sh code     - деплой через Ansible (build + pm2)
#   ./deploy.sh full     - полный деплой (включая nginx, ssl)
#   ./deploy.sh nginx    - только nginx конфиг
#   ./deploy.sh ansible  - полный Ansible playbook
#
# ===========================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
ANSIBLE_DIR="$SCRIPT_DIR/ansible"

SERVER="root@89.169.3.177"
REMOTE_DIR="/var/www/tic-tac-glow"
APP_NAME="tic-tac-glow"
APP_PORT="3004"

MODE="${1:-quick}"

# Цвета
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

log_header() {
    echo -e "\n${BLUE}=== $1 ===${NC}\n"
}

log_step() {
    echo -e "${YELLOW}→ $1${NC}"
}

log_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

log_error() {
    echo -e "${RED}✗ $1${NC}"
}

# ===========================================
# Quick Deploy (rsync)
# ===========================================
quick_deploy() {
    log_header "QUICK DEPLOY (rsync)"

    log_step "Building Nuxt app..."
    cd "$PROJECT_DIR"
    npm run build
    log_success "Nuxt built"

    log_step "Creating remote directories..."
    ssh $SERVER "mkdir -p $REMOTE_DIR/.output $REMOTE_DIR/logs"
    log_success "Directories created"

    log_step "Syncing .output..."
    rsync -avz --delete \
        "$PROJECT_DIR/.output/" "$SERVER:$REMOTE_DIR/.output/"
    log_success ".output synced"

    log_step "Copying package.json..."
    scp "$PROJECT_DIR/package.json" "$SERVER:$REMOTE_DIR/"
    log_success "package.json copied"

    log_step "Creating ecosystem.config.cjs..."
    ssh $SERVER "cat > $REMOTE_DIR/ecosystem.config.cjs << 'EOF'
module.exports = {
  apps: [{
    name: '$APP_NAME',
    script: '.output/server/index.mjs',
    cwd: '$REMOTE_DIR',
    instances: 1,
    exec_mode: 'fork',
    env: {
      NODE_ENV: 'production',
      PORT: $APP_PORT,
      HOST: '127.0.0.1',
      NITRO_PORT: $APP_PORT,
      NITRO_HOST: '127.0.0.1'
    },
    env_file: '$REMOTE_DIR/.env',
    error_file: '$REMOTE_DIR/logs/error.log',
    out_file: '$REMOTE_DIR/logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    max_memory_restart: '256M',
    autorestart: true,
    watch: false
  }]
};
EOF"
    log_success "ecosystem.config.cjs created"

    log_step "Checking .env on server..."
    if ssh $SERVER "[ -f $REMOTE_DIR/.env ]"; then
        log_success ".env exists"
    else
        log_error ".env not found! Create it manually:"
        echo "ssh $SERVER 'cat > $REMOTE_DIR/.env << EOF"
        echo "TELEGRAM_BOT_TOKEN=your_token"
        echo "TELEGRAM_CHAT_ID=your_chat_id"
        echo "EOF'"
    fi

    log_step "Restarting PM2..."
    ssh $SERVER "cd $REMOTE_DIR && pm2 delete $APP_NAME 2>/dev/null || true && pm2 start ecosystem.config.cjs && pm2 save"
    log_success "PM2 restarted"

    log_step "Health check..."
    sleep 3
    HEALTH=$(ssh $SERVER "curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:$APP_PORT")
    if [ "$HEALTH" = "200" ]; then
        log_success "Health check passed (HTTP $HEALTH)"
    else
        log_error "Health check failed (HTTP $HEALTH)"
        echo "Check logs: ssh $SERVER 'pm2 logs $APP_NAME'"
    fi

    log_header "DEPLOY COMPLETE"
    echo -e "Visit: ${GREEN}https://ttt.devisfun.ru${NC}"
}

# ===========================================
# Lite Deploy (только код, без пересоздания PM2)
# ===========================================
lite_deploy() {
    log_header "LITE DEPLOY (rsync + reload)"

    log_step "Building Nuxt app..."
    cd "$PROJECT_DIR"
    npm run build
    log_success "Nuxt built"

    log_step "Syncing .output..."
    rsync -avz --delete \
        "$PROJECT_DIR/.output/" "$SERVER:$REMOTE_DIR/.output/"
    log_success ".output synced"

    log_step "Reloading PM2..."
    ssh $SERVER "pm2 reload $APP_NAME"
    log_success "PM2 reloaded"

    log_step "Health check..."
    sleep 2
    HEALTH=$(ssh $SERVER "curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:$APP_PORT")
    if [ "$HEALTH" = "200" ]; then
        log_success "Health check passed (HTTP $HEALTH)"
    else
        log_error "Health check failed (HTTP $HEALTH)"
        echo "Check logs: ssh $SERVER 'pm2 logs $APP_NAME'"
    fi

    log_header "LITE DEPLOY COMPLETE"
    echo -e "Visit: ${GREEN}https://ttt.devisfun.ru${NC}"
}

# ===========================================
# Ansible Deploy
# ===========================================
ansible_deploy() {
    local tags="$1"
    log_header "ANSIBLE DEPLOY (tags: ${tags:-all})"

    cd "$ANSIBLE_DIR"

    if [ -n "$tags" ]; then
        ansible-playbook -i inventory.ini playbook.yml --tags "$tags"
    else
        ansible-playbook -i inventory.ini playbook.yml
    fi
}

# ===========================================
# Main
# ===========================================
case "$MODE" in
    quick|"")
        quick_deploy
        ;;
    lite)
        lite_deploy
        ;;
    code)
        ansible_deploy "code"
        ;;
    nginx)
        ansible_deploy "nginx"
        ;;
    full)
        ansible_deploy "full"
        ;;
    ansible)
        ansible_deploy ""
        ;;
    help|--help|-h)
        echo "Usage: $0 [MODE]"
        echo ""
        echo "Modes:"
        echo "  quick     Quick deploy via rsync + PM2 restart (default)"
        echo "  lite      Lite deploy: rsync + PM2 reload (fastest)"
        echo "  code      Deploy code (build + pm2) via Ansible"
        echo "  nginx     Deploy only nginx config via Ansible"
        echo "  full      Full deploy (code + nginx + ssl) via Ansible"
        echo "  ansible   Run full Ansible playbook"
        echo "  help      Show this help"
        ;;
    *)
        log_error "Unknown mode: $MODE"
        echo "Use '$0 help' for usage"
        exit 1
        ;;
esac
