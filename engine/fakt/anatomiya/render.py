import sys,base64,os,time
from playwright.sync_api import sync_playwright
ks=sys.argv[1].split(',');ts=eval(sys.argv[2])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for k in ks:
        pg=b.new_page();pg.on('console',lambda m:print(m.text[:200]) if m.type=='error' else 0);pg.on('pageerror',lambda e:print('ERR',e))
        pg.goto(f'http://127.0.0.1:8123/i.html?k={k}');pg.wait_for_function('window.ready',timeout=90000);os.makedirs('fr/'+k,exist_ok=True);s=time.time()
        for i,t in enumerate(ts):
            open(f'fr/{k}/{i:04d}.png','wb').write(base64.b64decode(pg.evaluate(f'shot({t})').split(',')[1]))
        print(k,len(ts),(time.time()-s)/len(ts));pg.close()
