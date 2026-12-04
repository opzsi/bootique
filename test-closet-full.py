"""
Full test suite for Costume Closet.

Covers: filter combinations, planner materials and steps, localStorage persistence,
checklist toggles, print view, 360px responsive layout, prefers-reduced-motion.
"""
import sys
from playwright.sync_api import sync_playwright

URL = "http://localhost:8124/index.html"

def test_filter_combinations(page):
    """Test various filter combinations return sensible ranked results."""
    print("\n=== Filter combination tests ===")
    
    # Test 1: vibe=spooky + budget=free
    page.goto(URL)
    page.wait_for_selector(".result-card")
    page.select_option("#vibe-select", "spooky")
    page.select_option("#budget-select", "free")
    page.click("#generate-btn")
    page.wait_for_timeout(200)
    cards = page.query_selector_all(".result-card")
    assert len(cards) >= 1, "spooky + free must return results"
    # Check top result has matching vibe reason
    top_reasons = page.locator(".result-card .result-reasons li").first.inner_text()
    print(f"spooky+free top result reasons: {top_reasons}")
    assert "spooky" in top_reasons.lower() or "free" in top_reasons.lower()
    
    # Test 2: difficulty=hard (should return fewer results, werewolf is hard)
    page.select_option("#vibe-select", "any")
    page.select_option("#budget-select", "any")
    page.select_option("#difficulty-select", "hard")
    page.click("#generate-btn")
    page.wait_for_timeout(200)
    cards = page.query_selector_all(".result-card")
    print(f"difficulty=hard: {len(cards)} results")
    assert len(cards) >= 1, "must return hard costumes"
    # Verify one of the results is marked as hard (tags are: vibe, budget, difficulty, time)
    all_tags = page.locator(".result-card:first-child .result-tags span").all_inner_texts()
    print(f"First result tags: {all_tags}")
    assert any("hard" in t.lower() for t in all_tags), "hard filter must rank hard costumes first"
    
    # Test 3: have-at-home items boost scores
    page.select_option("#difficulty-select", "any")
    page.check("#have-black-clothes")
    page.check("#have-white-sheet")
    page.click("#generate-btn")
    page.wait_for_timeout(200)
    top_reasons = page.locator(".result-card .result-reasons").first.inner_text()
    print(f"have items boost reasons: {top_reasons[:80]}")
    assert "already have" in top_reasons.lower(), "owned items must boost rank"
    
    # Test 4: Multiple filters together: cute + under10 + easy
    page.click("#clear-filters")
    page.wait_for_timeout(100)
    page.select_option("#vibe-select", "cute")
    page.select_option("#budget-select", "under10")
    page.select_option("#difficulty-select", "easy")
    page.click("#generate-btn")
    page.wait_for_timeout(200)
    cards = page.query_selector_all(".result-card")
    print(f"cute+under10+easy: {len(cards)} results")
    assert len(cards) >= 1, "must return matching costumes"
    top_name = page.locator(".result-card h3").first.inner_text()
    print(f"Top match: {top_name}")
    
    print("Filter combination tests PASSED")

def test_planner_materials_and_steps(page):
    """Test planner shows correct materials and steps for a picked costume."""
    print("\n=== Planner materials and steps tests ===")
    
    page.goto(URL)
    page.wait_for_selector(".result-card")
    
    # Open planner for first result (should be a top ranked one)
    first_name = page.locator(".result-card h3").first.inner_text()
    print(f"Opening planner for: {first_name}")
    page.click(".result-card .plan-btn >> nth=0")
    page.wait_for_selector("#planner:not([hidden])", timeout=3000)
    
    # Verify materials list is present and non-empty
    materials = page.query_selector_all("#materials-list .material-check")
    print(f"Materials count: {len(materials)}")
    assert len(materials) >= 1, "planner must show materials"
    
    # Verify steps list is present and non-empty
    steps = page.query_selector_all("#steps-list li")
    print(f"Steps count: {len(steps)}")
    assert len(steps) >= 1, "planner must show build steps"
    
    # Verify meta shows time and cost
    meta = page.locator("#planner-meta").inner_text()
    assert "minutes" in meta, "planner must show time estimate"
    assert "$" in meta or "Free" in meta or "free" in meta.lower(), "planner must show cost"
    
    # Verify planner has correct costume name in heading
    planner_name = page.locator("#planner-head h3").inner_text()
    print(f"Planner heading: {planner_name}")
    assert planner_name == first_name, "planner must show correct costume name"
    
    print("Planner materials and steps tests PASSED")

