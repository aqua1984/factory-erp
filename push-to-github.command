#!/bin/zsh

set -e

PROJECT_DIR="/Users/jianghuaxing/Documents/New project"
GITHUB_USER="aqua1984"

cd "$PROJECT_DIR"

echo "准备推送 ERP 项目到 GitHub..."
echo "仓库: https://github.com/aqua1984/factory-erp"
LOG_FILE="$PROJECT_DIR/github-push-log.txt"
echo "日志文件: $LOG_FILE"
echo
echo "请粘贴 GitHub Token。输入内容会隐藏，不会保存。"
read -s "GH_TOKEN?GitHub Token: "
echo

if [ -z "$GH_TOKEN" ]; then
  echo "没有输入 Token，已取消。"
  exit 1
fi

ASKPASS_FILE="$(mktemp /tmp/factory-erp-git-askpass.XXXXXX)"
trap 'rm -f "$ASKPASS_FILE"; unset GH_TOKEN' EXIT

cat > "$ASKPASS_FILE" <<'EOF'
#!/bin/sh
case "$1" in
  *Username*) echo "$GITHUB_USER" ;;
  *Password*) echo "$GH_TOKEN" ;;
  *) echo "" ;;
esac
EOF
chmod +x "$ASKPASS_FILE"

GIT_ASKPASS="$ASKPASS_FILE" \
GITHUB_USER="$GITHUB_USER" \
GH_TOKEN="$GH_TOKEN" \
GIT_TERMINAL_PROMPT=0 \
git push -u origin main 2>&1 | tee "$LOG_FILE"
RESULT=${pipestatus[1]}

echo
if [ "$RESULT" -eq 0 ]; then
  echo "推送完成。按回车关闭窗口。"
else
  echo "推送失败，错误代码: $RESULT"
  echo "错误日志已保存到: $LOG_FILE"
  echo "请把日志里的 remote/fatal 错误内容发给 Codex，但不要发送 GitHub Token。"
  echo "按回车关闭窗口。"
fi
read
