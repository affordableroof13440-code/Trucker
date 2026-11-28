// Dashboard shell intentionally contains no credentials or external API calls.
fetch("/api/health").then(r=>r.json()).then(data=>{
  document.documentElement.dataset.apiStatus = data.ok ? "online" : "offline";
}).catch(()=>{ document.documentElement.dataset.apiStatus = "offline"; });
