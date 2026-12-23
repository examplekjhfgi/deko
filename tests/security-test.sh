#!/bin/bash
# Local security functional tests against wrangler pages dev (synthetic data only).
# Start the local server first, e.g.:
#   npx wrangler pages dev . --port 8799 --persist-to /tmp/dekho-test-state \
#     --binding ADMIN_EMAILS=admin@example.com \
#     --binding UPLOAD_QUOTA_COUNT=2 --binding UPLOAD_QUOTA_BYTES=100000000
# (small quota bindings so the P1 quota test can hit the limit; a second run
#  with UPLOAD_QUOTA_COUNT=100 --binding UPLOAD_QUOTA_BYTES=60000 covers the
#  storage-bytes path instead. Fresh --persist-to dir per run.)
set -u
BASE=http://127.0.0.1:8799
pass=0; fail=0
check(){ if [ "$2" = "$3" ]; then echo "PASS $1"; pass=$((pass+1)); else echo "FAIL $1 expected=$3 got=$2"; fail=$((fail+1)); fi; }
code(){ curl -s -o /dev/null -w "%{http_code}" "$@"; }

check "health" "$(code $BASE/api/health)" 200
check "CSP header" "$(curl -s -D - -o /dev/null $BASE/ | grep -ci 'content-security-policy')" 1
check "nosniff header" "$(curl -s -D - -o /dev/null $BASE/api/health | grep -ci 'x-content-type-options: nosniff')" 1
# register + login
EMAIL="sec-test-$(date +%s)@example.com"
curl -s -c /tmp/dk-cookies.txt -H 'content-type: application/json' \
  -d "{\"name\":\"Sec Test\",\"email\":\"$EMAIL\",\"password\":\"SecTest123\"}" \
  $BASE/api/auth/register >/dev/null
check "me after register" "$(curl -s -b /tmp/dk-cookies.txt $BASE/api/me | grep -c Sec)" 1
# upload fake mp4 (bad signature)
printf 'not a video at all........' > /tmp/fake.mp4
check "fake mp4 rejected" "$(code -b /tmp/dk-cookies.txt -F file=@/tmp/fake.mp4 -F title=Fake $BASE/api/upload)" 400
# upload real mp4 private
RESP=$(curl -s -b /tmp/dk-cookies.txt -F file=@$HOME/workspace/your_files/dekho-test-upload.mp4 \
  -F title='Private Sec Test' -F visibility=private $BASE/api/upload)
URL=$(echo "$RESP" | python3 -c 'import sys,json;print(json.load(sys.stdin)["video"]["url"])' 2>/dev/null)
echo "private url: $URL"
check "private media guest blocked" "$(code $BASE$URL)" 404
check "private media owner ok" "$(code -b /tmp/dk-cookies.txt $BASE$URL)" 200
# admin-only link add for regular user
check "regular link-add forbidden" "$(code -b /tmp/dk-cookies.txt -H 'content-type: application/json' -d '{"source":"youtube","ytId":"dQw4w9WgXcQ","title":"x"}' $BASE/api/videos)" 403
# ---------- P1: logout all devices ----------
check "logout-all guest blocked" "$(code -X POST $BASE/api/auth/logout-all)" 401
curl -s -c /tmp/dk-jar-a.txt -H 'content-type: application/json' \
  -d '{"name":"Logout Test","email":"logout-test@example.com","password":"Logout123"}' \
  $BASE/api/auth/register >/dev/null
curl -s -c /tmp/dk-jar-b.txt -H 'content-type: application/json' \
  -d '{"email":"logout-test@example.com","password":"Logout123"}' \
  $BASE/api/auth/login >/dev/null
check "session B alive before" "$(curl -s -b /tmp/dk-jar-b.txt $BASE/api/me | grep -c 'logout-test@example.com')" 1
check "logout-all ok" "$(code -b /tmp/dk-jar-a.txt -X POST $BASE/api/auth/logout-all)" 200
check "session A dead after" "$(curl -s -b /tmp/dk-jar-a.txt $BASE/api/me | grep -c '"user":null')" 1
check "session B dead after" "$(curl -s -b /tmp/dk-jar-b.txt $BASE/api/me | grep -c '"user":null')" 1
check "logout-all button in app.js" "$(curl -s $BASE/app.js | grep -c 'logoutAllBtn')" 2

