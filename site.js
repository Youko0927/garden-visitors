const method='https://pollinator.art/about/how-it-works'
const research='https://pollinator.art/gardens/research'
const london='https://www.serpentinegalleries.org/whats-on/alexandra-daisy-ginsberg-pollinator-pathmaker/'
const berlin='https://www.las-art.foundation/microsites/pollinator-pathmaker'
const eden='https://www.edenproject.com/sites/default/files/2022-03/Lesson%204%20Plan%20-%20Paradise%20Pastures.pdf'
const $=selector=>document.querySelector(selector)
const bi=(cn,en)=>cn+'<span lang="en">'+en+'</span>'
const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener">${label}</a>`
const docs=[
  ["项目","艺术家项目页","Artist’s portfolio","现场、渲染和纸上习作","Photographs, renders and studies","https://www.daisyginsberg.com/work/pollinator-pathmaker"],
  ["项目","原作工具","Pollinator Pathmaker","输入场地条件并生成种植图","Generate a plan for a specific site","https://pollinator.art/"],
  ["项目","艺术家版画","Artist Editions","授粉者视觉与植物绘画","Pollinator vision and plant paintings","https://www.daisyginsberg.com/work/editions-pollinator-pathmaker"],
  ["文献","媒体档案","Press archive","访谈与评论","Interviews and reviews","https://pollinator.art/us/about/press"],
  ["文献","伦敦委托文件","Serpentine commission","展览说明与媒体资料","Exhibition text and press material","https://www.serpentinegalleries.org/about/press/back-to-earth-pollinator-pathmaker-commission/"],
  ["文献","伊甸园项目","Eden Project","康沃尔与伦敦的早期版本","Early gardens in Cornwall and London","https://artsandculture.google.com/story/what-would-a-garden-look-like-if-you-were-a-pollinator/mAVhm3BZ2uOSKg?hl=en"],
  ["影像","柏林纪录片","LAS documentary","种植过程与访谈","Planting and interviews","https://www.youtube.com/watch?v=0pUxjr0A1yE"],
  ["影像","四季影像","Vn8BG3rVof","数字花园的季节变化","A year in a digital garden","https://daisyginsberg.com/work/pollinator-pathmaker-vn8bg3rvof"],
  ["文献","项目团队","Credits","绘画、开发及委托机构","Painting, development and commissions","https://pollinator.art/about/credits"],
  ["研究","计算方法","How it works","区域植物清单与飞行路径","Regional palettes and flight paths",method],
  ["研究","现场监测","Field research","康沃尔与柏林的实地对照","Field comparisons in Cornwall and Berlin",research],
  ["项目","柏林自然博物馆","Museum für Naturkunde","前庭与社区花园","Forecourt and community gardens",berlin],
  ["项目","肯辛顿花园","Kensington Gardens","北侧步道的十一座花坛","Eleven beds along North Flower Walk",london],
  ["文献","校园种植教案","Paradise Pastures","伊甸园教育团队 · PDF","Eden education team · PDF",eden],
  ["图鉴","绿隧蜂属","Agapostemon","明尼苏达大学 · 地下筑巢","University of Minnesota · Ground nests",guides[0]],
  ["图鉴","蝴蝶花园","Butterflies in your garden","幼虫寄主与成蝶的蜜源","Host plants and nectar",guides[1]],
  ["图鉴","食蚜蝇","Hoverfly conservation","口器与花形","Mouthparts and flower shape",guides[3]],
  ["图鉴","授粉者观察手册","From the World of Pollinators","美国林务局 · PDF","US Forest Service · PDF",guides[4]],
  ["图鉴","红壁蜂","Red mason bee","识别与巢穴","Identification and nesting",guides[5]],
  ["图鉴","常春藤蜂","Ivy bee","英国秋季活动记录","Autumn activity in Britain",guides[6]],
  ["图鉴","暗缘蜂虻","Dark-edged bee-fly","翅缘特征与春季活动","Wing markings and spring activity",guides[7]],
  ["图鉴","西方蜜蜂","Honey bee","工蜂与群体生活","Workers and colonies",guides[8]],
  ["图鉴","蜂巢材料","The Power of Superbees","泥土与叶片 · PDF","Mud and leaves · PDF",guides[9]],
  ["图鉴","专食性蜂类","Plants for specialist bees","花粉来源和植物纤维","Pollen and plant fibres",guides[10]],
  ["图鉴","蜂虻观察","Supporting bee-flies","英国皇家园艺学会 · 校园观察","RHS · School fieldwork",guides[11]],
  ["图鉴","秋季常春藤","Ivy in autumn","晚季开花与访客","Late blooms and visitors",guides[12]],
  ["图鉴","独居蜂检索","Identifying solitary bees","英国野生动物信托 · 形态识别","The Wildlife Trusts · Field marks",guides[13]],
  ["图鉴","欧洲大陆植物清单","Continental Europe palette","柏林花园的气候条件","Berlin growing conditions",guides[14]],
  ["图鉴","独居蜂图册","Flying Solo","筑巢与生命周期 · PDF","Nests and life cycles · PDF",guides[15]]
]
function tabs(target,labels,selected,action){
  target.replaceChildren(...labels.map((label,i)=>{
    const button=document.createElement('button')
    button.textContent=label
    button.setAttribute('aria-pressed',selected===i)
    button.onclick=()=>action(i)
    return button
  }))
}
const menu=$('#menu')
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open))
  menu.textContent=open?'×':'☰'
  $('header').classList.toggle('open',open)
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')==='false')
$('header .links').onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggleMenu(false)})
function updateHeader(){
  $('header').classList.toggle('solid',scrollY>50)
}
window.addEventListener('scroll',updateHeader,{passive:true})
updateHeader()