def test_localstorage_persistence(page):
    """Test localStorage persists planner state across reload."""
    print("\n=== localStorage persistence tests ===")
    
    page.goto(URL)
    page.wait_for_selector(".result-card")
    
    # Open a planner
    page.click(".result-card .plan-btn >> nth=0")
    page.wait_for_selector("#planner:not([hidden])", timeout=3000)
    costume_name = page.locator("#planner-head h3").inner_text()
    print(f"Opened planner for: {costume_name}")
    
    # Check some material boxes
    materials = page.query_selector_all("#materials-list .material-check")
    if len(materials) >= 3:
        page.check("#materials-list .material-check >> nth=0")
        page.check("#materials-list .material-check >> nth=2")
        expected_checked = 2
    else:
        page.check("#materials-list .material-check >> nth=0")
        expected_checked = 1
    
    page.wait_for_timeout(300)
    
    # Verify localStorage has data
    saved = page.evaluate("localStorage.getItem('costume-closet-planner')")
    print(f"Saved planner state: {saved[:100] if saved else None}")
    assert saved and "checked" in saved, "planner state must be saved"
    
    # Reload page
    page.reload()
    page.wait_for_selector("#planner:not([hidden])", timeout=3000)
    
    # Verify planner reopened with same costume
    restored_name = page.locator("#planner-head h3").inner_text()
    print(f"Restored planner for: {restored_name}")
    assert restored_name == costume_name, "must restore same costume"
    
    # Verify checked items persist
    checked = page.query_selector_all("#materials-list .material-check:checked")
    print(f"Checked items after reload: {len(checked)}")
    assert len(checked) == expected_checked, "checked items must persist"
    
    # Clear planner and verify localStorage is cleared
    page.click("#planner-clear")
    page.wait_for_timeout(200)
    assert page.locator("#planner").is_hidden(), "planner must hide after clear"
    saved_after = page.evaluate("localStorage.getItem('costume-closet-planner')")
    print(f"localStorage after clear: {saved_after}")
    assert saved_after is None, "localStorage must be cleared"
    
    # Reload and verify planner stays closed
    page.reload()
    page.wait_for_selector(".result-card", timeout=3000)
    assert page.locator("#planner").is_hidden(), "planner must stay closed after clear and reload"
    
    print("localStorage persistence tests PASSED")

def test_checklist_toggles(page):
    """Test checklist material toggles update status."""
    print("\n=== Checklist toggle tests ===")
    
    page.goto(URL)
    page.wait_for_selector(".result-card")
    
    # Open planner
    page.click(".result-card .plan-btn >> nth=0")
    page.wait_for_selector("#planner:not([hidden])", timeout=3000)
    
    total_materials = len(page.query_selector_all("#materials-list .material-check"))
    print(f"Total materials: {total_materials}")
    
    # Initial status
    status = page.locator("#planner-status").inner_text()
    print(f"Initial status: {status}")
    
    # Check first item
    page.check("#materials-list .material-check >> nth=0")
    page.wait_for_timeout(200)
    status = page.locator("#planner-status").inner_text()
    print(f"After first check: {status}")
    assert "1 of" in status or "1" in status, "status must update after toggle"
    
    # Check second item
    if total_materials >= 2:
        page.check("#materials-list .material-check >> nth=1")
        page.wait_for_timeout(200)
        status = page.locator("#planner-status").inner_text()
        print(f"After second check: {status}")
        assert "2" in status, "status must count checked items"
    
    # Uncheck first item
    page.uncheck("#materials-list .material-check >> nth=0")
    page.wait_for_timeout(200)
    status = page.locator("#planner-status").inner_text()
    print(f"After uncheck: {status}")
    
    # Verify line-through on checked items (via CSS)
    if total_materials >= 2:
        checked_text_decoration = page.locator("#materials-list .material-check:checked + span").first.evaluate(
            "el => window.getComputedStyle(el).textDecoration"
        )
        print(f"Checked item text-decoration: {checked_text_decoration}")
        assert "line-through" in checked_text_decoration, "checked items must have line-through"
    
    print("Checklist toggle tests PASSED")

def test_print_view(page):
    """Test print view shows correct content."""
    print("\n=== Print view tests ===")
    
    page.goto(URL)
    page.wait_for_selector(".result-card")
    
    # Open planner
    page.click(".result-card .plan-btn >> nth=0")
    page.wait_for_selector("#planner:not([hidden])", timeout=3000)
    costume_name = page.locator("#planner-head h3").inner_text()
    
    # Emulate print media
    page.emulate_media(media="print")
    page.wait_for_timeout(200)
    
    # Verify print sheet is visible
    assert page.locator("#print-sheet").is_visible(), "print-sheet must be visible in print media"
    
    # Verify main content is hidden
    assert not page.locator("main").is_visible(), "main must be hidden in print"
    assert not page.locator(".site-header").is_visible(), "header must be hidden in print"
    assert not page.locator(".fog").first.is_visible(), "fog must be hidden in print"
    
    # Verify print content
    print_title = page.locator("#print-title").inner_text()
    print(f"Print title: {print_title}")
    assert costume_name.lower() in print_title.lower(), "print title must include costume name"
    
    print_materials = page.query_selector_all("#print-materials li")
    print_steps = page.query_selector_all("#print-steps li")
    print(f"Print materials: {len(print_materials)}, steps: {len(print_steps)}")
    assert len(print_materials) >= 1, "print sheet must show materials"
    assert len(print_steps) >= 1, "print sheet must show steps"
    
    # Switch back to screen
    page.emulate_media(media="screen")
    page.wait_for_timeout(200)
    assert not page.locator("#print-sheet").is_visible(), "print-sheet must be hidden in screen media"
    assert page.locator("main").is_visible(), "main must be visible in screen media"
    
    print("Print view tests PASSED")

