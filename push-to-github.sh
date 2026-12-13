#!/usr/bin/env bash
# ---------------------------------------------------------------
#  رفع المشروع إلى GitHub — الخيار B (Personal Access Token عبر HTTPS)
#
#  الاستخدام:
#    GITHUB_USER=اسمك GITHUB_TOKEN=ghp_xxxx ./push-to-github.sh [اسم-المستودع]
#
#  ملاحظة: التوكين يبقى في متغيّر البيئة فقط ولا يُحفَظ داخل .git/config.
# ---------------------------------------------------------------
set -euo pipefail

REPO_NAME="${1:-alway-tarasi-store}"
: "${GITHUB_USER:?الرجاء تعيين GITHUB_USER}"
: "${GITHUB_TOKEN:?الرجاء تعيين GITHUB_TOKEN}"

REMOTE_URL="https://${GITHUB_USER}:${GITHUB_TOKEN}@github.com/${GITHUB_USER}/${REPO_NAME}.git"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "هذا المجلد ليس مستودع Git." >&2
  exit 1
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REMOTE_URL"
else
  git remote add origin "$REMOTE_URL"
fi

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
echo "جارٍ الرفع إلى github.com/${GITHUB_USER}/${REPO_NAME} (الفرع: ${BRANCH})…"
git push -u origin "$BRANCH"

# أزل التوكين من عنوان الطرفية بعد الرفع
git remote set-url origin "https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
echo "تمّ الرفع بنجاح ✔  →  https://github.com/${GITHUB_USER}/${REPO_NAME}"
