a=process.argv.slice(2)
s=a[0]||''

for(i=s.length;i>=0;i--){
  for(j=0;j+i<=s.length;j++){
    sub=s.substr(j,i)
    if(a.every(x=>x.includes(sub))){
      console.log(sub)
      process.exit()
    }
  }
}