def test_360px_responsive(page):
    """Test 360px viewport has no horizontal overflow."""
    print("\n=== 360px responsive tests ===")
    
    page.goto(URL)
    page.set_viewport_size({"width": 360, "height": 800})
    page.wait_for_selector(".result-card")
    page.wait_for_timeout(300)
    
    # Check horizontal overflow
    overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    print(f"Horizontal overflow at 360px: {overflow}px")
    assert overflow <= 1, f"page must not overflow at 360px (overflow: {overflow}px)"
    
    # Verify buttons are full width within their container at 360px
    btn_box = page.locator("#generate-btn").bounding_box()
    btn_width = btn_box["width"]
    # At 360px, panel has 1.1rem padding each side (~35px), so button fills the rest
    # Just verify the button fits within the viewport (no overflow)
    assert btn_box["x"] + btn_width <= 360, "button must fit within 360px viewport"
    print(f"Button width at 360px: {btn_width}px (x: {btn_box['x']}, fits in viewport)")
    # Also verify it's wide enough to not look broken (at least 60% of viewport)
    assert btn_width >= 360 * 0.6, f"button too narrow at 360px: {btn_width}px"
    
    # Open planner and check it at 360px
    page.click(".result-card .plan-btn >> nth=0")
    page.wait_for_selector("#planner:not([hidden])", timeout=3000)
    page.wait_for_timeout(300)
    
    overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    print(f"Horizontal overflow with planner at 360px: {overflow}px")
    assert overflow <= 1, f"planner must not overflow at 360px (overflow: {overflow}px)"
    
    # Verify text is readable and not clipped
    planner_name = page.locator("#planner-head h3").inner_text()
    print(f"Planner readable at 360px: {planner_name}")
    assert len(planner_name) > 0, "planner text must be readable"
    
    print("360px responsive tests PASSED")

def test_prefers_reduced_motion(page):
    """Test prefers-reduced-motion disables fog animation."""
    print("\n=== prefers-reduced-motion tests ===")
    
    # Test with reduced motion
    page.goto(URL, wait_until="domcontentloaded")
    page.emulate_media(color_scheme="dark", reduced_motion="reduce")
    page.wait_for_selector(".fog-a", timeout=3000)
    page.wait_for_timeout(300)
    
    # Check fog animation is disabled
    fog_animation = page.locator(".fog-a").evaluate(
        "el => window.getComputedStyle(el).animationName"
    )
    print(f"Fog animation with reduced motion: {fog_animation}")
    assert fog_animation == "none", "fog animation must be disabled with reduced motion"
    
    # Check brand pumpkin animation
    pumpkin_animation = page.locator(".brand-pumpkin").evaluate(
        "el => window.getComputedStyle(el).animationName"
    )
    print(f"Pumpkin animation with reduced motion: {pumpkin_animation}")
    assert pumpkin_animation == "none", "pumpkin animation must be disabled with reduced motion"
    
    # Check scroll behavior
    scroll_behavior = page.evaluate("window.getComputedStyle(document.documentElement).scrollBehavior")
    print(f"Scroll behavior with reduced motion: {scroll_behavior}")
    assert scroll_behavior == "auto", "scroll behavior must be auto with reduced motion"
    
    # Test with normal motion (default)
    page.emulate_media(color_scheme="dark", reduced_motion="no-preference")
    page.reload()
    page.wait_for_selector(".fog-a", timeout=3000)
    page.wait_for_timeout(300)
    
    fog_animation = page.locator(".fog-a").evaluate(
        "el => window.getComputedStyle(el).animationName"
    )
    print(f"Fog animation with normal motion: {fog_animation}")
    assert fog_animation != "none", "fog animation must be enabled with normal motion"
    
    print("prefers-reduced-motion tests PASSED")

def main():
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1181/chrome-linux/chrome")
        page = browser.new_page(viewport={"width": 900, "height": 1200})
        
        # Collect console errors
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        
        try:
            test_filter_combinations(page)
            test_planner_materials_and_steps(page)
            test_localstorage_persistence(page)
            test_checklist_toggles(page)
            test_print_view(page)
            test_360px_responsive(page)
            test_prefers_reduced_motion(page)
            
            # Check for console errors
            known_ok = ["favicon.ico"]
            errors = [e for e in errors if not any(k in e for k in known_ok)]
            if errors:
                print(f"\nConsole errors: {errors}")
                raise AssertionError(f"Console errors detected: {errors}")
            else:
                print("\nNo console errors detected")
            
        finally:
            browser.close()
    
    print("\n" + "="*50)
    print("ALL TESTS PASSED")
    print("="*50)

if __name__ == "__main__":
    main()
