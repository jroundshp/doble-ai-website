"""Builds the Back-Office Emergency Card (EN + ES) and the matching post covers.

  python3 design/guides/build.py

Writes public/guides/*.html + *.pdf, public/work/back-office-emergency-card-*.jpg
and public/work/first-15-minutes-*.jpg. Edit the copy here, not in the output.
Needs Google Chrome, Pillow, pdftoppm, and network access for Google Fonts.
"""
import pathlib, subprocess, tempfile
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
GUIDES, WORK, COVERS = ROOT/"public/guides", ROOT/"public/work", ROOT/"design/covers"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

CARDS = {
 "en": dict(
  file="back-office-emergency-card-en",
  post="first-15-minutes-after-your-small-business-gets-hacked",
  title="Back-Office Emergency Card",
  desc="Free printable card: what to do in the first 15 minutes after a small business gets hacked, with space for your emergency contacts.",
  kicker="Fill in today. Pin up in the back office.",
  sub="If the business gets hacked, work down this list in order.",
  steps=[
   ("Min 0–2","Stop","Pause 10 seconds. Don’t reply, pay or delete anything. Write down the time. Take the suspect computer or tablet off Wi-Fi and use a clean device."),
   ("Min 2–5","Lock the main email","Type the address yourself. New long password. Sign out everywhere. Screenshot and delete any forwarding rule you didn’t make. Turn on 2FA with an authenticator app."),
   ("Min 5–8","Protect the money","Freeze cards in the bank app. Call the fraud line below. Lock the POS and payment apps. Check where deposits go."),
   ("Any minute","Check your phone","“No Service” or “SOS” where it normally works? Call the carrier from another phone now. Lock the SIM, add a port-out PIN."),
   ("Min 8–15","Lock the front door","Google Business Profile, Facebook, Instagram, domain. Remove anyone you don’t recognize. Check hours, phone and website."),
   ("Then","Report it","Keep screenshots and reference numbers. File at ic3.gov (FBI) and reportfraud.ftc.gov. Warn customers if messages went out."),
  ],
  warn="Your bank will never ask you to move money to a “safe account.” Anyone who contacts you offering to “recover” your account for a fee is running a second scam. Don’t tap recovery links in DMs or ads.",
  fill="Fill in before you need it",
  boxes=[
   ("Bank fraud line","Copy it from the back of the card",["Bank","Phone"]),
   ("POS / merchant support","Square, Toast, Stripe, etc.",["System","Phone"]),
   ("Mobile carrier support","Write where the port-out PIN is kept, not the PIN",["Carrier / phone","PIN is kept"]),
   ("Domain registrar & website host","Who bills you each year",["Domain","Website host"]),
   ("Google Business Profile","The primary owner, by name",["Primary owner","Phone"]),
   ("Trusted backup contact","Someone who can help right away",["Name","Phone"]),
  ],
  note="Never write passwords, PINs or account numbers on this card.",
  updated="Last checked",
  foot="Free small-business guide from Doble AI",
  btn="Print this card",
 ),
 "es": dict(
  file="tarjeta-de-emergencia-es",
  post="primeros-15-minutos-despues-de-que-hackean-tu-negocio",
  title="Tarjeta de Emergencia",
  desc="Tarjeta gratis para imprimir: qué hacer en los primeros 15 minutos después de que hackean tu negocio, con espacio para tus contactos de emergencia.",
  kicker="Llénala hoy y pégala en la oficina.",
  sub="Si hackean el negocio, sigue estos pasos en orden.",
  steps=[
   ("Min 0–2","Frena","Respira 10 segundos. No contestes, no pagues y no borres nada. Anota la hora. Desconecta del wifi el equipo sospechoso y usa uno limpio."),
   ("Min 2–5","Asegura el correo principal","Escribe tú la dirección. Contraseña nueva y larga. Cierra todas las sesiones. Toma captura de los reenvíos ajenos y bórralos. Activa la verificación con aplicación."),
   ("Min 5–8","Protege el dinero","Congela las tarjetas en la app del banco. Llama a la línea de fraudes. Asegura el sistema de cobro y revisa a qué cuenta van los depósitos."),
   ("En cualquier momento","Revisa tu celular","¿Dice “Sin servicio” o “SOS” donde siempre hay señal? Llama ya a tu compañía desde otro teléfono. Bloquea la SIM y pon un PIN de portabilidad."),
   ("Min 8–15","Cuida tu cara pública","Perfil de Google, Facebook, Instagram y dominio. Quita a quien no reconozcas. Revisa horario, teléfono y sitio web."),
   ("Después","Denuncia","Guarda capturas y números de referencia. Denuncia en ic3.gov (FBI) y reportefraude.ftc.gov. Avisa a tus clientes si salieron mensajes."),
  ],
  warn="Tu banco nunca te va a pedir que pases tu dinero a una “cuenta segura”. Quien te busca para “recuperar” tu cuenta a cambio de un pago es otro estafador. No toques enlaces de recuperación en mensajes ni anuncios.",
  fill="Llena esto antes de necesitarlo",
  boxes=[
   ("Línea de fraudes del banco","Cópiala del reverso de la tarjeta",["Banco","Teléfono"]),
   ("Soporte del sistema de cobro","Square, Toast, Stripe, etc.",["Sistema","Teléfono"]),
   ("Compañía de teléfono","Anota dónde guardas el PIN de portabilidad, no el PIN",["Compañía / tel.","El PIN está en"]),
   ("Dominio y hosting del sitio","Quien te cobra cada año",["Dominio","Hosting"]),
   ("Perfil de Empresa en Google","Nombre del propietario principal",["Propietario","Teléfono"]),
   ("Contacto de confianza","Alguien que pueda ayudarte de inmediato",["Nombre","Teléfono"]),
  ],
  note="Nunca escribas contraseñas, PIN ni números de cuenta en esta hoja.",
  updated="Última revisión",
  foot="Guía gratuita para pequeños negocios de Doble AI",
  btn="Imprimir esta tarjeta",
 ),
}

