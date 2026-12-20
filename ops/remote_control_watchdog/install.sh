#!/bin/bash
# install.sh — Run this ONCE on the iMac M4 to make claude remote-control permanent.
# It survives reboots, restarts on crash, and prevents Mac sleep while running.
# Usage: bash install.sh

set -e

PLIST_NAME="com.jabbok.claude-remote-control.plist"
PLIST_SRC="$(dirname "$0")/$PLIST_NAME"
PLIST_DEST="$HOME/Library/LaunchAgents/$PLIST_NAME"
CLAUDE_BIN="$(command -v claude 2>/dev/null || echo "")"

echo "=== Claude Remote Control Watchdog Installer ==="

# 1. Verify claude binary
if [ -z "$CLAUDE_BIN" ]; then
  echo "ERROR: 'claude' not found in PATH."
  echo "Install Claude Code CLI first: https://claude.ai/code"
  exit 1
fi
echo "claude binary: $CLAUDE_BIN"

# 2. Patch the plist with the real claude path (handles /opt/homebrew/bin, etc.)
sed "s|/usr/local/bin/claude|$CLAUDE_BIN|g" "$PLIST_SRC" > "$PLIST_DEST"
echo "Installed plist: $PLIST_DEST"

# 3. Unload any existing version silently
launchctl unload "$PLIST_DEST" 2>/dev/null || true

# 4. Load the agent
launchctl load -w "$PLIST_DEST"
echo "LaunchAgent loaded."

# 5. Prevent display + system sleep permanently via pmset (requires sudo)
echo ""
echo "Setting Energy Saver to never sleep (requires sudo)..."
sudo pmset -a sleep 0 displaysleep 0 disksleep 0 || \
  echo "WARN: pmset failed — set Energy Saver manually in System Settings > Battery."

echo ""
echo "Done. claude remote-control is now a permanent background service."
echo "Logs: /tmp/claude-remote-control.log"
echo "Stop:  launchctl unload $PLIST_DEST"
echo "Start: launchctl load -w $PLIST_DEST"
