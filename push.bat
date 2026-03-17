@echo off
cd /d c:\Users\liyuan\WorkBuddy\Claw\tea-app
git status
git remote -v
git log --oneline -3
echo.
echo Pushing to GitHub...
git push -u origin master
