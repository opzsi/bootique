import io, sys
from playwright.sync_api import sync_playwright

# Build a simple test portrait photo (face-like) with PIL if available,
# else fall back to a plain PNG drawn by hand.
try:
    from PIL import Image, ImageDraw
    img = Image.new("RGB", (400, 500), (200, 170, 140))
    d = ImageDraw.Draw(img)
    d.ellipse([140, 110, 260, 260], fill=(240, 200, 170))  # head
    d.ellipse([165, 170, 190, 190], fill=(30, 30, 30))    # eyes
    d.ellipse([210, 170, 235, 190], fill=(30, 30, 30))
    d.arc([170, 210, 230, 250], 0, 180, fill=(120, 40, 40), width=4)
    d.rectangle([100, 300, 300, 500], fill=(60, 90, 140))  # shoulders
    img.save("/tmp/bootique-test-photo.jpg", "JPEG")
    photo = "/tmp/bootique-test-photo.jpg"
except Exception as e:
    print("PIL unavailable:", e)
    sys.exit(2)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1181/chrome-linux/chrome")
    page = browser.new_page(viewport={"width": 900, "height": 1200})
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto("http://localhost:8123/index.html")
    page.wait_for_selector(".costume-card")
    cards = page.query_selector_all(".costume-card")
    print("costume cards:", len(cards))
    assert len(cards) == 8, "expected 8 costumes"
    page.set_input_files("#photo-input", photo)
    page.wait_for_selector("#preview-box:not([hidden])")
    print("upload OK")
    page.click(".costume-card[data-costume-id='vampire']")
    assert page.locator("#generate-btn").is_enabled()
    print("costume pick OK, generate enabled")
    page.click("#generate-btn")
    page.wait_for_selector("#compare:not([hidden])", timeout=30000)
    print("generate OK, compare visible")
    assert page.locator("#demo-note").is_visible(), "demo note must show in mock mode"
    print("demo note visible (mock mode labelled)")
    after_src = page.get_attribute("#after-img", "src")
    assert after_src and after_src.startswith("data:image/png"), "after image must be a PNG data URL"
    print("after image is PNG data URL, len", len(after_src))
    page.fill("#compare-slider", "25")
    page.evaluate("document.getElementById('compare-slider').dispatchEvent(new Event('input'))")
    clip = page.evaluate("document.getElementById('after-layer').style.clipPath")
    print("slider clip after move:", clip)
    assert "25%" in clip
    with page.expect_download() as dl:
        page.click("#download-btn")
    download = dl.value
    download.save_as("/tmp/bootique-download.png")
    print("download OK:", download.suggested_filename)
    page.click("#save-btn")
    page.wait_for_selector(".gallery-item", timeout=5000)
    print("gallery save OK, items:", len(page.query_selector_all(".gallery-item")))
    page.screenshot(path="/tmp/bootique-smoke.png", full_page=True)
    # Expected artifacts of the static preview server, not app bugs:
    # python http.server has no favicon and rejects POST /api/tryon.
    # The app correctly falls back to mock mode in both cases.
    known = ["favicon.ico", "501 (Unsupported method"]
    errors = [e for e in errors if not any(k in e for k in known)]
    print("console errors:", errors if errors else "none")
    assert not errors, f"console errors: {errors}"
    browser.close()
print("SMOKE TEST PASSED")