const pictures=[
 ['种植图','Planting plan','77.jpg','导论 / Introduction 77'],
 ['数字花园','Digital garden','garden.jpg','导论 / Introduction 78'],
 ['植物布局','Plant layout','79.jpg','导论 / Introduction 79'],
 ['影像装置','Video installation','81.jpg','导论 / Introduction 81'],
 ['伦敦现场','Serpentine · London','london.jpg','2023 · Royston Hunt'],
 ['柏林现场','LAS · Berlin','berlin.jpg','2024 · Sabine Bungert / LAS Art Foundation'],
 ['康沃尔渲染局部','Eden · Cornwall, detail','exhibit4.jpg','2021'],
 ['柏林数字方案','Berlin rendering','study0.jpg','2023'],
 ['伦敦数字方案','London rendering','study1.jpg','2022'],
 ['冬季渲染','Winter rendering','study2.jpg','Alexandra Daisy Ginsberg'],
 ['夏季渲染','Summer rendering','study3.jpg','Alexandra Daisy Ginsberg'],
 ['纸上习作','Preparatory study','study4.jpg','2020']
]
function modal(html){
 $('#detail').innerHTML=html
 if(!$('dialog').open) $('dialog').showModal()
 $('dialog').scrollTop=0
 $('#close').focus({preventScroll:true})
}
$('#close').onclick=()=>$('dialog').close()
function enlarge(id){
 const [cn,en,file,credit]=pictures[id]
 modal(`<img src="${file}" alt="${cn} / ${en}"><p>${bi(cn,en)}${credit} · Pollinator Pathmaker / Alexandra Daisy Ginsberg</p>${link(docs[0][5],'艺术家项目页 / Artist’s site')}`)
}
const order=[4,5,6]
let current=0
function slide(index){
 current=(index+order.length)%order.length
 const [name,en,file,credit]=pictures[order[current]]
 const photo=$('#coverImage')
 photo.src=file
 photo.alt=name
 $('#credit').textContent=name+' / '+en+'　'+credit
 $('#counter').textContent=(current+1)+' / '+order.length
 Array.from($('#strip').children).forEach((button,i)=>button.setAttribute('aria-pressed',i===current))
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches) photo.animate([{opacity:.35},{opacity:1}],450)
}
order.forEach((id,i)=>{
 const [name,,file]=pictures[id]
 const item=document.createElement('button')
 item.innerHTML=`<img src="${file}" alt="">${name}`
 item.onclick=()=>slide(i)
 $('#strip').append(item)
})
$('#next').onclick=()=>slide(current+1)
$('#previous').onclick=()=>slide(current-1)
slide(0)
const chapters=[
 ['访花行为','Foraging',0,6,4,
 '长舌熊蜂能探入毛地黄的筒状花冠。许多食蚜蝇则更容易在开放的花序上取食。','Long-tongued bumblebees reach into foxgloves. Many hoverflies feed more easily on open flowers.',
 '一些蜂记得花丛的位置，会沿固定路线反复采集。甲虫往往在一片花丛里探索。花坛的间距和连续性会影响它们的路线。','Some bees revisit familiar patches along regular routes called traplines. Beetles often explore within a patch. Spacing matters at both scales.'],
 ['昆虫视觉','Insect vision',1,10,9,
 '有些昆虫能感知紫外光。项目组用毛地黄的照片对照人眼和模拟蜂视觉下的花瓣纹理。','Some insects detect ultraviolet light. The project compares foxglove markings in ordinary photographs and simulated bee vision.',
 '艺术家绘制约 450 幅数字植物图像，用于呈现花园的立体视图。下方滑块演示色相变化，无法还原照片未记录的紫外光。','Around 450 digital plant paintings form the garden views. The slider shifts hue. It cannot recover ultraviolet information absent from the photograph.'],
 ['种植算法','Planting algorithm',2,11,7,
 '观众输入地区、面积、土壤和光照。算法从园艺师与授粉专家整理的区域清单中选取植物，目标是支持尽可能多的授粉者种类。','Visitors enter location, size, soil and light. The algorithm selects from regional lists curated by horticulturists and pollinator specialists to support a wide range of pollinators.',
 '花期、花形与取食方式影响候选清单。使用者还可以调整植物种类的多少、花丛大小和飞行路径的比重。','Flowering dates, flower shapes and feeding habits inform the list. Users can vary plant diversity, patch patterns and the balance between patches and flight paths.'],
 ['季节与监测','Seasonal monitoring',3,9,10,
 '康沃尔试点将作品与附近花境和野花草甸对照。团队报告，季初与季末，作品内记录到更多授粉者种类和访花次数。','In Cornwall, the team recorded more pollinator species and visits in the artwork early and late in the season than in neighbouring borders and meadows.',
 '冬季留下的种子头仍能提供食物和栖息空间。下方两幅图是同一座虚拟花园的冬夏渲染。','Seed heads left standing in winter can provide food and shelter. The images below show winter and summer in the same virtual garden.']
]
function plate(id){
 const [cn,en,file,credit]=pictures[id]
 return `<button class="plate" onclick="enlarge(${id})"><img loading="lazy" src="${file}" alt=""><small>${cn} / ${en}　＋<br>${credit}</small></button>`
}
function showChapter(i){
 tabs($('#chapters'),chapters.map(c=>c[0]+' / '+c[1]),i,showChapter)
 const [cn,en,id,a,b,text,translation,note,english]=chapters[i]
 $('#story').innerHTML=`<div class="reveal"><h4>${en}</h4><div class="pair">${plate(id)}<div><strong>${cn}</strong>
 <p>${bi(text,translation)}</p><p>${bi(note,english)}</p>
 ${i===1?'<label>色相 / Hue<input type="range" value="0"></label>':''}
 ${link(i===3?research:method,'项目资料 / Source')}
 ${i===0?'<a class="visitorLink" href="#visitors">访客 / Visitors</a>':''}</div></div>
 <div class="plates">${plate(a)}${plate(b)}</div>
 <button id="continue">${i===3?'场地 / Sites':chapters[i+1][0]+' / '+chapters[i+1][1]}</button></div>`
 if(i===1) $('#story input').oninput=e=>$('#story img').style.filter='hue-rotate('+e.target.value*1.8+'deg)'
 $('#continue').onclick=()=>{
   if(i===3) location.hash='sites'
   else {showChapter(i+1);$('#hall').scrollIntoView()}
 }
}
showChapter(0)
const sites=[
 ['康沃尔 / Cornwall','Eden Project',6,11,eden,'2022 年开放，花境长 55 米。项目由伊甸园委托，园艺师参与编制区域植物清单。','The 55-metre border opened in 2022. Eden commissioned the work and its horticulturists helped compile the regional plant palette.'],
 ['伦敦 / London','Serpentine',4,8,london,'2022 年，十一座花坛沿肯辛顿花园北侧步道展开。照片摄于次年八月。','Eleven beds opened along North Flower Walk in Kensington Gardens in 2022. The photograph dates from August 2023.'],
 ['柏林 / Berlin','LAS Edition',5,7,berlin,'2023 年，柏林自然博物馆前庭的 722 平方米内种下七千多株植物。项目组报告在此观察到 15 种珍稀或濒危野蜂。','Over 7,000 plants were installed across 722 square metres outside the Museum für Naturkunde in 2023. The team reports 15 rare or endangered wild bee species here.']
]
function field(i){
 tabs($('#cities'),sites.map(s=>s[0]),i,field)
 const [,name,a,b,url,cn,en]=sites[i]
 $('#field').innerHTML=`<div><strong>${name}</strong><p>${bi(cn,en)}</p>${link(url,'场地 / Site')}　${link(research,'研究 / Research')}</div><div class="plates">${plate(b)}${plate(a)}</div>`
}
field(0)

