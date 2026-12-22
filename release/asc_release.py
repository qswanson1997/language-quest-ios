#!/usr/bin/env python3
"""Put a TestFlight build on the App Store: make the version, set the "What's New" text, attach the build, and
(only when SUBMIT=yes) send it to App Review. Reads the App Store Connect key from the environment; never prints it."""
import os, sys, time, json, urllib.request, urllib.error
import jwt   # PyJWT

APP_ID  = os.environ["APP_ID"]
VERSION = os.environ["APP_VERSION"]
BUILD   = os.environ["BUILD_NUMBER"]
SUBMIT  = os.environ.get("SUBMIT", "no") == "yes"
NOTES   = open(os.environ["NOTES_FILE"], encoding="utf-8").read().strip()
BASE = "https://api.appstoreconnect.apple.com"

def token():
    now = int(time.time())
    return jwt.encode({"iss": os.environ["ASC_ISSUER_ID"], "iat": now, "exp": now + 900, "aud": "appstoreconnect-v1"},
                      os.environ["ASC_KEY_P8"], algorithm="ES256", headers={"kid": os.environ["ASC_KEY_ID"], "typ": "JWT"})

def call(method, path, body=None, ok_fail=False):
    req = urllib.request.Request(BASE + path, method=method,
                                 data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Authorization": "Bearer " + token(), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            raw = r.read(); return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        txt = e.read().decode("utf-8", "replace")
        try: errs = [(x.get("status"), x.get("code"), x.get("detail")) for x in json.loads(txt).get("errors", [])]
        except Exception: errs = [(e.code, "", txt[:300])]
        print("  Apple said no to %s %s: %s" % (method, path.split("?")[0], errs))
        if ok_fail: return None
        sys.exit(1)

print("1. Looking for version", VERSION)
vs = call("GET", "/v1/apps/%s/appStoreVersions?filter[platform]=IOS&limit=20" % APP_ID)["data"]
for v in vs: print("   on record:", v["attributes"]["versionString"], v["attributes"].get("appStoreState") or v["attributes"].get("appVersionState"))
ver = next((v for v in vs if v["attributes"]["versionString"] == VERSION), None)
if ver is None:
    ver = call("POST", "/v1/appStoreVersions", {"data": {"type": "appStoreVersions",
            "attributes": {"platform": "IOS", "versionString": VERSION, "releaseType": "AFTER_APPROVAL"},
            "relationships": {"app": {"data": {"type": "apps", "id": APP_ID}}}}})["data"]
    print("   created version", VERSION)
vid = ver["id"]; state = ver["attributes"].get("appStoreState") or ver["attributes"].get("appVersionState")
print("   version state:", state)
if state == "WAITING_FOR_REVIEW":
    # A newer build replaces the one waiting for review: take the version back, then carry on and send it again.
    cur = call("GET", "/v1/appStoreVersions/%s/build" % vid, ok_fail=True)
    curb = ((cur or {}).get("data") or {}).get("attributes", {}).get("version")
    print("   build waiting for review:", curb)
    if str(curb) == str(BUILD): print("That build is already waiting for review. Nothing to do."); sys.exit(0)
    nb = call("GET", "/v1/builds?filter[app]=%s&filter[version]=%s&filter[preReleaseVersion.version]=%s&limit=5" % (APP_ID, BUILD, VERSION))["data"]
    if not nb or nb[0]["attributes"].get("processingState") != "VALID":
        print("   The new build %s is not ready at Apple yet. Leaving the current submission alone." % BUILD); sys.exit(1)
    import time
    for sb in call("GET", "/v1/reviewSubmissions?filter[app]=%s&filter[platform]=IOS&filter[state]=WAITING_FOR_REVIEW&limit=5" % APP_ID)["data"]:
        call("PATCH", "/v1/reviewSubmissions/" + sb["id"], {"data": {"type": "reviewSubmissions", "id": sb["id"], "attributes": {"canceled": True}}})
        print("   took the waiting submission back")
    for _ in range(40):
        time.sleep(6)
        va = call("GET", "/v1/appStoreVersions/" + vid)["data"]["attributes"]; state = va.get("appStoreState") or va.get("appVersionState")
        if state in ("DEVELOPER_REJECTED", "PREPARE_FOR_SUBMISSION", "REJECTED"): break
    print("   version state now:", state)
    if state not in ("DEVELOPER_REJECTED", "PREPARE_FOR_SUBMISSION", "REJECTED"): print("   Apple has not released the version yet. Run again in a few minutes."); sys.exit(1)
elif state in ("IN_REVIEW", "PENDING_DEVELOPER_RELEASE", "READY_FOR_SALE", "READY_FOR_DISTRIBUTION"):
    print("Already in review or live. Nothing to do."); sys.exit(0)

print("2. Finding build", BUILD)
bs = call("GET", "/v1/builds?filter[app]=%s&filter[version]=%s&filter[preReleaseVersion.version]=%s&limit=5" % (APP_ID, BUILD, VERSION))["data"]
if not bs:
    print("   No build %s (%s) found in App Store Connect." % (VERSION, BUILD))
    try:
        for x in call("GET", "/v1/builds?filter[app]=%s&sort=-uploadedDate&limit=4" % APP_ID)["data"]:
            xa = x["attributes"]; print("   latest on record: build", xa.get("version"), xa.get("processingState"), xa.get("uploadedDate"))
    except Exception as e: print("   (could not list builds: %s)" % str(e)[:120])
    sys.exit(1)
b = bs[0]; ba = b["attributes"]
print("   build state:", ba.get("processingState"), "| expired:", ba.get("expired"), "| encryption answer:", ba.get("usesNonExemptEncryption"))
if ba.get("processingState") != "VALID" or ba.get("expired"): print("   Build is not usable."); sys.exit(1)
if ba.get("usesNonExemptEncryption") is None:
    call("PATCH", "/v1/builds/" + b["id"], {"data": {"type": "builds", "id": b["id"], "attributes": {"usesNonExemptEncryption": False}}})
    print("   answered the encryption question: none used")
call("PATCH", "/v1/appStoreVersions/%s/relationships/build" % vid, {"data": {"type": "builds", "id": b["id"]}})
print("   build attached to version", VERSION)

print("3. Setting What's New (%d characters)" % len(NOTES))
locs = call("GET", "/v1/appStoreVersions/%s/appStoreVersionLocalizations?limit=50" % vid)["data"]
for l in locs:
    call("PATCH", "/v1/appStoreVersionLocalizations/" + l["id"], {"data": {"type": "appStoreVersionLocalizations", "id": l["id"], "attributes": {"whatsNew": NOTES}}})
    a = l["attributes"]
    print("   %s: set. description %s, keywords %s, support link %s" % (a.get("locale"), "ok" if a.get("description") else "MISSING",
          "ok" if a.get("keywords") else "MISSING", "ok" if a.get("supportUrl") else "MISSING"))

if not SUBMIT:
    print("Prepared only. Not sent to App Review (SUBMIT was not yes)."); sys.exit(0)

print("4. Sending to App Review")
subs = call("GET", "/v1/reviewSubmissions?filter[app]=%s&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW,UNRESOLVED_ISSUES&limit=5" % APP_ID)["data"]
if subs:
    sub = subs[0]; print("   using the open submission (%s)" % sub["attributes"].get("state"))
else:
    sub = call("POST", "/v1/reviewSubmissions", {"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"},
               "relationships": {"app": {"data": {"type": "apps", "id": APP_ID}}}}})["data"]
items = call("GET", "/v1/reviewSubmissions/%s/items?limit=20" % sub["id"])["data"]
if not items:
    call("POST", "/v1/reviewSubmissionItems", {"data": {"type": "reviewSubmissionItems", "relationships": {
         "reviewSubmission": {"data": {"type": "reviewSubmissions", "id": sub["id"]}},
         "appStoreVersion": {"data": {"type": "appStoreVersions", "id": vid}}}}})
    print("   version added to the submission")
done = call("PATCH", "/v1/reviewSubmissions/" + sub["id"], {"data": {"type": "reviewSubmissions", "id": sub["id"], "attributes": {"submitted": True}}})["data"]
print("   submission state:", done["attributes"].get("state"))
v2 = call("GET", "/v1/appStoreVersions/" + vid)["data"]["attributes"]
print("DONE. Version %s is now: %s" % (VERSION, v2.get("appStoreState") or v2.get("appVersionState")))
