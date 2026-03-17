@echo off
cd /d c:\Users\liyuan\WorkBuddy\Claw\tea-app
git config user.name "taichunpeng"
git config user.email "taichunpeng@example.com"
git add -A
git status
git commit -m "feat: 茶语 PWA App - 30+种茶叶冲泡指南"
git log --oneline -3