CSS = """
@page{size:Letter;margin:0}
*{margin:0;padding:0;box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{background:#e4ddcf;color:#1d2a33;font-family:Inter,-apple-system,"Segoe UI",sans-serif}
.bar{text-align:center;padding:20px}
.bar button{font:600 15px Inter,sans-serif;background:#14303a;color:#fff;border:0;border-radius:6px;padding:12px 24px;cursor:pointer}
.sheet{width:8.5in;height:11in;margin:0 auto 32px;background:#faf5ea;display:flex;flex-direction:column;overflow:hidden}
header{background:#14303a;color:#faf5ea;padding:.42in .55in .27in;border-bottom:4px solid #b08a45}
.kicker{color:#d9b877;font-size:9.5pt;font-weight:600;margin-bottom:6px}
h1{font:600 31pt/1.05 "Source Serif 4",Georgia,serif;letter-spacing:-.01em}
.sub{font-size:11pt;margin-top:7px;color:#dfe3dc}
main{flex:1;padding:.2in .55in 0;display:flex;flex-direction:column}
ol{list-style:none;display:grid;grid-template-columns:1fr 1fr;column-gap:.35in}
ol li{display:grid;grid-template-columns:32px 1fr;column-gap:10px;padding:9px 0 10px;border-top:1px solid #d8ccb3}
ol li:nth-child(-n+2){border-top:0}
.n{font:600 25pt/1 "Source Serif 4",Georgia,serif;color:#a07a35}
.when{font-size:8pt;font-weight:600;color:#866426}
h2{font:600 13.5pt/1.15 "Source Serif 4",Georgia,serif;color:#14303a;margin:1px 0 4px}
li p{font-size:9pt;line-height:1.42}
.warn{background:#f0e5cb;padding:9px 14px;font-size:9pt;line-height:1.42;font-weight:500;margin:6px 0 .16in}
h3{font:600 15pt/1.1 "Source Serif 4",Georgia,serif;color:#14303a;margin-bottom:9px}
.boxes{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:9px .2in}
.box{background:#fffdf8;border:1px solid #bfae8a;border-radius:4px;padding:8px 12px 10px;display:flex;flex-direction:column}
h4{font-size:9.8pt;font-weight:700;color:#14303a}
.hint{font-size:7.8pt;color:#5d6468;margin-top:1px}
.line{flex:1;display:flex;align-items:flex-end;gap:8px;font-size:8pt;color:#4d565b;min-height:25px}
.line i{flex:1;border-bottom:1px solid #6f777b}
.note{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;font-size:8.6pt;font-weight:600;padding:.12in 0 .13in}
.note span:last-child{display:flex;gap:8px;align-items:flex-end;font-weight:400;white-space:nowrap}
.note i{width:1.2in;border-bottom:1px solid #6f777b}
footer{background:#14303a;color:#faf5ea;font-size:9pt;text-align:center;padding:.12in .55in .2in}
footer a{color:inherit;text-decoration:none}
@media print{body{background:#faf5ea}.bar{display:none}.sheet{margin:0}}
@media screen and (max-width:830px){
 .sheet{width:100%;height:auto}header,main,footer{padding-left:22px;padding-right:22px}
 ol,.boxes{grid-template-columns:1fr}ol li:nth-child(2){border-top:1px solid #d8ccb3}
 li p,.warn{font-size:16px}.hint,.line,.when{font-size:14px}h4{font-size:16px}.line{min-height:38px}
 .note{flex-direction:column;align-items:flex-start;font-size:14px}footer{font-size:14px}
}
"""

