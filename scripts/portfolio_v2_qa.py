#!/usr/bin/env python3
"""Browser QA against the actual Vite production build, never the old HTML prototype."""
import os, re, json, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE=os.environ.get("PORTFOLIO_QA_URL","http://127.0.0.1:4173/").rstrip("/")+"/"
OUT=Path("qa-results");OUT.mkdir(exist_ok=True)
IDS=re.findall(r'"id"\s*:\s*"([^"]+)"',Path("src/data/projects.js").read_text())
assert len(IDS)==len(set(IDS))==21
results=[]
def check(name, fn):
    try:
        fn()
        results.append({"test":name,"status":"pass"})
    except Exception as exc:
        results.append({"test":name,"status":"fail","error":str(exc)[:1800]})
    print(json.dumps(results[-1],ensure_ascii=False),flush=True)
def require(condition,message):
    if not condition: raise AssertionError(message)
def open_route(page,route,selector):
    page.goto(BASE+"#"+route,wait_until="domcontentloaded",timeout=30000)
    page.locator(selector).first.wait_for(state="visible",timeout=15000)
    page.evaluate("document.fonts.ready")
def overflow(page):
    size=page.evaluate("({w:innerWidth,actual:document.documentElement.scrollWidth})")
    require(size["actual"]<=size["w"]+2,str(size))
