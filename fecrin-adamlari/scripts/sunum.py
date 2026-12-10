# Bilgi amaçlı taslak sunum PDF'i: python3 scripts/sunum.py  →  export/taslak/UMDE-Fecrin-Adamlari-taslak-sunum.pdf
# (önce npm run export ile PNG'leri güncelle; fontlar export/psd/fontlar'dan okunur)
from PIL import Image, ImageDraw, ImageFont
import os
import os as _o
R=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)))+'/'; F=R+'export/psd/fontlar/'
W,H=2480,1754  # A4 yatay, 212 dpi
NAVY=(26,35,50); GOLD=(242,178,0); BLUE=(14,97,163); BG=(244,246,249)
f=lambda n,s: ImageFont.truetype(F+n,s)
def page(title,sub):
    p=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(p)
    d.rectangle((0,0,W,150),fill=NAVY)
    d.text((80,75),title,font=f('Poppins-Bold.ttf',56),fill='white',anchor='lm')
    t='TASLAK · BİLGİ AMAÇLIDIR'
    tw=d.textlength(t,font=f('Poppins-ExtraBold.ttf',34))
    d.rounded_rectangle((W-80-tw-60,40,W-80,110),radius=35,fill=GOLD)
    d.text((W-80-tw/2-30,75),t,font=f('Poppins-ExtraBold.ttf',34),fill=NAVY,anchor='mm')
    d.rectangle((0,H-100,W,H),fill='white')
    d.text((80,H-50),sub,font=f('Poppins-Medium.ttf',30),fill=(90,98,110),anchor='lm')
    return p,d
def place(p,ims,top=210,bottom=H-150,gap=60):
    hmax=bottom-top; ims=[i.convert('RGBA') for i in ims]
    sc=min(hmax/max(i.height for i in ims),(W-160-gap*(len(ims)-1))/sum(i.width for i in ims))
    ims=[i.resize((int(i.width*sc),int(i.height*sc)),Image.LANCZOS) for i in ims]
    tw=sum(i.width for i in ims)+gap*(len(ims)-1); x=(W-tw)//2
    for i in ims:
        y=top+(hmax-i.height)//2
        if i.getextrema()[3][0]==255:
          sh=Image.new('RGBA',(i.width+40,i.height+40),(0,0,0,0)); ImageDraw.Draw(sh).rectangle((20,28,i.width+20,i.height+28),fill=(11,29,58,40))
          p.paste(sh,(x-20,y-20),sh)
        p.paste(i,(x,y),i); x+=i.width+gap
o=lambda n: Image.open(R+n)
NOT='Ödüller, dağıtılacak hediyeler ve ayrıntılar toplantıdan sonra netleşecek; metinler buna göre güncellenir.'
pages=[]
# kapak
p=Image.new('RGB',(W,H),NAVY); d=ImageDraw.Draw(p)
lg=o('export/00-logo-koyu-zemin-icin.png').convert('RGBA'); lg=lg.resize((1100,int(lg.height*1100/lg.width)),Image.LANCZOS)
p.paste(lg,((W-lg.width)//2,250),lg)
y=250+lg.height+90
d.text((W/2,y),'Haftalık Sabah Namazı Programı · Her Pazar',font=f('Poppins-Bold.ttf',72),fill='white',anchor='mm')
d.text((W/2,y+110),'Materyal taslakları · Bilgi amaçlı ön sunum',font=f('Poppins-SemiBold.ttf',46),fill=GOLD,anchor='mm')
d.text((W/2,y+230),NOT,font=f('Poppins-Medium.ttf',32),fill=(200,210,225),anchor='mm')
um=o('assets/umde-isaret.png').convert('RGBA'); um=um.resize((int(um.width*130/um.height),130),Image.LANCZOS)
p.paste(um,((W-um.width)//2,H-260),um)
d.text((W/2,H-95),'UMDE · İlim, İrfan, İhsan',font=f('Poppins-SemiBold.ttf',32),fill='white',anchor='mm')
pages.append(p)
p,d=page('0 · Renk ve font kartı','Tüm parçaların ortak paleti (60-30-10), gradyanlar, font görevleri ve WCAG kontrast değerleri.')
place(p,[o('export/taslak/umde-00-renk-ve-font-karti-A4.png')]); pages.append(p)
p,d=page('1 · Cami afişi (A3)','Camilere asılacak afiş. Program, ödül ve kayıt bilgisi içerir. '+'QR kayıt linki belli olunca eklenir.')
place(p,[o('export/taslak/umde-03-cami-afisi-A3.png')]); pages.append(p)
p,d=page('2 · Katılım kartı (A6, ön / arka)','Çocuğun yanında taşıdığı kart: her Pazar sabah namazından sonra bir kutu damgalanır; 4. ve 8. haftada hediye, 12. haftada belge.')
place(p,[o('export/04-katilim-karti-on.png'),o('export/04-katilim-karti-arka.png')]); pages.append(p)
p,d=page('3 · Başarı belgesi (A4)','12 haftayı tamamlayana verilir. İsim, tarih ve imzalar elle ya da baskıda doldurulur.')
place(p,[o('export/05-basari-belgesi-A4.png')]); pages.append(p)
p,d=page('4 · Rozetler','Kademeli rozetler: 4. hafta açık mavi, 8. hafta koyu mavi + altın, 12. hafta tam altın, Fecrin Adamı altın + lacivert. Sticker veya yaka rozeti (10 cm).')
place(p,[o('export/06-rozet-4-hafta.png'),o('export/06-rozet-8-hafta.png'),o('export/06-rozet-12-hafta.png'),o('export/06-rozet-fecrin-adami.png')],top=420,bottom=H-360,gap=40)
d.text((W/2,H-230),NOT,font=f('Poppins-SemiBold.ttf',34),fill=BLUE,anchor='mm'); pages.append(p)
p,d=page('5 · Sosyal medya daveti','Bu Pazar Başakşehir Merkez Camii buluşması için hazır: Instagram gönderi (1080×1350) ve hikâye (1080×1920).')
place(p,[o('export/taslak/umde-01-instagram-post.png'),o('export/taslak/umde-02-instagram-story.png')]); pages.append(p)
out=R+'export/taslak/UMDE-Fecrin-Adamlari-taslak-sunum.pdf'
pages[0].save(out,save_all=True,append_images=pages[1:],resolution=212)

print(out, os.path.getsize(out)//1024,'KB')