const plants=[
 ['番红花',2,4,'Crocus'],['报春花',3,5,'Primrose'],['鼠尾草',5,8,'Woodland sage'],['薰衣草',6,8,'Lavender'],
 ['金光菊',7,9,'Black-eyed Susan'],['紫锥菊',6,9,'Purple coneflower'],['秋紫菀',9,11,'New England aster'],['常春藤',9,10,'Ivy']
]
const plantUrl=id=>'https://plants.ces.ncsu.edu/plants/'+flowers[id].slug+'/'
function plantCard(id){
 const [cn,a,b,en]=plants[id]
 const {src,author,license,slug}=flowers[id]
 modal(`<img src="${src}" alt="${cn} / ${en}"><p>${bi(cn,en)}${slug.replaceAll('-',' ')} · ${a}–${b} 月 / Months ${a}–${b}（示意 / illustrative）<br>摄影 / Photo · ${author} · CC BY ${license}</p>
 ${link(plantUrl(id),'植物资料 / Plant profile')}　<button id="sow">种入当前花圃 / Plant in selected bed</button>`)
 $('#sow').onclick=()=>{
   layout[selected]=id
   plant()
   $('dialog').close()
   location.hash='lab'
 }
}
const families=['蜂类 / Bees','蝶与蛾 / Butterflies & moths','蝇类 / Flies','甲虫 / Beetles']
function visitorCard(v){
 const image=v.photo
 const [cn,,,en]=plants[v.plant]
 const label='摄影 / Photo'
 const credit=v.author||flowers[v.plant].author+' · CC BY '+flowers[v.plant].license
 const source=v.source || (v.photo.startsWith('wild')?guides[v.ref]:plantUrl(v.plant))
 modal(`<div class="profile"><figure><img src="${image}" alt="${label}"><figcaption>${link(source,label)} · ${credit}</figcaption></figure>
 <div><strong>${bi(v.cn,v.en)}</strong><small>${v.latin}</small>${v.species?bi("图中物种 · "+v.species,"Pictured species · "+v.species):""}
 <p>${bi(v.info,v.english)}</p><p>${bi(v.note,v.observation)}</p>
 ${link(guides[v.ref] || source,'资料 / Reference')}<br><button class="related">关联植物 / Plant · ${cn} / ${en}</button></div></div>`)
 $('.related').onclick=()=>plantCard(v.plant)
}
function card(src,title,note,action){
 const button=document.createElement('button')
 button.className='visitor'
 button.innerHTML=`<img loading="lazy" src="${src}" alt="">${title}<small>${note}</small>`
 button.onclick=action
 return button
}
function visitorButton(v){

 return card(v.photo,bi(v.cn,v.en),v.latin,()=>visitorCard(v))
}
function family(i){
 tabs($('#families'),['全部 / All',...families],i,family)
 $('#visitorGrid').replaceChildren(...visitors.filter(v=>!i||v.group===i-1).map(visitorButton))
}
family(0)
const groups={'全部':'All','作品图':'Artworks','访客':'Visitors','植物':'Plants','项目':'Projects','研究':'Research','文献':'Texts','图鉴':'Guides','影像':'Films','观察':'Field notes'}
const records=[]
const observations=[
 ['bee2.jpg','切叶蜂取食','Leafcutter feeding','Gillian Day','观察花盘上小花与蜂身的比例。','Compare the size of each floret to the bee.'],
 ['bee3.jpg','切叶蜂携粉','Pollen transport','Ryan Clark','雌性切叶蜂腹部下方的毛刷可携带花粉。','Female leafcutters carry pollen on hairs beneath the abdomen.'],
 ['bee1.jpg','雄性毛织蜂','Male wool carder bee','Wendy Carter','对照毛织蜂访客档案中的雌蜂照片，观察腹部斑纹。','Compare the abdominal markings with the female in the visitor profile.']
]
for(const [file,cn,en,author,detail,english] of observations){
 const open=()=>modal(`<img src="${file}" alt="${cn} / ${en}"><strong>${bi(cn,en)}</strong><p>${bi(detail,english)}</p>${link(guides[13],'摄影 / Photo')} · ${author}`)
 record('观察',card(file,bi(cn,en),author,open),detail+english)
}
for(const v of visitors.filter(v=>v.species||v.photo.startsWith('specimen'))){
 docs.push(['图鉴',v.cn+' · 物种记录',v.en+' · Species account',v.species||v.latin,'The Wildlife Trusts',v.source])
}
function record(type,node,keywords){
 node.dataset.type=type
 node.dataset.search=(type+' '+groups[type]+' '+node.textContent+' '+keywords).toLowerCase()
 records.push(node)
}
pictures.forEach(([cn,en,file,credit],i)=>record('作品图',card(file,bi(cn,en),credit,()=>enlarge(i)),'Alexandra Daisy Ginsberg'))
visitors.forEach(v=>record('访客',visitorButton(v),[v.info,v.english,v.note,v.observation,v.author,families[v.group],plants[v.plant][0],plants[v.plant][3]].join(' ')))
plants.forEach(([cn,a,b,en],i)=>record('植物',card(flowers[i].src,bi(cn,en),flowers[i].author,()=>plantCard(i)),flowers[i].slug.replaceAll('-',' ')))
for(const [type,cn,en,text,translation,url] of docs){
 const entry=document.createElement('a')
 entry.href=url
 entry.target='_blank'
 entry.rel='noopener'
 entry.innerHTML=`<small>${type} / ${groups[type]}</small>${bi(cn,en)}<small>${bi(text,translation)}</small>`
 record(type,entry,url)
}
let filter='全部'
function searchRecords(){
 const query=$('#search').value.trim().toLowerCase()
 const matches=records.filter(node=>(filter==='全部'||filter===node.dataset.type)&&node.dataset.search.includes(query))
 $('#records').replaceChildren(...matches)
 $('#total').textContent=matches.length?matches.length+' 条档案 / '+matches.length+' records':'无匹配项 / No matches'
}
function browse(i){
 const types=Object.keys(groups)
 filter=types[i]
 tabs($('#filters'),types.map(t=>t+' / '+groups[t]),i,browse)
 searchRecords()
}
$('#search').oninput=searchRecords
browse(0)
const initial=[2,3,4,5,3,2]
let layout=initial.slice(),selected=0
const counts=()=>Array.from({length:12},(_,m)=>layout.filter(i=>plants[i][1]<=m+1 && plants[i][2]>=m+1).length)
function plant(){
  tabs($('#beds'),layout.map(i=>plants[i][0]),selected,i=>{selected=i;plant()})
  Array.from($('#beds').children).forEach((button,i)=>{
    const photo=flowers[layout[i]]
    button.innerHTML=`<img src="${photo.src}" alt=""><span>${bi(button.textContent,plants[layout[i]][3])}</span>`
    button.setAttribute('aria-label','第'+(i+1)+'格 '+plants[layout[i]][0]+' / Bed '+(i+1)+' '+plants[layout[i]][3])
  })
  tabs($('#choices'),plants.map(([name,a,b])=>name+' '+a+'–'+b+'月'),layout[selected],i=>{layout[selected]=i;plant()})
  Array.from($('#choices').children).forEach((button,i)=>{
    const image=new Image()
    image.src=flowers[i].src
    image.alt=''
    button.innerHTML='<span>'+bi(button.textContent,plants[i][3]+' · '+plants[i][1]+'–'+plants[i][2])+'</span>'
    button.prepend(image)
  })
  const values=counts()
  const gaps=values.flatMap((n,m)=>n?[]:[m+1])
  const hint=values[2]===0?['三月可换入报春花。','Try primrose for March.']:values[9]===0?['十月可换入秋紫菀。','Try New England aster for October.']:['春秋均有花开放。','Both spring and autumn have blooms.']
  $('#insight').innerHTML=bi('无花月份 · '+gaps.join('、')+'。'+hint[0],'Months without flowers · '+gaps.join(', ')+'. '+hint[1])
  const n=values.filter(Boolean).length
  $('#result').innerHTML=bi('第 '+(selected+1)+' 格 · 有花月份 '+n+' / 12','Bed '+(selected+1)+' · Months in bloom '+n+' / 12')
  $('#result').className=''
  requestAnimationFrame(()=>$('#result').className='reveal')
  values.forEach((n,i)=>{
    const bar=$('#months').children[i]
    bar.title=(i+1)+'月 · '+n+' 格开花 / Month '+(i+1)+' · Beds in bloom '+n
    bar.firstChild.style.height=2+n*13+'px'
    bar.firstChild.style.opacity=n?1:.25
  })
}
$('#months').innerHTML=Array.from({length:12},(_,i)=>'<span><b></b>'+(i+1)+'</span>').join('')
$('#reset').onclick=()=>{layout=initial.slice();selected=0;plant()}
plant()
$('#save').onclick=async()=>{
  const chosen=layout.slice()
  const totals=counts()
  const images=chosen.map(id=>document.querySelectorAll('#choices img')[id])
  await Promise.all(images.map(image=>image.decode()))
  const poster=document.createElement('canvas')
  poster.width=1200
  poster.height=1610
  const ctx=poster.getContext('2d')
  ctx.fillStyle='#f6f3e8'
  ctx.fillRect(0,0,1200,1610)
  ctx.fillStyle='#302334'
  ctx.font='italic 84px Georgia'
  ctx.fillText('The Other Visitors of the Garden',56,130,1080)
  ctx.font='42px SimSun'
  ctx.fillText('花园的其他访客　/　我的种植方案 / My planting plan',60,220,1080)
  chosen.forEach((id,i)=>{
    const x=60+i%3*360,y=290+Math.floor(i/3)*330
    const [name,a,b]=plants[id]
    const image=images[i]
    const width=image.naturalWidth,height=image.naturalHeight
    const scale=Math.max(350/width,320/height)
    ctx.drawImage(image,(width-350/scale)/2,(height-320/scale)/2,350/scale,320/scale,x,y,350,320)
    ctx.fillStyle='#000a'
    ctx.fillRect(x,y+235,350,85)
    ctx.fillStyle='white'
    ctx.font='28px Microsoft Yahei'
    ctx.fillText(name+' '+a+'–'+b+'月',x+20,y+270)
    ctx.font="20px Arial"
    ctx.fillText(plants[id][3]+" · "+a+"–"+b,x+20,y+303)
  })
  ctx.fillStyle='#302334'
  totals.forEach((n,i)=>{
    ctx.fillRect(60+i*90,1210-n*35,70,2+n*35)
    ctx.fillText(String(i+1),70+i*90,1260)
  })
  ctx.fillText('花期示意　/　各月开花的种植格数 / Beds in bloom by month (illustrative)',60,1370,1080)
  ctx.font='18px Arial'
  ctx.fillText('摄影 / Photography · NC State Extension Plant Toolbox',60,1410)
  Array.from(new Set(chosen)).forEach((id,row)=>{
    const {author,license,slug}=flowers[id]
    ctx.fillText(author+' · CC BY '+license+' · plants.ces.ncsu.edu/plants/'+slug+'/',60,1440+row*26)
  })
  const link=document.createElement('a')
  link.href=poster.toDataURL()
  link.download='我的花园.png'
  link.click()
}
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries) if(entry.isIntersecting){
    document.querySelectorAll('header a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))
  }
},{rootMargin:'-20% 0px -55%'})
document.querySelectorAll('article').forEach(section=>observer.observe(section))