def images(page,selector):
    # Trigger lazy-loaded images without altering the component layout.
    bad=page.locator(selector).evaluate_all("""async imgs=>{
      await Promise.all(imgs.filter(i=>i.getAttribute('src')).map(async i=>{
        i.loading='eager';try{await Promise.race([i.decode(),new Promise((_,rej)=>setTimeout(()=>rej(Error('timeout')),20000))])}catch{}
      }));
      return imgs.filter(i=>i.getAttribute('src')&&!i.naturalWidth).map(i=>i.getAttribute('src'));
    }""")
    require(not bad,"Unloaded images: "+str(bad[:12]))
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    for width,height in [(1440,900),(768,1024),(390,844)]:
        ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        page=ctx.new_page();errors=[]
        page.on("pageerror",lambda err:errors.append(str(err)))
        def layout(route,selector,label,load_images=True):
            errors.clear()
            open_route(page,route,selector)
            overflow(page)
            require(page.locator("header .brand").count()==1,"Shared header missing or duplicated")
            require(page.locator("footer#contact").count()==1,"Shared footer missing or duplicated")
            require(page.locator("main#main").count()==1,"Main landmark missing or duplicated")
            if load_images: images(page,".portfolio-v2 img")
            require(not errors,str(errors))
            page.screenshot(path=str(OUT/(label+"-"+str(width)+".png")),animations="disabled")
        for route,sel,label in [("/","main .hero","home"),("/works","#work-collection","work"),("/about",".identity-stage","about")]:
            check(label+" layout "+str(width),lambda r=route,s=sel,l=label:layout(r,s,l))
        if width in (1440,390):
            for id in IDS:
                def detail(id=id):
                    errors.clear();open_route(page,"/work/"+id,"#detail-host .detail__title")
                    overflow(page);images(page,"#detail-host img")
                    require(page.locator("#detail-host .detail__nav a").count()==2,"Prev/Next missing")
                    require(page.locator("#detail-host .detail__back").count()==1,"Back to Work missing")
                    require(not errors,str(errors))
                    page.screenshot(path=str(OUT/(id+"-"+str(width)+".png")),animations="disabled")
                check("detail "+id+" "+str(width),detail)
        def filters():
            open_route(page,"/works","#work-collection")
            for name,count in [("all",21),("ux",7),("media",14)]:
                page.locator('[data-filter="'+name+'"]').click()
                require(page.locator(".work-item:visible").count()==count,"Incorrect "+name+" count")
            page.locator('[data-filter="all"]').click()
            page.locator('[data-view="list"]').click()
            require(page.locator("#work-collection").get_attribute("data-mode")=="list","List mode failed")
            page.reload();page.locator("#work-collection").wait_for()
            require(page.locator("#work-collection").get_attribute("data-mode")=="list","View mode not retained")
            page.locator('[data-view="gallery"]').click()
        check("Work filter and view "+str(width),filters)
        def anchors():
            open_route(page,"/works","#work-collection")
            page.locator('footer a[href="#top"]').click()
            page.wait_for_function("scrollY<4")
            require(page.evaluate("location.hash")=="#/works","Back to top changed route")
            page.locator('header a[href="#contact"]').click() if width>700 else None
            require(page.evaluate("location.hash")=="#/works","Contact changed route")
        check("Section anchors "+str(width),anchors)
        def certificate():
            open_route(page,"/about",".certificate-block")
            button=page.locator(".certificate-block button.award-evidence").first
            button.click();require(page.locator("#certificate-viewer").evaluate("(d)=>d.open"),"Dialog not open")
            page.keyboard.press("Escape")
            require(not page.locator("#certificate-viewer").evaluate("(d)=>d.open"),"Escape did not close")
        check("Certificate dialog "+str(width),certificate)
        if width==390:
            def mobile_menu():
                open_route(page,"/","main .hero")
                page.locator(".menu").click()
                require(page.locator(".menu").get_attribute("aria-expanded")=="true","Menu did not open")
                page.keyboard.press("Escape")
                require(page.locator(".menu").get_attribute("aria-expanded")=="false","Escape did not close menu")
                page.locator(".menu").click()
                page.locator('#navlinks a[href="#/works"]').click()
                page.locator("#work-collection").wait_for()
                require(page.locator(".menu").get_attribute("aria-expanded")=="false","Menu stayed open")
            check("Mobile navigation",mobile_menu)
        def zoom():
            open_route(page,"/work/sut-ams","#detail-host .detail")
            target=page.locator("#detail-host .thumb--zoom").first
            target.focus();page.keyboard.press("Space")
            page.locator("#detail-host .lightbox").wait_for()
            page.keyboard.press("Escape")
            page.locator("#detail-host .lightbox").wait_for(state="detached")
            require(target.evaluate("(el)=>el.getRootNode().activeElement===el"),"Focus not restored")
        check("Keyboard image zoom "+str(width),zoom)
        def missing():
            open_route(page,"/work/not-a-valid-project","main h1")
            require("Page not found" in page.locator("main h1").inner_text(),"Invalid project not handled")
            require(page.locator("header .brand").count()==1,"V2 shell missing")
        check("Invalid route "+str(width),missing)
        ctx.close()
    # Motion-enabled smoke check: source renderer may select WebGL or Canvas.
    page=browser.new_page(viewport={"width":1440,"height":900})
    def motion():
        open_route(page,"/","main .hero")
        page.wait_for_function("""()=>{const s=document.querySelector('.hero .silk-scene');return ['webgl','canvas'].includes(s?.dataset.engine)&&Number(s.dataset.frames)>1}""",timeout=15000)
    check("Silk motion frames",motion)
    # V2.1: verify the exact blue material and white text for every applicable detail CTA.
    # Compare to the already approved Home button, not a hard-coded screenshot.
    def primary_style(locator):
        return locator.evaluate("""el=>{const s=getComputedStyle(el);return {color:s.color,image:s.backgroundImage,background:s.backgroundColor,border:s.borderColor,shadow:s.boxShadow,filter:s.filter}}""")
    open_route(page,"/","main .hero")
    reference=page.locator(".flagship .button")
    reference.scroll_into_view_if_needed()
    page.mouse.move(1,1);page.wait_for_timeout(350)
    normal=primary_style(reference)
    reference.hover();page.wait_for_timeout(350)
    hovered=primary_style(reference)
    require(normal["color"]=="rgb(255, 255, 255)" and hovered["color"]=="rgb(255, 255, 255)","Home reference CTA must remain white")
    cta_selector="#detail-host :is(.detail__link--web,.detail__link--facebook,.btn,.imgrow__link .detail__link--pdf)"
    counts={}
    for id in IDS:
        def cta_test(id=id):
            open_route(page,"/work/"+id,"#detail-host .detail__title")
            buttons=page.locator(cta_selector)
            counts[id]=buttons.count()
            for i in range(buttons.count()):
                button=buttons.nth(i)
                button.scroll_into_view_if_needed()
                page.mouse.move(1,1);page.wait_for_timeout(350)
                actual=primary_style(button)
                for k in ("color","image","background","border","shadow"):
                    require(actual[k]==normal[k],f"{id} CTA {i} normal {k}: {actual[k]} != {normal[k]}")
                button.hover();page.wait_for_timeout(350)
                actual=primary_style(button)
                for k in ("color","image","background","border","shadow","filter"):
                    require(actual[k]==hovered[k],f"{id} CTA {i} hover {k}: {actual[k]} != {hovered[k]}")
                for child in button.locator("span,svg").all():
                    require(child.evaluate("el=>getComputedStyle(el).color")=="rgb(255, 255, 255)","CTA child text must stay white")
                if i==0:
                    page.screenshot(path=str(OUT/(id+"-cta-hover.png")))
        check("Blue CTA states "+id,cta_test)
    check("Primary CTA coverage",lambda:require(sum(counts.values())>0,"No primary CTA was tested"))
    print(json.dumps({"primary_ctas_per_project":counts,"total":sum(counts.values())}))
    # Verify all four Home titles react to pointer hover like Work V1.3.
    open_route(page,"/works","#work-collection")
    work_item=page.locator(".work-item").first
    work_item.hover();page.wait_for_timeout(350)
    expected=work_item.locator(".work-copy h3 a").evaluate("el=>getComputedStyle(el).backgroundImage")
    for title in ["SUT-AMS","LOSTORY","STARDUST","DINE"]:
        def title_test(title=title):
            open_route(page,"/","#work")
            text=page.locator(".home-project-title").filter(has_text=re.compile("^"+re.escape(title)+"$"))
            require(text.count()==1,"Expected one title")
            text.scroll_into_view_if_needed();page.mouse.move(1,1);page.wait_for_timeout(350)
            require(text.evaluate("el=>getComputedStyle(el).backgroundImage")=="none","Title must retain normal styling")
            text.hover();page.wait_for_timeout(350)
            require(text.evaluate("el=>getComputedStyle(el).backgroundImage")==expected,"Hover material differs from Work")
            require(text.evaluate("el=>getComputedStyle(el,'::after').opacity")=="1","Hover underline not visible")
            page.screenshot(path=str(OUT/("home-"+title+"-hover.png")))
        check("Home project title hover "+title,title_test)
    browser.close()
summary={"base":BASE,"projects":len(IDS),"passed":sum(r["status"]=="pass" for r in results),"failed":sum(r["status"]=="fail" for r in results),"results":results}
(OUT/"summary.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2))
print(json.dumps({k:v for k,v in summary.items() if k!="results"},ensure_ascii=False))
sys.exit(1 if summary["failed"] else 0)
