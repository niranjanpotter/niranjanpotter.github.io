#!/usr/bin/env python3
"""Sync SEO/AEO/GEO files for D:\\niranjanpotter.github.io:
- Point duplicate root guide canonicals to https://mulesoft.niranjanpotter.dpdns.org/<file>
- Clean sitemap.xml to / + 45 unique /topics/*.html URLs (46 URLs)
- Enrich index.html WebSite JSON-LD with author url + sameAs links and RSS autodiscovery
- Generate IndexNow key file, llms.txt, llms-full.txt, and feed.xml (46 items)
"""

from __future__ import annotations

import email.utils
import html
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from xml.sax.saxutils import escape as xml_escape

GH_ROOT = Path(r"D:\niranjanpotter.github.io")
MH_ROOT = Path(r"D:\mulesoft-hub")
BASE_URL = "https://niranjanpotter.github.io"
BLOG_URL = "https://mulesoft.niranjanpotter.dpdns.org"
INDEXNOW_KEY = "e8c4f1a9b7d24e5093a6c8d1f2e4b7a3"

EXCLUDE_ROOT = {
    "index.html",
    "404.html",
    "guide.html",
    "about.html",
    "privacy.html",
    "google6c99568bfd480d15.html",
    "integrationmind.html",
    "backup-index-1.5MB.html",
    "backup-index-phase1.html",
}

SAME_AS_URLS = [
    "https://www.linkedin.com/in/niranjan-potter-551b49171",
    "https://github.com/niranjanpotter",
    "https://dev.to/niranjan_potter",
    "https://mulesoft.niranjanpotter.dpdns.org/",
    "https://niranjanpotter.dpdns.org/",
    "https://niranjanprofile.vercel.app/",
]


def strip_tags(raw: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", raw))).strip()


def update_duplicate_canonicals() -> list[str]:
    gh_files = {p.name for p in GH_ROOT.glob("*.html") if p.name not in EXCLUDE_ROOT}
    mh_files = {p.name for p in MH_ROOT.glob("*.html") if p.name not in EXCLUDE_ROOT}
    dups = sorted(gh_files & mh_files)

    updated_files: list[str] = []
    for name in dups:
        p = GH_ROOT / name
        txt = p.read_text(encoding="utf-8", errors="ignore")
        target = f"{BLOG_URL}/{Path(name).stem}"
        new_txt, count = re.subn(
            r'<link\s+([^>]*?)rel=["\']canonical["\']([^>]*?)href=["\'][^"\']+["\']([^>]*)>',
            f'<link rel="canonical" href="{target}">',
            txt,
            count=1,
            flags=re.I,
        )
        if count == 0:
            new_txt, count = re.subn(
                r'<link\s+href=["\'][^"\']+["\']\s+rel=["\']canonical["\'][^>]*>',
                f'<link rel="canonical" href="{target}">',
                txt,
                count=1,
                flags=re.I,
            )
        if count == 1 and new_txt != txt:
            p.write_text(new_txt, encoding="utf-8")
        updated_files.append(name)
    return updated_files


def update_index_html() -> None:
    p = GH_ROOT / "index.html"
    txt = p.read_text(encoding="utf-8")

    # Add RSS autodiscovery link if missing
    if 'application/rss+xml' not in txt:
        txt = txt.replace(
            '<link rel="sitemap" type="application/xml" title="Sitemap" href="https://niranjanpotter.github.io/sitemap.xml"/>',
            '<link rel="sitemap" type="application/xml" title="Sitemap" href="https://niranjanpotter.github.io/sitemap.xml"/>\n'
            '<link rel="alternate" type="application/rss+xml" title="MuleSoft 345 Interview Q&amp;As RSS" href="https://niranjanpotter.github.io/feed.xml"/>',
            1,
        )

    # Enrich WebSite JSON-LD author with url and sameAs
    def repl_website(m: re.Match[str]) -> str:
        raw_json = m.group(1)
        try:
            obj = json.loads(raw_json)
        except Exception:
            return m.group(0)
        if isinstance(obj, dict) and obj.get("@type") == "WebSite":
            blog_count = detect_blog_guide_count()
            obj["author"] = {
                "@type": "Person",
                "name": "Niranjan Potter",
                "description": f"MuleSoft & Enterprise Integration Architect curating 345 scenario interview Q&As, {blog_count} production setup guides, and free browser-only architect tools.",
                "url": "https://www.linkedin.com/in/niranjan-potter-551b49171",
                "sameAs": SAME_AS_URLS,
            }
            return f'<script type="application/ld+json">{json.dumps(obj, ensure_ascii=False)}</script>'
        return m.group(0)

    txt = re.sub(
        r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
        repl_website,
        txt,
        flags=re.S | re.I,
    )
    p.write_text(txt, encoding="utf-8")


def extract_topic_meta(path: Path) -> dict:
    raw = path.read_text(encoding="utf-8", errors="ignore")
    title_m = re.search(r"<title>(.*?)</title>", raw, re.S | re.I)
    og_title_m = re.search(r'<meta\s+property=["\']og:title["\']\s+content=["\']([^"\']*)["\']', raw, re.I)
    desc_m = re.search(r'<meta\s+name=["\']description["\']\s+content=["\']([^"\']*)["\']', raw, re.I)
    h1_m = re.search(r"<h1[^>]*>(.*?)</h1>", raw, re.S | re.I)
    h2s = [strip_tags(x) for x in re.findall(r"<h2[^>]*>(.*?)</h2>", raw, re.S | re.I)]
    h3s = [strip_tags(x) for x in re.findall(r"<h3[^>]*>(.*?)</h3>", raw, re.S | re.I)]

    title = strip_tags(og_title_m.group(1)) if og_title_m else (strip_tags(h1_m.group(1)) if h1_m else strip_tags(title_m.group(1)) if title_m else path.stem)
    desc = html.unescape(desc_m.group(1)).strip() if desc_m else title
    url = f"{BASE_URL}/topics/{path.name}"
    return {
        "name": path.name,
        "url": url,
        "title": title,
        "desc": desc,
        "sections": (h2s + h3s)[:6],
    }


def write_sitemap(topics: list[dict]) -> None:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        "  <url>",
        f"    <loc>{BASE_URL}/</loc>",
        "    <lastmod>2026-12-01</lastmod>",
        "    <changefreq>daily</changefreq>",
        "    <priority>1.0</priority>",
        "  </url>",
    ]
    for t in topics:
        lines.extend(
            [
                "  <url>",
                f"    <loc>{xml_escape(t['url'])}</loc>",
                "    <lastmod>2026-12-01</lastmod>",
                "    <changefreq>weekly</changefreq>",
                "    <priority>0.85</priority>",
                "  </url>",
            ]
        )
    lines.append("</urlset>\n")
    (GH_ROOT / "sitemap.xml").write_text("\n".join(lines), encoding="utf-8")


