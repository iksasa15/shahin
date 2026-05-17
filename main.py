"""
خادم Flask يخدم واجهة React المبنية من مجلد web/dist فقط.
قبل التشغيل: cd web && npm install && npm run build
"""
from pathlib import Path

from flask import Flask, abort, send_from_directory

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "web" / "dist"

app = Flask(__name__)


@app.get("/", defaults={"subpath": ""})
@app.get("/<path:subpath>")
def spa(subpath: str):
    if not DIST.is_dir():
        return (
            "<html><body dir=\"rtl\"><meta charset=\"utf-8\">"
            "<h1>واجهة React غير مبنية بعد</h1>"
            "<p>من الطرفية داخل المشروع:</p>"
            "<pre>cd web && npm install && npm run build</pre>"
            "<p>ثم أعد تشغيل: <code>python main.py</code></p>"
            "</body></html>",
            503,
        )

    if subpath:
        target = (DIST / subpath).resolve()
        try:
            target.relative_to(DIST.resolve())
        except ValueError:
            abort(404)
        if target.is_file():
            return send_from_directory(DIST, subpath)

    return send_from_directory(DIST, "index.html")


if __name__ == "__main__":
    app.run(debug=True)