def card_html(lang, c):
    steps = "".join(f'<li><span class="n">{i}</span><div><div class="when">{w}</div><h2>{h}</h2><p>{p}</p></div></li>'
                    for i,(w,h,p) in enumerate(c["steps"],1))
    boxes = "".join(f'<div class="box"><h4>{h}</h4><div class="hint">{t}</div>' +
                    "".join(f'<div class="line">{l}<i></i></div>' for l in ls) + "</div>"
                    for h,t,ls in c["boxes"]).replace("registrar & website","registrar &amp; website")
    return f"""<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{c['title']} | Doble AI</title>
<meta name="description" content="{c['desc']}">
<link rel="canonical" href="https://dobleai.com/guides/{c['file']}.html">
<link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Source+Serif+4:opsz,wght@8..60,600&amp;display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>
<div class="bar"><button type="button" onclick="window.print()">{c['btn']}</button></div>
<div class="sheet">
<header><div class="kicker">{c['kicker']}</div><h1>{c['title']}</h1><div class="sub">{c['sub']}</div></header>
<main><ol>{steps}</ol><div class="warn">{c['warn']}</div>
<h3>{c['fill']}</h3><div class="boxes">{boxes}</div>
<div class="note"><span>{c['note']}</span><span>{c['updated']}<i></i></span></div></main>
<footer>{c['foot']} | <a href="https://dobleai.com/blog/{c['post']}">dobleai.com</a> | <a href="tel:+19704064630">(970) 406-4630</a></footer>
</div></body></html>
"""

COVER = {
 "en": ("Small business, bad day","The first 15 minutes","after your business gets hacked","Work in this order, so one stolen password stays one stolen password.",
   [("Min 0–2","Stop","Don’t reply, pay or delete."),("Min 2–5","Email","It resets everything else."),("Min 5–8","Money","Bank, cards and POS."),("Min 8–15","Front door","Google, social and domain.")]),
 "es": ("Un mal día en el negocio","Los primeros 15 minutos","después de que hackean tu negocio","Sigue este orden para que no pase de una contraseña robada.",
   [("Min 0–2","Frena","No contestes, pagues ni borres."),("Min 2–5","Correo","Abre todas tus otras cuentas."),("Min 5–8","Dinero","Banco, tarjetas y caja."),("Min 8–15","Cara pública","Google, redes y dominio.")]),
}

def cover_html(c):
    base = (COVERS/"press-the-button-en.html").read_text()
    css = base[base.index("<style>"):base.index("</style>")]
    css += "  h1{font-size:62px}.row{gap:18px}.card{padding:24px 22px 26px}.name{font-size:30px;white-space:nowrap}\n"
    cards = "".join(f'<div class="card{" accent" if i==1 else ""}"><div class="kicker" style="letter-spacing:.1em">{k}</div><div class="name">{n}</div><div class="desc">{d}</div></div>'
                    for i,(k,n,d) in enumerate(c[4]))
    return (base[:base.index("<style>")]+css+f'</style></head>\n<body><div class="eyebrow"><span class="rule"></span><span class="label">{c[0]}</span></div>'
            f'<h1>{c[1]}<br><span class="hi">{c[2]}</span></h1><div class="sub">{c[3]}</div><div class="row">{cards}</div></body></html>\n')

def chrome(*a):
    subprocess.run([CHROME,"--headless","--disable-gpu","--hide-scrollbars","--virtual-time-budget=6000",*a],check=True,capture_output=True)

with tempfile.TemporaryDirectory() as t:
    for lang,c in CARDS.items():
        h=GUIDES/f"{c['file']}.html"; h.write_text(card_html(lang,c)); pdf=h.with_suffix(".pdf")
        chrome("--no-pdf-header-footer",f"--print-to-pdf={pdf}",h.as_uri())
        subprocess.run(["pdftoppm","-r","150","-png","-singlefile",str(pdf),f"{t}/c"],check=True)
        Image.open(f"{t}/c.png").convert("RGB").save(WORK/f"back-office-emergency-card-{lang}.jpg",quality=88)
        h=COVERS/f"first-15-minutes-{lang}.html"; h.write_text(cover_html(COVER[lang]))
        chrome("--force-device-scale-factor=2","--window-size=1200,630",f"--screenshot={t}/r.png",h.as_uri())
        Image.open(f"{t}/r.png").convert("RGB").resize((1200,630),Image.LANCZOS).save(WORK/f"first-15-minutes-{lang}.jpg",quality=92,subsampling=0)