$('#credits').innerHTML=flowers.map(({author,slug,license},i)=>
  `<a target="_blank" rel="noopener" href="https://plants.ces.ncsu.edu/plants/${slug}/">${plants[i][0]} / ${plants[i][3]}</a>　${author} · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/${license}/">CC BY ${license}</a>`
).join('<br>')










/* Recalculate after filtering, resizing or changing chapters. */
function pageStops(){
  const head = $('header').offsetHeight
  const limit = document.documentElement.scrollHeight - innerHeight
  const stops = [0]
  const top = element => Math.round(element.getBoundingClientRect().top + scrollY)
  const pages = [$('.overview'), ...document.querySelectorAll('main article')]
  for(const page of pages){
    const start = page.matches('.overview') ? top(page) : top(page) - head
    stops.push(start)
    const bottom = top(page) + page.offsetHeight
    if(page.matches('#visitors, #archive')){
      stops.push(Math.max(start,bottom-innerHeight))
      continue
    }
    const rows = [...page.querySelectorAll('#story .plates, #insight, #credits, .pair > *')]
      .filter(node=>node.offsetHeight)
      .map(node=>top(node)-head-16)
      .sort((a,b)=>a-b)
    let position = start
    while(bottom - position > innerHeight + 20){
      const stride = innerHeight - head - 32
      const remaining = bottom - head - position
      const next = position + Math.min(stride, Math.ceil(remaining / Math.ceil(remaining / stride)))
      const row = rows.findLast(y=>y<=position+stride && y>position+innerHeight*.42 && y<=bottom-head-innerHeight*.38)
      position = row ?? next
      if(position<=stops.at(-1)) break
      stops.push(position)
    }
  }
  return [...new Set(stops.map(y=>Math.min(limit,y)))]
}

