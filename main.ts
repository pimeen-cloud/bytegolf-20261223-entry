f=require('fs')
i=f.readdirSync(p='/input/')[0]
r=(''+f.readFileSync(p+i)).split`\n`
r.pop()
k=s=>s.split`\t`[1].replace(/\d+/g,d=>d.padStart(99,0))
r.sort((a,b,c=k(a),d=k(b))=>c<d?-1:c>d)
f.writeFileSync('/output/'+i.slice(0,-2)+'out',r.join`\n`+'\n')