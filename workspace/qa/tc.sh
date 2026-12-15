#!/bin/bash
# Usage: qa/tc.sh <theme dir>  -> theme check summary (errors listed)
shopify theme check --path "${1:-.}" --output json 2>/dev/null | python3 -c '
import sys,json,collections
d=json.load(sys.stdin); c=collections.Counter((i["severity"],i["check"]) for i in d["issues"])
print("valid:",d["valid"]); [print(k,v) for k,v in sorted(c.items())]
[print("ERR",i["filePath"].split("/",4)[-1],i["startRow"],i["check"],i["message"][:140]) for i in d["issues"] if i["severity"]=="error"][:60]'
