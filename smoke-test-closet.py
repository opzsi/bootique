import sys
from playwright.sync_api import sync_playwright

URL = "http://localhost:8124/index.html"

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1181/chrome-linux/chrome")
    page = browser.new_page(viewport={"width": 900, "height": 1200})
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(URL)
    page.wait_for_selector(".result-card")
    cards = page.query_selector_all(".result-card")
    print("initial result cards:", len(cards))
    assert len(cards) == 12, "expected 12 top results on load"
    have_boxes = page.query_selector_all("#have-grid input[type=checkbox]")
    print("have-at-home items:", len(have_boxes))
    assert len(have_boxes) == 12, "expected 12 have-at-home items"

    # Generator: spooky + free + easy + black clothes + cardboard.
    page.select_option("#vibe-select", "spooky")
    page.select_option("#budget-select", "free")
    page.select_option("#difficulty-select", "easy")
    page.check("#have-black-clothes")
    page.check("#have-cardboard")
    page.click("#generate-btn")
    page.wait_for_timeout(300)
    cards = page.query_selector_all(".result-card")
    print("filtered result cards:", len(cards))
    assert len(cards) >= 1, "generator must return at least one idea"
    first_name = page.locator(".result-card h3").first.inner_text()
    reasons = page.locator(".result-card .result-reasons li").first.inner_text()
    print("top match:", first_name, "| reason:", reasons)
    assert reasons, "each result must show a match reason"
    status = page.locator("#generator-status").inner_text()
    print("status:", status)
    assert "Found" in status

    # Planner: open the plan for the top match.
    page.click(".result-card .plan-btn >> nth=0")
    page.wait_for_selector("#planner:not([hidden])", timeout=5000)
    print("planner visible for:", page.locator("#planner-head h3").inner_text())
    materials = page.query_selector_all("#materials-list .material-check")
    steps = page.query_selector_all("#steps-list li")
    print("materials:", len(materials), "steps:", len(steps))
    assert len(materials) >= 3, "planner needs a materials list"
    assert len(steps) >= 3, "planner needs ordered build steps"
    meta = page.locator("#planner-meta").inner_text()
    print("planner meta:", meta.replace("\n", " | "))
    assert "minutes" in meta and "$" in meta or "Free" in meta

    # Toggle checklist items, confirm localStorage persists across reload.
    page.check("#materials-list .material-check >> nth=0")
    page.check("#materials-list .material-check >> nth=1")
    page.wait_for_timeout(200)
    saved = page.evaluate("localStorage.getItem('costume-closet-planner')")
    print("localStorage planner:", saved)
    assert saved and '"checked"' in saved, "planner state must persist"
    page.reload()
    page.wait_for_selector("#planner:not([hidden])", timeout=5000)
    checked_after = page.query_selector_all("#materials-list .material-check:checked")
    print("checked after reload:", len(checked_after))
    assert len(checked_after) == 2, "checked items must survive reload"
    print("planner restore OK")

    # Print view: emulate print media, the print sheet must appear.
    page.emulate_media(media="print")
    assert page.locator("#print-sheet").is_visible(), "print sheet must be visible in print media"
    print_title = page.locator("#print-title").inner_text()
    print_mats = len(page.query_selector_all("#print-materials li"))
    print_steps = len(page.query_selector_all("#print-steps li"))
    print("print sheet:", print_title, "| materials:", print_mats, "| steps:", print_steps)
    assert print_mats >= 3 and print_steps >= 3
    assert not page.locator("main").is_visible(), "main content must hide in print"
    page.emulate_media(media="screen")

    # Responsive check at 360px: no horizontal overflow.
    page.set_viewport_size({"width": 360, "height": 800})
    page.wait_for_timeout(300)
    overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    print("360px horizontal overflow px:", overflow)
    assert overflow <= 1, f"page overflows at 360px by {overflow}px"

    page.screenshot(path="/tmp/costume-closet-smoke.png", full_page=True)
    known = ["favicon.ico"]
    errors = [e for e in errors if not any(k in e for k in known)]
    print("console errors:", errors if errors else "none")
    assert not errors, f"console errors: {errors}"
    browser.close()
print("SMOKE TEST PASSED")