def detect_blog_guide_count() -> int:
    idx = MH_ROOT / "index.html"
    if idx.exists():
        t = idx.read_text(encoding="utf-8", errors="ignore")
        hrefs = set(re.findall(r'<a class="post-card"[^>]*href="([^"]+)"', t))
        if hrefs:
            return len(hrefs)
    return 45


def write_llms_files(topics: list[dict]) -> None:
    blog_count = detect_blog_guide_count()
    llms_lines = [
        "# MuleSoft 345 Interview Q&As & Mock Labs (niranjanpotter.github.io)",
        f"> Interactive MuleSoft 4.x / Agentforce / CloudHub 2.0 interview preparation workbench curated by Niranjan Potter featuring {len(topics) + 1} structured modules (345 scenario-based Q&As), a live browser DataWeave 2.0 Playground, Error Handling Simulator, CloudHub vCore Cost Calculator, Timed Mock Interview mode, and {len(topics)} dedicated topic study pages. For consolidated full Markdown reference, fetch https://niranjanpotter.github.io/llms-full.txt.",
        "",
        "## Core Interactive Interview Workbench",
        f"- [MuleSoft 345 Interview Q&A Hub ({len(topics) + 1} Modules, Mock Interview, DW Playground)]({BASE_URL}/): Searchable 345-question technical bank covering DataWeave 2.0, Mule 4.9 / 4.13 Edge internals, Batch Processing, Scatter-Gather, Anypoint MQ, Agentforce & MCP.",
        "",
        f"## {len(topics)} MuleSoft Interview Topic Deep Dives (/topics/*.html)",
    ]
    for t in topics:
        llms_lines.append(f"- [{t['title']}]({t['url']}): {t['desc']}")

    llms_lines.extend(
        [
            "",
            "## When to Use This",
            "- Use this site when preparing for MuleSoft Developer, Senior Developer, Tech Lead, or Enterprise Architect interviews with scenario-based Q&As, DataWeave 2.0 exercises, CloudHub vCore sizing, and timed mock panels.",
            "- Best fit topics: Mule 4 reactive threading, Batch Processing, Scatter-Gather, Error Handling (Continue vs Propagate), Anypoint MQ DLQ, OAuth 2.0 JWT Bearer, SAP/Salesforce integration, and Agentforce/MCP architecture.",
            "- Fetch https://niranjanpotter.github.io/llms-full.txt for single-file reference or https://niranjanpotter.github.io/about.html for author details.",
            "",
            "## Companion Production Setup Guides & Architect Tools by Niranjan Potter",
            f"- [{blog_count} Free MuleSoft Production Setup Guides ({BLOG_URL}/)]({BLOG_URL}/): Hands-on guides including [MuleSoft IDP Setup]({BLOG_URL}/blog/mulesoft-idp-intelligent-document-processing-setup), [DataWeave CLI (dw)]({BLOG_URL}/blog/mulesoft-dataweave-cli-dw-setup-guide), [Bitbucket Check-In & 2026 API Tokens]({BLOG_URL}/blog/how-to-push-mulesoft-code-to-bitbucket), [MuleSoft + Splunk HEC & Log4j2]({BLOG_URL}/blog/mulesoft-splunk-integration), and [MuleSoft vs Azure APIM POC]({BLOG_URL}/blog/mulesoft-vs-azure-api-management-poc).",
            "- [Enterprise Integration Hub — JWT Decoder, JSON-to-DataWeave Mapper & 2026 Platform Radar](https://niranjanpotter.dpdns.org/): Free 100% browser-based integration utilities.",
            "- [Author LinkedIn](https://www.linkedin.com/in/niranjan-potter-551b49171) | [GitHub](https://github.com/niranjanpotter) | [DEV.to](https://dev.to/niranjan_potter)",
            "",
        ]
    )
    (GH_ROOT / "llms.txt").write_text("\n".join(llms_lines), encoding="utf-8")

    full_lines = [
        f"# MuleSoft 345 Interview Q&As — Full AI Reference ({len(topics) + 1} Pages, Updated Dec 2026)",
        f"Canonical Root: {BASE_URL}/",
        "Author: Niranjan Potter (https://www.linkedin.com/in/niranjan-potter-551b49171)",
        f"Companion Production Blog ({blog_count} Guides): {BLOG_URL}/",
        "Companion Tools & Radar: https://niranjanpotter.dpdns.org/",
        "",
        "---",
        f"## 1. Interactive MuleSoft 345 Interview Workbench",
        f"URL: {BASE_URL}/",
        "Quick Summary: 345 scenario-based MuleSoft 4.x / Agentforce / CloudHub 2.0 interview questions across 48 curriculum modules, with DataWeave 2.0 browser playground, Error Handling Simulator, vCore Calculator, and Timed Mock Interviews.",
    ]
    for i, t in enumerate(topics, 2):
        full_lines.extend(
            [
                "",
                "---",
                f"## {i}. {t['title']}",
                f"URL: {t['url']}",
                f"Summary: {t['desc']}",
            ]
        )
        if t["sections"]:
            full_lines.append("Key Topics Covered: " + " | ".join(t["sections"]))
    full_lines.append("")
    (GH_ROOT / "llms-full.txt").write_text("\n".join(full_lines), encoding="utf-8")