let pageFrame = 0
let wheelTime = 0
let wheelDistance = 0
let consumed = false
function cancelPage(){
  cancelAnimationFrame(pageFrame)
  pageFrame = 0
}
function turnPage(direction){
  const stops = pageStops()
  const start = scrollY
  const end = direction>0 ? stops.find(y=>y>start+4) : stops.findLast(y=>y<start-4)
  if(end===undefined) return
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650
  const begin = performance.now()
  function tick(now){
    const t = duration ? Math.max(0,Math.min(1,(now-begin)/duration)) : 1
    const eased = t*t*t*(10+t*(6*t-15))
    window.scrollTo({top:start+(end-start)*eased,behavior:'instant'})
    pageFrame = t<1 ? requestAnimationFrame(tick) : 0
  }
  tick(begin)
}
window.addEventListener('wheel',event=>{
  if(event.ctrlKey || event.metaKey || event.shiftKey || !event.cancelable ||
     Math.abs(event.deltaY)<=Math.abs(event.deltaX) || $('dialog').open || $('header').classList.contains('open')) return
  if(!pageFrame){
    const head = $('header').offsetHeight
    for(const section of document.querySelectorAll('#visitors, #archive')){
      const {top,bottom} = section.getBoundingClientRect()
      const inside = event.deltaY>0
        ? top<=head+4 && bottom>innerHeight+4
        : top<head-4 && bottom>head+4
      if(inside){
        consumed=false
        wheelDistance=0
        return
      }
    }
  }
  event.preventDefault()
  const now = performance.now()
  if(now-wheelTime>150){
    consumed=false
    wheelDistance=0
  }
  wheelTime=now
  if(consumed || pageFrame) return
  wheelDistance+=event.deltaY*(event.deltaMode===0?1:40)
  if(Math.abs(wheelDistance)<12) return
  consumed=true
  turnPage(Math.sign(wheelDistance))
},{passive:false})
for(const event of ['pointerdown','touchstart','keydown','resize','hashchange']){
  window.addEventListener(event,cancelPage,{passive:true})
}

