import os,re,sys
r=sys.argv[1]
t=open(os.path.join(r,'SKILL.md'),encoding='utf8').read()
miss=[p for p in sorted(set(re.findall(r'((?:references|assets)/[\w\-./]+\.(?:md|js|html|py))',t))) if not os.path.exists(os.path.join(r,p))]
n=sum(len(f) for _,_,f in os.walk(r))
print('files:',n,'missing:',miss or 'none')