# ---------- P1: comment length limit (2000) ----------
check "comment guest blocked" "$(code -H 'content-type: application/json' -d '{"videoId":"v-test","body":"hi"}' $BASE/api/comments)" 401
python3 -c 'import json;print(json.dumps({"videoId":"v-test","body":"a"*2000}))' > /tmp/dk-c2000.json
python3 -c 'import json;print(json.dumps({"videoId":"v-test","body":"a"*2001}))' > /tmp/dk-c2001.json
check "comment 2000 chars ok" "$(code -b /tmp/dk-cookies.txt -H 'content-type: application/json' -d @/tmp/dk-c2000.json $BASE/api/comments)" 201
check "comment 2001 chars rejected" "$(code -b /tmp/dk-cookies.txt -H 'content-type: application/json' -d @/tmp/dk-c2001.json $BASE/api/comments)" 400
check "comment maxlength 2000 in HTML" "$(curl -s $BASE/ | grep -c 'id="commentInput"[^>]*maxlength="2000"')" 1
check "comment counter in HTML" "$(curl -s $BASE/ | grep -c 'id="commentCount"')" 1

# ---------- P1: per-user upload quota (admin exempt) ----------
curl -s -c /tmp/dk-quota.txt -H 'content-type: application/json' \
  -d '{"name":"Quota Test","email":"quota-test@example.com","password":"Quota1234"}' \
  $BASE/api/auth/register >/dev/null
QOK=0; QBLOCKED=0
for i in 1 2 3; do
  C=$(code -b /tmp/dk-quota.txt -F file=@$HOME/workspace/your_files/dekho-test-upload.mp4 \
    -F title="Quota $i" $BASE/api/upload)
  [ "$C" = 201 ] && QOK=$((QOK+1))
  [ "$C" = 403 ] && QBLOCKED=1
done
check "quota allows some uploads" "$([ $QOK -ge 1 ] && echo yes)" yes
check "quota blocks over limit" "$QBLOCKED" 1

# ---------- P1: admin audit log ----------
check "audit guest forbidden" "$(code $BASE/api/admin/audit-log)" 403
check "audit regular forbidden" "$(code -b /tmp/dk-cookies.txt $BASE/api/admin/audit-log)" 403
curl -s -c /tmp/dk-admin.txt -H 'content-type: application/json' \
  -d '{"name":"Admin Test","email":"admin@example.com","password":"Admin1234"}' \
  $BASE/api/auth/register >/dev/null
curl -s -c /tmp/dk-admin.txt -H 'content-type: application/json' \
  -d '{"email":"admin@example.com","password":"Admin1234"}' \
  $BASE/api/auth/login >/dev/null
check "admin link-add ok" "$(code -b /tmp/dk-admin.txt -H 'content-type: application/json' -d '{"source":"youtube","ytId":"dQw4w9WgXcQ","title":"Audit Link Test"}' $BASE/api/videos)" 201
AOK=0
for i in 1 2 3; do
  C=$(code -b /tmp/dk-admin.txt -F file=@$HOME/workspace/your_files/dekho-test-upload.mp4 \
    -F title="Admin Upload $i" $BASE/api/upload)
  [ "$C" = 201 ] && AOK=$((AOK+1))
done
check "admin exempt from quota (3 uploads)" "$AOK" 3
AUDIT=$(curl -s -b /tmp/dk-admin.txt "$BASE/api/admin/audit-log?limit=100")
check "audit admin ok" "$(code -b /tmp/dk-admin.txt $BASE/api/admin/audit-log)" 200
check "audit has admin_login" "$(echo "$AUDIT" | grep -c 'admin_login')" 1
check "audit has link_add" "$(echo "$AUDIT" | grep -c 'link_add')" 1
check "audit has admin_upload" "$(echo "$AUDIT" | grep -c 'admin_upload')" 1
check "audit has admin email" "$(echo "$AUDIT" | grep -c 'admin@example.com')" 1

# login rate limit: 25 bad logins, expect 429 by the end
LAST=0
for i in $(seq 1 25); do LAST=$(code -H 'content-type: application/json' -d '{"email":"sec-test@example.com","password":"wrong"}' $BASE/api/auth/login); done
check "login rate limited" "$LAST" 429
# P1: long comment rejected, logout-all revokes session
LONG=$(python3 -c 'print("x"*2001)')
check "long comment rejected" "$(code -b /tmp/dk-cookies.txt -H 'content-type: application/json' -d "{\"videoId\":\"v1\",\"body\":\"$LONG\"}" $BASE/api/comments)" 400
check "logout-all" "$(code -b /tmp/dk-cookies.txt -X POST $BASE/api/auth/logout-all)" 200
check "me after logout-all is guest" "$(curl -s -b /tmp/dk-cookies.txt $BASE/api/me | grep -c '"user":null')" 1
echo "RESULT pass=$pass fail=$fail"