def write_feed_xml(topics: list[dict]) -> None:
    now_rfc = email.utils.format_datetime(datetime(2026, 12, 1, 10, 0, tzinfo=timezone.utc))
    items = [
        "    <item>\n"
        "      <title>MuleSoft 345 Scenario Interview Q&amp;As &amp; Live DataWeave 2.0 Lab (2026)</title>\n"
        f"      <link>{BASE_URL}/</link>\n"
        f'      <guid isPermaLink="true">{BASE_URL}/</guid>\n'
        f"      <pubDate>{now_rfc}</pubDate>\n"
        "      <description>Interactive MuleSoft interview preparation hub with 345 real-world scenarios across 48 modules, live DataWeave 2.0 playground, and timed mock tests.</description>\n"
        "    </item>"
    ]
    for t in topics:
        items.append(
            "    <item>\n"
            f"      <title>{xml_escape(t['title'])}</title>\n"
            f"      <link>{xml_escape(t['url'])}</link>\n"
            f'      <guid isPermaLink="true">{xml_escape(t["url"])}</guid>\n'
            f"      <pubDate>{now_rfc}</pubDate>\n"
            f"      <description>{xml_escape(t['desc'])}</description>\n"
            "    </item>"
        )
    rss = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n'
        "  <channel>\n"
        "    <title>MuleSoft 345 Interview Q&amp;As &amp; Topic Study Guides</title>\n"
        f"    <link>{BASE_URL}/</link>\n"
        f'    <atom:link href="{BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>\n'
        "    <description>345 MuleSoft 4.x scenario interview questions, live DataWeave 2.0 labs, and 47 deep-dive topic modules.</description>\n"
        "    <language>en-us</language>\n"
        f"    <lastBuildDate>{now_rfc}</lastBuildDate>\n"
        + "\n".join(items)
        + "\n  </channel>\n</rss>\n"
    )
    (GH_ROOT / "feed.xml").write_text(rss, encoding="utf-8")


def main() -> None:
    dups = update_duplicate_canonicals()
    update_index_html()
    topics = [extract_topic_meta(p) for p in sorted((GH_ROOT / "topics").glob("*.html"))]
    write_sitemap(topics)
    write_llms_files(topics)
    write_feed_xml(topics)
    (GH_ROOT / f"{INDEXNOW_KEY}.txt").write_text(INDEXNOW_KEY, encoding="utf-8")
    print(f"Updated {len(dups)} duplicate canonicals to {BLOG_URL}/<file>")
    print(f"Generated sitemap.xml ({len(topics) + 1} URLs), feed.xml, llms.txt, llms-full.txt, {INDEXNOW_KEY}.txt")


if __name__ == "__main__":
    main()
