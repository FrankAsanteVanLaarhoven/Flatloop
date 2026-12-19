(()=>{var Yx=Object.defineProperty;var ur=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Za=(n,e)=>{for(var t in e)Yx(n,t,{get:e[t],enumerable:!0})};var Xr,ls,cv,dv,uv,cs,Tn,gn,Mm,Tm,Ch,lE,hv,fv,pv,Rh,Ah,cE,Cm,Am,Eh,dE,zn=ur(()=>{/*! Capacitor: https://capacitorjs.com/ - MIT License */(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(Xr||(Xr={}));ls=class extends Error{constructor(e,t,i){super(e),this.message=e,this.code=t,this.data=i}},cv=n=>{var e,t;return n?.androidBridge?"android":!((t=(e=n?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},dv=n=>{let e=n.CapacitorCustomPlatform||null,t=n.Capacitor||{},i=t.Plugins=t.Plugins||{},r=()=>e!==null?e.name:cv(n),a=()=>r()!=="web",s=h=>{let u=l.get(h);return!!(u?.platforms.has(r())||o(h))},o=h=>{var u;return(u=t.PluginHeaders)===null||u===void 0?void 0:u.find(f=>f.name===h)},c=h=>n.console.error(h),l=new Map,d=(h,u={})=>{let f=l.get(h);if(f)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),f.proxy;let m=r(),v=o(h),g,p=async()=>(!g&&m in u?g=typeof u[m]=="function"?g=await u[m]():g=u[m]:e!==null&&!g&&"web"in u&&(g=typeof u.web=="function"?g=await u.web():g=u.web),g),y=(S,L)=>{var R,I;if(v){let F=v?.methods.find(W=>L===W.name);if(F)return F.rtype==="promise"?W=>t.nativePromise(h,L.toString(),W):(W,P)=>t.nativeCallback(h,L.toString(),W,P);if(S)return(R=S[L])===null||R===void 0?void 0:R.bind(S)}else{if(S)return(I=S[L])===null||I===void 0?void 0:I.bind(S);throw new ls(`"${h}" plugin is not implemented on ${m}`,Xr.Unimplemented)}},T=S=>{let L,R=(...I)=>{let F=p().then(W=>{let P=y(W,S);if(P){let B=P(...I);return L=B?.remove,B}else throw new ls(`"${h}.${S}()" is not implemented on ${m}`,Xr.Unimplemented)});return S==="addListener"&&(F.remove=async()=>L()),F};return R.toString=()=>`${S.toString()}() { [capacitor code] }`,Object.defineProperty(R,"name",{value:S,writable:!1,configurable:!1}),R},b=T("addListener"),A=T("removeListener"),C=(S,L)=>{let R=b({eventName:S},L).then(W=>W),I=async()=>{let W=await R;await A({eventName:S,callbackId:W})},F=new Promise(W=>R.then(()=>W({remove:I})));return F.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await I()},F},x=new Proxy({},{get(S,L){switch(L){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return v?C:b;case"removeListener":return A;default:return T(L)}}});return i[h]=x,l.set(h,{name:h,proxy:x,platforms:new Set([...Object.keys(u),...v?[m]:[]])}),x};return t.convertFileSrc||(t.convertFileSrc=h=>h),t.getPlatform=r,t.handleError=c,t.isNativePlatform=a,t.isPluginAvailable=s,t.registerPlugin=d,t.Exception=ls,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},uv=n=>n.Capacitor=dv(n),cs=uv(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Tn=cs.registerPlugin,gn=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let i=!1;this.listeners[e]||(this.listeners[e]=[],i=!0),this.listeners[e].push(t);let a=this.windowListeners[e];a&&!a.registered&&this.addWindowListener(a),i&&this.sendRetainedArgumentsForEvent(e);let s=async()=>this.removeListener(e,t);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,i){let r=this.listeners[e];if(!r){if(i){let a=this.retainedEventArguments[e];a||(a=[]),a.push(t),this.retainedEventArguments[e]=a}return}r.forEach(a=>a(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:i=>{this.notifyListeners(t,i)}}}unimplemented(e="not implemented"){return new cs.Exception(e,Xr.Unimplemented)}unavailable(e="not available"){return new cs.Exception(e,Xr.Unavailable)}async removeListener(e,t){let i=this.listeners[e];if(!i)return;let r=i.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(i=>{this.notifyListeners(e,i)}))}},Mm=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Tm=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),Ch=class extends gn{async getCookies(){let e=document.cookie,t={};return e.split(";").forEach(i=>{if(i.length<=0)return;let[r,a]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");r=Tm(r).trim(),a=Tm(a).trim(),t[r]=a}),t}async setCookie(e){try{let t=Mm(e.key),i=Mm(e.value),r=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",a=(e.path||"/").replace("path=",""),s=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${i||""}${r}; path=${a}; ${s};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{let e=document.cookie.split(";")||[];for(let t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}},lE=Tn("CapacitorCookies",{web:()=>new Ch}),hv=async n=>new Promise((e,t)=>{let i=new FileReader;i.onload=()=>{let r=i.result;e(r.indexOf(",")>=0?r.split(",")[1]:r)},i.onerror=r=>t(r),i.readAsDataURL(n)}),fv=(n={})=>{let e=Object.keys(n);return Object.keys(n).map(r=>r.toLocaleLowerCase()).reduce((r,a,s)=>(r[a]=n[e[s]],r),{})},pv=(n,e=!0)=>n?Object.entries(n).reduce((i,r)=>{let[a,s]=r,o,c;return Array.isArray(s)?(c="",s.forEach(l=>{o=e?encodeURIComponent(l):l,c+=`${a}=${o}&`}),c.slice(0,-1)):(o=e?encodeURIComponent(s):s,c=`${a}=${o}`),`${i}&${c}`},"").substr(1):null,Rh=(n,e={})=>{let t=Object.assign({method:n.method||"GET",headers:n.headers},e),r=fv(n.headers)["content-type"]||"";if(typeof n.data=="string")t.body=n.data;else if(r.includes("application/x-www-form-urlencoded")){let a=new URLSearchParams;for(let[s,o]of Object.entries(n.data||{}))a.set(s,o);t.body=a.toString()}else if(r.includes("multipart/form-data")||n.data instanceof FormData){let a=new FormData;if(n.data instanceof FormData)n.data.forEach((o,c)=>{a.append(c,o)});else for(let o of Object.keys(n.data))a.append(o,n.data[o]);t.body=a;let s=new Headers(t.headers);s.delete("content-type"),t.headers=s}else(r.includes("application/json")||typeof n.data=="object")&&(t.body=JSON.stringify(n.data));return t},Ah=class extends gn{async request(e){let t=Rh(e,e.webFetchExtra),i=pv(e.params,e.shouldEncodeUrlParams),r=i?`${e.url}?${i}`:e.url,a=await fetch(r,t),s=a.headers.get("content-type")||"",{responseType:o="text"}=a.ok?e:{};s.includes("application/json")&&(o="json");let c,l;switch(o){case"arraybuffer":case"blob":l=await a.blob(),c=await hv(l);break;case"json":c=await a.json();break;default:c=await a.text()}let d={};return a.headers.forEach((h,u)=>{d[u]=h}),{data:c,headers:d,status:a.status,url:a.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}},cE=Tn("CapacitorHttp",{web:()=>new Ah});(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Cm||(Cm={}));(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Am||(Am={}));Eh=class extends gn{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}},dE=Tn("SystemBars",{web:()=>new Eh})});var Em={};Za(Em,{AppWeb:()=>Ph});var Ph,Rm=ur(()=>{zn();Ph=class extends gn{constructor(){super(),this.handleVisibilityChange=()=>{let e={isActive:document.hidden!==!0};this.notifyListeners("appStateChange",e),document.hidden?this.notifyListeners("pause",null):this.notifyListeners("resume",null)},document.addEventListener("visibilitychange",this.handleVisibilityChange,!1)}exitApp(){throw this.unimplemented("Not implemented on web.")}async getInfo(){throw this.unimplemented("Not implemented on web.")}async getLaunchUrl(){return{url:""}}async getState(){return{isActive:document.hidden!==!0}}async minimizeApp(){throw this.unimplemented("Not implemented on web.")}async toggleBackButtonHandler(){throw this.unimplemented("Not implemented on web.")}async getAppLanguage(){return{value:navigator.language.split("-")[0].toLowerCase()}}}});var Dm={};Za(Dm,{LocalNotificationsWeb:()=>Lh});var Lh,Lm=ur(()=>{zn();Lh=class extends gn{constructor(){super(...arguments),this.pending=[],this.deliveredNotifications=[],this.hasNotificationSupport=()=>{if(!("Notification"in window)||!Notification.requestPermission)return!1;if(Notification.permission!=="granted")try{new Notification("")}catch(e){if(e instanceof Error&&e.name==="TypeError")return!1}return!0}}async getDeliveredNotifications(){let e=[];for(let t of this.deliveredNotifications){let i={title:t.title,id:parseInt(t.tag),body:t.body};e.push(i)}return{notifications:e}}async removeDeliveredNotifications(e){for(let t of e.notifications){let i=this.deliveredNotifications.find(r=>r.tag===String(t.id));i?.close(),this.deliveredNotifications=this.deliveredNotifications.filter(()=>!i)}}async removeDeliveredNotificationsById(e){for(let t of e.ids){let i=this.deliveredNotifications.find(r=>r.tag===String(t));i?.close(),this.deliveredNotifications=this.deliveredNotifications.filter(r=>r!==i)}}async removeAllDeliveredNotifications(){for(let e of this.deliveredNotifications)e.close();this.deliveredNotifications=[]}async getByIds(e){let t=e.ids.map(a=>String(a)),i=this.pending.filter(a=>t.includes(String(a.id))),r=this.deliveredNotifications.filter(a=>t.includes(a.tag)).map(a=>this.deliveredToSchema(a));return{notifications:[...i,...r]}}async getAll(e){let t=[...this.pending],i=this.deliveredNotifications.map(r=>this.deliveredToSchema(r));return e?.state==="SCHEDULED"?{notifications:t}:e?.state==="TRIGGERED"?{notifications:i}:{notifications:[...t,...i]}}deliveredToSchema(e){return{title:e.title,id:parseInt(e.tag),body:e.body}}async createChannel(){throw this.unimplemented("Not implemented on web.")}async deleteChannel(){throw this.unimplemented("Not implemented on web.")}async listChannels(){throw this.unimplemented("Not implemented on web.")}async schedule(e){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");for(let t of e.notifications)this.sendNotification(t);return{notifications:e.notifications.map(t=>({id:t.id}))}}async update(e){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");let t=[];for(let i of e.notifications){let r=this.pending.findIndex(a=>a.id===i.id);r!==-1&&(this.pending.splice(r,1),this.sendNotification(i),t.push(i))}return{notifications:t.map(i=>({id:i.id}))}}async getPending(){return{notifications:this.pending}}async cancelAll(){this.pending=[]}async registerActionTypes(){throw this.unimplemented("Not implemented on web.")}async cancel(e){this.pending=this.pending.filter(t=>!e.notifications.find(i=>i.id===t.id))}async areEnabled(){let{display:e}=await this.checkPermissions();return{value:e==="granted"}}async changeExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async checkExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async requestPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(await Notification.requestPermission())}}async checkPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(Notification.permission)}}transformNotificationPermission(e){switch(e){case"granted":return"granted";case"denied":return"denied";default:return"prompt"}}sendPending(){var e;let t=[],i=new Date().getTime();for(let r of this.pending)!((e=r.schedule)===null||e===void 0)&&e.at&&r.schedule.at.getTime()<=i&&(this.buildNotification(r),t.push(r));this.pending=this.pending.filter(r=>!t.find(a=>a===r))}sendNotification(e){var t;if(!((t=e.schedule)===null||t===void 0)&&t.at){let i=e.schedule.at.getTime()-new Date().getTime();this.pending.push(e),setTimeout(()=>{this.sendPending()},i);return}this.buildNotification(e)}buildNotification(e){let t=new Notification(e.title,{body:e.body,tag:String(e.id)});return t.addEventListener("click",this.onClick.bind(this,e),!1),t.addEventListener("show",this.onShow.bind(this,e),!1),t.addEventListener("close",()=>{this.deliveredNotifications=this.deliveredNotifications.filter(()=>!this)},!1),this.deliveredNotifications.push(t),t}onClick(e){let t={actionId:"tap",notification:e};this.notifyListeners("localNotificationActionPerformed",t)}onShow(e){this.notifyListeners("localNotificationReceived",e)}}});var Im={};Za(Im,{ShareWeb:()=>Ih});var Ih,km=ur(()=>{zn();Ih=class extends gn{async canShare(){return typeof navigator>"u"||!navigator.share?{value:!1}:{value:!0}}async share(e){if(typeof navigator>"u"||!navigator.share)throw this.unavailable("Share API not available in this browser");return await navigator.share({title:e.title,text:e.text,url:e.url}),{}}}});var Fm={};Za(Fm,{Browser:()=>mv,BrowserWeb:()=>No});var No,mv,Nm=ur(()=>{zn();No=class extends gn{constructor(){super(),this._lastWindow=null}async open(e){this._lastWindow=window.open(e.url,e.windowName||"_blank")}async close(){return new Promise((e,t)=>{this._lastWindow!=null?(this._lastWindow.close(),this._lastWindow=null,e()):t("No active window to close!")})}},mv=new No});var $r,Uo,kh=ur(()=>{(function(n){n.Documents="DOCUMENTS",n.Data="DATA",n.Library="LIBRARY",n.Cache="CACHE",n.External="EXTERNAL",n.ExternalStorage="EXTERNAL_STORAGE",n.ExternalCache="EXTERNAL_CACHE",n.LibraryNoCloud="LIBRARY_NO_CLOUD",n.Temporary="TEMPORARY"})($r||($r={}));(function(n){n.UTF8="utf8",n.ASCII="ascii",n.UTF16="utf16"})(Uo||(Uo={}))});var zm={};Za(zm,{FilesystemWeb:()=>Oo});function Bm(n){let e=n.split("/").filter(i=>i!=="."),t=[];return e.forEach(i=>{i===".."&&t.length>0&&t[t.length-1]!==".."?t.pop():t.push(i)}),t.join("/")}function vv(n,e){n=Bm(n),e=Bm(e);let t=n.split("/"),i=e.split("/");return n!==e&&t.every((r,a)=>r===i[a])}var Oo,Hm=ur(()=>{zn();kh();Oo=class n extends gn{constructor(){super(...arguments),this.DB_VERSION=1,this.DB_NAME="Disc",this._writeCmds=["add","put","delete"],this.downloadFile=async e=>{var t,i;let r=Rh(e,e.webFetchExtra),a=await fetch(e.url,r),s;if(!e.progress)s=await a.blob();else if(!a?.body)s=new Blob;else{let c=a.body.getReader(),l=0,d=[],h=a.headers.get("content-type"),u=parseInt(a.headers.get("content-length")||"0",10);for(;;){let{done:v,value:g}=await c.read();if(v)break;d.push(g),l+=g?.length||0;let p={url:e.url,bytes:l,contentLength:u};this.notifyListeners("progress",p)}let f=new Uint8Array(l),m=0;for(let v of d)typeof v>"u"||(f.set(v,m),m+=v.length);s=new Blob([f.buffer],{type:h||void 0})}return{path:(await this.writeFile({path:e.path,directory:(t=e.directory)!==null&&t!==void 0?t:void 0,recursive:(i=e.recursive)!==null&&i!==void 0?i:!1,data:s})).uri,blob:s}}}readFileInChunks(e,t){throw this.unavailable("Method not implemented.")}async initDb(){if(this._db!==void 0)return this._db;if(!("indexedDB"in window))throw this.unavailable("This browser doesn't support IndexedDB");return new Promise((e,t)=>{let i=indexedDB.open(this.DB_NAME,this.DB_VERSION);i.onupgradeneeded=n.doUpgrade,i.onsuccess=()=>{this._db=i.result,e(i.result)},i.onerror=()=>t(i.error),i.onblocked=()=>{console.warn("db blocked")}})}static doUpgrade(e){let i=e.target.result;switch(e.oldVersion){default:i.objectStoreNames.contains("FileStorage")&&i.deleteObjectStore("FileStorage"),i.createObjectStore("FileStorage",{keyPath:"path"}).createIndex("by_folder","folder")}}async dbRequest(e,t){let i=this._writeCmds.indexOf(e)!==-1?"readwrite":"readonly";return this.initDb().then(r=>new Promise((a,s)=>{let l=r.transaction(["FileStorage"],i).objectStore("FileStorage")[e](...t);l.onsuccess=()=>a(l.result),l.onerror=()=>s(l.error)}))}async dbIndexRequest(e,t,i){let r=this._writeCmds.indexOf(t)!==-1?"readwrite":"readonly";return this.initDb().then(a=>new Promise((s,o)=>{let h=a.transaction(["FileStorage"],r).objectStore("FileStorage").index(e)[t](...i);h.onsuccess=()=>s(h.result),h.onerror=()=>o(h.error)}))}getPath(e,t){let i=t!==void 0?t.replace(/^[/]+|[/]+$/g,""):"",r="";return e!==void 0&&(r+="/"+e),t!==""&&(r+="/"+i),r}async clear(){(await this.initDb()).transaction(["FileStorage"],"readwrite").objectStore("FileStorage").clear()}async readFile(e){let t=this.getPath(e.directory,e.path),i=await this.dbRequest("get",[t]);if(i===void 0)throw Error("File does not exist.");return{data:i.content?i.content:""}}async writeFile(e){let t=this.getPath(e.directory,e.path),i=e.data,r=e.encoding,a=e.recursive,s=await this.dbRequest("get",[t]);if(s&&s.type==="directory")throw Error("The supplied path is a directory.");let o=t.substr(0,t.lastIndexOf("/"));if(await this.dbRequest("get",[o])===void 0){let h=o.indexOf("/",1);if(h!==-1){let u=o.substr(h);await this.mkdir({path:u,directory:e.directory,recursive:a})}}if(!r&&!(i instanceof Blob)&&(i=i.indexOf(",")>=0?i.split(",")[1]:i,!this.isBase64String(i)))throw Error("The supplied data is not valid base64 content.");let l=Date.now(),d={path:t,folder:o,type:"file",size:i instanceof Blob?i.size:i.length,ctime:l,mtime:l,content:i};return await this.dbRequest("put",[d]),{uri:d.path}}async appendFile(e){let t=this.getPath(e.directory,e.path),i=e.data,r=e.encoding,a=t.substr(0,t.lastIndexOf("/")),s=Date.now(),o=s,c=await this.dbRequest("get",[t]);if(c&&c.type==="directory")throw Error("The supplied path is a directory.");if(await this.dbRequest("get",[a])===void 0){let h=a.indexOf("/",1);if(h!==-1){let u=a.substr(h);await this.mkdir({path:u,directory:e.directory,recursive:!0})}}if(!r&&!this.isBase64String(i))throw Error("The supplied data is not valid base64 content.");if(c!==void 0){if(c.content instanceof Blob)throw Error("The occupied entry contains a Blob object which cannot be appended to.");c.content!==void 0&&!r?i=btoa(atob(c.content)+atob(i)):i=c.content+i,o=c.ctime}let d={path:t,folder:a,type:"file",size:i.length,ctime:o,mtime:s,content:i};await this.dbRequest("put",[d])}async deleteFile(e){let t=this.getPath(e.directory,e.path);if(await this.dbRequest("get",[t])===void 0)throw Error("File does not exist.");if((await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(t)])).length!==0)throw Error("Folder is not empty.");await this.dbRequest("delete",[t])}async mkdir(e){let t=this.getPath(e.directory,e.path),i=e.recursive,r=t.substr(0,t.lastIndexOf("/")),a=(t.match(/\//g)||[]).length,s=await this.dbRequest("get",[r]),o=await this.dbRequest("get",[t]);if(a===1)throw Error("Cannot create Root directory");if(o!==void 0)throw Error("Current directory does already exist.");if(!i&&a!==2&&s===void 0)throw Error("Parent directory must exist");if(i&&a!==2&&s===void 0){let d=r.substr(r.indexOf("/",1));await this.mkdir({path:d,directory:e.directory,recursive:i})}let c=Date.now(),l={path:t,folder:r,type:"directory",size:0,ctime:c,mtime:c};await this.dbRequest("put",[l])}async rmdir(e){let{path:t,directory:i,recursive:r}=e,a=this.getPath(i,t),s=await this.dbRequest("get",[a]);if(s===void 0)throw Error("Folder does not exist.");if(s.type!=="directory")throw Error("Requested path is not a directory");let o=await this.readdir({path:t,directory:i});if(o.files.length!==0&&!r)throw Error("Folder is not empty");for(let c of o.files){let l=`${t}/${c.name}`;(await this.stat({path:l,directory:i})).type==="file"?await this.deleteFile({path:l,directory:i}):await this.rmdir({path:l,directory:i,recursive:r})}await this.dbRequest("delete",[a])}async readdir(e){let t=this.getPath(e.directory,e.path),i=await this.dbRequest("get",[t]);if(e.path!==""&&i===void 0)throw Error("Folder does not exist.");let r=await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(t)]);return{files:await Promise.all(r.map(async s=>{let o=await this.dbRequest("get",[s]);return o===void 0&&(o=await this.dbRequest("get",[s+"/"])),{name:s.substring(t.length+1),type:o.type,size:o.size,ctime:o.ctime,mtime:o.mtime,uri:o.path}}))}}async getUri(e){let t=this.getPath(e.directory,e.path),i=await this.dbRequest("get",[t]);return i===void 0&&(i=await this.dbRequest("get",[t+"/"])),{uri:i?.path||t}}async stat(e){let t=this.getPath(e.directory,e.path),i=await this.dbRequest("get",[t]);if(i===void 0&&(i=await this.dbRequest("get",[t+"/"])),i===void 0)throw Error("Entry does not exist.");return{name:i.path.substring(t.length+1),type:i.type,size:i.size,ctime:i.ctime,mtime:i.mtime,uri:i.path}}async rename(e){await this._copy(e,!0)}async copy(e){return this._copy(e,!1)}async requestPermissions(){return{publicStorage:"granted"}}async checkPermissions(){return{publicStorage:"granted"}}async _copy(e,t=!1){let{toDirectory:i}=e,{to:r,from:a,directory:s}=e;if(!r||!a)throw Error("Both to and from must be provided");i||(i=s);let o=this.getPath(s,a),c=this.getPath(i,r);if(o===c)return{uri:c};if(vv(o,c))throw Error("To path cannot contain the from path");let l;try{l=await this.stat({path:r,directory:i})}catch{let m=r.split("/");m.pop();let v=m.join("/");if(m.length>0&&(await this.stat({path:v,directory:i})).type!=="directory")throw new Error("Parent directory of the to path is a file")}if(l&&l.type==="directory")throw new Error("Cannot overwrite a directory with a file");let d=await this.stat({path:a,directory:s}),h=async(f,m,v)=>{let g=this.getPath(i,f),p=await this.dbRequest("get",[g]);p.ctime=m,p.mtime=v,await this.dbRequest("put",[p])},u=d.ctime?d.ctime:Date.now();switch(d.type){case"file":{let f=await this.readFile({path:a,directory:s});t&&await this.deleteFile({path:a,directory:s});let m;!(f.data instanceof Blob)&&!this.isBase64String(f.data)&&(m=Uo.UTF8);let v=await this.writeFile({path:r,directory:i,data:f.data,encoding:m});return t&&await h(r,u,d.mtime),v}case"directory":{if(l)throw Error("Cannot move a directory over an existing object");try{await this.mkdir({path:r,directory:i,recursive:!1}),t&&await h(r,u,d.mtime)}catch{}let f=(await this.readdir({path:a,directory:s})).files;for(let m of f)await this._copy({from:`${a}/${m.name}`,to:`${r}/${m.name}`,directory:s,toDirectory:i},t);t&&await this.rmdir({path:a,directory:s})}}return{uri:c}}isBase64String(e){try{return btoa(atob(e))==e}catch{return!1}}};Oo._debug=!0});var Kx=n=>n/2**32|0,Zx=n=>n>>>0;function Jp(n,e,t,i){let r=Kx(t),a=Zx(t);n.setUint32(e,i?a:r,i),n.setUint32(e+4,i?r:a,i)}function jp(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in n&&n.BYTES_PER_ELEMENT===1}var mo=n=>n?`"${n}" `:"";function Ja(n,e=""){if(typeof n!="number")throw new TypeError(mo(e)+"expected number, got "+typeof n);if(!Number.isSafeInteger(n)||n<0)throw new RangeError(mo(e)+"expected integer >= 0, got "+n);return n}function Qp(n,e=""){if(typeof n!="boolean")throw new TypeError(mo(e)+"expected boolean, got type="+typeof n);return n}function go(n,e,t=""){if(jp(n)&&(e===void 0||n.length===e))return n;e!==void 0&&Ja(e,"length");let i=jp(n),r=e!==void 0?` of length ${e}`:"",a=i?`length=${n.length}`:`type=${typeof n}`,s=mo(t)+"expected Uint8Array"+r+", got "+a;throw i?new RangeError(s):new TypeError(s)}function sd(n,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(n.destroyed)throw new Error("hash was destroyed");if(e&&n.finished)throw new Error("digest() was already called")}function em(n,e){go(n,void 0,"output");let t=e.outputLen;if(!(n.length>=t))throw new RangeError('"output" expected length >= '+t)}function tm(...n){for(let e=0;e<n.length;e++)n[e].fill(0)}function od(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}var Jx=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",jx=Array.from({length:256},(n,e)=>e.toString(16).padStart(2,"0"));function ld(n){if(go(n),Jx)return n.toHex();let e=[],t="";for(let i of n)e.push(jx[i]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")}function nm(n){if(typeof n!="string")throw new TypeError("string expected");let e=new TextEncoder().encode(n);try{return new Uint8Array(e)}finally{tm(e)}}function im(n,e,t,i=!1){let r=Uint8Array.prototype,a=Object.getPrototypeOf,s=ArrayBuffer.isView,o=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(a(r),Symbol.toStringTag).get;return Object.freeze(Object.assign((d,h)=>i&&h!==void 0||!s(d)||a(d)!==r||c.call(d)!=="Uint8Array"||o.call(d,"length")||o.call(d,"buffer")||o.call(d,"byteOffset")||o.call(d,"byteLength")||d.length>e?n(d,h):t(d,d.length),n))}function Qx(n,e,t){let i=e(void 0);return n.outputLen=i.outputLen,n.blockLen=i.blockLen,n.canXOF=i.canXOF,n.create=r=>e(r),t&&Object.assign(n,t),Object.freeze(n)}function rm(n,e){return Qx((i,r)=>{let a=n(r);try{return a.update(i).digest()}catch(s){throw a.destroy(),s}},n,e)}var am=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});var xo=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,i,r){Ja(e,"blockLen"),Ja(t,"outputLen"),Ja(i,"padOffset"),Qp(r,"isLE"),this.blockLen=e,this.outputLen=t,this.padOffset=i,this.isLE=r,this.buffer=new Uint8Array(e),this.view=od(this.buffer)}update(e){sd(this),go(e);let{view:t,buffer:i,blockLen:r}=this,a=e.length,s=!1;for(let o=0;o<a;){let c=Math.min(r-this.pos,a-o);if(c===r){if(a-o<2*r&&e.byteLength-o>=r){i.set(a===r?e:e.subarray(o,o+r)),this.process(t,0),i.fill(0),o+=r,s=!0;continue}let l=od(e);for(;r<=a-o;o+=r)this.process(l,o);s=!0;continue}i.set(o===0&&c===a?e:e.subarray(o,o+c),this.pos),this.pos+=c,o+=c,this.pos===r&&(this.process(t,0),this.pos=0,s=!0)}return this.length+=e.length,s&&this.roundClean(),this}digestInto(e){sd(this),em(e,this),this.finished=!0;let{buffer:t,view:i,blockLen:r,isLE:a}=this,{pos:s}=this;t[s++]=128,t.fill(0,s),this.padOffset>r-s&&(this.process(i,0),t.fill(0)),Jp(i,r-8,this.length*8,a),this.process(i,0),this.roundClean();let o=this.outputLen,c=o/4,l=this.get();if(o%4||c>l.length)throw new Error("invalid outputLen");for(let d=0,h=0;d<c;d++,h+=4){let u=l[d];a?(e[h]=u,e[h+1]=u>>>8,e[h+2]=u>>>16,e[h+3]=u>>>24):(e[h]=u>>>24,e[h+1]=u>>>16,e[h+2]=u>>>8,e[h+3]=u)}}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let i=e.slice(0,t);return this.destroy(),i}_cloneIntoMeta(e){let{buffer:t,length:i,finished:r,destroyed:a,pos:s}=this;return e.destroyed=a,e.finished=r,e.length=i,e.pos=s,s&&e.buffer.set(t),e}clone(){return this._cloneInto()}};function cd(n,e,t){let i=0;for(let r=2,a=0;a<n.length;r++){let s=2;for(;r%s;)s++;if(s===r){let o=e(r)%1*4294967296|0;n[a++]=o,i=(i<<5)-i+o|0}}if(i!==t)throw new Error("invalid SHA2 constants");return n}var dd=cd(new Uint32Array(8),Math.sqrt,-1516613119);var sm=cd(new Int32Array(64),Math.cbrt,-366505483),vo=new Int32Array(new ArrayBuffer(64)),ud=!1;function ev(n,e,t){n[e]=t>>>24,n[e+1]=t>>>16,n[e+2]=t>>>8,n[e+3]=t}var tv=new Int32Array(8);function om(n,e){let t=n[0],i=n[1],r=n[2],a=n[3],s=n[4],o=n[5],c=n[6],l=n[7],d=0,h=0;for(let u=0;u<64;u+=2){let f=u&15,m=e[f];if(u>=16){let p=e[f+1&15],y=e[f+14&15];m=(m+((p>>>7|p<<25)^(p>>>18|p<<14)^p>>>3)|0)+(e[f+9&15]+((y>>>17|y<<15)^(y>>>19|y<<13)^y>>>10)|0)|0,e[f]=m}d=((l+sm[u]|0)+m|0)+(c^s&(o^c))|0,d=d+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,h=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&i^r&(t^i))|0,l=c,c=o,o=s,s=a+d|0,a=r,r=i,i=t,t=d+h|0;let v=u+1&15,g=e[v];if(u>=16){let p=e[v+1&15],y=e[v+14&15];g=(g+((p>>>7|p<<25)^(p>>>18|p<<14)^p>>>3)|0)+(e[v+9&15]+((y>>>17|y<<15)^(y>>>19|y<<13)^y>>>10)|0)|0,e[v]=g}d=((l+sm[u+1]|0)+g|0)+(c^s&(o^c))|0,d=d+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,h=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&i^r&(t^i))|0,l=c,c=o,o=s,s=a+d|0,a=r,r=i,i=t,t=d+h|0}n[0]=t+n[0]|0,n[1]=i+n[1]|0,n[2]=r+n[2]|0,n[3]=a+n[3]|0,n[4]=s+n[4]|0,n[5]=o+n[5]|0,n[6]=c+n[6]|0,n[7]=l+n[7]|0}function nv(n,e,t,i,r,a){a.set(t);for(let o=0;;o+=64){let c=Math.min(64,Math.max(0,e-o)),l=0;for(;l+4<=c;l+=4){let f=o+l;r[l>>>2]=n[f]<<24|n[f+1]<<16|n[f+2]<<8|n[f+3]}for(let f=l>>>2;f<16;f++)r[f]=0;let d=0,h=24;for(;l<c;l++,h-=8)d|=n[o+l]<<h;e>=o&&c<64&&(r[l>>>2]=d|128<<h);let u=e-o<56;if(u&&(r[15]=e*8),om(a,r),u)break}let s=new Uint8Array(i);for(let o=0;o<i;o+=4)ev(s,o,a[o>>>2]);return s}function iv(n,e,t,i){let r=!ud,a=r?vo:new Int32Array(16),s=r?tv:new Int32Array(8);r&&(ud=!0);try{return nv(n,e,t,i,a,s)}finally{for(let o=0;o<16;o++)a[o]=0;for(let o=0;o<8;o++)s[o]=0;r&&(ud=!1)}}function rv(n,e){let t=n.outputLen;return im(n,119,(i,r)=>iv(i,r,e,t))}var hd=class extends xo{S;constructor(e,t){super(64,e,8,!1);let i=new Int32Array(8);i.set(t),this.S=i}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,t){for(let i=0;i<16;i++,t+=4)vo[i]=e.getInt32(t,!1);om(this.S,vo)}roundClean(){for(let e=0;e<16;e++)vo[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},fd=class extends hd{constructor(){super(32,dd)}};var lm=rv(rm(()=>new fd,am(1)),dd);var zt=n=>ld(lm(typeof n=="string"?nm(n):n)),Wt=()=>ld(crypto.getRandomValues(new Uint8Array(12)));function we(n,e="Invalid request"){if(!n)throw new Error(e)}function Q(n,e=1200,t=!0){return we(typeof n=="string"&&n.trim().length<=e&&(!t||n.trim().length),"Check the required fields and length."),n.trim()}var $e=n=>"\xA3"+(n/100).toFixed(2);function vi(n){we(typeof n=="string"&&/^\d{1,6}(\.\d{1,2})?$/.test(n),"Enter pounds with up to two decimals.");let[e,t=""]=n.split("."),i=Number(e)*100+Number(t.padEnd(2,"0"));return we(i>0,"Enter an amount above zero."),i}function xd(n,e){we(Number.isSafeInteger(n)&&n>0&&n<=99999999&&e.length>=2&&e.length<=20&&e.every(a=>Number.isInteger(a)&&a>=0&&a<=366),"Check amount and weights.");let t=e.reduce((a,s)=>a+s,0);we(e.filter(a=>a>0).length>=2,"Include at least two people.");let i=e.map((a,s)=>({i:s,n:Math.floor(n*a/t),rem:n*a%t})),r=n-i.reduce((a,s)=>a+s.n,0);for(let a of[...i].sort((s,o)=>o.rem-s.rem||s.i-o.i).slice(0,r))a.n++;return we(i.every((a,s)=>!e[s]||a.n>0),"The bill is too small to divide this way."),i.map(a=>a.n)}var Qa={repair:{logged:{reported:"I sent the report"},reported:{acknowledged:"Log acknowledgement",booked:"Log visit",claimed:"Fix reported"},acknowledged:{booked:"Log visit",claimed:"Fix reported"},booked:{claimed:"Fix reported",missed:"Visit missed"},missed:{booked:"Rebook visit",reported:"Report again",claimed:"Fix reported"},claimed:{confirmed:"I checked \u2022 fixed",reopened:"Still broken"},confirmed:{reopened:"Issue returned"},reopened:{reported:"I sent a follow-up",booked:"Log visit",claimed:"Fix reported"}},dispute:{draft:{submitted:"I submitted it"},submitted:{response:"Log response",escalated:"Log escalation",resolved:"Log resolution"},response:{escalated:"Log escalation",resolved:"Log resolution",submitted:"Log reply"},escalated:{response:"Log response",resolved:"Log resolution"},resolved:{draft:"Reopen dispute"}}},Mn={logged:"Logged",reported:"Reported",acknowledged:"Acknowledged",booked:"Visit booked",missed:"Missed visit",claimed:"Check the fix",confirmed:"Tenant confirmed",reopened:"Reopened",draft:"Draft",submitted:"Submitted",response:"Reply received",escalated:"Escalated",resolved:"Resolved",open:"Collecting",settled:"Settled",challenged:"Under review"},dm={logged:"Send a written report, then record when you sent it.",reported:"Ask for a reference and a visit date.",acknowledged:"Agree access and confirm the visit time.",booked:"Keep access instructions private. Check the result after the visit.",missed:"Record the missed appointment and ask for a new date.",claimed:"Check the work before closing. Record anything still wrong.",confirmed:"Keep this record. Reopen if the fault returns.",reopened:"Add a fresh photo or note and contact the provider again.",draft:"Check the complaint route, facts and remedy before sharing.",submitted:"Keep the submission reference and review the response date.",response:"Check the reply against the remedy you asked for.",escalated:"Record the advice or decision you receive.",resolved:"Keep the outcome and any outstanding commitments.",open:"Record payments here. The collector confirms receipt separately.",settled:"All shares are confirmed in this ledger.",challenged:"Resolve the disputed share before sending more reminders."},yi=["Private landlord or agent","Managed halls","University accommodation","Other or unsure"],yo=n=>/\b(gas (smell|leak)|smell.{0,8}gas|fire\b|carbon monoxide|sparking|electric shock|immediate danger|live wires?)\b/i.test(n);function um(n,e,t={}){let i={id:Wt(),name:Q(n,50),building:Q(t.building||"",64,!1),flatUnit:Q(t.flatUnit||"",32,!1),cluster:Q(t.cluster||"",48,!1),postcode:Q(t.postcode||"",16,!1).toUpperCase(),providerName:Q(t.providerName||"",64,!1),billsIncluded:!!t.billsIncluded,tenancyStart:Q(t.tenancyStart||"",20,!1),tenancyEnd:Q(t.tenancyEnd||"",20,!1),rooms:{},owner:e.id,people:[e],threads:[],councilTax:null,deposit:null,rent:null,chores:[],contracts:[],meters:[],calendar:[],evidenceMedia:[],todos:[],documents:[],emergencyDesk:null,accessPass:null,compliance:{gasSafety:!1,eicr:!1,epc:!1,alarms:!1,howToRent:!1},rev:0};return vd(i),i}function vd(n){let e=n.threads.find(t=>t.kind==="group"&&!t.archived);e&&(e.archived=!0),n.threads.unshift({id:Wt(),kind:"group",title:n.name,owner:n.owner,members:n.people.map(t=>t.id),events:[],seen:{},reactions:{}}),n.rev++}function hm(n,e){we(n.people.length<20&&!n.people.some(t=>t.id===e.id),"Already joined or flat at capacity."),n.people.push(e),vd(n)}function av(n,e,t){we((n.owner===e||e===t)&&t!==n.owner&&n.people.some(i=>i.id===t),"Only the organiser can remove another member. Transfer ownership first."),n.people=n.people.filter(i=>i.id!==t);for(let i of n.threads)i.members.includes(t)&&(i.members=i.members.filter(r=>r!==t),(i.kind==="dm"||i.kind==="group")&&(i.archived=!0));vd(n)}function es(n,e){return we(n.people.some(t=>t.id===e),"No flat access."),{...n,threads:n.threads.filter(t=>t.members.includes(e))}}function pd(n,e,t){let i=es(n,t).threads.find(r=>r.id===e);return we(i,"No access to this conversation."),i}var md=(n,e)=>(we(Number.isSafeInteger(n)&&n>e&&n<e+367*864e5,"Choose a future check within a year."),n),gd=n=>["confirmed","resolved","settled"].includes(n);function sv(n,e){return!n.due||gd(n.state)||!n.members.includes(e)?!1:n.kind==="bill"?n.owner===e||n.shares.some(t=>t.id===e&&t.state==="owed"&&n.state==="open"):n.owner===e}function Gr(n,e){return es(n,e).threads.filter(t=>sv(t,e)).sort((t,i)=>t.due-i.due)}function cm(n,e=Date.now()){let t=new Date(e);return n==="daily"?t.setDate(t.getDate()+1):n==="monthly"?t.setMonth(t.getMonth()+1):t.setDate(t.getDate()+7),t.getTime()}function ts(n,e){we(n.people.some(i=>i.id===e),"No flat access.");let t=[];for(let i of n.chores||[])!i.archived&&i.due&&(i.assignee===e||!i.assignee)&&t.push({id:"chore:"+i.id,kind:"chore",title:i.title,subtitle:i.frequency+" \u2022 "+(i.zone||"Shared area"),due:i.due,ref:i.id});n.rent&&n.rent.nextDue&&t.push({id:"rent:due",kind:"rent",title:"Rent payment ("+$e(n.rent.amount)+")",subtitle:n.rent.frequency+" \u2022 due day "+n.rent.dueDay,due:n.rent.nextDue,ref:"rent"}),n.councilTax&&n.councilTax.status!=="exempt_confirmed"&&n.councilTax.due&&t.push({id:"council:due",kind:"council",title:"Council tax exemption ("+(n.councilTax.councilName||"Local council")+")",subtitle:n.councilTax.status.replace(/_/g," "),due:n.councilTax.due,ref:"council"}),n.deposit&&n.deposit.status!=="refunded"&&n.deposit.due&&t.push({id:"deposit:due",kind:"deposit",title:"Deposit check ("+$e(n.deposit.amount||0)+")",subtitle:(n.deposit.scheme||"Scheme")+" \u2022 "+n.deposit.status.replace(/_/g," "),due:n.deposit.due,ref:"deposit"});for(let i of n.calendar||[])i.start&&i.start>=Date.now()-864e5&&["inspection","repair","council","rent"].includes(i.category)&&t.push({id:"cal:"+i.id,kind:"calendar",title:i.title,subtitle:i.category+(i.location?" \u2022 "+i.location:""),due:i.start,ref:i.id});for(let i of n.todos||[])!i.done&&i.due&&t.push({id:"todo:"+i.id,kind:"todo",title:i.title,subtitle:(i.priority==="urgent"?"Urgent \u2022 ":"")+(i.notes||"Personal to-do"),due:i.due,ref:i.id});return t.sort((i,r)=>i.due-r.due)}function Bn(n,e,t,i,r){let a={id:Wt(),thread:n.id,seq:n.events.length+1,prev:n.events.at(-1)?.hash||null,actor:e.id,name:e.name,at:t,type:i,...r};a.hash=zt(JSON.stringify(a)),n.events.push(a),n.seen[e.id]=a.seq}function bo(n){return n.every(({hash:e,...t},i)=>t.thread===n[0].thread&&t.seq===i+1&&t.prev===(n[i-1]?.hash||null)&&zt(JSON.stringify(t))===e)}function ja(n){if(!n)return{};we(typeof n=="string"&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/=]+$/.test(n)&&n.length<96e4,"Choose a smaller JPEG.");let e=Uint8Array.from(atob(n.split(",")[1]),t=>t.charCodeAt(0));return we(e.length>=10&&e.at(-2)===255&&e.at(-1)===217,"Invalid JPEG."),{photo:n,sha256:zt(e)}}function pt(n,e,t,i=Date.now(),r="app"){let a=n.people.find(o=>o.id===e);if(we(a,"No flat access."),we(t&&typeof t=="object","Missing command."),t.op==="remove"){av(n,e,t.person);return}if(t.op==="transfer"){we(n.owner===e&&n.people.some(o=>o.id===t.person),"Organiser access required."),n.owner=t.person,n.rev++;return}if(t.op==="building"){if(t.action==="addRoom"){n.buildingRooms=n.buildingRooms||[];let c=Q(t.code,24);return n.buildingRooms.push({id:Wt(),code:c,floor:Q(t.floor||"Floor 1",24,!1),cluster:Q(t.cluster||"Cluster 1",24,!1),type:Q(t.type||"Premium Studio",36,!1)}),n.buildingRooms=n.buildingRooms.slice(0,120),n.rev++,c}if(t.action==="deleteRoom")return n.buildingRooms=(n.buildingRooms||[]).filter(c=>c.id!==t.roomId&&c.code!==t.roomId),n.rev++,t.roomId;if(t.name&&(n.name=Q(t.name,50)),t.building!==void 0&&(n.building=Q(t.building,80,!1)),t.flatUnit!==void 0&&(n.flatUnit=Q(t.flatUnit,32,!1)),t.cluster!==void 0&&(n.cluster=Q(t.cluster,48,!1)),t.postcode!==void 0&&(n.postcode=Q(t.postcode,16,!1).toUpperCase()),t.providerName!==void 0&&(n.providerName=Q(t.providerName,80,!1)),t.billsIncluded!==void 0&&(n.billsIncluded=!!t.billsIncluded),t.tenancyStart!==void 0&&(n.tenancyStart=Q(t.tenancyStart,20,!1)),t.tenancyEnd!==void 0&&(n.tenancyEnd=Q(t.tenancyEnd,20,!1)),t.tenantName&&t.tenantName.trim()&&(a.name=Q(t.tenantName,64)),t.tenantEmail!==void 0||t.tenantPhone!==void 0||t.landlordName!==void 0||t.agentAddress!==void 0||t.portalUrl!==void 0||t.guarantorStatus!==void 0||t.tenantName!==void 0){let c=n.tenantProfile||{};n.tenantProfile={tenantName:Q(t.tenantName??c.tenantName??a.name,64,!1),tenantEmail:Q(t.tenantEmail??c.tenantEmail??"",96,!1),tenantPhone:Q(t.tenantPhone??c.tenantPhone??"",32,!1),landlordName:Q(t.landlordName??c.landlordName??"",96,!1),agentAddress:Q(t.agentAddress??c.agentAddress??"",160,!1),portalUrl:Q(t.portalUrl??c.portalUrl??"",180,!1),guarantorStatus:Q(t.guarantorStatus??c.guarantorStatus??"UK-resident guarantor (monthly)",64,!1)}}if(Array.isArray(t.buildingRooms)&&(n.buildingRooms=t.buildingRooms.slice(0,120).map(c=>({id:c.id||Wt(),code:Q(c.code,24),floor:Q(c.floor||"Floor 1",24,!1),cluster:Q(c.cluster||"Cluster 1",24,!1),type:Q(c.type||"Studio",36,!1)}))),t.room!==void 0){n.rooms=n.rooms||{};let c=t.person&&n.people.some(l=>l.id===t.person)?t.person:e;n.rooms[c]=Q(t.room,40,!1)}let o=n.threads.find(c=>c.kind==="group"&&!c.archived);return o&&(o.title=n.name),n.rev++,n.id}if(t.op==="council"){let o=["not_started","gathering_docs","ready_to_file","submitted","exempt_confirmed"],c=t.status||"gathering_docs";we(o.includes(c),"Invalid council tax status.");let l=n.councilTax||{docs:{},history:[]},d={...l.docs||{},...t.docs&&typeof t.docs=="object"?t.docs:{}},h=t.due?Number(t.due):l.due||i+7*864e5,u={at:i,by:a.name,status:c,note:Q(t.note||"Updated council tax filing",280,!1)};if(n.councilTax={councilId:Q(t.councilId??l.councilId??"newcastle",40),councilName:Q(t.councilName??l.councilName??"Newcastle City Council",80),university:Q(t.university??l.university??"",80,!1),courseEnd:Q(t.courseEnd??l.courseEnd??"",20,!1),renewalDate:Q(t.renewalDate??l.renewalDate??"",20,!1),courseStatus:Q(t.courseStatus??l.courseStatus??"active_student",32,!1),studentRef:Q(t.studentRef??l.studentRef??"",60,!1),moveInDate:Q(t.moveInDate??l.moveInDate??n.tenancyStart??"",20,!1),previousCouncil:Q(t.previousCouncil??l.previousCouncil??"",80,!1),previousCloseoutDone:t.previousCloseoutDone!==void 0?!!t.previousCloseoutDone:!!l.previousCloseoutDone,submissionRef:Q(t.submissionRef??l.submissionRef??"",60,!1),status:c,docs:d,due:c==="exempt_confirmed"?null:h,updatedAt:i,history:[...(l.history||[]).slice(-19),u]},t.postToChat){let f=n.threads.find(m=>m.kind==="group"&&!m.archived);f&&Bn(f,a,i,"message",{text:"Council Tax update ("+n.councilTax.councilName+"): "+c.replace(/_/g," ")+(n.councilTax.submissionRef?" \u2022 Ref "+n.councilTax.submissionRef:""),quote:null,channel:r})}return n.rev++,"council"}if(t.op==="deposit"){let o=["pending_protection","protected","checkout_prep","refund_requested","deduction_proposed","dispute_escalated","refunded"],c=n.deposit||{history:[]},l=t.status||c.status||"protected";we(o.includes(l),"Invalid deposit status.");let d=t.amount!==void 0&&t.amount!==""?typeof t.amount=="number"?t.amount:vi(String(t.amount)):c.amount||0,h=t.proposedDeduction!==void 0&&t.proposedDeduction!==""&&t.proposedDeduction!=="0"?typeof t.proposedDeduction=="number"?t.proposedDeduction:vi(String(t.proposedDeduction)):t.proposedDeduction===""||t.proposedDeduction==="0"?0:c.proposedDeduction||0,u={at:i,by:a.name,status:l,note:Q(t.note||"Updated deposit tracker",280,!1)};return n.deposit={amount:d,scheme:Q(t.scheme??c.scheme??"DPS",40),certificateId:Q(t.certificateId??c.certificateId??"",64,!1),paidDate:Q(t.paidDate??c.paidDate??"",20,!1),protectedDate:Q(t.protectedDate??c.protectedDate??"",20,!1),prescribedInfoReceived:t.prescribedInfoReceived!==void 0?!!t.prescribedInfoReceived:!!c.prescribedInfoReceived,tenancyEnd:Q(t.tenancyEnd??c.tenancyEnd??n.tenancyEnd??"",20,!1),checkinInventoryDone:t.checkinInventoryDone!==void 0?!!t.checkinInventoryDone:!!c.checkinInventoryDone,checkoutInventoryDone:t.checkoutInventoryDone!==void 0?!!t.checkoutInventoryDone:!!c.checkoutInventoryDone,proposedDeduction:h,deductionReason:Q(t.deductionReason??c.deductionReason??"",300,!1),status:l,due:l==="refunded"?null:t.due?Number(t.due):c.due||i+14*864e5,updatedAt:i,history:[...(c.history||[]).slice(-19),u]},n.rev++,"deposit"}if(t.op==="rent"){let o=n.rent||{payments:[],instalments:[]};if(t.action==="setInstalments"&&Array.isArray(t.instalments))return o.instalments=t.instalments.slice(0,36).map(u=>({id:u.id||Wt(),chargeDate:Q(u.chargeDate,24),amountPence:Number(u.amountPence||vi(String(u.amount||"0"))),status:u.status==="paid"?"paid":"due",paidAt:u.paidAt||null,note:Q(u.note||"",120,!1)})),n.rent=o,n.rev++,"rent";if(t.action==="addInstalment"){o.instalments=o.instalments||[];let u=vi(String(t.amount||"0"));we(u>0,"Enter an instalment amount above \xA30.00.");let f={id:Wt(),chargeDate:Q(t.chargeDate,24),amountPence:u,status:t.status==="paid"?"paid":"due",paidAt:t.status==="paid"?i:null,note:Q(t.note||"",120,!1)};return o.instalments.push(f),n.rent=o,n.rev++,f.id}if(t.action==="toggleInstalment"){let u=(o.instalments||[]).find(f=>f.id===t.instalmentId);return we(u,"Instalment not found."),u.status=u.status==="paid"?"due":"paid",u.paidAt=u.status==="paid"?i:null,u.status==="paid"&&(o.payments=[{id:Wt(),at:i,actor:e,name:a.name,amount:u.amountPence,note:"Instalment "+u.chargeDate},...o.payments||[]].slice(0,36)),n.rent=o,n.rev++,u.id}if(t.action==="deleteInstalment")return o.instalments=(o.instalments||[]).filter(u=>u.id!==t.instalmentId),n.rent=o,n.rev++,t.instalmentId;if(t.action==="markPaid"){we(o.amount>0,"Configure a rent schedule first.");let u={id:Wt(),at:i,actor:e,name:a.name,amount:o.amount,note:Q(t.note||"Rent paid",180,!1)};o.payments=[u,...o.payments||[]].slice(0,24),o.lastPaidAt=i;let f=new Date(o.nextDue||i);return o.frequency==="weekly"?f.setDate(f.getDate()+7):o.frequency==="termly"?f.setMonth(f.getMonth()+3):f.setMonth(f.getMonth()+1),o.nextDue=f.getTime(),n.rent=o,n.rev++,u.id}let c=t.frequency||o.frequency||"monthly";we(["weekly","monthly","termly"].includes(c),"Choose weekly, monthly, or termly.");let l=t.amount!==void 0&&t.amount!==""?typeof t.amount=="number"?t.amount:vi(String(t.amount)):o.amount;we(l>0,"Enter rent amount above zero.");let d=Math.min(28,Math.max(1,Number(t.dueDay||o.dueDay||1))),h=t.nextDue?Number(t.nextDue):o.nextDue||i+7*864e5;return n.rent={amount:l,frequency:c,dueDay:d,nextDue:h,reminderDays:Math.min(14,Math.max(1,Number(t.reminderDays||o.reminderDays||3))),providerRef:Q(t.providerRef??o.providerRef??"",80,!1),splitMode:Q(t.splitMode??o.splitMode??"individual",24),payments:o.payments||[],lastPaidAt:o.lastPaidAt||null,updatedAt:i},n.rev++,"rent"}if(t.op==="chore"){n.chores=n.chores||[];let o=t.action||"create";if(o==="create"){let l=t.frequency||"weekly";we(["daily","weekly","monthly"].includes(l),"Choose daily, weekly, or monthly.");let d=Array.isArray(t.roster)&&t.roster.length?t.roster.filter(f=>n.people.some(m=>m.id===f)):n.people.map(f=>f.id);we(d.length>=1,"Select at least one housemate.");let h=d.includes(t.assignee)?t.assignee:d[0],u={id:Wt(),title:Q(t.title,72),zone:Q(t.zone||"Shared",40,!1)||"Shared",frequency:l,roster:d,assignee:h,due:t.due?Number(t.due):cm(l,i),completions:[],streak:0,createdAt:i};if(n.chores.unshift(u),t.postToChat){let f=n.threads.find(v=>v.kind==="group"&&!v.archived),m=n.people.find(v=>v.id===h)?.name||"Flatmate";f&&Bn(f,a,i,"message",{text:"New "+l+" chore: "+u.title+" ("+u.zone+") \u2014 assigned to "+m+".",quote:null,channel:r})}return n.rev++,u.id}if(o==="rebalance"){let l=n.people.map(d=>d.id);return we(l.length>=1,"No members to balance."),n.chores.forEach((d,h)=>{d.archived||(d.roster=l,d.assignee=l[h%l.length])}),n.rev++,"rebalanced"}let c=n.chores.find(l=>l.id===t.choreId);if(we(c,"Chore not found."),o==="complete"){let l=c.roster.indexOf(c.assignee),d=c.roster[(l+1)%c.roster.length]||c.assignee;if(c.completions=[{at:i,actor:e,name:a.name,note:Q(t.note||"",160,!1)},...c.completions||[]].slice(0,30),c.streak=(c.streak||0)+1,c.lastDoneAt=i,c.assignee=d,c.due=cm(c.frequency,i),t.postToChat){let h=n.threads.find(f=>f.kind==="group"&&!f.archived),u=n.people.find(f=>f.id===d)?.name||"Flatmate";h&&Bn(h,a,i,"message",{text:"Completed chore: "+c.title+" ("+c.frequency+"). Next up: "+u+".",quote:null,channel:r})}}else if(o==="swap"){let l=t.toPerson;we(n.people.some(d=>d.id===l),"Select a current flatmate."),c.assignee=l,c.roster.includes(l)||c.roster.push(l)}else if(o==="delete")n.chores=n.chores.filter(l=>l.id!==c.id);else throw new Error("Unsupported chore action.");return n.rev++,c.id}if(t.op==="contract"){n.contracts=n.contracts||[];let o={id:Wt(),title:Q(t.title||"Tenancy Agreement",80),provider:Q(t.provider||"Property Management Team",64,!1),source:Q(t.source||"Extracted text",64,!1),analyzedAt:i,addedBy:a.name,score:Number(t.score||80),flagCount:Number(t.flagCount||0),watchCount:Number(t.watchCount||0),summaryPlain:Q(t.summaryPlain||t.summary8yo||"",600,!1),summary8yo:Q(t.summaryPlain||t.summary8yo||"",600,!1),extracted:t.extracted||{},dos:Array.isArray(t.dos)?t.dos.slice(0,12):[],donts:Array.isArray(t.donts)?t.donts.slice(0,12):[],accountability:Array.isArray(t.accountability)?t.accountability.slice(0,12):[],clauses:Array.isArray(t.clauses)?t.clauses.slice(0,20):[]};return n.contracts.unshift(o),n.contracts=n.contracts.slice(0,10),n.rev++,o.id}if(t.op==="meter"){n.meters=n.meters||[];let o=t.utility||"electricity",c=t.stage||"move_in";we(["electricity","gas","water"].includes(o),"Select electricity, gas, or water."),we(["move_in","monthly","move_out"].includes(c),"Select move-in, monthly, or move-out.");let l={id:Wt(),at:i,actor:e,name:a.name,utility:o,stage:c,reading:Q(t.reading,32),note:Q(t.note||"",240,!1),...ja(t.photo)};return l.hash=zt(JSON.stringify({utility:l.utility,stage:l.stage,reading:l.reading,at:l.at,actor:l.actor})),n.meters.unshift(l),n.meters=n.meters.slice(0,60),n.rev++,l.id}if(t.op==="compliance")return n.compliance={...n.compliance||{},gasSafety:!!t.gasSafety,eicr:!!t.eicr,epc:!!t.epc,alarms:!!t.alarms,howToRent:!!t.howToRent,updatedAt:i},n.rev++,"compliance";if(t.op==="emergency")return n.emergencyDesk={providerId:Q(t.providerId||"custom",40),name:Q(t.name||n.providerName||"Management Desk",80),officePhone:Q(t.officePhone||"",24,!1),onsitePhone:Q(t.onsitePhone||"",24,!1),lockoutPhone:Q(t.lockoutPhone||"",24,!1),email:Q(t.email||"",120,!1),portal:Q(t.portal||"",180,!1),officeHours:Q(t.officeHours||"",160,!1),lockoutCost:Q(t.lockoutCost||"",180,!1),lockoutObligations:Q(t.lockoutObligations||"",400,!1),updatedAt:i},n.rev++,"emergency";if(t.op==="calendar"){n.calendar=n.calendar||[];let o=t.action||"add";if(o==="delete")return n.calendar=n.calendar.filter(h=>h.id!==t.eventId),n.rev++,t.eventId;if(o==="importBatch"&&Array.isArray(t.events)){let h=0;for(let u of t.events.slice(0,60))!u.title||!u.start||(n.calendar.push({id:Wt(),title:Q(u.title,80),category:["inspection","repair","rent","council","uni","other"].includes(u.category)?u.category:"uni",start:Number(u.start),end:Number(u.end||Number(u.start)+36e5),location:Q(u.location||"",80,!1),notes:Q(u.notes||"",240,!1),source:Q(u.source||"ics",20,!1),addedBy:a.name}),h++);return n.calendar.sort((u,f)=>u.start-f.start),n.calendar=n.calendar.slice(0,120),n.rev++,String(h)}let c=Number(t.start);we(Number.isSafeInteger(c)&&c>0,"Choose a valid event date and time.");let l=["inspection","repair","rent","council","uni","other"].includes(t.category)?t.category:"inspection",d={id:Wt(),title:Q(t.title,80),category:l,start:c,end:Number(t.end||c+36e5),location:Q(t.location||n.flatUnit||n.name,80,!1),notes:Q(t.notes||"",240,!1),source:"flatloop",addedBy:a.name};if(n.calendar.push(d),n.calendar.sort((h,u)=>h.start-u.start),t.postToChat){let h=n.threads.find(u=>u.kind==="group"&&!u.archived);h&&Bn(h,a,i,"message",{text:"Calendar scheduled ("+l.toUpperCase()+"): "+d.title+" on "+new Date(d.start).toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short"}),quote:null,channel:r})}return n.rev++,d.id}if(t.op==="accessPass"){let o=n.accessPass||{};return n.accessPass={cardLabel:Q(t.cardLabel??o.cardLabel??(n.flatUnit||"Room Access Pass"),60),cardUid:Q(t.cardUid??o.cardUid??"",48,!1),qrPayload:Q(t.qrPayload??o.qrPayload??"",180,!1),intercomPin:Q(t.intercomPin??o.intercomPin??"",24,!1),biometricRequired:t.biometricRequired!==void 0?!!t.biometricRequired:o.biometricRequired!==!1,bleTagName:Q(t.bleTagName??o.bleTagName??"",48,!1),proximityAlertMeters:Math.min(10,Math.max(1,Number(t.proximityAlertMeters||o.proximityAlertMeters||4))),spareKeyHolder:Q(t.spareKeyHolder??o.spareKeyHolder??"",80,!1),lastKeyPing:t.ping?i:o.lastKeyPing||null,updatedAt:i},n.rev++,"accessPass"}if(t.op==="todo"){n.todos=n.todos||[];let o=t.action||"create";if(o==="create"){let d={id:Wt(),title:Q(t.title,120),notes:Q(t.notes||"",300,!1),priority:t.priority==="urgent"?"urgent":"normal",due:t.due?Number(t.due):null,done:!1,actor:e,createdAt:i,updatedAt:i};return n.todos.unshift(d),n.todos=n.todos.slice(0,100),n.rev++,d.id}let c=n.todos.findIndex(d=>d.id===t.todoId);we(c!==-1,"To-do item not found.");let l=n.todos[c];if(o==="toggle")l.done=t.done!==void 0?!!t.done:!l.done,l.updatedAt=i;else if(o==="update")t.title!==void 0&&(l.title=Q(t.title,120)),t.notes!==void 0&&(l.notes=Q(t.notes,300,!1)),t.priority!==void 0&&(l.priority=t.priority==="urgent"?"urgent":"normal"),t.due!==void 0&&(l.due=t.due?Number(t.due):null),t.done!==void 0&&(l.done=!!t.done),l.updatedAt=i;else if(o==="delete")n.todos.splice(c,1);else throw new Error("Unsupported to-do action.");return n.rev++,l.id}if(t.op==="document"){n.documents=n.documents||[];let o=t.action||"add";if(o==="delete")return n.documents=n.documents.filter(l=>l.id!==t.docId),n.rev++,t.docId;if(o==="toggleVerified"){let l=n.documents.find(d=>d.id===t.docId);return we(l,"Document not found."),l.verified=!l.verified,l.updatedAt=i,n.rev++,l.id}if(o==="update"){let l=n.documents.find(d=>d.id===t.docId);return we(l,"Document not found."),t.title!==void 0&&(l.title=Q(t.title,90)),t.category!==void 0&&(l.category=Q(t.category||"submission",32)),t.target!==void 0&&(l.target=Q(t.target||"Council / Landlord",64,!1)),t.notes!==void 0&&(l.notes=Q(t.notes||"",300,!1)),t.fileName&&(l.fileName=Q(t.fileName,96,!1)),t.sha256&&(l.sha256=Q(t.sha256,64)),t.verified!==void 0&&(l.verified=!!t.verified),t.photo&&Object.assign(l,ja(t.photo)),l.updatedAt=i,n.rev++,l.id}let c={id:Wt(),title:Q(t.title,90),category:Q(t.category||"submission",32),target:Q(t.target||"Council / Landlord",64,!1),fileName:Q(t.fileName||"",96,!1),mimeType:Q(t.mimeType||"application/octet-stream",64,!1),amountPence:Number(t.amountPence||0),dueDate:Q(t.dueDate||"",24,!1),notes:Q(t.notes||"",300,!1),verified:t.verified!==void 0?!!t.verified:!0,sha256:Q(t.sha256||zt(e+":"+i+":"+t.title),64),...ja(t.photo),actor:e,name:a.name,at:i};return n.documents.unshift(c),n.documents=n.documents.slice(0,60),n.rev++,c.id}if(t.op==="evidence"){n.evidenceMedia=n.evidenceMedia||[];let o=["private_flat","shared_space"].includes(t.scope)?t.scope:"private_flat",c=["video","image"].includes(t.mediaType)?t.mediaType:"video",l={id:Wt(),at:i,actor:e,name:a.name,scope:o,mediaType:c,title:Q(t.title,72),room:Q(t.room||"Flat",48,!1),notes:Q(t.notes||"",300,!1),durationSec:Number(t.durationSec||0),sha256:Q(t.sha256||zt(a.id+":"+i+":"+t.title),64),sharedToChat:!!t.postToChat};if(n.evidenceMedia.unshift(l),n.evidenceMedia=n.evidenceMedia.slice(0,40),t.postToChat){let d=n.threads.find(h=>h.kind==="group"&&!h.archived);d&&Bn(d,a,i,"message",{text:"Evidence logged ("+(c==="video"?"Video "+l.durationSec+"s":"Photo")+" \u2022 "+l.room+"): "+l.title+(l.notes?" \u2014 "+l.notes:"")+" [SHA-256: "+l.sha256.slice(0,12)+"]",quote:null,channel:r})}return n.rev++,l.id}let s;if(t.op==="create"){let o=t.kind;if(we(["dm","repair","dispute","bill"].includes(o),"Unknown skill."),s={id:Wt(),kind:o,owner:e,events:[],seen:{},reactions:{},members:[e]},o==="dm"){we(t.person!==e&&n.people.some(l=>l.id===t.person),"Select another member.");let c=n.threads.find(l=>l.kind==="dm"&&!l.archived&&l.members.includes(e)&&l.members.includes(t.person));if(c)return c.id;s.members.push(t.person),s.title="Direct message"}else{if(s.title=Q(t.title,72),s.due=md(t.due,i),o==="bill"){s.total=vi(t.amount),we(Array.isArray(t.weights)&&t.weights.length===n.people.length&&t.weights[n.people.findIndex(f=>f.id===e)]>0,"Check the bill participants."),we(t.roster===n.people.map(f=>f.id).join(","),"The flat changed. Review the split again.");let u=xd(s.total,t.weights);s.shares=n.people.map((f,m)=>({...f,weight:t.weights[m],amount:u[m],state:f.id===e?"covered":"owed"})).filter(f=>f.weight),s.members=s.shares.map(f=>f.id),s.state="open"}else if(s.route=Q(t.route,50),we(yi.includes(s.route),"Choose a provider."),o==="dispute"){if(s.state="draft",s.remedy=Q(t.remedy,400),t.link){let u=pd(n,t.link,e);we(u.kind==="repair","Select a repair."),s.link=u.id,s.sourceHead=u.events.at(-1).hash}}else s.state="logged",s.room=Q(t.room,64),t.shared===!0&&(s.members=n.people.map(u=>u.id));let{events:c,seen:l,reactions:d,...h}=s;Bn(s,a,i,"created",{text:Q(t.text??"",1200,o!=="bill"),initial:structuredClone(h),channel:r,...ja(t.photo)})}n.threads.unshift(s)}else if(s=pd(n,t.id,e),t.op==="seen"){let o=Math.min(s.events.length,t.seq);if(we(Number.isSafeInteger(o)&&o>=0),o<=(s.seen[e]||0))return s.id;s.seen[e]=o}else if(we(!s.archived,"Archived conversation."),t.op==="message"){let o=Q(t.text??"",2e3,!t.photo);t.quote&&we(s.events.some(c=>c.id===t.quote),"Original message unavailable."),Bn(s,a,i,"message",{text:o,quote:t.quote||null,...ja(t.photo),channel:r})}else if(t.op==="reference"){let o=pd(n,t.link,e);we(s.kind==="group"&&["repair","bill"].includes(o.kind)&&s.members.every(c=>o.members.includes(c)),"This thread is private to its participants."),Bn(s,a,i,"reference",{text:o.title,link:o.id,channel:r})}else if(t.op==="react"){we(s.events.some(c=>c.id===t.event)&&["\u{1F44D}","\u2764\uFE0F","\u2705","\u{1F440}","\u{1F602}"].includes(t.emoji));let o=s.reactions[t.event]??={};o[e]===t.emoji?delete o[e]:o[e]=t.emoji}else if(we(t.expected===s.events.length,"This conversation changed. Review the latest entry."),t.op==="advance"){we(s.owner===e&&Object.hasOwn(Qa[s.kind]?.[s.state]||{},t.next),"Only the case owner can make this change at this stage.");let o=s.state;s.state=t.next,s.due=gd(s.state)?null:md(t.due,i),Bn(s,a,i,"stage",{from:o,state:s.state,due:s.due,text:Q(t.text,800),channel:r})}else if(t.op==="observe"){we(s.kind==="repair"&&s.owner!==e&&["claimed","confirmed"].includes(s.state),"Only a different participant can add a second check here."),we(["looks fixed","still faulty","cannot check"].includes(t.verdict),"Choose an observation.");let o=[...s.events].reverse().find(c=>c.type==="stage"&&c.state==="claimed");we(o&&!s.events.some(c=>c.actor===e&&c.type==="observation"&&c.claim===o.id),"One second check per account per reported fix."),t.verdict==="still faulty"&&(s.state="reopened",s.due=i+864e5),Bn(s,a,i,"observation",{claim:o.id,state:s.state,due:s.due,verdict:t.verdict,text:Q(t.text,800),channel:r})}else if(t.op==="remind")we(s.owner===e&&s.state&&!gd(s.state),"Only an active case owner can reschedule."),s.due=md(t.due,i),Bn(s,a,i,"reminder",{due:s.due,text:"Follow-up rescheduled",channel:r});else if(t.op==="share"){let o=s.shares?.find(d=>d.id===t.person);we(o&&o.id!==s.owner,"Invalid share.");let c=e===o.id,l=e===s.owner;we(c&&o.state==="owed"&&["sent","disputed"].includes(t.next)||l&&o.state==="sent"&&["received","owed"].includes(t.next)||c&&o.state==="disputed"&&t.next==="owed","That payment change needs the other participant or a different stage."),o.state=t.next,s.state=s.shares.some(d=>d.state==="disputed")?"challenged":s.shares.every(d=>["covered","received"].includes(d.state))?"settled":"open",s.state==="settled"&&(s.due=null),Bn(s,a,i,"share",{person:o.id,party:o.name,amount:o.amount,share:o.state,state:s.state,text:Q(t.text??"",450,["disputed","owed"].includes(o.state)),channel:r})}else throw new Error("Unsupported action.");return n.rev++,s.id}function ns(n){let e=Q(n,1200);return{kind:/dispute|complain|deduction|deposit|escalat/i.test(e)?"dispute":/bill|split|electricity|broadband|invoice|£/i.test(e)?"bill":"repair",title:e.split(/[.\n]/)[0].slice(0,60),text:e,room:e.match(/\b(kitchen|bedroom|bathroom|lounge|hallway|garden)\b/i)?.[0]||"",amount:e.match(/£\s*(\d+(?:[.]\d{1,2})?)(?![.\d])/)?.[1]||"",remedy:""}}function fm(n){let e=n.events[0];return n.kind==="dispute"?"Subject: "+n.title+`

Please register my complaint and send me a reference.

`+e.text+`

Requested outcome: `+n.remedy+`

Please confirm the next step and your expected response date.`:n.kind==="bill"?n.title+" \u2022 "+$e(n.total)+`
`+n.shares.map(t=>t.name+" "+$e(t.amount)+" ("+t.state+")").join(`
`)+`
Please check your share and flag any errors.`:"Repair request: "+n.title+`
Location: `+n.room+`

`+e.text+`

`+(n.state==="reopened"?"The issue has returned or remains unresolved. ":"")+"Please confirm receipt, a reference and a proposed visit time."}function pm(n){return we(n.state,"Select a case."),["Flatloop \u2022 "+n.kind+" \u2022 summary for review","Dates use UTC entry time. These are participant reports.",...n.events.filter(e=>e.type!=="message").map(e=>new Date(e.at).toISOString().slice(0,10)+"  "+(e.type==="created"?"Record opened":e.type==="observation"?"Other participant \u2022 "+e.verdict:e.type==="share"?"Share \u2022 "+e.share:e.type==="reminder"?"Check rescheduled":Mn[e.state]||"Update"))].join(`
`)}function mm(n){return n.kind==="repair"?Object.keys(Qa.repair[n.state]||{}).filter(e=>["acknowledged","booked","claimed"].includes(e)):n.kind==="dispute"&&["submitted","escalated"].includes(n.state)?["response"]:[]}var hr=[{id:"newcastle",name:"Newcastle City Council",region:"North East",portal:"https://www.newcastle.gov.uk/services/council-tax/discounts-and-exemptions/students",email:"counciltax@newcastle.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"manchester",name:"Manchester City Council",region:"North West",portal:"https://www.manchester.gov.uk/info/500337/discounts_and_exemptions/4280/students",email:"counciltax@manchester.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"leeds",name:"Leeds City Council",region:"Yorkshire",portal:"https://www.leeds.gov.uk/council-tax/discounts-and-exemptions/students",email:"counciltax@leeds.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"bristol",name:"Bristol City Council",region:"South West",portal:"https://www.bristol.gov.uk/residents/council-tax/discounts-and-exemptions/student-exemption",email:"counciltax@bristol.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"sheffield",name:"Sheffield City Council",region:"Yorkshire",portal:"https://www.sheffield.gov.uk/council-tax/discounts-exemptions/students",email:"counciltax@sheffield.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"nottingham",name:"Nottingham City Council",region:"East Midlands",portal:"https://www.nottinghamcity.gov.uk/information-for-residents/council-tax/council-tax-discounts-and-exemptions/students/",email:"counciltax@nottinghamcity.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"birmingham",name:"Birmingham City Council",region:"West Midlands",portal:"https://www.birmingham.gov.uk/info/20005/council_tax/159/student_council_tax_exemption",email:"counciltax@birmingham.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"liverpool",name:"Liverpool City Council",region:"North West",portal:"https://liverpool.gov.uk/council-tax/discounts-and-exemptions/student-discount-or-exemption/",email:"counciltax@liverpool.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"edinburgh",name:"City of Edinburgh Council",region:"Scotland",portal:"https://www.edinburgh.gov.uk/council-tax-discounts/student-discounts",email:"counciltax@edinburgh.gov.uk",exemptionClass:"Full-Time Student Exemption (Scotland \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"glasgow",name:"Glasgow City Council",region:"Scotland",portal:"https://www.glasgow.gov.uk/article/4182/Student-Discount-or-Exemption",email:"counciltax@glasgow.gov.uk",exemptionClass:"Full-Time Student Exemption (Scotland \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"cardiff",name:"Cardiff Council",region:"Wales",portal:"https://www.cardiff.gov.uk/ENG/resident/Council-tax/discounts-and-exemptions/Pages/default.aspx",email:"counciltax@cardiff.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"camden",name:"London Borough of Camden",region:"London",portal:"https://www.camden.gov.uk/student-discount-or-exemption",email:"counciltax@camden.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"westminster",name:"Westminster City Council",region:"London",portal:"https://www.westminster.gov.uk/council-tax/discounts-and-exemptions/student-exemption",email:"counciltax@westminster.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"durham",name:"Durham County Council",region:"North East",portal:"https://www.durham.gov.uk/article/3716/Council-Tax-student-discount",email:"counciltax@durham.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"york",name:"City of York Council",region:"Yorkshire",portal:"https://www.york.gov.uk/StudentCouncilTax",email:"counciltax@york.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"oxford",name:"Oxford City Council",region:"South East",portal:"https://www.oxford.gov.uk/council-tax-discounts-exemptions/student-council-tax-exemption",email:"counciltax@oxford.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"cambridge",name:"Cambridge City Council",region:"East of England",portal:"https://www.cambridge.gov.uk/council-tax-discounts-and-exemptions",email:"counciltax@cambridge.gov.uk",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]},{id:"custom",name:"Other UK Local Council (GOV.UK lookup)",region:"United Kingdom",portal:"https://www.gov.uk/find-local-council",email:"",exemptionClass:"Class N (Full-Time Student Exemption \u2014 100%)",requiredDocs:["student_cert","tenancy_agreement","prev_council_close","move_in_meters"]}],cn=[{id:"student_cert",label:"Student Status Certificate (Exemption Reference)",why:"Proves full-time university enrolment for 100% Class N Council Tax exemption (often due within 7 days of tenancy start).",critical:!0},{id:"tenancy_agreement",label:"Signed Tenancy Agreement (AST / Licence)",why:"Confirms liability start date, end date, and named tenants at this address.",critical:!0},{id:"prev_council_close",label:"Previous Address Council Close-Out Notice",why:"Prevents double billing or arrears demands from your previous council when moving or changing university.",critical:!0},{id:"move_in_meters",label:"Move-In Utility & Water Meter Readings",why:"Protects private-house tenants against previous occupant electricity, gas, and water usage.",critical:!1},{id:"checkin_inventory",label:"Check-In Inventory Returned (24h Window)",why:"Many student ASTs require returning inventory amendments within 24 hours of key collection.",critical:!0},{id:"deposit_cert",label:"Deposit Protection Certificate & Prescribed Info",why:"Landlord must legally protect your deposit within 30 calendar days (Housing Act 2004).",critical:!0},{id:"electoral_roll",label:"Electoral Register Update",why:"Keeps UK voting registration and credit address history accurate.",critical:!1}],is=[{id:"MyDeposits",name:"mydeposits Custodial",url:"https://www.mydeposits.co.uk/tenants/get-your-deposit-back/"},{id:"DPS",name:"Deposit Protection Service (DPS)",url:"https://www.depositprotection.com/im-a-tenant/i-want-to-get-my-deposit-back/"},{id:"TDS",name:"Tenancy Deposit Scheme (TDS)",url:"https://www.tenancydepositscheme.com/is-my-deposit-protected/"},{id:"SafeDeposits",name:"SafeDeposits Scotland",url:"https://www.safedepositsscotland.com/"},{id:"Unprotected",name:"Not yet protected / Unknown",url:"https://www.gov.uk/tenancy-deposit-protection/if-your-landlord-doesnt-protect-your-deposit"}],fr=[{id:"studentfm_burgess",name:"StudentFM \u2014 Burgess House (Newcastle)",officePhone:"+441422825026",onsitePhone:"+441422825026",lockoutPhone:"+441422825026",email:"office@studentfm.co.uk",portal:"https://studentfm-burgesshouse.concurrent.co.uk/tenancy",officeHours:"Mon\u2013Fri 09:00\u201317:30 \u2022 On-site operations office at 93\u2013105 Burgess House",lockoutCost:"\xA30 during reception hours (ID required); \xA350\u2013\xA380 out-of-hours callout / keycard replacement",lockoutObligations:"Under Clause 6.10 & 13.10, tenants must keep keys/access fobs secure, must not lend them, and must return all keys at tenancy end. Lost keys incur reasonable replacement cost (Tenant Fees Act 2019 requires evidence of actual cost)."},{id:"unite_pbsa",name:"Managed PBSA / Student Halls (24/7 Reception)",officePhone:"+443003038642",onsitePhone:"+443003038642",lockoutPhone:"+443003038642",email:"",portal:"",officeHours:"24/7 on-site security & reception desk",lockoutCost:"Temporary master key open typically free at desk; replacement fob \xA315\u2013\xA350",lockoutObligations:"Present photo ID at reception. Report lost keycards immediately so management can deactivate the lost RFID credential."},{id:"private_agent",name:"Private Landlord / Letting Agent",officePhone:"",onsitePhone:"",lockoutPhone:"",email:"",portal:"",officeHours:"Check your agency emergency out-of-hours line in your tenancy pack",lockoutCost:"Out-of-hours locksmith typically \xA365\u2013\xA3120; replacement key charged at evidenced cost only",lockoutObligations:"Under the UK Tenant Fees Act 2019, landlords/agents can only charge the reasonable, evidenced cost of replacing a lost key or lock\u2014no arbitrary penalty surcharge."}],rs={urgent:[{id:"fire_smoke",label:"Fire / Smoke / Alarm",icon:"Flame",room:"Building / Studio",text:"URGENT SAFETY REPORT: Fire, smoke, or life-safety alarm issue reported. Evacuate immediately if unsafe, call 999, and notify on-site management.",emergencyCall:!0},{id:"no_hot_water",label:"No Hot Water",icon:"Droplets",room:"Bathroom / Kitchen",text:"URGENT ESSENTIAL SERVICE: Loss of hot water supply to the premises. Please advise restoration timeline and engineer attendance."},{id:"no_heating",label:"No Heating",icon:"Flame",room:"Studio / Living Area",text:"URGENT ESSENTIAL SERVICE: Heating installation is not working. Under Section 11 Landlord and Tenant Act 1985, please arrange urgent repair."},{id:"water_leak",label:"Water Leakage",icon:"Droplets",room:"Kitchen / Bathroom",text:"URGENT REPAIR: Active water leak detected with risk of damp or property damage. Please isolate and attend urgently."}],standard:[{id:"lights",label:"Lights / Power",icon:"Zap",room:"Room / Communal",text:"Lighting or electrical socket fault reported."},{id:"meter",label:"Utility Meter",icon:"Gauge",room:"Meter Cupboard",text:"Utility or smart meter display/reading fault."},{id:"cooker",label:"Cooker / Hob",icon:"Flame",room:"Kitchen",text:"Cooker or induction hob is not heating correctly."},{id:"internet",label:"Internet / Wi-Fi",icon:"Radio",room:"Room / Studio",text:"Building Wi-Fi or wired ethernet connection outage or severe drop."},{id:"fridge",label:"Fridge / Freezer",icon:"Sliders",room:"Kitchen",text:"Fridge or freezer not cooling to safe food temperature."},{id:"microwave_oven",label:"Microwave / Oven",icon:"Cpu",room:"Kitchen",text:"Microwave or oven appliance fault."},{id:"tv",label:"TV / Aerial",icon:"Monitor",room:"Living Area",text:"Provided TV or aerial socket fault."},{id:"window",label:"Window / Lock",icon:"Lock",room:"Room / Studio",text:"Window latch, seal, or opening mechanism is not working properly."}]},Oi=[{id:"studentfm_burgess_ast",name:"StudentFM \u2014 Burgess House Studio AST (All-Inclusive)",sampleTitle:"Burgess House \u2014 Room BH_124 Premium Studio AST (2026\u20132027)",sampleText:`Assured Shorthold Tenancy Agreement
Premises: Room BH_124, Premium Studio (Floor 1, Cluster 1)
Building: Burgess House, 93-105 St James' Blvd, Newcastle upon Tyne, NE1 4BW
Landlord's Agent: Student Facility Management Ltd (StudentFM), 5-7 Mill Fold, Ripponden, HX6 4DJ
Start Date: 02/05/2026
End Date: 02/05/2027
Deposit: \xA3500.00 protected with MyDeposits Custodial within 30 calendar days. Prescribed Information and scheme leaflet served within 30 days.
Rent: \xA3140.00 per week (\xA3608.36 rolling monthly instalments on the 2nd of each month; \xA37,320.00 total). Late rent more than 14 days overdue incurs interest at 3% per annum above Bank of England base rate.
Utilities and Outgoings (Clause 3.2 & 4.1-4.8): The Rent includes normal residential use of electricity, gas, water, sewerage utility services and internet subject to Fair Use Policies. If a supplier increases utility charges during the Term, the Landlord may require the Tenant to pay the increase within 14 days with written evidence. Tenant must obtain their own TV Licence if watching live TV or BBC iPlayer.
Council Tax (Clause 4.8-4.9): The Tenant must obtain and renew a full-time student Council Tax exemption certificate and produce it to the Landlord/Agent within 7 days of the start of the Term (and within 7 days of any request). Tenant must reimburse any Council Tax paid by the Landlord if exemption is not supplied.
Notice & Entry (Clause 5.5): Due notice for entry is 7 days for planned maintenance, 24 hours for inspections/viewings/repairs, and immediate in an emergency. No notice required for Communal Areas.
House Rules (Clause 5.6-5.7): No pets (except assistance animals with written consent). No business use. Quiet hours in communal areas 11pm to 7am. Private motorised vehicles are prohibited in the city under the Building Management and Travel Plan (except loading/unloading once on move-in and move-out). Do not dry laundry on radiators. No smoking anywhere in the Building or grounds. Do not obstruct communal fire escape corridors with bicycles or items. No deep fat fryers, portable electric heaters, rice steamers, candles, incense, extra fridges or microwaves.
Inventory & Keys (Clause 6.1, 6.10, 13.10): Tenant must check, amend and return the Inventory within 24 hours of collecting the key. Take care of keys/access devices, do not lend them, and return all keys by the End Date or pay reasonable replacement/lock-change costs.
Visitors & Assignment (Clause 8.1, 8.9-8.10): Written consent required for overnight visitors. No subletting. Application to assign or surrender early incurs a \xA3100 administration fee payable whether successful or not, and requires finding a suitable replacement student tenant. Tenancy variation at tenant request incurs \xA350 (or higher reasonable costs).
Landlord Repairs & Liability (Clause 11 & 12): Under Section 11 Landlord and Tenant Act 1985, Landlord keeps structure, exterior, heating, hot water, water/gas/electricity supply installations in repair. Tenant is responsible for easily replaceable items (bulbs, extraction filters, vacuum bags), keeping premises clean, and reporting disrepair/pests promptly. Communal damage where culprit is unidentified may be divided among residents with a 7-day written appeal right. Landlord insurance does NOT cover tenant personal possessions.`},{id:"private_house_ast",name:"Private Shared Student House AST (Separate Bills + Water)",sampleTitle:"Jesmond Shared House \u2014 4-Bed Student AST (Separate Bills)",sampleText:`ASSURED SHORTHOLD TENANCY AGREEMENT
Property: 14 Osborne Road, Jesmond, Newcastle upon Tyne, NE2 2AA
Landlord / Property Management Team: Northgate Student Lettings Ltd
Term: Fixed term of 12 months commencing 1 September 2026 and ending 31 August 2027.
Rent: \xA32,400.00 per calendar month (\xA3600.00 per tenant) payable on the 1st day of each month. Joint and Several Liability applies.
Security Deposit: \xA32,400.00 total (\xA3600.00 per tenant) protected within 30 days in the Deposit Protection Service (DPS) custodial scheme.
Bills and Water: Electricity, gas, water bill (Northumbrian Water), sewerage, and broadband are NOT included in the rent. Tenants must register utility and water accounts on move-in with meter readings and submit Newcastle City Council Student Exemption Certificates within 14 days.
Break Clause: No tenant break clause during the initial 12-month fixed term.
Repairs & Access: Section 11 Landlord and Tenant Act 1985 applies. Minimum 24 hours written notice before entry except in emergencies.
End of Tenancy Cleaning: Tenants must pay a mandatory \xA3220 professional end-of-tenancy cleaning fee upon check-out.`},{id:"unite_halls",name:"Managed PBSA Halls Licence (All-Inclusive, Termly)",sampleTitle:"City Quarter Halls \u2014 Student Room Licence (44 Weeks)",sampleText:`STUDENT ACCOMMODATION TENANCY AGREEMENT
Provider: City Quarter Managed Halls
Property: Flat 12C, Room 3, City Quarter, Newcastle, NE1 4ST
Term: 44 weeks from 12 September 2026 to 17 July 2027.
Rent: \xA3185.00 per week, payable in 3 termly instalments aligned with Student Finance England dates.
Deposit: \xA3250.00 protected with Tenancy Deposit Scheme (TDS) within 30 days.
Bills and Council Tax: Electricity, water, heating, Wi-Fi and basic contents insurance ARE included in the rent. Full-time students are exempt from Council Tax upon submitting a valid university enrolment certificate to Newcastle City Council.
Liability: Individual room agreement only \u2014 you are NOT liable for your flatmates' rent.
Repairs & Entry: 24 hours written notice for room inspections; immediate access for urgent safety repairs.
Quiet Hours: 23:00 to 07:00.`}];function as(n){return hr.find(e=>e.id===n)||hr[hr.length-1]}function gm(n,e){let t=as(e.councilId),i=cn.filter(s=>s.critical&&!e.docs?.[s.id]).map(s=>`- [MISSING] ${s.label}`),r=cn.filter(s=>e.docs?.[s.id]).map(s=>`- [READY] ${s.label}`),a=(n.people||[]).map((s,o)=>{let c=n.rooms?.[s.id]?` (${n.rooms[s.id]})`:"";return`  ${o+1}. ${s.name}${c}`});return["COUNCIL TAX STUDENT EXEMPTION APPLICATION (CLASS N)",`To: ${t.name} (${t.email||"Online Council Portal"})`,`Portal: ${t.portal}`,`Exemption Type: ${t.exemptionClass}`,"","PROPERTY & TENANCY DETAILS",`Building / Flat: ${n.building||n.name}${n.flatUnit?", "+n.flatUnit:""}`,`Postcode: ${n.postcode||"Add postcode in Residence Settings"}`,`Tenancy Start / Move-In Date: ${e.moveInDate||n.tenancyStart||"Not set"}`,`Tenancy End Date: ${n.tenancyEnd||"Not set"}`,`Property Management Team: ${n.providerName||"Not set"}`,"","STUDENT ELIGIBILITY & LIFECYCLE",`University / Institution: ${e.university||"Add university name"}`,`Student Exemption Reference No.: ${e.studentRef||"Enter university exemption ref"}`,`Course End / Graduation Date: ${e.courseEnd||"Add course end date"}`,`Next Annual Renewal Check: ${e.renewalDate||"Before next academic session"}`,`Previous Council Close-Out: ${e.previousCouncil||"N/A"} (${e.previousCloseoutDone?"Closed":"Action required"})`,"",`FULL-TIME STUDENT OCCUPANTS (${a.length})`,...a,"","DOCUMENT CHECKLIST",...r.length?r:["- None marked ready yet"],...i.length?["","OUTSTANDING BEFORE FILING:",...i]:["","All mandatory documents marked ready."],"","DECLARATION: All adult occupants at this residence are full-time students qualifying for 100% Council Tax exemption under Class N. Please confirm exemption, update records for any move/renewal, and issue confirmation for our landlord/agent."].join(`
`)}function xm(n,e){let t=e.amount?"\xA3"+(e.amount/100).toFixed(2):"\xA30.00",i=is.find(r=>r.id===e.scheme)?.name||e.scheme||"Deposit Scheme";return[`Subject: Formal Tenancy Deposit Return Request \u2014 ${n.building||n.name}${n.flatUnit?", "+n.flatUnit:""}`,"",`Dear ${n.providerName||"Landlord / Property Management Team"},`,"",`Our tenancy at ${n.building||n.name}${n.flatUnit?", "+n.flatUnit:""} (${n.postcode||"UK"}) ends on ${e.tenancyEnd||n.tenancyEnd||"[tenancy end date]"}.`,"",`Please arrange the full return of our tenancy deposit of ${t} (Scheme: ${i}, Reference: ${e.certificateId||"Pending confirmation"}) within 10 calendar days of tenancy end / agreement, in accordance with UK tenancy deposit scheme rules.`,"",e.proposedDeduction?`We do not agree to the proposed deduction of \xA3${(e.proposedDeduction/100).toFixed(2)} (${e.deductionReason||"disputed"}). We hold timestamped check-in and check-out evidence and request immediate release of the undisputed balance and itemised invoices, failing which we will refer the disputed sum to free Alternative Dispute Resolution (ADR) with ${i}.`:"The premises have been returned in line with the check-in inventory, allowing for fair wear and tear.","","Kind regards,",`${(n.people||[]).map(r=>r.name).join(", ")}`].join(`
`)}function pr(n){if(!n)return 0;let t=n.replace(/,/g,"").match(/(\d+(?:\.\d{1,2})?)/);if(!t)return 0;let[i,r=""]=t[1].split(".");return Number(i)*100+Number(r.padEnd(2,"0"))}function vm(n){if(!n)return"";let e=n.match(/\b(20\d{2}-\d{2}-\d{2})\b/);if(e)return e[1];let t=n.match(/\b(\d{2})\/(\d{2})\/(20\d{2})\b/);if(t)return`${t[3]}-${t[2]}-${t[1]}`;let i={jan:"01",feb:"02",mar:"03",apr:"04",may:"05",jun:"06",jul:"07",aug:"08",sep:"09",oct:"10",nov:"11",dec:"12"},r=n.match(/\b(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(20\d{2})\b/i);return r?`${r[3]}-${i[r[2].toLowerCase().slice(0,3)]}-${r[1].padStart(2,"0")}`:""}function ss(n,e={}){let t=String(n||"").trim(),i=t.split(/\n+/).map(ze=>ze.trim()).filter(Boolean),r=t.match(/£\s*([\d,]+(?:\.\d{1,2})?)\s*(?:per\s*(?:calendar\s*)?month|pcm|rolling\s*monthly)/i)||t.match(/rolling\s*monthly\s*rent[^£\d]*£?\s*([\d,]+(?:\.\d{1,2})?)/i)||t.match(/\b\d{2}\/\d{2}\/\d{2}\s+([\d,]+\.\d{2})\b/),a=t.match(/£\s*([\d,]+(?:\.\d{1,2})?)\s*(?:per\s*week|pw|weekly)/i),s=i.find(ze=>/\brent\b/i.test(ze)&&/£\s*[\d,.]+/.test(ze))||"",o=s.match(/£\s*([\d,]+(?:\.\d{1,2})?)\s*(?:per\s*(?:tenant|person|student|room))/i),c=s.match(/£\s*([\d,]+(?:\.\d{1,2})?)/),l=pr(a?.[1]||""),d=pr(o?.[1]||"")||pr(r?.[1]||"")||(l?Math.round(l*52/12):pr(c?.[1]||"")),h=pr(c?.[1]||"")||d,u=/\btermly\b|student finance/i.test(t),f=t.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(?:day\s+)?of\s+each\s+month/i)||t.match(/Start\s*Date:\s*(\d{2})\/\d{2}\/\d{4}/i),m=f?Math.min(28,Math.max(1,Number(f[1]))):1,v=i.find(ze=>/\bdeposit\b/i.test(ze)&&/£\s*[\d,.]+/.test(ze))||"",g=v.match(/£\s*([\d,]+(?:\.\d{1,2})?)\s*(?:per\s*(?:tenant|person))/i),p=v.match(/£\s*([\d,]+(?:\.\d{1,2})?)/),y=pr(g?.[1]||p?.[1]||""),T=pr(p?.[1]||""),b=/\bMy\s*Deposits?\b/i.test(t)?"MyDeposits":/\bDPS\b|Deposit Protection Service/i.test(t)?"DPS":/\bTDS\b|Tenancy Deposit Scheme/i.test(t)?"TDS":/SafeDeposits/i.test(t)?"SafeDeposits":"Unprotected",A=t.match(/Start\s*Date:\s*([^\n]+)/i)||t.match(/(?:commencing|starting|from)\s+([^\n,;.]+)/i),C=t.match(/End\s*Date:\s*([^\n]+)/i)||t.match(/(?:ending|to)\s+(\d{1,2}\s+\w+\s+20\d{2}|\d{2}\/\d{2}\/20\d{2}|20\d{2}-\d{2}-\d{2})/i),x=vm(A?.[1]||""),S=vm(C?.[1]||""),L=t.match(/\b([A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2})\b/),R=L?L[1].toUpperCase():"",I=t.match(/\b(Room\s+[A-Z0-9_-]+|Flat\s+\d+[A-Z]?)\b/i),F=t.match(/Building:\s*([^\n,]+)/i),W=i.find(ze=>/landlord'?s?\s*agent|property management|provider|studentfm|letting/i.test(ze))||"",P=e.provider||W.replace(/^[^:]+:\s*/,"").slice(0,64)||"Property Management Team",B=hr.find(ze=>ze.id!=="custom"&&new RegExp("\\b"+ze.id.replace("_"," ")+"\\b","i").test(t)),Y=/(?:electricity|gas|water|utilities|bills)[^.\n]{0,60}\bnot\s+included\b/i.test(t),O=!Y&&/(?:rent\s+includes|are\s+included|included\s+in\s+the\s+rent|reasonable\s+allowance\s+for\s+normal\s+residential\s+use\s+of\s+utilities)/i.test(t),se=Y&&/\bwater\b/i.test(t),X=/joint\s+and\s+several/i.test(t),ne=/individual\s+room\s+agreement|not\s+liable\s+for\s+your\s+flatmates/i.test(t),ae=/fair\s+use\s+polic/i.test(t),Pe=/supplier\s+of\s+utilities\s+increases|supplier\s+increases\s+utility\s+charges/i.test(t),Ve=/television\s+licence|tv\s+licence/i.test(t),K=/within\s+7\s+days[^.\n]{0,60}council\s+tax/i.test(t),le=/inventory[^.\n]{0,60}within\s+24\s+hours/i.test(t),Te=/7\s+days\s+for\s+planned\s+maintenance/i.test(t),Fe=/24\s*hours?\s*(?:written\s*)?notice|due\s+notice\s+is\s+24\s+hours/i.test(t),ve=/no\s+(?:tenant\s+)?break\s+clause|bound\s+for\s+the\s+whole\s+of\s+the\s+term/i.test(t),Ke=/overnight\s+(?:visitors?|guests?)[^.\n]{0,80}(?:written\s+consent|prior\s+notice)/i.test(t),Mt=/private\s+motor(?:ised)?\s+vehicle[^.\n]{0,80}prohibited|keep\s+or\s+drive\s+a\s+private\s+motor/i.test(t),Ne=/divide\s+the\s+amount\s+among\s+the\s+residents|communal\s+damage.*divided/i.test(t),st=/does\s+not\s+(?:cover|insure)[^.\n]{0,40}possessions/i.test(t),ht=/mandatory\s+£?\d+.*clean|professional\s+(?:end[- ]of[- ]tenancy\s+)?cleaning\s+fee/i.test(t),J=/check[- ]in\s+(?:admin\s+)?fee|non[- ]refundable\s+£?\d+.*(?:admin|fee|referencing)/i.test(t),oe=t.match(/(?:assign|surrender)[^.\n£]{0,120}£\s*(\d+)/i),Ue=oe&&Number(oe[1])>50,Oe=l?l*5:h?Math.round(h*12/52)*5:0,qe=Oe>0&&T>Oe+500,Xe=[];if(Xe.push({id:"rent",title:"Rent & Payment Schedule",accountability:"Tenant Responsible",risk:"safe",plainEnglish:d?`Your fixed rent is \xA3${(d/100).toFixed(2)} per month${l?` (\xA3${(l/100).toFixed(2)}/week)`:""}, due on day ${m} of each month${u?" (or in 3 termly Student Finance instalments)":""}. You cannot withhold rent unilaterally. If rent is more than 14 days late, statutory late interest is capped at 3% above the Bank of England base rate.`:"No exact \xA3 rent figure was detected in the supplied text. Confirm the instalment schedule before signing.",takeaway:`Keep automatic reminders active 3 days before day ${m}.`,excerpt:s||"Rent schedule clause."}),Xe.push({id:"bills_mode",title:O?"All-Inclusive Utilities & Bills":"Separate Utility & Water Bills",accountability:O?"Landlord Included (Fair Use)":"Tenant Responsible",risk:Pe||!O?"watch":"safe",plainEnglish:O?`Electricity, gas, water, sewerage, and internet are INCLUDED in your fixed rent\u2014you do not need to split separate utility bills with flatmates.${ae?" A Fair Use Policy applies to excessive consumption.":""}${Pe?" Note: Clause 4.3 allows the landlord to pass on evidenced supplier price increases with 14 days notice.":""}${Ve?" A UK TV Licence is NOT included if you watch live TV or BBC iPlayer.":""}`:`Utilities (electricity, gas${se?", water bill":""}, and broadband) are NOT included in your rent. Register accounts on move-in with timestamped meter photos and split costs transparently in Flatloop.`,takeaway:O?"Focus on Rent & Council Tax exemption rather than monthly utility splits. Check whether you need a TV Licence.":"Record Electricity, Gas, and Water meter readings on day 1 in the Meter Vault.",excerpt:i.find(ze=>/utilities|bills|electricity|water/i.test(ze))||"Utilities clause."}),Xe.push({id:"council_tax",title:"Council Tax Student Exemption",accountability:"Tenant Responsible",risk:"watch",plainEnglish:K?"Full-time students are 100% exempt from Council Tax (Class N), BUT this contract requires you to submit your university Council Tax Exemption Certificate to the agent within 7 days of tenancy start and renew it each academic year. If you miss it and the landlord is billed, you must reimburse them within 14 days.":"Full-time students pay \xA30 Council Tax (Class N), provided you submit your university exemption reference to your local council on move-in and renew it if your course or property changes.",takeaway:B?`Auto-file Class N exemption with ${B.name} and set annual renewal & graduation reminders.`:"Submit your Student Exemption Reference immediately and track renewal dates.",excerpt:i.find(ze=>/council\s+tax/i.test(ze))||"Council tax obligation."}),Xe.push({id:"deposit",title:"Tenancy Deposit Protection",accountability:"Landlord Legal Duty (30 Days)",risk:qe||b==="Unprotected"?"flag":"safe",plainEnglish:T?`Your \xA3${(T/100).toFixed(2)} deposit must be protected in ${b!=="Unprotected"?b:"a government-approved scheme"} within 30 calendar days, with Prescribed Information issued to you. Deductions can only cover proven unpaid rent, bills, or damage beyond fair wear and tear\u2014and you have free access to scheme ADR disputes.`:"Confirm your deposit amount, protection scheme (DPS / MyDeposits / TDS), and 30-day Prescribed Information receipt.",takeaway:qe?"RED FLAG: Deposit exceeds the UK statutory 5-week rent cap under the Tenant Fees Act 2019.":`Track your ${b} certificate ID and keep check-in photos for full refund protection.`,excerpt:v||"Deposit protection clause."}),ht||J||Ue){let ze=i.find(_e=>/mandatory.*clean|cleaning fee|check[- ]in.*fee|admin fee|fee of £\d+/i.test(_e))||"";Xe.push({id:"illegal_fees",title:Ue&&!ht&&!J?"Early Assignment / Surrender Fee Review":"Prohibited Fee Alert (Tenant Fees Act 2019)",accountability:"Statutory Protection (UK Law)",risk:"flag",plainEnglish:ht||J?"RED FLAG: Mandatory professional cleaning fees and check-in/admin fees are unlawful under the UK Tenant Fees Act 2019. You only need to return the flat to the same cleanliness standard recorded on your check-in inventory (fair wear and tear excluded).":`RED FLAG: This contract cites a \xA3${oe[1]} administration fee for tenancy assignment or early surrender (payable even if refused). Under the UK Tenant Fees Act 2019, variation/assignment fees are capped at \xA350 unless the landlord provides written evidence of reasonable higher actual costs.`,takeaway:"Request itemised proof of reasonable costs or challenge any unlawful fee in writing.",excerpt:ze})}le&&Xe.push({id:"inventory_24h",title:"Strict 24-Hour Check-In Inventory Window",accountability:"Tenant Responsible",risk:"watch",plainEnglish:"You must inspect, amend, and return the Check-In Inventory within 24 hours of collecting your keys. Any pre-existing marks, scratches, or broken fixtures not noted within 24 hours are much harder to contest against deposit deductions at move-out.",takeaway:"Use Flatloop\u2019s Photo & Video Scene Recorder on move-in day before unpacking.",excerpt:i.find(ze=>/inventory.*24 hours/i.test(ze))||"24-hour inventory clause."}),Xe.push({id:"repairs_access",title:"Repairs, Maintenance & Entry Notice",accountability:"Landlord (Structure/Heating/Water) \u2022 Tenant (Daily Care)",risk:Fe||Te?"safe":"watch",plainEnglish:`Under Section 11 of the Landlord and Tenant Act 1985, the landlord MUST keep the structure, exterior, heating, hot water, pipes, and electrical supply in working order. You are responsible for routine upkeep (light bulbs, extractor filters, cleanliness) and reporting faults promptly. Entry requires ${Te?"7 days notice for planned maintenance, ":""}24 hours notice for inspections/viewings, and zero notice only in genuine emergencies.`,takeaway:"Log every repair in Flatloop immediately and sync inspection dates to your Calendar.",excerpt:i.find(ze=>/section 11|due notice|24 hours/i.test(ze))||"Repairs & notice clause."});let rt=[];ve&&rt.push("Fixed term with no automatic break clause (leaving early requires finding an approved student replacement)."),Ke&&rt.push("Overnight guests require advance written consent from management."),Mt&&rt.push("Private motor vehicles are prohibited under the building planning Travel Plan (except move-in/out loading)."),Ne&&rt.push("Unattributed communal-area damage may be split among residents (you have 7 days to appeal in writing)."),st&&rt.push("Landlord building insurance does NOT cover your personal belongings (laptop/phone/bike)."),(rt.length||X||ne)&&Xe.push({id:"house_rules_liability",title:"Occupancy Rules, Liability & Insurance",accountability:X?"Joint & Several (All Flatmates)":"Individual Tenant",risk:X||rt.length>=2?"watch":"safe",plainEnglish:(X?"Joint and several liability applies: if one named flatmate defaults on rent or damages the flat, the landlord can recover the shortfall from any named tenant. ":ne?"Individual room liability: you are responsible for your own room and rent, not your flatmates\u2019 rent. ":"")+rt.join(" "),takeaway:"Review the Do\u2019s & Don\u2019ts checklist below before hosting guests, moving items, or ending your tenancy.",excerpt:i.find(ze=>/overnight|joint|possessions|communal/i.test(ze))||"Occupancy rules."});let Rt=[le?"Document and return inventory amendments with photos/video within 24 hours of key collection.":"Save timestamped move-in photos and meter readings on day 1.",K?"Submit your Student Council Tax Exemption Certificate within 7 days of tenancy start and renew annually.":"File your Class N Council Tax Student Exemption with your local council.","Report leaks, no hot water, heating faults, or pests promptly through Flatloop so you have a dated record.","Keep keys/access devices secure and return all keys on or before the tenancy End Date.","Allow access when given valid notice (7 days planned maintenance / 24 hours inspection) or in emergencies."],Vt=["Do not tamper with smoke/fire detectors or leave bikes/items in communal fire escape corridors.","Do not smoke inside the flat/building, dry laundry on radiators, or bring portable heaters/candles/deep fat fryers.","Do not sublet, lend your room keys/access card, or host unapproved overnight guests without written consent.","Do not pay mandatory cleaning or unlawful check-in fees\u2014challenge fees that breach the UK Tenant Fees Act 2019.","Do not withhold rent unilaterally if a repair is delayed; escalate through formal written notices and ADR instead."],Pt=[{area:"Structure, roof, heating, hot water & utility supply",owner:"Landlord / Agent (Section 11)"},{area:"30-day Deposit Protection & Prescribed Information",owner:"Landlord / Agent (Housing Act 2004)"},{area:"Rent payment, Council Tax certificate & TV Licence",owner:"Tenant"},{area:"Routine cleaning, light bulbs, filters & key security",owner:"Tenant"},{area:"Personal belongings insurance (laptop/phone)",owner:"Tenant (Not covered by landlord policy)"},{area:"Communal area damage (if culprit unidentified)",owner:Ne?"Shared Residents (7-day appeal right)":"Responsible Party"}],N=Xe.filter(ze=>ze.risk==="flag").length,Ct=Xe.filter(ze=>ze.risk==="watch").length,vt=Math.max(30,100-N*22-Ct*6);return{title:e.title||i[0]?.slice(0,72)||"Tenancy Agreement",provider:P,source:e.source||"Imported Contract",analyzedAt:Date.now(),score:vt,flagCount:N,watchCount:Ct,summaryPlain:`Contract analysed (${O?"All-Inclusive Utilities":"Separate Utility & Water Bills"}). `+(N>0?`Identified ${N} red flag${N===1?"":"s"} and ${Ct} key obligations requiring attention.`:`No prohibited fee clauses detected; ${Ct} key tenant obligations highlighted below.`),summary8yo:`Contract analysed (${O?"All-Inclusive Utilities":"Separate Utility & Water Bills"}). `+(N>0?`Identified ${N} red flag${N===1?"":"s"} and ${Ct} key obligations requiring attention.`:`No prohibited fee clauses detected; ${Ct} key tenant obligations highlighted below.`),extracted:{monthlyRentPence:d,weeklyRentPence:l,totalRentPence:h,rentDueDay:m,rentFrequency:u?"termly":"monthly",depositPence:y||T,depositTotalPence:T,depositScheme:b,tenancyStart:x,tenancyEnd:S,postcode:R,roomUnit:I?I[1]:"",buildingName:F?F[1].trim():"",councilId:B?.id||"newcastle",councilName:B?.name||"Newcastle City Council",billsIncluded:O,waterSeparate:se,jointLiability:X,providerName:P},dos:Rt,donts:Vt,accountability:Pt,clauses:Xe,rawSnippet:t.slice(0,4e3)}}function ym(n){let t=String(n||"").trim().match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/);if(!t)return null;let[,i,r,a,s="09",o="00",c="00",l]=t,d=`${i}-${r}-${a}T${s}:${o}:${c}${l?"Z":""}`,h=Date.parse(d);return Number.isFinite(h)?h:null}function yd(n){return new Date(n).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z")}function _o(n){return String(n||"").replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;")}function bm(n){let t=String(n||"").replace(/\r\n[ \t]/g,"").replace(/\n[ \t]/g,"").split(/BEGIN:VEVENT/i).slice(1),i=[];for(let r of t){let a=r.split(/END:VEVENT/i)[0]||"",s=d=>{let h=a.match(new RegExp("^"+d+"(?:;[^:\\r\\n]*)?:([^\\r\\n]+)","im"));return h?h[1].replace(/\\n/g," ").replace(/\\,/g,",").replace(/\\;/g,";").trim():""},o=s("SUMMARY"),c=ym(s("DTSTART"));if(!o||!c)continue;let l=ym(s("DTEND"))||c+36e5;if(i.push({title:o.slice(0,80),start:c,end:l,location:s("LOCATION").slice(0,80),notes:s("DESCRIPTION").slice(0,240),category:"uni",source:"ics"}),i.length>=80)break}return i}function _m(n,e=[]){let t=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Flatloop//Residence Calendar//EN","CALSCALE:GREGORIAN","X-WR-CALNAME:"+_o((n.name||"Flatloop")+" Residence Schedule")],i=[...n.calendar||[],...e];for(let r of i){if(!r.start)continue;let a=Number(r.start),s=Number(r.end||a+36e5);t.push("BEGIN:VEVENT","UID:"+(r.id||"fl-"+a)+"@flatloop.local","DTSTAMP:"+yd(Date.now()),"DTSTART:"+yd(a),"DTEND:"+yd(s),"SUMMARY:"+_o(r.title),...r.location?["LOCATION:"+_o(r.location)]:[],...r.notes?["DESCRIPTION:"+_o(r.notes)]:[],"END:VEVENT")}return t.push("END:VCALENDAR"),t.join(`\r
`)}/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bd=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _d=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Sd=[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wd=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Md=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Td=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Cd=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ad=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M6 12h.01M18 12h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ed=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Rd=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Pd=[["path",{d:"m7 7 10 10-5 5V2l5 5L7 17"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Dd=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ld=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Id=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var kd=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"}],["path",{d:"M3 10h18"}],["path",{d:"m16 20 2 2 4-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fd=[["path",{d:"M16 14v2.2l1.6 1"}],["path",{d:"M16 2v4"}],["path",{d:"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"}],["path",{d:"M3 10h5"}],["path",{d:"M8 2v4"}],["circle",{cx:"16",cy:"16",r:"6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Nd=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M8 18h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M16 18h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ud=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Od=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bd=[["path",{d:"M18 6 7 17l-5-5"}],["path",{d:"m22 10-7.5 7.5L13 16"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zd=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Hd=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vd=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wr=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var os=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var So=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Gd=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"m9 14 2 2 4-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wd=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qd=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xd=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wo=[["path",{d:"M16 2v2"}],["path",{d:"M17.915 22a6 6 0 0 0-12 0"}],["path",{d:"M8 2v2"}],["circle",{cx:"12",cy:"12",r:"4"}],["rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $d=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Yd=[["path",{d:"M20 20v-7a4 4 0 0 0-4-4H4"}],["path",{d:"M9 14 4 9l5-5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Kd=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zd=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jd=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Mo=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"12",cy:"5",r:"1"}],["circle",{cx:"12",cy:"19",r:"1"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var To=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jd=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Co=[["path",{d:"M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"m14 20 2 2 4-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qd=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["circle",{cx:"11.5",cy:"14.5",r:"2.5"}],["path",{d:"M13.3 16.3 15 18"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ao=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02"}],["path",{d:"M2 12a10 10 0 0 1 18-6"}],["path",{d:"M2 16h.01"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nu=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var iu=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ru=[["path",{d:"m15 17 5-5-5-5"}],["path",{d:"M4 18v-2a4 4 0 0 1 4-4h12"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var au=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var su=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{d:"M22 10v6"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ou=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qr=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var du=[["path",{d:"M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z"}],["path",{d:"m14 7 3 3"}],["path",{d:"m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uu=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hu=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fu=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pu=[["path",{d:"M13 5h8"}],["path",{d:"M13 12h8"}],["path",{d:"M13 19h8"}],["path",{d:"m3 17 2 2 4-4"}],["path",{d:"m3 7 2 2 4-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mu=[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Eo=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gu=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xu=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vu=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yu=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bu=[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _u=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{d:"M8 12h8"}],["path",{d:"M12 8v8"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Su=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wu=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Mu=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Tu=[["path",{d:"M12 19v3"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33"}],["path",{d:"M16.95 16.95A7 7 0 0 1 5 12v-2"}],["path",{d:"M18.89 13.23A7 7 0 0 0 19 12v-2"}],["path",{d:"m2 2 20 20"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Cu=[["path",{d:"M12 19v3"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Au=[["path",{d:"m14 10 7-7"}],["path",{d:"M20 10h-6V4"}],["path",{d:"m3 21 7-7"}],["path",{d:"M4 14h6v6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Eu=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ru=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Pu=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Du=[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Lu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Iu=[["path",{d:"M13 2a9 9 0 0 1 9 9"}],["path",{d:"M13 6a5 5 0 0 1 5 5"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ku=[["path",{d:"M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272"}],["path",{d:"M22 2 2 22"}],["path",{d:"M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fu=[["path",{d:"m16 8 6-6"}],["path",{d:"M22 8V2h-6"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Nu=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Uu=[["path",{d:"M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4"}],["rect",{width:"10",height:"7",x:"12",y:"13",rx:"2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ou=[["path",{d:"M12 17v5"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bu=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zu=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Hu=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3"}],["path",{d:"M21 21v.01"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7"}],["path",{d:"M3 12h.01"}],["path",{d:"M12 3h.01"}],["path",{d:"M12 16v.01"}],["path",{d:"M16 12h1"}],["path",{d:"M21 12v.01"}],["path",{d:"M12 21v-1"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vu=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Gu=[["path",{d:"M13 16H8"}],["path",{d:"M14 8H8"}],["path",{d:"M16 12H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wu=[["path",{d:"M12 17V7"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qu=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xu=[["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $u=[["path",{d:"M20 18v-2a4 4 0 0 0-4-4H4"}],["path",{d:"m9 17-5-5 5-5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Yu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ku=[["path",{d:"M12 3v18"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M7 21h10"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zu=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ju=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ro=[["path",{d:"M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z"}],["path",{d:"M6 12h16"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ju=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qu=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eh=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var th=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nh=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ih=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rh=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Po=[["path",{d:"M10 8h4"}],["path",{d:"M12 21v-9"}],["path",{d:"M12 8V3"}],["path",{d:"M17 16h4"}],["path",{d:"M19 12V3"}],["path",{d:"M19 21v-5"}],["path",{d:"M3 14h4"}],["path",{d:"M5 10V3"}],["path",{d:"M5 21v-7"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ah=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sh=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var oh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Do=[["path",{d:"M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344"}],["path",{d:"m9 11 3 3L22 4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["rect",{x:"9",y:"9",width:"6",height:"6",rx:"1"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ch=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var dh=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uh=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hh=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Lo=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fh=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ph=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Io=[["path",{d:"M2 21a8 8 0 0 1 13.292-6"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M19 16v6"}],["path",{d:"M22 19h-6"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ko=[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fo=[["path",{d:"M18 21a8 8 0 0 0-16 0"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mh=[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gh=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xh=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vh=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yh=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bh=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _h=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Sh=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wh=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];/**
 * @license lucide v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Sm={House:qr,MessagesSquare:Mu,Wrench:_h,ReceiptText:Gu,ShieldCheck:nh,ArrowUpRight:Td,MessageCircle:Su,Send:ju,Plus:zu,ChevronRight:Vd,ChevronDown:Hd,Search:Ju,CheckCheck:Bd,Check:zd,Clock3:Xd,X:Sh,Ellipsis:To,Bell:Rd,BellRing:Ed,ClipboardCheck:Gd,UsersRound:Fo,Paperclip:Du,ArrowLeft:wd,UserRound:ko,Settings2:Qu,Camera:Od,Mail:vu,Phone:Nu,CalendarClock:Fd,LockKeyhole:mu,Share2:eh,FileDown:Qd,ArrowRight:Md,UserRoundPlus:Io,ExternalLink:jd,Clipboard:qd,RotateCcw:Yu,LayoutGrid:fu,KeyRound:uu,GraduationCap:su,Image:lu,Info:cu,TriangleAlert:Lo,CircleCheck:Wr,Wallet:yh,Reply:$u,Pin:Ou,Bookmark:Ld,ArrowDown:_d,SlidersHorizontal:ah,Activity:bd,Heart:ou,BookOpen:Dd,LogOut:xu,Flag:nu,SendHorizontal:Ro,MessageSquareText:wu,Shield:ih,Forward:ru,MapPin:yu,EllipsisVertical:Mo,Copy:$d,FileText:tu,MessageCirclePlus:_u,CheckCircle2:Wr,Download:Zd,CalendarDays:Nd,Smile:oh,CornerUpLeft:Yd,ContactRound:wo,PhoneCall:Iu,CircleHelp:os,ScanLine:Zu,RefreshCw:qu,WifiOff:bh,ListChecks:pu,Mic:Cu,MicOff:Tu,Volume2:xh,VolumeX:vh,Palette:Pu,Sun:dh,Moon:Ru,Monitor:Eu,Landmark:hu,FileCheck2:Co,Scale:Ku,CalendarCheck2:kd,Repeat:Xu,Radio:Vu,Gauge:au,Building2:Id,ShieldAlert:th,Cpu:Kd,Flame:iu,Zap:wh,Droplets:Jd,Upload:fh,ArrowLeftRight:Sd,Trash2:hh,CheckSquare:Do,Square:ch,AudioLines:Cd,Play:Bu,Pause:Lu,Sliders:Po,Lock:gu,Unlock:Eo,FileSearch:eu,ClipboardList:Wd,Receipt:Wu,Banknote:Ad,Home:qr,Fingerprint:Ao,QrCode:Hu,Video:gh,Siren:rh,KeySquare:du,Calendar:Ud,PhoneOutgoing:Fu,Bluetooth:Pd,XCircle:So,Terminal:uh,SquareStop:lh,VideoOff:mh,PhoneOff:ku,PictureInPicture2:Uu,Minimize2:Au,Maximize2:bu,UserPlus:ph,Smartphone:sh};function q(n,e=20,t=""){let i=Sm[n]||Sm.CircleHelp;return'<svg viewBox="0 0 24 24" width="'+e+'" height="'+e+'" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true" class="'+t+'">'+i.map(([r,a])=>"<"+r+" "+Object.entries(a).map(([s,o])=>s+'="'+o+'"').join(" ")+" />").join("")+"</svg>"}var wm='<svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true" class="brandMark"><rect width="40" height="40" rx="12" fill="var(--accent)"/><g transform="rotate(-26 20 20)"><rect x="17.6" y="13.6" width="13.4" height="12.8" rx="6" stroke="#93c5fd" stroke-width="2.9"/><rect x="9" y="13.6" width="13.4" height="12.8" rx="3.8" stroke="var(--accent-on)" stroke-width="2.9"/><path d="M17.6 20.5v.2a5.8 5.8 0 0 0 5.8 5.7h2" stroke="#93c5fd" stroke-width="2.9" stroke-linecap="round"/></g></svg>',Mh='<span class="hudArcs" aria-hidden="true"><span class="arc a1"></span><span class="arc a2"></span><span class="arc a3"></span></span>';var ov=[["BH_102","Floor 1","Cluster 1","Premium Studio"],["BH_112","Floor 1","Cluster 1","Premium Studio"],["BH_114","Floor 1","Cluster 1","Deluxe Studio"],["BH_119","Floor 1","Cluster 1","Premium Studio"],["BH_121","Floor 1","Cluster 1","Premium Studio"],["BH_123","Floor 1","Cluster 1","Premium Studio"],["BH_124","Floor 1","Cluster 1","Premium Studio"],["BH_126","Floor 1","Cluster 1","Premium Studio"],["BH_203","Floor 2","Cluster 1","Premium Studio"],["BH_205","Floor 2","Cluster 1","Premium Studio"],["BH_208","Floor 2","Cluster 1","Premium Studio"],["BH_210","Floor 2","Cluster 1","Premium Studio"],["BH_214","Floor 2","Cluster 1","Premium Studio"],["BH_218","Floor 2","Cluster 1","Premium Studio"],["BH_220","Floor 2","Cluster 1","Premium Studio"],["BH_221","Floor 2","Cluster 1","Premium Studio"],["BH_223","Floor 2","Cluster 1","Premium Studio"],["BH_224","Floor 2","Cluster 1","Premium Studio"],["BH_225","Floor 2","Cluster 1","Premium Studio"],["BH_304","Floor 3","Cluster 1","Deluxe Studio"],["BH_306","Floor 3","Cluster 1","Premium Studio"],["BH_315","Floor 3","Cluster 1","Premium Studio"]].map(([n,e,t,i])=>({id:"rm_"+n,code:n,floor:e,cluster:t,type:i})),lv=[["02/05/2026",60836,"due","Month 1 \u2022 Rolling \xA3140/wk (\xA3608.36/mo)"],["02/06/2026",60836,"due","Month 2 \u2022 All-inclusive utilities"],["02/07/2026",60836,"due","Month 3 \u2022 All-inclusive utilities"],["02/08/2026",60836,"due","Month 4 \u2022 All-inclusive utilities"],["02/09/2026",60836,"due","Month 5 \u2022 All-inclusive utilities"],["02/10/2026",60836,"due","Month 6 \u2022 All-inclusive utilities"],["02/11/2026",60836,"due","Month 7 \u2022 All-inclusive utilities"],["02/12/2026",60836,"due","Month 8 \u2022 All-inclusive utilities"],["02/01/2027",60836,"due","Month 9 \u2022 All-inclusive utilities"],["02/02/2027",60836,"due","Month 10 \u2022 All-inclusive utilities"],["02/03/2027",60836,"due","Month 11 \u2022 All-inclusive utilities"],["02/04/2027",62804,"due","Month 12 \u2022 Final balancing instalment (\xA37,320.00 total)"]].map(([n,e,t,i],r)=>({id:"inst_"+(r+1),chargeDate:n,amountPence:e,status:t,note:i}));function Th(){let n={id:"a",name:"Alex Morgan"},e={id:"b",name:"Maya Patel"},t={id:"c",name:"Owen Reed"},i={id:"d",name:"Zara Khan"},r=um("Willow House",n,{building:"Burgess House \u2022 St James\u2019 Blvd",flatUnit:"Room BH_124",cluster:"Floor 1, Cluster 1 \u2022 Premium Studio",postcode:"NE1 4BW",providerName:"Student Facility Management Ltd (StudentFM)",billsIncluded:!0,tenancyStart:"2026-05-02",tenancyEnd:"2027-05-02"});for(let b of[e,t,i])hm(r,b);r.rooms={a:"Room BH_124 \u2022 Premium Studio",b:"Room BH_126 \u2022 Premium Studio",c:"Room BH_203 \u2022 Floor 2, Cluster 1",d:"Room BH_114 \u2022 Deluxe Studio"},r.threads=r.threads.slice(0,1);let a=r.threads[0].id,s=Date.now(),o=864e5,c=6e4,l=b=>s-b*c,d=(b,A,C,x)=>pt(r,b,{op:"message",id:A,text:C},l(x)),h=(b,A,C)=>pt(r,b,{op:"create",route:yi[0],...A},l(C)),u=h("a",{kind:"dm",person:"b"},3510);d("b",u,"Could you grab some washing-up liquid?",2980),d("a",u,"Already sorted, it\u2019s under the sink!",2970),d("b",u,"Perfect, thank you!",90);let f=h("a",{kind:"dm",person:"c"},3200);d("c",f,"I left your post on the table.",1620),d("a",f,"Thanks Owen \u{1F44D}",1610);let m=h("a",{kind:"dispute",title:"Deposit deduction",text:"The proposed cleaning deduction includes a mark visible in my check-in inventory.",remedy:"Please review the inventory and send an itemised breakdown.",due:s+o*4},1570);d("a",m,"I\u2019ve found the check-in inventory.",1490);let v=h("a",{kind:"repair",title:"Kitchen tap leak",room:"Kitchen",shared:!0,text:"Water collects under the tap whenever it runs. The cupboard below is damp.",due:s+o},1380);function g(b,A,C){pt(r,"a",{op:"advance",id:v,next:b,text:A,due:s+o,expected:r.threads.find(x=>x.id===v).events.length},l(C))}g("reported","I emailed the letting agent and requested a visit.",1330),g("acknowledged","The agent replied with reference KA-104.",1210),d("b",a,"Morning! Any news on the kitchen tap?",48),d("a",a,"Yes, the plumber is coming tomorrow morning.",43),g("booked","The plumber is due tomorrow between 10 and 12.",42),pt(r,"a",{op:"reference",id:a,link:v},l(41)),d("c",a,"I\u2019ll be in. I can let them through \u{1F44D}",34),pt(r,"b",{op:"react",id:a,event:r.threads.find(b=>b.id===a).events.at(-1).id,emoji:"\u2764\uFE0F"},l(33));let p=h("b",{kind:"bill",title:"Electricity bill",amount:"86.40",weights:[1,1,1,1],roster:"a,b,c,d",text:"This month\u2019s meter reading is on the invoice.",due:s+o*2},24);for(let[b,A]of[["c","sent"],["b","received"]])pt(r,b,{op:"share",id:p,person:"c",next:A,expected:r.threads.find(C=>C.id===p).events.length},l(b==="b"?20:21));d("b",a,"I\u2019ve split the electricity bill four ways.",16),pt(r,"b",{op:"reference",id:a,link:p},l(15)),d("d",a,"Thanks Maya, I\u2019ll send mine this afternoon.",5),pt(r,"a",{op:"council",councilId:"newcastle",councilName:"Newcastle City Council",university:"Newcastle University",courseEnd:"2028-06-30",renewalDate:"2027-09-15",courseStatus:"active_student",studentRef:"NCL-EXEMPT-2026-8841",moveInDate:"2026-05-02",previousCouncil:"Newcastle City Council (Previous Flat)",previousCloseoutDone:!1,status:"gathering_docs",docs:{student_cert:!0,tenancy_agreement:!0,prev_council_close:!1,move_in_meters:!0,checkin_inventory:!0,deposit_cert:!0,electoral_roll:!1},due:s+o*3,note:"Submit Student Exemption Reference within 7 days and confirm previous address close-out."},l(220)),pt(r,"a",{op:"deposit",amount:"500.00",scheme:"MyDeposits",certificateId:"MYDEP-2026-BH124",paidDate:"2026-04-20",protectedDate:"2026-05-04",prescribedInfoReceived:!0,tenancyEnd:"2027-05-02",checkinInventoryDone:!0,checkoutInventoryDone:!1,status:"protected",due:s+o*14,note:"Protected in MyDeposits Custodial within 14 days of receipt."},l(210)),pt(r,"a",{op:"rent",amount:"608.36",frequency:"monthly",dueDay:2,nextDue:s+o*6,reminderDays:3,providerRef:"BH124-STUDENTFM",splitMode:"individual"},l(200)),pt(r,"a",{op:"rent",action:"setInstalments",instalments:lv},l(199)),pt(r,"a",{op:"building",agentAddress:"5-7 Mill Fold, Mill Fold Way, Ripponden, West Yorks HX6 4DJ",portalUrl:"https://studentfm-burgesshouse.concurrent.co.uk/tenancy",guarantorStatus:"UK-resident guarantor (monthly instalments)",buildingRooms:ov},l(198)),pt(r,"a",{op:"emergency",...fr[0]},l(195)),pt(r,"a",{op:"accessPass",cardLabel:"Burgess House \u2022 Room BH_124 Keycard",cardUid:"BH124-F1C1-ACCESS",qrPayload:"FLATLOOP-ACCESS:BURGESS-HOUSE:BH_124:FLOOR1-CLUSTER1",intercomPin:"4820#",biometricRequired:!0,bleTagName:"BH_124 Key Tag (3\u20135m Guard)",proximityAlertMeters:4,spareKeyHolder:"On-Site Reception (93\u2013105 Burgess House)"},l(192)),pt(r,"a",{op:"calendar",title:"Hot water boiler follow-up inspection (StudentFM Engineers)",category:"repair",start:s+o,end:s+o+72e5,location:"Burgess House \u2022 Plant Room & Floor 1",notes:"Engineers returning for follow-up temperature & pressure checks."},l(191)),pt(r,"a",{op:"calendar",title:"Quarterly room & fire-safety inspection (24h notice)",category:"inspection",start:s+o*9,end:s+o*9+36e5,location:"Room BH_124, Floor 1, Cluster 1",notes:"Standard clause 5.5 inspection \u2014 24h written notice required."},l(190)),pt(r,"a",{op:"chore",action:"create",title:"Wipe kitchen counters & empty sink",zone:"Kitchen",frequency:"daily",roster:["a","b","c","d"],assignee:"a",due:s+6*36e5},l(190)),pt(r,"b",{op:"chore",action:"create",title:"Take bins & recycling out to street",zone:"Bins / Hallway",frequency:"weekly",roster:["b","c","d","a"],assignee:"b",due:s+o*2},l(185)),pt(r,"c",{op:"chore",action:"create",title:"Hoover stairs, lounge & hallway",zone:"Communal",frequency:"weekly",roster:["c","d","a","b"],assignee:"c",due:s+o*4},l(180)),pt(r,"d",{op:"chore",action:"create",title:"Deep clean fridge, oven & bathroom grout",zone:"Kitchen & Bath",frequency:"monthly",roster:["d","a","b","c"],assignee:"d",due:s+o*11},l(175));let y=ss(Oi[0].sampleText,{title:Oi[0].sampleTitle,provider:"Student Facility Management Ltd (StudentFM)",source:"Imported Tenancy Agreement (Concurrent)"});pt(r,"a",{op:"contract",...y},l(170)),pt(r,"a",{op:"meter",utility:"electricity",stage:"move_in",reading:"48219 kWh",note:"Hallway cupboard smart meter on move-in day."},l(165)),pt(r,"a",{op:"meter",utility:"gas",stage:"move_in",reading:"19044 m\xB3",note:"External white meter box by front gate."},l(164)),pt(r,"a",{op:"compliance",gasSafety:!0,eicr:!0,epc:!0,alarms:!0,howToRent:!0},l(160)),pt(r,"a",{op:"todo",action:"create",title:"Send university Council Tax exemption certificate to StudentFM",notes:"Required within 7 days of tenancy start under Clause 4.8.",priority:"urgent",due:s+o*2},l(155)),pt(r,"a",{op:"todo",action:"create",title:"Check hot water temperature after engineer morning visit",notes:"Confirm restored pressure in Room BH_124.",priority:"normal",due:s+o},l(154));let T=[{title:"Assured Shorthold Tenancy Agreement (Room BH_124 \u2022 24 Pages)",category:"contract",target:"Student Facility Management Ltd (Concurrent)",fileName:"Burgess-House-BH124-AST-2026-2027.pdf",amountPence:732e3,verified:!0,notes:"Issued 29/04/2026 \u2022 Term 02/05/2026\u201302/05/2027 \u2022 \xA3140/wk (\xA3608.36/mo x11 + \xA3628.04) \u2022 All-inclusive utilities (Cl. 3.2/4.1)."},{title:"Tenancy Deposit Receipt (\xA3500.00 Paid 20 Apr 2026)",category:"deposit",target:"MyDeposits Custodial",fileName:"Deposit-Payment-Receipt-500GBP.pdf",amountPence:5e4,verified:!0,notes:"Clause 17.1\u201317.2 \u2022 Protected with MyDeposits Custodial within 30 calendar days of receipt."},{title:"MyDeposits Prescribed Information & Tenant\u2019s Guide",category:"deposit",target:"MyDeposits Custodial (Clause 24.2.3\u201324.2.4)",fileName:"MyDeposits-Prescribed-Info-and-Guide.pdf",verified:!0,notes:"Required within 30 days of deposit receipt; keep for end-of-tenancy refund or ADR dispute."},{title:"University Student Status & Council Tax Class N Exemption Certificate",category:"council_tax",target:"Newcastle City Council & StudentFM (Clause 4.8)",fileName:"Student-Council-Tax-Exemption-ClassN.pdf",verified:!1,notes:"ACTION REQUIRED: Produce to StudentFM within 7 days of 02/05/2026 and renew annually (Clause 4.8)."},{title:"24-Hour Check-In Inventory & Condition Report (Room BH_124)",category:"deposit",target:"StudentFM Operations Manager (Clause 6.1)",fileName:"BH124-CheckIn-Inventory-24h.pdf",verified:!1,notes:"Check, amend with timestamped photos/video, and return within 24 hours of key collection."},{title:"Energy Performance Certificate (EPC) \u2014 Burgess House",category:"submission",target:"Statutory Tenancy Pack (Clause 24.2.1)",fileName:"Burgess-House-EPC.pdf",verified:!0,notes:"Acknowledged under Clause 24.2.1 of the signed AST."},{title:"UK Government \u201CHow to Rent\u201D Booklet",category:"submission",target:"Statutory Tenancy Pack (Clause 24.2.2)",fileName:"How-to-Rent-England.pdf",verified:!0,notes:"Acknowledged under Clause 24.2.2 of the signed AST."},{title:"Gas Safety Certificate / Non-Applicable Confirmation",category:"submission",target:"Statutory Tenancy Pack (Clause 24.2.5)",fileName:"Burgess-House-Gas-Safety-Confirm.pdf",verified:!0,notes:"Acknowledged under Clause 24.2.5 of the signed AST."}];for(let b=0;b<T.length;b++)pt(r,"a",{op:"document",...T[b]},l(152-b));if(null){if(pt(r,"a",{op:"building",name:null.residenceName||"Burgess House \u2022 Room BH_124",building:null.building,flatUnit:null.flatUnit,cluster:null.cluster,postcode:null.postcode,room:null.roomLabel,providerName:null.providerName,billsIncluded:!0,tenancyStart:null.tenancyStart,tenancyEnd:null.tenancyEnd,tenantName:null.tenantName,tenantEmail:null.tenantEmail,tenantPhone:null.tenantPhone,landlordName:null.landlordName,agentAddress:null.agentAddress,portalUrl:null.portalUrl,guarantorStatus:null.guarantorStatus},l(140)),null.fullContractText){let b=ss(null.fullContractText,{title:null.contractTitle||"Burgess House AST \u2014 Room BH_124 (2026\u20132027)",provider:null.providerName,source:"Signed 24-Page AST (Concurrent \u2022 StudentFM)"});r.contracts=[],pt(r,"a",{op:"contract",...b},l(139))}null.emergencyDesk&&pt(r,"a",{op:"emergency",...null.emergencyDesk},l(138))}for(let b of r.threads)b.kind==="bill"?b.seen.a=2:b.id===a?b.seen.a=b.events.length-2:b.id!==u&&(b.seen.a=b.events.length);return{h:r,me:"a"}}zn();zn();var Dh=Tn("App",{web:()=>Promise.resolve().then(()=>(Rm(),Em)).then(n=>new n.AppWeb)});zn();var Pm;(function(n){n[n.Sunday=1]="Sunday",n[n.Monday=2]="Monday",n[n.Tuesday=3]="Tuesday",n[n.Wednesday=4]="Wednesday",n[n.Thursday=5]="Thursday",n[n.Friday=6]="Friday",n[n.Saturday=7]="Saturday"})(Pm||(Pm={}));var mr=Tn("LocalNotifications",{web:()=>Promise.resolve().then(()=>(Lm(),Dm)).then(n=>new n.LocalNotificationsWeb)});zn();var ds=Tn("Share",{web:()=>Promise.resolve().then(()=>(km(),Im)).then(n=>new n.ShareWeb)});zn();var Um=Tn("Browser",{web:()=>Promise.resolve().then(()=>(Nm(),Fm)).then(n=>new n.BrowserWeb)});zn();function gv(n){n.CapacitorUtils.Synapse=new Proxy({},{get(e,t){return new Proxy({},{get(i,r){return(a,s,o)=>{let c=n.Capacitor.Plugins[t];if(c===void 0){o(new Error(`Capacitor plugin ${t} not found`));return}if(typeof c[r]!="function"){o(new Error(`Method ${r} not found in Capacitor plugin ${t}`));return}(async()=>{try{let l=await c[r](a);s(l)}catch(l){o(l)}})()}}})}})}function xv(n){n.CapacitorUtils.Synapse=new Proxy({},{get(e,t){return n.cordova.plugins[t]}})}function Om(n=!1){typeof window>"u"||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!n?gv(window):window.cordova!==void 0&&xv(window))}kh();var Bo=Tn("Filesystem",{web:()=>Promise.resolve().then(()=>(Hm(),zm)).then(n=>new n.FilesystemWeb)});Om();var an=Uint8Array,Cn=Uint16Array,zh=Int32Array,Hh=new an([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Vh=new an([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Vm=new an([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ym=function(n,e){for(var t=new Cn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new zh(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Km=Ym(Hh,2),yv=Km.b,Nh=Km.r;yv[28]=258,Nh[258]=28;var Zm=Ym(Vh,0),UE=Zm.b,Gm=Zm.r,Uh=new Cn(32768);for(xt=0;xt<32768;++xt)bi=(xt&43690)>>1|(xt&21845)<<1,bi=(bi&52428)>>2|(bi&13107)<<2,bi=(bi&61680)>>4|(bi&3855)<<4,Uh[xt]=((bi&65280)>>8|(bi&255)<<8)>>1;var bi,xt,fs=(function(n,e,t){for(var i=n.length,r=0,a=new Cn(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Cn(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Cn(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],d=e-n[r],h=s[n[r]-1]++<<d,u=h|(1<<d)-1;h<=u;++h)o[Uh[h]>>c]=l}else for(o=new Cn(i),r=0;r<i;++r)n[r]&&(o[r]=Uh[s[n[r]-1]++]>>15-n[r]);return o}),gr=new an(288);for(xt=0;xt<144;++xt)gr[xt]=8;var xt;for(xt=144;xt<256;++xt)gr[xt]=9;var xt;for(xt=256;xt<280;++xt)gr[xt]=7;var xt;for(xt=280;xt<288;++xt)gr[xt]=8;var xt,zo=new an(32);for(xt=0;xt<32;++xt)zo[xt]=5;var xt,bv=fs(gr,9,0);var _v=fs(zo,5,0);var Jm=function(n){return(n+7)/8|0},jm=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new an(n.subarray(e,t))};var Sv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Yr=function(n,e,t){var i=new Error(e||Sv[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Yr),!t)throw i;return i};var _i=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},us=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Fh=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,a=t.slice();if(r<=1){var s=r&&t[0].s,o=new an(s+1);return o[s]=1,{t:o,l:1}}t.sort(function(C,x){return C.f-x.f}),t.push({s:-1,f:25001});var c=t[0],l=t[1],d=0,h=1,u=2;for(t[0]={s:-1,f:c.f+l.f,l:c,r:l};h!=r-1;)c=t[t[d].f<t[u].f?d++:u++],l=t[d!=h&&t[d].f<t[u].f?d++:u++],t[h++]={s:-1,f:c.f+l.f,l:c,r:l};for(var f=a[0].s,i=1;i<r;++i)a[i].s>f&&(f=a[i].s);var m=new Cn(f+1),v=Oh(t[h-1],m,0);if(v>e){var i=0,g=0,p=v-e,y=1<<p;for(a.sort(function(x,S){return m[S.s]-m[x.s]||x.f-S.f});i<r;++i){var T=a[i].s;if(m[T]>e)g+=y-(1<<v-m[T]),m[T]=e;else break}for(g>>=p;g>0;){var b=a[i].s;m[b]<e?g-=1<<e-m[b]++-1:++i}for(;i>=0&&g;--i){var A=a[i].s;m[A]==e&&(--m[A],++g)}v=e}return{t:new an(m),l:v}},Oh=function(n,e,t){return n.s==-1?Math.max(Oh(n.l,e,t+1),Oh(n.r,e,t+1)):e[n.s]=t},Wm=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Cn(++e),i=0,r=n[0],a=1,s=function(c){t[i++]=c},o=1;o<=e;++o)if(n[o]==r&&o!=e)++a;else{if(!r&&a>2){for(;a>138;a-=138)s(32754);a>2&&(s(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(s(r),--a;a>6;a-=6)s(8304);a>2&&(s(a-3<<5|8208),a=0)}for(;a--;)s(r);a=1,r=n[o]}return{c:t.subarray(0,i),n:e}},hs=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},Qm=function(n,e,t){var i=t.length,r=Jm(e+2);n[r]=i,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var a=0;a<i;++a)n[r+a+4]=t[a];return(r+4+i)*8},qm=function(n,e,t,i,r,a,s,o,c,l,d){_i(e,d++,t),++r[256];for(var h=Fh(r,15),u=h.t,f=h.l,m=Fh(a,15),v=m.t,g=m.l,p=Wm(u),y=p.c,T=p.n,b=Wm(v),A=b.c,C=b.n,x=new Cn(19),S=0;S<y.length;++S)++x[y[S]&31];for(var S=0;S<A.length;++S)++x[A[S]&31];for(var L=Fh(x,7),R=L.t,I=L.l,F=19;F>4&&!R[Vm[F-1]];--F);var W=l+5<<3,P=hs(r,gr)+hs(a,zo)+s,B=hs(r,u)+hs(a,v)+s+14+3*F+hs(x,R)+2*x[16]+3*x[17]+7*x[18];if(c>=0&&W<=P&&W<=B)return Qm(e,d,n.subarray(c,c+l));var Y,O,se,X;if(_i(e,d,1+(B<P)),d+=2,B<P){Y=fs(u,f,0),O=u,se=fs(v,g,0),X=v;var ne=fs(R,I,0);_i(e,d,T-257),_i(e,d+5,C-1),_i(e,d+10,F-4),d+=14;for(var S=0;S<F;++S)_i(e,d+3*S,R[Vm[S]]);d+=3*F;for(var ae=[y,A],Pe=0;Pe<2;++Pe)for(var Ve=ae[Pe],S=0;S<Ve.length;++S){var K=Ve[S]&31;_i(e,d,ne[K]),d+=R[K],K>15&&(_i(e,d,Ve[S]>>5&127),d+=Ve[S]>>12)}}else Y=bv,O=gr,se=_v,X=zo;for(var S=0;S<o;++S){var le=i[S];if(le>255){var K=le>>18&31;us(e,d,Y[K+257]),d+=O[K+257],K>7&&(_i(e,d,le>>23&31),d+=Hh[K]);var Te=le&31;us(e,d,se[Te]),d+=X[Te],Te>3&&(us(e,d,le>>5&8191),d+=Vh[Te])}else us(e,d,Y[le]),d+=O[le]}return us(e,d,Y[256]),d+O[256]},wv=new zh([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Mv=new an(0),Tv=function(n,e,t,i,r,a){var s=a.z==null?n.length:a.z,o=new an(i+s+5*(1+Math.ceil(s/7e3))+r),c=o.subarray(i,o.length-r),l=a.l,d=(a.r||0)&7,h=a.w||0;if(e){d&&(c[0]=a.r>>3);for(var u=wv[e-1],f=u>>13,m=u&8191,v=(1<<t)-1,g=a.p||new Cn(32768),p=a.h||new Cn(v+1),y=Math.ceil(t/3),T=2*y,b=function(oe){return(n[oe]^n[oe+1]<<y^n[oe+2]<<T)&v},A=new zh(25e3),C=new Cn(288),x=new Cn(32),S=0,L=0,R=a.i||0,I=0,F=h;R+2<s;++R){var W=b(R),P=R&32767,B=p[W];if(g[P]=B,p[W]=P,h<=R){var Y=s-R;if((S>7e3||I>24576)&&(Y>423||!l)){d=qm(n,c,0,A,C,x,L,I,F,R-F,d),I=S=L=0,F=R;for(var O=0;O<286;++O)C[O]=0;for(var O=0;O<30;++O)x[O]=0}var se=2,X=0,ne=m,ae=P-B&32767;if(Y>2&&W==b(R-ae))for(var Pe=Math.min(f,Y)-1,Ve=Math.min(32767,R),K=Math.min(258,Y);ae<=Ve&&--ne&&P!=B;){if(n[R+se]==n[R+se-ae]){for(var le=0;le<K&&n[R+le]==n[R+le-ae];++le);if(le>se){if(se=le,X=ae,le>Pe)break;for(var Te=Math.min(ae,le-2),Fe=0,O=0;O<Te;++O){var ve=R-ae+O&32767,Ke=g[ve],Mt=ve-Ke&32767;Mt>Fe&&(Fe=Mt,B=ve)}}}P=B,B=g[P],ae+=P-B&32767}if(X){A[I++]=268435456|Nh[se]<<18|Gm[X];var Ne=Nh[se]&31,st=Gm[X]&31;L+=Hh[Ne]+Vh[st],++C[257+Ne],++x[st],h=R+se,++S}else A[I++]=n[R],++C[n[R]]}}for(R=Math.max(R,h);R<s;++R)A[I++]=n[R],++C[n[R]];d=qm(n,c,l,A,C,x,L,I,F,R-F,d),l||(a.r=d&7|c[d/8|0]<<3,d-=7,a.h=p,a.p=g,a.i=R)}else{for(var ht=Math.max(s,h+l),R=h;R<ht;R+=65535){var J=R+65535;J>=s&&(c[d/8|0]=l,J=s),d=Qm(c,d+1,n.subarray(R,J))}a.i=s}return jm(o,0,i+Jm(d)+r)},Cv=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),Av=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=Cv[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var Ev=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var a=e.dictionary.subarray(-32768),s=new an(a.length+n.length);s.set(a),s.set(n,a.length),n=s,r.w=a.length}return Tv(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},Gh=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Yt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8},Bi=function(n,e,t){for(;t;++e)t-=n[e]=t%256,t/=256};function Rv(n,e){return Ev(n,e||{},0,0)}var eg=function(n,e,t,i){for(var r in n){var a=n[r],s=e+r,o=i;Array.isArray(a)&&(o=Gh(i,a[1]),a=a[0]),ArrayBuffer.isView(a)?t[s]=[a,o]:(t[s+="/"]=[new an(0),o],eg(a,s,t,i))}},Xm=typeof TextEncoder<"u"&&new TextEncoder,Pv=typeof TextDecoder<"u"&&new TextDecoder,Dv=0;try{Pv.decode(Mv,{stream:!0}),Dv=1}catch{}function ps(n,e){if(e){for(var t=new an(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(Xm)return Xm.encode(n);for(var r=n.length,a=new an(n.length+(n.length>>1)),s=0,o=function(d){a[s++]=d},i=0;i<r;++i){if(s+5>a.length){var c=new an(s+8+(r-i<<1));c.set(a),a=c}var l=n.charCodeAt(i);l<128||e?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|n.charCodeAt(++i)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return jm(a,0,s)}var tg=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;e+=i+4}return e>65535&&Yr(9),e},Bh=function(n,e,t){return Math.max(n,e,t)>4294967295?t<0?20:28:0},$m=function(n,e,t,i,r,a,s,o){var c=i.length,l=o&&o.length,d=t.extra,h=t.size;d&&d[1]&&Yr(9),Yt(n,e,s>=0?33639248:67324752),e+=4,s>=0&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(a<0&&8),n[e++]=r&&8,n[e++]=t.compression,n[e++]=t.compression>>8;var u=new Date(t.mtime==null?Date.now():t.mtime),f=u.getFullYear()-1980;if((f<0||f>119)&&Yr(10),Yt(n,e,f<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),e+=4,a>=0){var m=Bh(h,a,s);if(m){var v=new an(m-4);d=Gh(d||{},{1:v}),Bi(v,0,h),Bi(v,8,a),s>=0&&(Bi(v,16,s),s=4294967295),h=a=4294967295}Yt(n,e,t.crc),Yt(n,e+4,a),Yt(n,e+8,h)}Yt(n,e+12,c),Yt(n,e+14,tg(d)),e+=16,s>=0&&(Yt(n,e,l),Yt(n,e+6,t.attrs),Yt(n,e+10,s),e+=14),n.set(i,e),e+=c;for(var g in d){var p=d[g],y=p.length;Yt(n,e,+g),Yt(n,e+2,y),n.set(p,e+4),e+=4+y}return l&&(n.set(o,e),e+=l),e},Lv=function(n,e){return n>65535||e>4294967295?98:22},Iv=function(n,e,t,i,r,a){(i>65535||a>4294967295)&&(Yt(n,e,101075792),n[e+4]=44,n[e+12]=n[e+14]=45,Bi(n,e+24,i),Bi(n,e+32,i),Bi(n,e+40,r),Bi(n,e+48,a),Yt(n,e+56,117853008),Bi(n,e+64,e+t),n[e+72]=1,i=65535,r=a=4294967295,e+=76),Yt(n,e,101010256),Yt(n,e+8,i),Yt(n,e+10,i),Yt(n,e+12,r),Yt(n,e+16,a)};function ng(n,e){e||(e={});var t=Object.create(null),i=[];eg(n,"",t,e);var r=0,a=0;for(var s in t){var o=t[s],c=o[0],l=o[1],d=l.level==0?0:8,h=ps(s),u=h.length,f=l.comment,m=f&&ps(f),v=m?m.length:0,g=tg(l.extra);u>65535&&Yr(11),v>65535&&Yr(15);var p=d?Rv(c,l):c,y=p.length,T=Av();T.p(c),i.push(Gh(l,{size:c.length,crc:T.d(),c:p,f:h,m,u:u!=s.length||m&&f.length!=v,o:r,compression:d}));var b=30+u+g+Bh(c.length,y,-1)+y;a+=b+46+u+g+Bh(c.length,y,r)+v,r+=b}for(var A=new an(a+Lv(i.length,r)),C=r,x=a-r,S=0;S<i.length;++S){var h=i[S];A.set(h.c,$m(A,h.o,h,h.f,h.u,h.c.length,-1)),r=$m(A,r,h,h.f,h.u,h.c.length,h.o,h.m)}return Iv(A,r,0,i.length,x,C),A}var dn=cs.isNativePlatform(),M=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ho=n=>dn&&n.startsWith("https:")?Um.open({url:n}):window.open(n,"_blank","noopener,noreferrer");async function ms(n){return dn?ds.share({text:n}):navigator.share?navigator.share({text:n}):(await navigator.clipboard.writeText(n),"Copied")}function ig(n){dn&&Dh.addListener("backButton",()=>{n()||Dh.minimizeApp()})}function rg(n){dn&&mr.addListener("localNotificationActionPerformed",e=>n(e.notification.extra))}var Wh=Promise.resolve();function Vo(n,e,t,i=!1){return Wh=Wh.catch(()=>{}).then(async()=>{if(!dn)return!1;let r=(await mr.getPending()).notifications;if(r.length&&await mr.cancel({notifications:r.map(({id:o})=>({id:o}))}),!t||!n)return!1;let a=i?await mr.requestPermissions():await mr.checkPermissions();we(a.display==="granted","Allow notifications in device settings.");let s=Gr(n,e).filter(o=>o.due>Date.now()+1e3).slice(0,48).map((o,c)=>({id:100+c,title:"Flatloop",body:"A follow-up is due. Open the app to review.",schedule:{at:new Date(o.due)},extra:{home:n.id,thread:o.id}}));return s.length&&await mr.schedule({notifications:s}),!0}),Wh}async function Go(n){we(n&&n.type.startsWith("image/")&&n.size<=16e6,"Choose an image under 16 MB.");let e=new Image,t=URL.createObjectURL(n);try{e.src=t,await e.decode();let i=document.createElement("canvas"),r=Math.min(1,1500/Math.max(e.naturalWidth,e.naturalHeight));for(let a=0;a<4;a++){i.width=Math.max(1,Math.floor(e.naturalWidth*r)),i.height=Math.max(1,Math.floor(e.naturalHeight*r));let s=i.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,i.width,i.height),s.drawImage(e,0,0,i.width,i.height);let o=i.toDataURL("image/jpeg",.83);if(o.length<96e4)return o;r*=.7}throw Error("Use a smaller photo.")}finally{URL.revokeObjectURL(t)}}function zi(n){return n.type==="observation"?"Second check \u2022 "+n.verdict+" \u2022 "+n.text:n.type==="stage"?Mn[n.state]+" \u2022 "+n.text:n.type==="share"?n.party+" \u2022 "+$e(n.amount)+" \u2022 "+n.share+(n.text?" \u2022 "+n.text:""):n.text||(n.photo?"Photo added":"Record created")}async function qh(n,e){we(bo(n.events)&&n.events.length,"Unable to confirm the event history."),e&&we(JSON.parse(e.payload).head===n.events.at(-1).hash,"Case changed. Refresh before exporting.");let t=n.events,i={},r=e?"Server-signed event head \u2022 verify against a trusted public key":"Sample data \u2022 unsigned device copy",a=t.map(l=>{let d="photo-"+l.seq+".jpg";if(l.photo){let h=Uint8Array.from(atob(l.photo.split(",")[1]),u=>u.charCodeAt(0));we(zt(h)===l.sha256,"Photo digest mismatch."),i[d]=h}return"<article><small>#"+l.seq+" \xB7 "+new Date(l.at).toISOString()+" \xB7 "+M(l.name)+" \xB7 "+M(l.channel)+"</small><p>"+M(zi(l))+"</p>"+(l.due?"<p>Next check "+new Date(l.due).toISOString()+"</p>":"")+(l.photo?'<img src="'+d+'"><small>JPEG copy \xB7 SHA-256 '+l.sha256+"</small>":"")+"<small>Event "+l.hash+"</small></article>"}).join(""),s=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self' file:"><title>Flatloop | Case record</title><style>body{font:16px/1.55 system-ui;color:#0f172a;margin:5% auto;max-width:760px;padding:20px}article{padding:18px 0;border-top:1px solid #cbd5e1;break-inside:avoid}p{white-space:pre-wrap;overflow-wrap:anywhere}small{display:block;color:#475569;overflow-wrap:anywhere}img{max-width:100%;max-height:340px}h1{overflow-wrap:anywhere}</style><b>FLATLOOP / `+M(n.kind.toUpperCase())+"</b><h1>"+M(n.title)+"</h1><p>"+M([Mn[n.state],n.room,n.route,n.remedy,n.total?$e(n.total):"",n.link?"Related repair ID "+n.link:""].filter(Boolean).join(" \xB7 "))+"</p><p>"+r+". Participant statements only. Times show entry time in UTC. The record does not establish delivery, liability, payment or physical condition. Retain original files separately.</p>"+a+"<p>Read receipts and reactions are excluded. The signed object covers the JSON event chain only. Check the manifest before relying on this rendering.</p></html>";i["record.html"]=ps(s),i["manifest.json"]=ps(JSON.stringify({events:t,seal:e},null,2));let o=ng(i,{level:4}),c="Flatloop-"+n.kind+"-"+n.id.slice(0,8)+".zip";if(dn){let l="";for(let h=0;h<o.length;h+=16384)l+=String.fromCharCode(...o.subarray(h,h+16384));let{uri:d}=await Bo.writeFile({path:c,data:btoa(l),directory:$r.Cache});await ds.share({title:"Private case record",files:[d]})}else{let l=document.createElement("a");l.href=URL.createObjectURL(new Blob([o],{type:"application/zip"})),l.download=c,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(l.href),15e3)}}function Xh(){return typeof window<"u"&&window.Capacitor?.Plugins?.FlatloopNative||null}async function ag(){let n=Xh();return n?.pickContacts?n.pickContacts():null}async function sg(n="Unlock Flatloop secure access and documents"){let e=Xh();return e?.authenticateFaceID?e.authenticateFaceID({reason:n}):null}async function og(){let n=Xh();return n?.openDualCamWalkthrough?n.openDualCamWalkthrough():null}function kv(n,e){let t=n.tenantProfile||{},i=(n.people||[]).find(p=>p.id===e),r=n.councilTax||{},a=n.deposit||{},s=n.rent||{},o=s.instalments||[],c=o.reduce((p,y)=>p+(y.amountPence||0),0),l=o.filter(p=>p.status==="paid").reduce((p,y)=>p+(y.amountPence||0),0),d=n.documents||[],h=n.meters||[],u=(n.threads||[]).filter(p=>["repair","dispute","bill"].includes(p.kind)),f=(n.contracts||[])[0],m=new Date().toISOString(),v=JSON.stringify({residence:n.name,unit:n.flatUnit,postcode:n.postcode,generatedIso:m,documents:d.map(p=>({title:p.title,sha256:p.sha256,verified:p.verified!==!1})),meters:h.map(p=>({utility:p.utility,reading:p.reading,hash:p.hash})),cases:u.map(p=>({kind:p.kind,title:p.title,head:p.events?.at(-1)?.hash||""}))}),g=zt(v);return`<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Flatloop Tenancy &amp; ADR Evidence Dossier \u2022 ${M(n.flatUnit||n.name)}</title>
<style>
  :root { color-scheme: light; }
  body { font: 14px/1.55 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; margin: 0; padding: 28px; background: #ffffff; max-width: 900px; margin-inline: auto; }
  header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #3730a3; padding-bottom: 16px; margin-bottom: 22px; gap: 16px; }
  .brand { font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #3730a3; }
  h1 { margin: 4px 0 4px; font-size: 22px; }
  h2 { margin: 22px 0 10px; font-size: 15px; text-transform: uppercase; letter-spacing: .05em; color: #3730a3; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 16px; }
  .kv strong { display: block; font-size: 11px; text-transform: uppercase; color: #64748b; }
  table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; }
  th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
  th { background: #f1f5f9; font-size: 11.5px; text-transform: uppercase; color: #475569; }
  .badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; background: #e0e7ff; color: #3730a3; }
  .badge.warn { background: #fee2e2; color: #b91c1c; }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; word-break: break-all; color: #334155; }
  .docCard { border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 14px; margin-bottom: 10px; break-inside: avoid; }
  .docCard img { max-width: 100%; max-height: 260px; border-radius: 8px; margin-top: 8px; border: 1px solid #cbd5e1; }
  .printBar { display: flex; gap: 10px; margin-bottom: 18px; }
  .printBar button { background: #3730a3; color: #fff; border: 0; border-radius: 10px; padding: 10px 16px; font-weight: 700; cursor: pointer; }
  footer { margin-top: 28px; padding-top: 14px; border-top: 1px solid #cbd5e1; font-size: 12px; color: #475569; }
  @media print { .printBar { display: none; } body { padding: 0; } }
</style>
</head>
<body>
<div class="printBar">
  <button type="button" onclick="window.print()">Print / Save as PDF</button>
</div>
<header>
  <div>
    <div class="brand">Flatloop \u2022 Formal UK Tenancy &amp; ADR Evidence Dossier</div>
    <h1>${M(n.name||"Student Residence")} \u2014 ${M(n.flatUnit||"")}</h1>
    <div>${M([n.building,n.cluster,n.postcode].filter(Boolean).join(" \u2022 "))}</div>
  </div>
  <div style="text-align:right">
    <div class="badge">SHA-256 Sealed</div>
    <div class="mono" style="margin-top:6px">Generated: ${M(m)}</div>
    <div class="mono">Dossier Digest: ${M(g.slice(0,24))}\u2026</div>
  </div>
</header>

<h2>1. Tenancy &amp; Management Summary</h2>
<div class="grid">
  <div class="kv"><strong>Tenant</strong>${M(t.tenantName||i?.name||"Resident")}${t.tenantEmail?"<br/>"+M(t.tenantEmail):""}${t.tenantPhone?"<br/>"+M(t.tenantPhone):""}</div>
  <div class="kv"><strong>Landlord &amp; Letting Agent</strong>${M(t.landlordName||"As per signed AST")}<br/>${M(n.providerName||"")}${t.agentAddress?"<br/>"+M(t.agentAddress):""}</div>
  <div class="kv"><strong>Tenancy Term &amp; Billing</strong>${M((n.tenancyStart||"\u2014")+" to "+(n.tenancyEnd||"\u2014"))}<br/>${n.billsIncluded?"All-inclusive fixed rent (utilities &amp; internet included)":"Separate utility &amp; water bills"}</div>
  <div class="kv"><strong>Deposit Protection (Housing Act 2004)</strong>${a.amount?$e(a.amount):"\u2014"} \u2022 ${M(a.scheme||"Scheme")} (${M(a.certificateId||"Pending ref")})<br/>Paid: ${M(a.paidDate||"\u2014")} \u2022 Status: ${M((a.status||"protected").toUpperCase())}</div>
</div>

<h2>2. Rent &amp; Instalment Schedule Ledger</h2>
<p>Base Rent: <strong>${s.amount?$e(s.amount):"\u2014"}</strong> (${M(s.frequency||"monthly")}) \u2022 Total Scheduled: <strong>${$e(c)}</strong> \u2022 Marked Paid: <strong>${$e(l)}</strong> \u2022 Remaining: <strong>${$e(Math.max(0,c-l))}</strong></p>
${o.length?"<table><thead><tr><th>Charge Date</th><th>Amount</th><th>Status</th><th>Notes</th></tr></thead><tbody>"+o.map(p=>`<tr><td>${M(p.chargeDate)}</td><td><strong>${$e(p.amountPence)}</strong></td><td><span class="badge ${p.status==="paid"?"":"warn"}">${p.status==="paid"?"PAID":"DUE"}</span></td><td>${M(p.note||"")}</td></tr>`).join("")+"</tbody></table>":"<p>No instalment ledger rows recorded.</p>"}

<h2>3. Council Tax Class N Exemption Status</h2>
<div class="grid">
  <div class="kv"><strong>Registered Billing Authority</strong>${M(r.councilName||"Not set")}</div>
  <div class="kv"><strong>Student Exemption Reference</strong>${M(r.studentRef||"Pending")} \u2022 Status: ${M((r.status||"gathering_docs").replace(/_/g," "))}</div>
  <div class="kv"><strong>University &amp; Course End</strong>${M(r.university||"\u2014")} \u2022 Ends ${M(r.courseEnd||"\u2014")}</div>
  <div class="kv"><strong>Annual Renewal Due</strong>${M(r.renewalDate||"\u2014")}</div>
</div>

${f?`<h2>4. Contract Audit &amp; Statutory Red Flags</h2>
       <p><strong>${M(f.title)}</strong> \u2022 Compliance Score: <strong>${f.score}/100</strong></p>
       <ul>${(f.redFlags||[]).map(p=>`<li><strong>${M(p.title)}:</strong> ${M(p.detail)}</li>`).join("")}</ul>`:""}

<h2>5. Maintenance, Repairs, Bills &amp; Disputes Timeline</h2>
${u.length?"<table><thead><tr><th>Type</th><th>Title</th><th>Status</th><th>Events</th><th>Latest Chain Hash</th></tr></thead><tbody>"+u.map(p=>`<tr><td>${M(p.kind.toUpperCase())}</td><td><strong>${M(p.title)}</strong></td><td>${M(Mn[p.state]||p.state||"Open")}</td><td>${p.events?.length||0}</td><td class="mono">${M((p.events?.at(-1)?.hash||"").slice(0,18))}\u2026</td></tr>`).join("")+"</tbody></table>":"<p>No cases recorded.</p>"}

<h2>6. Verified /documents Vault &amp; Photographic / Live Walkthrough Evidence (${d.length})</h2>
${d.map(p=>`<div class="docCard">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:center">
        <strong>${M(p.title)}</strong>
        <span class="badge ${p.verified===!1?"warn":""}">${p.verified===!1?"ACTION NEEDED":"VERIFIED"}</span>
      </div>
      <div style="font-size:12.5px;color:#475569;margin-top:4px">${M(p.category.toUpperCase())} \u2022 Target: ${M(p.target||"Vault")}${p.amountPence?" \u2022 "+$e(p.amountPence):""}</div>
      ${p.notes?`<div style="margin-top:4px">${M(p.notes)}</div>`:""}
      <div class="mono" style="margin-top:4px">File: ${M(p.fileName||"record")} \u2022 SHA-256: ${M(p.sha256||"")}</div>
      ${p.photo?`<img src="${p.photo}" alt="${M(p.title)}" />`:""}
    </div>`).join("")}

<footer>
  <strong>Verification Note:</strong> This dossier was generated locally by Flatloop. Every SHA-256 digest binds the listed evidence entry at creation time. Full Dossier Manifest SHA-256: <span class="mono">${M(g)}</span>. Retain original files and PDFs alongside this summary when submitting to MyDeposits ADR, DPS, TDS, or your local council.
</footer>
</body>
</html>`}async function lg(n,e){let t=kv(n,e),i=`Flatloop-ADR-Dossier-${(n.flatUnit||"Tenancy").replace(/[^a-zA-Z0-9_-]/g,"")}-${new Date().toISOString().slice(0,10)}.html`;if(dn){let o=new TextEncoder().encode(t),c="";for(let d=0;d<o.length;d+=16384)c+=String.fromCharCode(...o.subarray(d,d+16384));let{uri:l}=await Bo.writeFile({path:i,data:btoa(c),directory:$r.Cache});return await ds.share({title:"Flatloop Tenancy & ADR Evidence Dossier",text:"Formal Flatloop UK Tenancy & Evidence Dossier (open in Safari or tap Print \u2192 Save as PDF).",files:[l]}),i}let r=new Blob([t],{type:"text/html;charset=utf-8"}),a=URL.createObjectURL(r);if(!window.open(a,"_blank","noopener")){let o=document.createElement("a");o.href=a,o.download=i,document.body.appendChild(o),o.click(),o.remove()}return setTimeout(()=>URL.revokeObjectURL(a),6e4),i}var Xo=[{id:"indigo",name:"Electric Indigo",hex:"#4f46e5"},{id:"cobalt",name:"Arc Cobalt",hex:"#2563eb"},{id:"violet",name:"Ultraviolet",hex:"#7c3aed"},{id:"cyan",name:"Titanium Cyan",hex:"#0284c7"},{id:"crimson",name:"Crimson Pulse",hex:"#e11d48"},{id:"amber",name:"Solar Amber",hex:"#d97706"},{id:"slate",name:"Graphite",hex:"#334155"}],Wo="fl.color-scheme",Yh="fl.accent",Kh="fl.font-size",Zh="fl.bold-text",Jh="#4f46e5",qo=[{id:"sm",label:"Compact",px:13},{id:"md",label:"Default",px:14},{id:"lg",label:"Large",px:16},{id:"xl",label:"Extra Large",px:18}];function $h(n){let e=String(n||Jh).replace("#","").trim(),t=e.length===3?e.split("").map(r=>r+r).join(""):e;if(!/^[0-9a-fA-F]{6}$/.test(t))return{r:79,g:70,b:229};let i=parseInt(t,16);return{r:i>>16&255,g:i>>8&255,b:i&255}}function Fv(n,e,t){return"#"+[n,e,t].map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join("")}function Nv(n,e,t){n/=255,e/=255,t/=255;let i=Math.max(n,e,t),r=Math.min(n,e,t),a=0,s=0,o=(i+r)/2;if(i!==r){let c=i-r;switch(s=o>.5?c/(2-i-r):c/(i+r),i){case n:a=(e-t)/c+(e<t?6:0);break;case e:a=(t-n)/c+2;break;case t:a=(n-e)/c+4;break}a/=6}return{h:Math.round(a*360),s:Math.round(s*100),l:Math.round(o*100)}}function Hn(n,e,t){n=(n%360+360)%360,e=Math.max(0,Math.min(100,e))/100,t=Math.max(0,Math.min(100,t))/100;let i=(1-Math.abs(2*t-1))*e,r=i*(1-Math.abs(n/60%2-1)),a=t-i/2,s=0,o=0,c=0;return n<60?[s,o,c]=[i,r,0]:n<120?[s,o,c]=[r,i,0]:n<180?[s,o,c]=[0,i,r]:n<240?[s,o,c]=[0,r,i]:n<300?[s,o,c]=[r,0,i]:[s,o,c]=[i,0,r],Fv((s+a)*255,(o+a)*255,(c+a)*255)}function cg({r:n,g:e,b:t}){let i=r=>(r/=255,r<=.03928?r/12.92:((r+.055)/1.055)**2.4);return .2126*i(n)+.7152*i(e)+.0722*i(t)}function Kt(){let n="system",e=Jh,t="md",i=!1;try{let r=localStorage.getItem(Wo);(r==="light"||r==="dark")&&(n=r);let a=localStorage.getItem(Yh);a&&/^#[0-9a-fA-F]{6}$/.test(a)&&(e=a);let s=localStorage.getItem(Kh);["sm","md","lg","xl"].includes(s)&&(t=s),i=localStorage.getItem(Zh)==="1"}catch{}return{mode:n,accent:e,fontSize:t,boldText:i}}function jh(n=Kt().mode){return n==="light"||n==="dark"?n:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function An({mode:n,accent:e,fontSize:t,boldText:i}=Kt()){let r=Kt(),a=n==="light"||n==="dark"?n:n==="system"?"system":r.mode,s=/^#[0-9a-fA-F]{6}$/.test(String(e||""))?e:r.accent||Jh,o=["sm","md","lg","xl"].includes(t)?t:r.fontSize||"md",c=i!==void 0?!!i:r.boldText;try{a==="system"?localStorage.removeItem(Wo):localStorage.setItem(Wo,a),localStorage.setItem(Yh,s),localStorage.setItem(Kh,o),localStorage.setItem(Zh,c?"1":"0")}catch{}let l=document.querySelector('meta[name="color-scheme"]');l&&(l.content=a==="system"?"light dark":a);let d=$h(s),{h,s:u,l:f}=Nv(d.r,d.g,d.b),m=Hn(h,Math.max(u,36),Math.min(Math.max(f,34),48)),v=Hn(h,Math.max(u,40),Math.min(Math.max(f-8,26),40)),g=Hn(h,Math.min(Math.max(u,28),75),94),p=Hn(h,Math.min(Math.max(u,32),78),89),y=Hn(h,Math.min(Math.max(u,30),82),92),T=Hn(h,Math.min(Math.max(u,22),55),81),b=Hn(h,Math.min(Math.max(u,52),92),Math.max(Math.min(f+18,74),66)),A=Hn(h,Math.min(Math.max(u,55),94),Math.max(Math.min(f+24,82),73)),C=Hn(h,Math.min(Math.max(u,26),55),18),x=Hn(h,Math.min(Math.max(u,30),58),23),S=Hn(h,Math.min(Math.max(u,30),62),24),L=Hn(h,Math.min(Math.max(u,25),50),32),R=cg($h(m))>.34?"#0b0e17":"#ffffff",I=cg($h(b))>.26?"#090d16":"#ffffff",F=document.documentElement.style;F.setProperty("--seed",s),F.setProperty("--seed-h",String(h)),F.setProperty("--accent-light",m),F.setProperty("--accent-hover-light",v),F.setProperty("--accent-on-light",R),F.setProperty("--accent-soft-light",g),F.setProperty("--accent-soft-hover-light",p),F.setProperty("--accent-bubble-light",y),F.setProperty("--accent-border-light",T),F.setProperty("--accent-dark",b),F.setProperty("--accent-hover-dark",A),F.setProperty("--accent-on-dark",I),F.setProperty("--accent-soft-dark",C),F.setProperty("--accent-soft-hover-dark",x),F.setProperty("--accent-bubble-dark",S),F.setProperty("--accent-border-dark",L),F.setProperty("--hud-ring-light",`hsla(${h}, ${Math.max(u,55)}%, 52%, 0.28)`),F.setProperty("--hud-ring-dark",`hsla(${h}, ${Math.min(Math.max(u,65),95)}%, 68%, 0.36)`);let W=qo.find(O=>O.id===o)||qo[1];F.setProperty("--font-size-base",W.px+"px"),F.setProperty("--font-weight-base",c?"680":"520"),document.documentElement.dataset.bold=c?"1":"0";let P=jh(a);document.documentElement.dataset.theme=P;let B=document.querySelector('meta[name="theme-color"]');B&&(B.content=P==="dark"?"#0b0f1a":"#f6f7fb");let Y={mode:a,accent:s,fontSize:o,boldText:c,resolved:P};try{window.dispatchEvent(new CustomEvent("fl:theme",{detail:Y}))}catch{}return Y}function dg(n){An(),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{let e=An();n?.(e)}),window.addEventListener("storage",e=>{if([Wo,Yh,Kh,Zh].includes(e.key)){let t=An();n?.(t)}})}var hg=[{id:"bf_emma",label:"Emma \u2022 British Warm (Kokoro-82M)"},{id:"bm_george",label:"George \u2022 British Calm (Kokoro-82M)"},{id:"bf_isabella",label:"Isabella \u2022 British Crisp (Kokoro-82M)"},{id:"bm_lewis",label:"Lewis \u2022 British Clear (Kokoro-82M)"},{id:"af_heart",label:"Heart \u2022 Natural Expressive (Kokoro-82M)"},{id:"af_sky",label:"Sky \u2022 Natural Bright (Kokoro-82M)"}],Me={status:"standby",engine:"device",kokoroReady:!1,kokoroProgress:"",selectedVoice:"bf_emma",handsFree:!0,muted:!1,interim:"",history:[]},$o=null,Kr=null,xr=null,fg=null;function pg(n){fg=n}function qt(){fg?.({...Me})}function vr(){if(xr){try{xr.pause(),xr.currentTime=0}catch{}xr=null}if(typeof speechSynthesis<"u")try{speechSynthesis.cancel()}catch{}Me.status==="speaking"&&(Me.status="standby",qt())}function Yo(){if(Kr){try{Kr.onend=null,Kr.stop()}catch{}Kr=null}Me.status==="listening"&&(Me.status="standby",Me.interim="",qt())}function Qh(){Yo(),vr()}async function mg(){if($o)return Me.kokoroReady=!0,Me.engine="kokoro",Me.kokoroProgress="Kokoro-82M ready (cached on device)",qt(),!0;Me.status="loading",Me.kokoroProgress="Loading Kokoro-82M open-source neural runtime\u2026",qt();try{let e=await import("https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm"),t=typeof navigator<"u"&&navigator.gpu?"webgpu":"wasm";return Me.kokoroProgress=`Downloading Kokoro-82M q8 weights (${t.toUpperCase()})\u2026`,qt(),$o=await e.KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-ONNX",{dtype:"q8",device:t,progress_callback:i=>{i&&typeof i.progress=="number"&&(Me.kokoroProgress=`Caching Kokoro-82M (${Math.round(i.progress)}%)`,qt())}}),Me.kokoroReady=!0,Me.engine="kokoro",Me.status="standby",Me.kokoroProgress=`Kokoro-82M active on ${t.toUpperCase()} (local & private)`,qt(),!0}catch{return Me.status="standby",Me.engine="device",Me.kokoroProgress="Kokoro-82M unavailable in offline/air-gap mode \u2014 using instant device human voice.",qt(),!1}}function Uv(){if(typeof speechSynthesis>"u")return null;let n=speechSynthesis.getVoices()||[];if(!n.length)return null;let e=t=>{let i=0,r=(t.name||"").toLowerCase(),a=(t.lang||"").toLowerCase();return a==="en-gb"?i+=40:a.startsWith("en")&&(i+=20),/natural|neural|premium|enhanced|studio|online/.test(r)&&(i+=35),/serena|martha|daniel|arthur|libby|sonia|ryan|google uk|samantha|ava/.test(r)&&(i+=25),t.localService&&(i+=5),i};return[...n].sort((t,i)=>e(i)-e(t))[0]||null}function Ov(n,e=24e3){let t=new ArrayBuffer(44+n.length*2),i=new DataView(t),r=(s,o)=>{for(let c=0;c<o.length;c++)i.setUint8(s+c,o.charCodeAt(c))};r(0,"RIFF"),i.setUint32(4,36+n.length*2,!0),r(8,"WAVE"),r(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,e,!0),i.setUint32(28,e*2,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),r(36,"data"),i.setUint32(40,n.length*2,!0);let a=44;for(let s=0;s<n.length;s++,a+=2){let o=Math.max(-1,Math.min(1,n[s]));i.setInt16(a,o<0?o*32768:o*32767,!0)}return new Blob([t],{type:"audio/wav"})}async function Ko(n,e={}){if(!(!n||Me.muted)){vr(),Me.status="speaking",qt();try{if(Me.engine==="kokoro"&&$o){let t=await $o.generate(n,{voice:Me.selectedVoice}),i=typeof t.toBlob=="function"?t.toBlob():Ov(t.audio,t.sampling_rate||24e3);await ug(i);return}if(e.server&&e.token&&e.config?.tts){let t=await fetch(e.server+"/api/voice/speak",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+e.token},body:JSON.stringify({text:n,voice:Me.selectedVoice})});if(t.ok){let i=await t.blob();await ug(i);return}}await Bv(n)}catch{Me.status="standby",qt()}}}function ug(n){return new Promise(e=>{let t=URL.createObjectURL(n),i=new Audio(t);xr=i;let r=()=>{URL.revokeObjectURL(t),xr===i&&(xr=null),Me.status="standby",qt(),e()};i.onended=r,i.onerror=r,i.play().catch(r)})}function Bv(n){return new Promise(e=>{if(typeof speechSynthesis>"u"||typeof SpeechSynthesisUtterance>"u"){Me.status="standby",qt(),e();return}let t=new SpeechSynthesisUtterance(n);t.lang="en-GB",t.rate=1.02,t.pitch=1;let i=Uv();i&&(t.voice=i);let r=()=>{Me.status="standby",qt(),e()};t.onend=r,t.onerror=r,speechSynthesis.speak(t)})}function gg(){return typeof window<"u"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}function Zo(n,e){vr(),Yo();let t=window.SpeechRecognition||window.webkitSpeechRecognition;if(!t)return e?.("Live microphone recognition is unavailable in this browser. Type your command below."),!1;let i=new t;i.lang="en-GB",i.interimResults=!0,i.maxAlternatives=1,Kr=i,Me.status="listening",Me.interim="",qt();let r="";i.onresult=a=>{let s="";for(let o=a.resultIndex;o<a.results.length;o++){let c=a.results[o][0].transcript;a.results[o].isFinal?r+=c:s+=c}Me.interim=(r+" "+s).trim(),qt()},i.onerror=a=>{Me.status="standby",Me.interim="",qt(),a.error!=="no-speech"&&a.error!=="aborted"&&e?.("Microphone error ("+a.error+"). Check browser permissions or type below.")},i.onend=()=>{let a=(r||Me.interim).trim();Kr=null,Me.interim="",Me.status="standby",qt(),a&&n(a)};try{return i.start(),!0}catch{return Me.status="standby",qt(),!1}}async function xg(n,e){let t=String(n||"").trim();if(!t)return null;let i=t.toLowerCase(),{flat:r,me:a,person:s,group:o,command:c,actions:l}=e;Me.history.push({role:"user",text:t,at:Date.now()}),Me.status="thinking",qt();let d="",h=null;if(/\b(dark mode|dark theme|lights off|night mode)\b/.test(i))l.setThemeMode("dark"),d="Switched Flatloop to dark mode.";else if(/\b(light mode|light theme|day mode)\b/.test(i))l.setThemeMode("light"),d="Switched Flatloop to light mode.";else if(/\b(bold text|bold font|make text bold|bold on|bold off|unbold)\b/.test(i)){let u=/\b(off|disable|normal|regular|unbold)\b/.test(i);l.setBoldText(!u),d=u?"Switched typography back to regular weight.":"Enabled bold text across Flatloop for readability."}else if(/\b(font size|text size|bigger text|larger text|larger font|smaller text|smaller font|extra large|compact text|reset font)\b/.test(i)){let u=/\b(extra large|xl|biggest|maximum)\b/.test(i)?"xl":/\b(larger|bigger|increase|large)\b/.test(i)?"lg":/\b(smaller|compact|decrease|small)\b/.test(i)?"sm":"md";l.setFontSize(u),d=`Updated text size to ${{sm:"Compact",md:"Default",lg:"Large",xl:"Extra Large"}[u]}.`}else if(/\b(theme|accent|colour|color)\b/.test(i)){let u=Xo.find(f=>i.includes(f.id)||i.includes(f.name.toLowerCase().split(" ")[0]));u?(l.setThemeAccent(u.hex),d=`Updated your accent palette to ${u.name}.`):(h={label:"Open Theme Studio",do:"theme",val:""},d="Opening the theme and accessibility studio.")}else if(/\b(to[- ]?do|task|remind me to)\b/.test(i)){let u=r.todos||[];if(/\b(delete|remove)\b/.test(i)){let f=t.replace(/^.*?(?:delete|remove)\s+(?:my\s+)?(?:to[- ]?do|task)\s*/i,"").trim().toLowerCase(),m=u.find(v=>f&&v.title.toLowerCase().includes(f))||u[0];m?(await c({op:"todo",action:"delete",todoId:m.id}),d=`Deleted to-do "${m.title}".`):d="No matching to-do item found to delete.",h={label:"Open To do",do:"tab",val:"To do"}}else if(/\b(edit|rename|change|update)\b/.test(i)&&/\bto\b/i.test(t)){let f=t.match(/(?:edit|rename|change|update)\s+(?:to[- ]?do|task)\s+(.+?)\s+to\s+(.+)/i),m=f?.[1]?.trim().toLowerCase()||"",v=f?.[2]?.trim()||"",g=u.find(p=>m&&p.title.toLowerCase().includes(m))||u[0];g&&v?(await c({op:"todo",action:"update",todoId:g.id,title:v}),d=`Updated to-do "${g.title}" to "${v}".`):d='Tell me which to-do to rename, for example: "Edit to-do council tax to submit exemption form".',h={label:"Open To do",do:"tab",val:"To do"}}else if(/\b(complete|done|finish|check off|tick)\b/.test(i)){let f=t.replace(/^.*?(?:complete|done|finish|check off|tick)\s+(?:my\s+)?(?:to[- ]?do|task)\s*/i,"").trim().toLowerCase(),m=u.find(v=>!v.done&&(!f||v.title.toLowerCase().includes(f)));m?(await c({op:"todo",action:"toggle",todoId:m.id,done:!0}),d=`Marked to-do "${m.title}" complete.`):d="All of your personal to-do items are already complete.",h={label:"Open To do",do:"tab",val:"To do"}}else if(/\b(add|create|new|remind me to)\b/.test(i)){let f=t.replace(/^(?:please\s+)?(?:add|create|new|remind me to)\s*(?:a\s+)?(?:to[- ]?do|task)?[:\s]*/i,"").trim().slice(0,120);f?(await c({op:"todo",action:"create",title:f,priority:/\burgent|asap|important\b/i.test(t)?"urgent":"normal",due:/\btomorrow\b/i.test(t)?Date.now()+864e5:Date.now()+36e5*6}),d=`Added "${f}" to your To-do list.`):d="What would you like me to add to your To-do list?",h={label:"Open To do",do:"tab",val:"To do"}}else{let f=u.filter(m=>!m.done);d=f.length?`You have ${f.length} active to-do item${f.length===1?"":"s"}: ${f.slice(0,4).map(m=>m.title).join(", ")}.`:'Your personal to-do list is empty. Say "Add to-do: upload council tax letter" to create one.',h={label:"Open To do",do:"tab",val:"To do"}}}else if(/\b(scan bill|scan invoice|all bills|bill totals|documents|upload document|submission)\b/.test(i)){let u=(r.threads||[]).filter(m=>m.kind==="bill"),f=u.reduce((m,v)=>m+(v.total||0),0);d=/\b(document|submission)\b/.test(i)?`You have ${(r.documents||[]).length} document${(r.documents||[]).length===1?"":"s"} stored in your submission vault.`:`You have ${u.length} active flat bill${u.length===1?"":"s"} totalling ${$e(f)}. Opening the Bill Scanner and Totals hub.`,h={label:/\b(document|submission)\b/.test(i)?"Open /documents":"Open Bill Scanner",do:"billScanner",val:/\b(document|submission)\b/.test(i)?"docs":"bills"}}else if(/^(tell|message|send to|post to)\s+(the\s+)?(flat|group|house|chat)[:,\s]+(.+)/i.test(t)){let f=t.match(/^(?:tell|message|send to|post to)\s+(?:the\s+)?(?:flat|group|house|chat)[:,\s]+(.+)/i)?.[1]?.trim(),m=o();f&&m?(await c({op:"message",id:m.id,text:f}),d=`Sent to ${r.name} group chat: "${f}".`,h={label:"Open flat chat",do:"open",val:m.id}):d="I could not find an active flat group chat."}else if(/\b(chore|chores|bins|clean|cleaning|hoover|vacuum|dishes|rota)\b/.test(i)){let u=r.chores||[];if(/\b(add|create|new|assign)\b/.test(i)){let f=/\bdaily\b/.test(i)?"daily":/\bmonthly\b/.test(i)?"monthly":"weekly",m=t.replace(/^(add|create|new|assign)\s+(a\s+)?(daily|weekly|monthly)?\s*(chore)?\s*(to|for)?\s*/i,"").trim().slice(0,68)||"Shared house chore",v=r.people.find(p=>i.includes(p.name.split(" ")[0].toLowerCase()));await c({op:"chore",action:"create",title:m,zone:"Shared",frequency:f,assignee:v?.id||a,postToChat:!0});let g=v?v.name.split(" ")[0]:"you";d=`Added ${f} chore "${m}", assigned to ${g}, and posted it to the flat chat.`,h={label:"Open Chores Rota",do:"chores",val:""}}else if(/\b(done|complete|finished|tick)\b/.test(i)){let f=u.find(m=>m.assignee===a)||u[0];f?(await c({op:"chore",action:"complete",choreId:f.id,postToChat:!0}),d=`Nice work! Marked "${f.title}" complete and rotated it to the next flatmate.`):d="There are no active chores to complete right now.",h={label:"Open Chores Rota",do:"chores",val:""}}else if(/\b(balance|rebalance|fair)\b/.test(i))await c({op:"chore",action:"rebalance"}),d="Rebalanced all chores fairly across every flatmate.",h={label:"Open Chores Rota",do:"chores",val:""};else{let f=u.slice(0,4).map(m=>`${m.title} (${m.frequency}) is with ${s(m.assignee).name.split(" ")[0]}`).join(". ");d=u.length?`Here is the current chore rota: ${f}.`:'No chores are set up yet. Say "Add weekly chore take out bins" to start.',h={label:"Open Chores Rota",do:"chores",val:""}}}else if(/\b(council|tax|exemption|move[- ]?in|documents?|registry)\b/.test(i)){let u=r.councilTax;if(!u)d="Council tax exemption is not set up yet. Opening the Council Tax Auto-Filer now.";else{let f=cn.filter(m=>m.critical&&!u.docs?.[m.id]).map(m=>m.label);d=f.length>0?`Your ${u.councilName} student exemption is currently ${u.status.replace(/_/g," ")}. You are missing ${f.length} required item${f.length===1?"":"s"}: ${f.join(", ")}.`:`All required documents for ${u.councilName} are checked off. Status is ${u.status.replace(/_/g," ")}. You are ready to file your 100% Class N student exemption.`}h={label:"Open Council Tax Filer",do:"councilTax",val:""}}else if(/\b(lockout|locked out|lost key|lost my key|keycard|fire|emergency|999|no hot water|no heating)\b/.test(i)){let u=r.emergencyDesk;/\b(fire|smoke|gas leak|999)\b/.test(i)?d="If there is immediate danger, evacuate safely and dial 999 now. Opening the Emergency Dispatch screen with one-tap 999 and on-site management calling.":/\b(lockout|locked out|lost key|keycard)\b/.test(i)?d=`Opening Lockout Rescue for ${u?.name||r.providerName||"your property manager"}. ${u?.lockoutCost||"Under UK Tenant Fees Act rules, only evidenced replacement costs may be charged."}`:d="Opening Priority 1 Urgent Maintenance Triage so you can log and dispatch this issue in one tap.",h={label:"Open Emergency & Triage",do:"emergency",val:""}}else if(/\b(calendar|inspection|fix date|timetable|outlook|exam|lecture)\b/.test(i)){let u=(r.calendar||[]).find(f=>f.start>=Date.now());d=u?`Your next scheduled event is ${u.title} on ${new Date(u.start).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}.`:"No inspections or calendar events are scheduled yet. You can import your Outlook or university .ics timetable in Calendar.",h={label:"Open Calendar",do:"calendar",val:""}}else if(/\b(key pass|access card|qr code|find my key|biometric)\b/.test(i))d="Opening your biometric Digital Access Pass and Find-My-Key proximity guard.",h={label:"Open Key Guard",do:"accessPass",val:""};else if(/\b(contract|tenancy|clause|red flag|explain|summarise|summarize|agreement)\b/.test(i)){let u=r.contracts?.[0];if(u){let f=u.clauses.filter(m=>m.risk==="flag");d=`Plain-English summary for "${u.title}": ${u.summaryPlain||u.summary8yo}`+(f.length?` Top red flag: ${f[0].plainEnglish||f[0].simple8yo}`:"")}else d="No tenancy contract is imported yet. Open Contract Review to paste or upload your agreement.";h={label:"Open Contract Review",do:"contracts",val:""}}else if(/\b(deposit|refund|deduction|dps|tds|mydeposits)\b/.test(i)){let u=r.deposit;u?d=`Your ${$e(u.amount)} deposit is tracked with ${u.scheme}, reference ${u.certificateId||"not yet entered"}. Status is ${u.status.replace(/_/g," ")}. ${u.prescribedInfoReceived?"Prescribed information is confirmed.":"Watch out: prescribed information is not marked received yet."}`:d="Your deposit tracker is not set up yet. Opening Deposit Shield so we can monitor the 30-day UK law deadline.",h={label:"Open Deposit Shield",do:"deposit",val:""}}else if(/\b(rent|landlord payment)\b/.test(i)){let u=r.rent;if(/\b(paid|mark paid|sent)\b/.test(i)&&u)await c({op:"rent",action:"markPaid",note:"Logged by voice assistant"}),d=`Logged your ${$e(u.amount)} rent payment and scheduled the next reminder.`;else if(u){let f=Math.max(0,Math.ceil((u.nextDue-Date.now())/864e5));d=`Your ${u.frequency} rent of ${$e(u.amount)} is due in ${f} day${f===1?"":"s"} (day ${u.dueDay}).`}else d="No rent reminder is configured yet. Opening Rent Reminders now.";h={label:"Open Rent Reminders",do:"rent",val:""}}else if(/\b(split|bill|electricity|gas|water|broadband|wifi|£\d+)\b/.test(i)&&/\b(split|create|new|add|bill)\b/.test(i)){let u=ns(t);u.amount&&r.people.length>=2?(l.openPrefilledCase("bill",u),d=`Prepared a \xA3${u.amount} bill split for "${u.title}". Review the weights and tap Create split.`):(l.openPrefilledCase("bill",u),d="Opening the bill splitter for you now.")}else if(/\b(repair|leak|broken|damp|mould|mold|heating|boiler|tap|window)\b/.test(i)){let u=ns(t);l.openPrefilledCase("repair",u),d=`Prepared a repair case for "${u.title}". Add a photo and confirm to save it with a SHA-256 timestamp.`}else{let u=r.threads.filter(p=>p.kind==="repair"&&p.state!=="confirmed").length,f=r.threads.flatMap(p=>p.shares||[]).filter(p=>p.id===a&&p.state==="owed").reduce((p,y)=>p+y.amount,0),m=(r.chores||[]).filter(p=>p.assignee===a),v=r.councilTax?cn.filter(p=>p.critical&&!r.councilTax.docs?.[p.id]).length:0,g=Gr(r,a).length+ts(r,a).length;d=`Housing briefing for ${r.name}: ${u} open repair${u===1?"":"s"}, ${$e(f)} owed in shared bills, ${m.length} chore${m.length===1?"":"s"} currently assigned to you${m[0]?` (${m[0].title})`:""}, and ${v} missing council tax document${v===1?"":"s"}. You have ${g} upcoming reminder${g===1?"":"s"}.`,h={label:"View To do",do:"alerts",val:""}}return Me.history.push({role:"assistant",text:d,cta:h,at:Date.now()}),Me.history.length>24&&(Me.history=Me.history.slice(-24)),Me.status="standby",qt(),await Ko(d,e),{reply:d,cta:h}}function zv(n){return n?Math.ceil((n-Date.now())/864e5):null}function ef(n,e){if(!n||!e)return null;let t=Date.parse(n),i=Date.parse(e);return!Number.isFinite(t)||!Number.isFinite(i)?null:Math.round((i-t)/864e5)}function Hv(n){let e=String(n||"FLATLOOP-PASS"),t=21,i=2166136261;for(let o=0;o<e.length;o++)i^=e.charCodeAt(o),i=Math.imul(i,16777619);let r=[],a=(o,c)=>{for(let l=0;l<7;l++)for(let d=0;d<7;d++){let h=d===0||l===0||d===6||l===6,u=d>=2&&d<=4&&l>=2&&l<=4;(h||u)&&r.push(`<rect x="${o+d}" y="${c+l}" width="1" height="1" />`)}};a(0,0),a(t-7,0),a(0,t-7);let s=i>>>0;for(let o=0;o<t;o++)for(let c=0;c<t;c++)c<8&&o<8||c>=t-8&&o<8||c<8&&o>=t-8||(s=Math.imul(s,1664525)+1013904223>>>0,s>>>24&1&&r.push(`<rect x="${c}" y="${o}" width="1" height="1" />`));return`<svg viewBox="-1 -1 ${t+2} ${t+2}" width="164" height="164" role="img" aria-label="Digital residence access QR code" fill="#0f172a"><rect x="-1" y="-1" width="${t+2}" height="${t+2}" fill="#ffffff" rx="1.5"/>${r.join("")}</svg>`}function yr(){let{mode:n,accent:e,fontSize:t,boldText:i}=Kt(),r=matchMedia("(prefers-color-scheme: dark)").matches,a=jh(n);return'<p class="muted">Select Light, Dark, or System appearance, pick any accent colour, and adjust text size and weight for accessibility. You can also change these by voice.</p><div class="seg" role="group" aria-label="Appearance mode">'+[["system","Monitor","System ("+(r?"Dark":"Light")+")"],["light","Sun","Light"],["dark","Moon","Dark"]].map(([s,o,c])=>'<button type="button" class="'+(n===s?"on":"")+'" data-do="setMode" data-val="'+s+'">'+q(o,16)+"<span>"+c+"</span></button>").join("")+'</div><h3>Text size & bold readability</h3><div class="seg" role="group" aria-label="Text size">'+qo.map(s=>'<button type="button" class="'+(t===s.id?"on":"")+'" data-do="setFontSize" data-val="'+s.id+'">'+M(s.label)+"</button>").join("")+'</div><div class="pair" style="margin-bottom:14px"><button type="button" class="'+(i?"primary":"outline")+' wide" data-do="toggleBoldText">'+q("SlidersHorizontal",16)+" Bold text: "+(i?"ON":"OFF")+'</button></div><h3>Accent colour picker</h3><div class="colorPickerRow"><input type="color" id="accentPicker" value="'+M(e)+'" aria-label="Choose custom accent colour" /><span class="flex"><b>Custom studio accent</b><small>Active: '+M(e.toUpperCase())+" \u2022 "+(a==="dark"?"Dark":"Light")+' mode</small></span></div><h3>Studio palettes</h3><div class="swatchGrid">'+Xo.map(s=>'<button type="button" class="swatch '+(e.toLowerCase()===s.hex.toLowerCase()?"on":"")+'" data-do="setAccent" data-val="'+s.hex+'"><span class="swatchDot" style="background:'+s.hex+'"></span><span>'+M(s.name)+"</span></button>").join("")+"</div>"}function Hi(n={}){let e=["listening","speaking","thinking"].includes(Me.status),t=gg(),i=Me.engine==="kokoro"&&Me.kokoroReady?"KOKORO-82M NEURAL (LOCAL)":n.tts?"SELF-HOSTED NEURAL TTS":"HUMAN VOICE READY",r={standby:"Ready \u2014 tap the orb or enter a command",listening:Me.interim?"\u201C"+Me.interim+"\u201D":"Listening\u2026 speak naturally",thinking:"Processing your request\u2026",speaking:"Speaking response\u2026 tap orb to pause",loading:Me.kokoroProgress||"Loading Kokoro-82M neural voice\u2026"}[Me.status];return'<div class="voiceStage '+(e?"active":"")+'"><span class="hudBadge"><span class="hudDot"></span>'+M(i)+'</span><button type="button" class="arcReactor '+Me.status+'" data-do="voiceToggle" aria-label="'+(Me.status==="listening"?"Stop listening":"Start active voice conversation")+'">'+q(Me.status==="listening"?"MicOff":Me.status==="speaking"?"AudioLines":"Mic",36)+'</button><div class="voiceBars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><p style="text-align:center;font-weight:700;color:#f1f5f9;font-size:13.5px">'+M(r)+'</p><div class="pair" style="width:100%"><button type="button" class="chipBtn subtle" data-do="voiceHandsFree">'+q("Repeat",14)+" Hands-free: "+(Me.handsFree?"ON":"OFF")+'</button><button type="button" class="chipBtn subtle" data-do="voiceMute">'+q(Me.muted?"VolumeX":"Volume2",14)+(Me.muted?" Muted":" Audio ON")+'</button></div></div><form id="voicePromptForm" style="margin-bottom:12px"><div class="finder" style="padding:4px 6px 4px 14px">'+q("AudioLines",17)+'<input name="utterance" placeholder="'+(t?"Type or speak a command\u2026":"Enter a command for voice response\u2026")+'" maxlength="280" required /><button type="submit" class="chipBtn" aria-label="Run voice command">Send</button></div></form>'+(Me.history.length?'<div class="voiceLog">'+Me.history.slice(-6).map(a=>'<div class="voiceTurn '+a.role+'"><b>'+(a.role==="user"?"You":"Flatloop Voice")+"</b><p>"+M(a.text)+"</p>"+(a.cta?'<div style="margin-top:8px"><button type="button" class="chipBtn" data-do="'+M(a.cta.do)+'" data-val="'+M(a.cta.val||"")+'">'+M(a.cta.label)+"</button></div>":"")+"</div>").join("")+"</div>":"")+'<div class="voiceChips">'+["Give me my residence briefing","Summarise my tenancy contract and red flags","I am locked out of my flat","What documents are missing for council tax?","When is my next inspection or rent due?","Who is on chores this week?","Switch to dark mode"].map(a=>'<button type="button" data-do="voiceQuick" data-val="'+M(a)+'">'+M(a)+"</button>").join("")+'</div><div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("Cpu",16)+' Open-Source Neural Voice (Kokoro-82M)</span><span class="pill">Apache 2.0</span></div><small>'+M(Me.kokoroProgress||"Load Kokoro-82M neural speech locally on this device (~86 MB cached via WebGPU/WASM) or continue with instant system human voice.")+'</small><label>Voice profile<select id="voiceProfileSelect">'+hg.map(a=>'<option value="'+a.id+'" '+(Me.selectedVoice===a.id?"selected":"")+">"+M(a.label)+"</option>").join("")+'</select></label><button type="button" class="'+(Me.kokoroReady?"soft":"primary")+' wide" data-do="voiceLoadKokoro">'+q("Download",17)+(Me.kokoroReady?"Kokoro-82M Neural Voice Active":"Enable Kokoro-82M Neural Voice (Local)")+"</button></div>"}function tf(n){let e=n.emergencyDesk||fr[0];return'<div class="cardBlock flagCard"><div class="cardTop"><span class="cardTitle">'+q("Siren",17)+' Immediate Emergency Dispatch</span><span class="pill flag">24/7 Life Safety</span></div><small>For fire, smoke, gas leak, or immediate danger, evacuate first and dial UK emergency services directly, then alert on-site management.</small><div class="pair"><a class="dangerBtn" href="tel:999">'+q("PhoneOutgoing",16)+' Call 999 (Fire / Emergency)</a><a class="outline" href="tel:0800111999">'+q("Flame",16)+" Gas Leak 0800 111 999</a></div>"+(e.onsitePhone?'<a class="primary wide" href="tel:'+M(e.onsitePhone)+'">'+q("PhoneCall",16)+" Call On-Site Management ("+M(e.onsitePhone)+")</a>":'<div class="note">Add your property management emergency number below for 1-click calling.</div>')+'</div><div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("KeySquare",17)+' Locked Out or Lost Keys</span><span class="pill watch">Cost & Rights</span></div><small><b>Provider:</b> '+M(e.name)+"<br><b>Hours:</b> "+M(e.officeHours||"Check provider desk")+"<br><b>Expected Cost:</b> "+M(e.lockoutCost||"Evidenced replacement cost only under UK Tenant Fees Act 2019")+'</small><div class="note" style="margin:2px 0"><b>Your obligations:</b> '+M(e.lockoutObligations||"Keep keys secure and report lost cards immediately.")+'</div><div class="pair">'+(e.lockoutPhone?'<a class="primary" href="tel:'+M(e.lockoutPhone)+'">'+q("PhoneCall",16)+" 1-Click Call Lockout Desk</a>":'<button type="button" class="primary" data-do="contacts">Set Lockout Number</button>')+'<button type="button" class="soft" data-do="accessPass">'+q("QrCode",16)+' Open Key Pass / Find Key</button></div></div><h3>Priority 1 \u2022 Urgent / Essential Service Faults</h3><div class="triageGrid">'+rs.urgent.map(t=>'<button type="button" class="triageBtn urgent" data-do="quickComplaint" data-val="urgent|'+t.id+'">'+q(t.icon,18)+"<span>"+M(t.label)+"</span></button>").join("")+'</div><h3>Priority 2 \u2022 Standard Maintenance Issues</h3><div class="triageGrid">'+rs.standard.map(t=>'<button type="button" class="triageBtn" data-do="quickComplaint" data-val="standard|'+t.id+'">'+q(t.icon,18)+"<span>"+M(t.label)+"</span></button>").join("")+'</div><div class="divider"></div><h3>Configure Provider Emergency & Lockout Desk</h3><form id="emergencyForm"><label>Provider preset<select name="providerId" id="emergencyPreset">'+fr.map(t=>'<option value="'+t.id+'" '+(t.id===e.providerId?"selected":"")+">"+M(t.name)+"</option>").join("")+'</select></label><label>Management / Operator name<input name="name" value="'+M(e.name||"")+'" maxlength="80" required /></label><div class="pair"><label>On-site emergency phone<input type="tel" name="onsitePhone" value="'+M(e.onsitePhone||"")+'" placeholder="+44..." maxlength="24" /></label><label>Lockout / key rescue phone<input type="tel" name="lockoutPhone" value="'+M(e.lockoutPhone||"")+'" placeholder="+44..." maxlength="24" /></label></div><label>Lockout / key replacement cost note<input name="lockoutCost" value="'+M(e.lockoutCost||"")+'" maxlength="180" /></label><label>Tenant key obligations<textarea name="lockoutObligations" rows="2" maxlength="400">'+M(e.lockoutObligations||"")+'</textarea></label><button type="submit" class="primary wide">Save emergency & lockout numbers</button></form>'}function Zr(n,e,t={}){let i=n.evidenceMedia||[],r=!!t.active;return'<p class="muted">Capture timestamped photos or live video clips with SHA-256 integrity hashes for your own studio/flat (landlord repair evidence) or shared kitchen, bathroom, and communal areas (shareable directly to your flat chat).</p><div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("Video",17)+' Live Scene & Photo Capture</span><span class="pill">'+(r?"Recording "+(t.sec||0)+"s":"SHA-256 Stamped")+'</span></div><div class="videoStage" id="liveVideoBox" '+(r?"":"hidden")+'><video id="liveVideoPreview" autoplay playsinline muted></video></div><div class="pair">'+(r?'<button type="button" class="dangerBtn" data-do="stopVideoRec">'+q("SquareStop",16)+" Stop & Hash Clip</button>":'<button type="button" class="primary" data-do="startVideoRec">'+q("Video",16)+" Start Live Video</button>")+'<button type="button" class="soft" data-do="pickSceneMedia">'+q("Camera",16)+' Capture Photo / Video</button></div><form id="evidenceForm"><label>Evidence title<input name="title" placeholder="e.g. Bathroom ceiling drip or shared kitchen check" maxlength="72" required /></label><div class="pair"><label>Space type<select name="scope"><option value="private_flat">Own Flat / Studio (Landlord Evidence)</option><option value="shared_space">Shared Bathroom / Kitchen / Communal</option></select></label><label>Area / room<input name="room" value="Bathroom / Kitchen" maxlength="48" /></label></div><label>Details & observations<textarea name="notes" rows="2" placeholder="Describe water flow, fault, or shared area condition\u2026" maxlength="300"></textarea></label><input type="hidden" name="mediaType" value="'+M(t.lastType||"video")+'" /><input type="hidden" name="durationSec" value="'+String(t.lastSec||0)+'" /><input type="hidden" name="sha256" value="'+M(t.lastHash||"")+'" />'+(t.lastHash?'<div class="note">Captured clip verified \u2022 SHA-256: <code>'+M(t.lastHash.slice(0,20))+"\u2026</code></div>":"")+'<label class="toggle"><input type="checkbox" name="postToChat" checked /><span>Share summary & integrity hash to flat group chat</span></label><button type="submit" class="primary wide">Save timestamped scene evidence</button></form></div>'+(i.length?"<h3>Logged photo & video evidence ("+i.length+")</h3>"+i.slice(0,10).map(a=>'<div class="splitline"><span class="flex"><b>'+M(a.title)+"</b><small>"+M((a.mediaType==="video"?"Video"+(a.durationSec?" "+a.durationSec+"s":""):"Photo")+" \u2022 "+(a.scope==="shared_space"?"Shared Space":"Private Flat")+" \u2022 "+a.room+" \u2022 "+e(a.at))+'</small></span><span class="pill">'+M((a.sha256||"").slice(0,8))+"</span></div>").join(""):'<p class="muted">No scene recordings saved yet.</p>')}function gs(n,e){let t=[...n.calendar||[]].sort((i,r)=>i.start-r.start);return'<div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("Calendar",17)+' Residence & University Calendar</span><span class="pill">Outlook / Apple / Google</span></div><small>Track flat inspections (24h notice), contractor fix visits (7-day planned notice), rent dates, and council tax renewals alongside your university timetable.</small><div class="pair"><button type="button" class="primary" data-do="importIcs">'+q("Upload",16)+' Import Uni / Outlook (.ics)</button><button type="button" class="soft" data-do="exportIcs">'+q("Download",16)+" Sync to Calendar (.ics)</button></div></div>"+(t.length?"<h3>Upcoming schedule ("+t.length+")</h3>"+t.slice(0,16).map(i=>'<div class="choreRow"><span class="miniicon '+(i.category==="repair"?"repair":i.category==="uni"?"council":"bill")+'">'+q(i.category==="uni"?"GraduationCap":i.category==="repair"?"Wrench":"CalendarDays",17)+'</span><span class="flex"><b>'+M(i.title)+"</b><small>"+M(i.category.toUpperCase()+" \u2022 "+e(i.start)+(i.location?" \u2022 "+i.location:""))+'</small></span><button type="button" class="ib" data-do="deleteCalEvent" data-val="'+i.id+'" aria-label="Remove event">'+q("Trash2",16)+"</button></div>").join(""):'<p class="muted">No inspections or university events scheduled yet.</p>')+'<div class="divider"></div><h3>Schedule inspection, contractor visit, or deadline</h3><form id="calendarForm"><label>Event title<input name="title" placeholder="e.g. Boiler engineer visit or room inspection" maxlength="80" required /></label><div class="pair"><label>Category<select name="category"><option value="inspection">Property Inspection (24h Notice)</option><option value="repair">Contractor Fix Date</option><option value="council">Council Tax Renewal</option><option value="rent">Rent Instalment</option><option value="uni">University Lecture / Exam</option></select></label><label>Date & time<input type="datetime-local" name="start" required /></label></div><label>Location / cluster<input name="location" value="'+M([n.flatUnit,n.building].filter(Boolean).join(", "))+'" maxlength="80" /></label><label>Notes<input name="notes" placeholder="e.g. Must not clash with morning exam" maxlength="200" /></label><label class="toggle"><input type="checkbox" name="postToChat" checked /><span>Notify flat group chat of this date</span></label><button type="submit" class="primary wide">Add to calendar</button></form>'}function Jr(n,e=!1,t=()=>""){let i=n.accessPass||{cardLabel:(n.flatUnit||"Room")+" Access Pass",cardUid:"",qrPayload:"FLATLOOP-ACCESS:"+(n.postcode||"RESIDENCE"),intercomPin:"",biometricRequired:!0,bleTagName:"Room Key Tag",proximityAlertMeters:4,spareKeyHolder:"On-Site Reception"},r=i.biometricRequired&&!e;return'<div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("QrCode",17)+" "+M(i.cardLabel)+'</span><span class="pill '+(r?"watch":"safe")+'">'+(r?"Biometric Locked":"Unlocked")+"</span></div>"+(r?'<div class="note">Protected by Face ID / Touch ID / device biometrics so nobody who picks up your phone can view your residence QR pass or intercom PIN.</div><button type="button" class="primary wide" data-do="unlockAccessPass">'+q("Fingerprint",18)+" Unlock with Biometrics / Face ID</button>":'<div class="qrCard">'+Hv(i.qrPayload||i.cardUid||n.id)+"<b>"+M([n.building,n.flatUnit].filter(Boolean).join(" \u2022 ")||n.name)+'</b><small style="color:#475569">Pass Ref: '+M(i.cardUid||"Not linked")+(i.intercomPin?" \u2022 Intercom PIN: "+M(i.intercomPin):"")+"</small></div>")+'</div><div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("Bluetooth",17)+' Find My Key & 3\u20135m Proximity Guard</span><span class="pill">'+(i.proximityAlertMeters||4)+'m Alert Range</span></div><small>Prevent \xA350\u2013\xA380 lockout callout fees: pair a Bluetooth key tag (Apple Find My / BLE tracker) to trigger a separation alert if you step 3\u20135 metres away without your keys, or ring your key alert below.</small><div class="pair"><button type="button" class="primary" data-do="pingKeyGuard">'+q("Volume2",16)+' Play Key Alert Beep</button><button type="button" class="soft" data-do="emergency">'+q("PhoneCall",16)+" 1-Click Lockout Desk</button></div>"+(i.lastKeyPing?"<small>Last key check ping: "+M(t(i.lastKeyPing))+"</small>":"")+(i.spareKeyHolder?"<small><b>Spare key / reception backup:</b> "+M(i.spareKeyHolder)+"</small>":"")+'</div><div class="note"><b>Hardware security note:</b> Standard iOS and Android security blocks third-party apps from directly cloning encrypted physical MIFARE/HID RFID hotel keycards. Flatloop stores operator-issued QR/digital passes behind biometric lock and runs 3\u20135m Bluetooth Find-My-Key alerts. Buildings using Apple Wallet / SALTO KS / Paxton mobile credentials can connect directly via operator provisioning.</div><form id="accessPassForm"><label>Access pass label<input name="cardLabel" value="'+M(i.cardLabel||"")+'" maxlength="60" required /></label><div class="pair"><label>Card / Fob ID reference<input name="cardUid" value="'+M(i.cardUid||"")+'" placeholder="e.g. BH124-F1C1" maxlength="48" /></label><label>Building intercom PIN<input name="intercomPin" value="'+M(i.intercomPin||"")+'" placeholder="Optional" maxlength="24" /></label></div><label>QR / mobile pass payload<input name="qrPayload" value="'+M(i.qrPayload||"")+'" maxlength="180" /></label><div class="pair"><label>Bluetooth key tag name<input name="bleTagName" value="'+M(i.bleTagName||"")+'" placeholder="e.g. Studio Key Tag" maxlength="48" /></label><label>Separation alert (metres)<input type="number" name="proximityAlertMeters" min="1" max="10" value="'+(i.proximityAlertMeters||4)+'" /></label></div><label>Spare key / reception backup<input name="spareKeyHolder" value="'+M(i.spareKeyHolder||"")+'" maxlength="80" /></label><label class="toggle"><input type="checkbox" name="biometricRequired" '+(i.biometricRequired!==!1?"checked":"")+' /><span>Require Face ID / Biometrics before displaying QR pass & PIN</span></label><button type="submit" class="primary wide">Save access pass & key guard</button></form>'}function Jo(n){let e=n.councilTax||{councilId:"newcastle",councilName:"Newcastle City Council",university:"",courseEnd:"",renewalDate:"",courseStatus:"active_student",studentRef:"",moveInDate:n.tenancyStart||"",previousCouncil:"",previousCloseoutDone:!1,submissionRef:"",status:"not_started",docs:{}},t=as(e.councilId),i=cn.filter(c=>e.docs?.[c.id]).length,r=cn.filter(c=>c.critical&&!e.docs?.[c.id]),a=Math.round(i/cn.length*100),s=gm(n,e),o=e.courseStatus&&e.courseStatus!=="active_student";return'<div class="cardBlock '+(o?"flagCard":"")+'"><div class="cardTop"><span class="cardTitle">'+M(t.name)+'</span><span class="stageTag council">'+M(e.status.replace(/_/g," "))+"</span></div><small>"+M(t.exemptionClass)+" \u2022 "+i+"/"+cn.length+" move-in records ready"+(e.renewalDate?" \u2022 Renewal "+M(e.renewalDate):"")+'</small><div class="progressBar"><span style="width:'+a+'%"></span></div>'+(o?'<div class="warning" style="margin:4px 0 0">'+q("TriangleAlert",17)+"<span>Status change detected ("+M(e.courseStatus.replace(/_/g," "))+"). Notify "+M(t.name)+" and close out or transfer your exemption to avoid unexpected Council Tax bills.</span></div>":r.length?'<div class="warning" style="margin:4px 0 0">'+q("ShieldAlert",17)+"<span>Missing "+r.length+" required document"+(r.length===1?"":"s")+": "+M(r.map(c=>c.label).join(", "))+".</span></div>":'<div class="note" style="margin:4px 0 0">All mandatory move-in & council exemption documents are ready for filing.</div>')+'</div><h3>Move-in & tenancy document checklist</h3><div style="display:flex;flex-direction:column;gap:7px;margin-bottom:14px">'+cn.map(c=>{let l=!!e.docs?.[c.id];return'<button type="button" class="checkItem '+(l?"done":"")+'" data-do="councilToggleDoc" data-val="'+c.id+'">'+q(l?"CheckSquare":"Square",18)+'<span class="flex"><b>'+M(c.label)+(c.critical?" *":"")+"</b><small>"+M(c.why)+"</small></span></button>"}).join("")+'</div><form id="councilForm"><label>Registered UK Local Council<select name="councilId">'+hr.map(c=>'<option value="'+c.id+'" '+(c.id===e.councilId?"selected":"")+">"+M(c.name+" ("+c.region+")")+"</option>").join("")+'</select></label><div class="pair"><label>Filing stage<select name="status">'+[["not_started","Not started"],["gathering_docs","Gathering documents"],["ready_to_file","Ready to submit"],["submitted","Submitted to council"],["exempt_confirmed","100% Exemption Confirmed"]].map(([c,l])=>'<option value="'+c+'" '+(c===e.status?"selected":"")+">"+l+"</option>").join("")+'</select></label><label>Student lifecycle status<select name="courseStatus">'+[["active_student","Active Full-Time Student"],["graduating_soon","Finishing Study / Graduating"],["moving_property","Moving to New Property"],["changing_uni","Transferring University"]].map(([c,l])=>'<option value="'+c+'" '+(c===(e.courseStatus||"active_student")?"selected":"")+">"+l+"</option>").join("")+'</select></label></div><label>University / Institution<input name="university" value="'+M(e.university||"")+'" placeholder="e.g. Newcastle University" maxlength="80" /></label><div class="pair"><label>Student exemption ref number<input name="studentRef" value="'+M(e.studentRef||"")+'" placeholder="e.g. NCL-EXEMPT-2026-8841" maxlength="60" /></label><label>Council submission ref<input name="submissionRef" value="'+M(e.submissionRef||"")+'" placeholder="After submission" maxlength="60" /></label></div><div class="pair"><label>Move-in date<input type="date" name="moveInDate" value="'+M(e.moveInDate||"")+'" /></label><label>Annual renewal reminder<input type="date" name="renewalDate" value="'+M(e.renewalDate||"")+'" /></label></div><label>Course end / graduation date<input type="date" name="courseEnd" value="'+M(e.courseEnd||"")+'" /></label><label>Previous address council (move-out close-out)<input name="previousCouncil" value="'+M(e.previousCouncil||"")+'" placeholder="Previous local authority" maxlength="80" /></label><label class="toggle"><input type="checkbox" name="previousCloseoutDone" '+(e.previousCloseoutDone?"checked":"")+' /><span>Previous council notified of move-out date</span></label><label class="toggle"><input type="checkbox" name="postToChat" /><span>Post council tax status update to flat group chat</span></label><button type="submit" class="primary wide">Save council tax & renewal alerts</button></form><div class="divider"></div><h3>Automated exemption filing packet</h3><label>Ready for council portal or landlord submission<textarea readonly rows="10" name="councilPacket">'+M(s)+'</textarea></label><div class="pair"><button type="button" class="primary" data-do="copy" data-val="councilPacket">'+q("Copy",16)+' Copy filing packet</button><button type="button" class="soft" data-do="web" data-val="'+M(t.portal)+'">'+q("ExternalLink",16)+" Open council portal</button></div>"}function nf(n){let e=n.deposit||{amount:0,scheme:"MyDeposits",certificateId:"",paidDate:"",protectedDate:"",prescribedInfoReceived:!1,tenancyEnd:n.tenancyEnd||"",checkinInventoryDone:!1,checkoutInventoryDone:!1,proposedDeduction:0,deductionReason:"",status:"pending_protection"},t=ef(e.paidDate,e.protectedDate),i=e.scheme==="Unprotected"||t!==null&&t>30||e.paidDate&&!e.protectedDate&&ef(e.paidDate,new Date().toISOString().slice(0,10))>30,r=e.tenancyEnd?ef(new Date().toISOString().slice(0,10),e.tenancyEnd):null,a=is.find(o=>o.id===e.scheme)||is[0],s=xm(n,e);return'<div class="cardBlock '+(i||e.proposedDeduction?"flagCard":"")+'"><div class="cardTop"><span class="billTotal">'+$e(e.amount||0)+'</span><span class="stageTag deposit">'+M(e.status.replace(/_/g," "))+"</span></div><small>"+M(a.name)+(e.certificateId?" \u2022 Ref "+M(e.certificateId):" \u2022 Certificate ID pending")+(r!==null?" \u2022 Tenancy ends in "+Math.max(0,r)+" days":"")+"</small>"+(i?'<div class="warning" style="margin:2px 0 0">'+q("TriangleAlert",17)+"<span>UK 30-Day Statutory Warning: Under the Housing Act 2004, deposits must be protected and Prescribed Information served within 30 days of payment.</span></div>":'<div class="note" style="margin:2px 0 0">'+(t!==null?"Protected in "+t+" days (within UK 30-day statutory limit). ":"")+(e.prescribedInfoReceived?"Prescribed Information confirmed.":"Confirm receipt of the statutory Prescribed Information leaflet.")+"</div>")+'</div><form id="depositForm"><div class="pair"><label>Deposit amount (\xA3)<input name="amount" inputmode="decimal" value="'+(e.amount?(e.amount/100).toFixed(2):"")+'" placeholder="e.g. 500.00" required /></label><label>Protection scheme<select name="scheme">'+is.map(o=>'<option value="'+o.id+'" '+(o.id===e.scheme?"selected":"")+">"+M(o.name)+"</option>").join("")+'</select></label></div><div class="pair"><label>Certificate / Deposit ID<input name="certificateId" value="'+M(e.certificateId||"")+'" placeholder="e.g. MYDEP-2026-BH124" maxlength="64" /></label><label>Refund stage<select name="status">'+[["pending_protection","Pending 30-day protection"],["protected","Protected & monitored"],["checkout_prep","Check-out inventory prep"],["refund_requested","Refund requested (10-day clock)"],["deduction_proposed","Deduction proposed"],["dispute_escalated","Escalated to Scheme ADR"],["refunded","Full refund received"]].map(([o,c])=>'<option value="'+o+'" '+(o===e.status?"selected":"")+">"+c+"</option>").join("")+'</select></label></div><div class="pair"><label>Date paid<input type="date" name="paidDate" value="'+M(e.paidDate||"")+'" /></label><label>Date protected<input type="date" name="protectedDate" value="'+M(e.protectedDate||"")+'" /></label></div><label>Tenancy end date<input type="date" name="tenancyEnd" value="'+M(e.tenancyEnd||"")+'" /></label><label class="toggle"><input type="checkbox" name="prescribedInfoReceived" '+(e.prescribedInfoReceived?"checked":"")+' /><span>Statutory Prescribed Information received</span></label><label class="toggle"><input type="checkbox" name="checkinInventoryDone" '+(e.checkinInventoryDone?"checked":"")+' /><span>Check-in inventory & timestamped photos saved</span></label><label class="toggle"><input type="checkbox" name="checkoutInventoryDone" '+(e.checkoutInventoryDone?"checked":"")+' /><span>Check-out inventory & final readings completed</span></label><div class="pair"><label>Proposed deduction (\xA3, if any)<input name="proposedDeduction" inputmode="decimal" value="'+(e.proposedDeduction?(e.proposedDeduction/100).toFixed(2):"")+'" placeholder="0.00" /></label><label>Deduction reason<input name="deductionReason" value="'+M(e.deductionReason||"")+'" placeholder="e.g. Cleaning mark" maxlength="200" /></label></div><button type="submit" class="primary wide">Save deposit shield</button></form><div class="divider"></div><h3>Automated refund request / deduction challenge</h3><label>Formal UK deposit return letter<textarea readonly rows="8" name="depositLetter">'+M(s)+'</textarea></label><div class="pair"><button type="button" class="primary" data-do="copy" data-val="depositLetter">'+q("Copy",16)+' Copy letter</button><button type="button" class="soft" data-do="web" data-val="'+M(a.url)+'">'+q("ExternalLink",16)+" Open "+M(e.scheme)+'</button></div><button type="button" class="outline wide" style="margin-top:8px" data-do="exportDossier">'+q("FileDown",16)+' Export Printable / ADR PDF Evidence Dossier</button><button type="button" class="outline wide" data-do="depositEscalate">'+q("ShieldCheck",17)+" Open evidence-sealed deposit dispute</button>"}function br(n,e=-1){let t=n.contracts?.[0];return'<p class="muted">Import any UK tenancy agreement (paste text, upload PDF/TXT, or load a provider template). Flatloop extracts billing structure (All-Inclusive vs Separate + Water), clear Do\u2019s & Don\u2019ts, Landlord vs Tenant accountability, and UK Tenant Fees Act red flags.</p><div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("Upload",16)+' Import Tenancy Agreement</span><span class="pill">On-Device Analysis</span></div><form id="contractForm"><label>Provider contract template<select name="providerPreset" id="providerPreset"><option value="">Select a UK provider template\u2026</option>'+Oi.map(i=>'<option value="'+i.id+'">'+M(i.name)+"</option>").join("")+'</select></label><div class="pair"><button type="button" class="soft" data-do="loadProviderContract">'+q("Building2",16)+' Load template</button><button type="button" class="outline" data-do="pickContractFile">'+q("FileSearch",16)+' Import PDF / TXT</button></div><label>Contract title<input name="title" placeholder="e.g. Burgess House Studio AST 2026\u201327" maxlength="80" /></label><label>Paste full tenancy agreement text<textarea name="rawText" rows="5" placeholder="Paste contract text from Concurrent, StudentFM, Unite, or your letting agent\u2026" required></textarea></label><button type="submit" class="primary wide">'+q("FileCheck2",17)+" Analyse Contract & Highlight Red Flags</button></form></div>"+(t?'<div class="cardBlock '+(t.flagCount>0?"flagCard":"")+(e===0?" readingHighlight":"")+'" id="clause-read-0"><div class="cardTop"><span class="cardTitle">'+M(t.title)+'</span><span class="stageTag '+(t.flagCount>0?"flag":"safe")+'">Score '+t.score+'/100</span></div><div style="display:flex;flex-wrap:wrap;gap:6px"><span class="pill '+(t.extracted?.billsIncluded?"safe":"watch")+'">'+(t.extracted?.billsIncluded?"All-Inclusive Utilities":"Separate Utility & Water Bills")+"</span>"+(t.extracted?.depositScheme?'<span class="pill">'+M(t.extracted.depositScheme)+"</span>":"")+(t.extracted?.postcode?'<span class="pill">'+M(t.extracted.postcode)+"</span>":"")+"</div><small>"+M(t.provider+" \u2022 "+t.source)+'</small><p style="font-weight:650">'+M(t.summaryPlain||t.summary8yo)+'</p><div class="pair"><button type="button" class="primary" data-do="contractAutoApply">'+q("SlidersHorizontal",16)+" Auto-Configure Residence</button>"+(e>=0?'<button type="button" class="dangerBtn" data-do="contractStopRead">'+q("SquareStop",16)+" Stop Reading</button>":'<button type="button" class="soft" data-do="contractSpeak">'+q("Volume2",16)+" Read Aloud + Highlight</button>")+"</div></div>"+(t.dos?.length?'<h3>Key Do\u2019s & Don\u2019ts</h3><ul class="doList">'+t.dos.map(i=>'<li><span style="color:var(--safe-ink)">'+q("CheckCircle2",16)+"</span><span><b>Do:</b> "+M(i)+"</span></li>").join("")+(t.donts||[]).map(i=>'<li><span style="color:var(--dispute-ink)">'+q("XCircle",16)+"</span><span><b>Don\u2019t:</b> "+M(i)+"</span></li>").join("")+"</ul>":"")+(t.accountability?.length?'<h3>Accountability & Responsibility</h3><div class="cardBlock" style="gap:6px">'+t.accountability.map(i=>'<div class="splitline" style="margin:0;padding:7px 0"><span class="flex"><small style="color:var(--ink)">'+M(i.area)+'</small></span><span class="pill">'+M(i.owner)+"</span></div>").join("")+"</div>":"")+"<h3>Plain-English Clause Breakdown</h3>"+t.clauses.map((i,r)=>'<div class="cardBlock '+(i.risk==="flag"?"flagCard":i.risk==="watch"?"watchCard":"")+(e===r+1?" readingHighlight":"")+'" id="clause-read-'+(r+1)+'"><div class="cardTop"><span class="cardTitle">'+M(i.title)+'</span><span class="pill '+i.risk+'">'+(i.risk==="flag"?"Red Flag":i.risk==="watch"?"Watch Out":"Standard")+"</span></div>"+(i.accountability?"<small><b>Responsible:</b> "+M(i.accountability)+"</small>":"")+"<p>"+M(i.plainEnglish||i.simple8yo)+"</p><small><b>Recommended action:</b> "+M(i.takeaway)+'</small><details><summary style="font-size:12px;color:var(--muted);cursor:pointer">Source contract excerpt</summary><small style="margin-top:6px">'+M(i.excerpt)+"</small></details></div>").join(""):"")}function _r(n,e){let t=n.rent,i=t?.nextDue?zv(t.nextDue):null;return(t?'<div class="cardBlock"><div class="cardTop"><span class="billTotal">'+$e(t.amount)+'</span><span class="stageTag rent">'+(i!==null?i<=0?"Due now":"Due in "+i+"d":t.frequency)+"</span></div><small>"+M(t.frequency.toUpperCase()+" \u2022 Day "+t.dueDay+" \u2022 "+(n.billsIncluded?"All-inclusive fixed rent":"Rent only (separate utility & water bills)")+(t.providerRef?" \u2022 Ref "+t.providerRef:""))+'</small><button type="button" class="primary wide" data-do="rentMarkPaid">'+q("CheckCircle2",17)+" Mark rent paid & schedule next cycle</button></div>":'<div class="note">Configure your rent instalment schedule once to track due dates, late-fee grace windows, and payment history.</div>')+'<form id="rentForm"><div class="pair"><label>Rent amount (\xA3)<input name="amount" inputmode="decimal" value="'+(t?.amount?(t.amount/100).toFixed(2):"")+'" placeholder="e.g. 608.36" required /></label><label>Schedule<select name="frequency">'+[["monthly","Monthly (Rolling / Fixed)"],["termly","Termly (Student Finance England)"],["weekly","Weekly"]].map(([r,a])=>'<option value="'+r+'" '+(r===(t?.frequency||"monthly")?"selected":"")+">"+a+"</option>").join("")+'</select></label></div><div class="pair"><label>Due day of month (1\u201328)<input type="number" name="dueDay" min="1" max="28" value="'+(t?.dueDay||2)+'" required /></label><label>Remind days before<input type="number" name="reminderDays" min="1" max="14" value="'+(t?.reminderDays||3)+'" required /></label></div><label>Payment reference<input name="providerRef" value="'+M(t?.providerRef||"")+'" placeholder="e.g. BH124-STUDENTFM" maxlength="80" /></label><button type="submit" class="primary wide">Save rent reminder schedule</button></form>'+(()=>{let r=t?.instalments||[],a=r.reduce((o,c)=>o+(c.amountPence||0),0),s=r.filter(o=>o.status==="paid").reduce((o,c)=>o+(c.amountPence||0),0);return'<div class="divider"></div><div class="hubCard"><div class="hubCardHead"><div><span class="hubBadge">Contract Instalment Schedule</span><h4>All Payment Dates ('+r.length+')</h4><p class="hubSub">Scheduled total: <b>'+$e(a)+"</b> \u2022 Paid: <b>"+$e(s)+"</b> \u2022 Remaining: <b>"+$e(Math.max(0,a-s))+"</b></p></div></div>"+(r.length?'<div class="hubRows">'+r.map(o=>'<div class="hubRowCard"><div class="hubRowMeta"><strong>'+M(o.chargeDate)+" \u2022 "+$e(o.amountPence)+"</strong><small>"+(o.status==="paid"?"Paid":"Scheduled due")+(o.note?" \u2022 "+M(o.note):"")+'</small></div><div class="hubRowBtns"><button type="button" class="'+(o.status==="paid"?"primary":"soft")+'" data-do="rentToggleInstalment" data-val="'+M(o.id)+'">'+q(o.status==="paid"?"CheckSquare":"Square",15)+(o.status==="paid"?" Paid":" Mark Paid")+'</button><button type="button" class="iconBtn" data-do="rentDeleteInstalment" data-val="'+M(o.id)+'" aria-label="Delete instalment">'+q("Trash2",15)+"</button></div></div>").join("")+"</div>":'<p class="muted">No instalment rows added yet.</p>')+'<form id="addInstalmentForm" style="margin-top:12px"><div class="pair"><label>Charge date<input name="chargeDate" placeholder="e.g. 02/05/2027" required maxlength="24" /></label><label>Amount (\xA3)<input name="amount" inputmode="decimal" placeholder="e.g. 608.36" required /></label></div><label>Note (optional)<input name="note" placeholder="e.g. Monthly instalment / Deposit" maxlength="120" /></label><button type="submit" class="soft wide">'+q("Plus",15)+" Add Payment Instalment</button></form></div>"})()+(t?.payments?.length?'<div class="divider"></div><h3>Logged rent payments</h3>'+t.payments.slice(0,6).map(r=>'<div class="splitline"><span class="flex"><b>'+M(r.name)+"</b><small>"+M(e(r.at)+(r.note?" \u2022 "+r.note:""))+"</small></span><b>"+$e(r.amount)+"</b></div>").join(""):"")}function Vi(n,e,t,i,r,a="all"){let s=n.chores||[],o=a==="all"?s:s.filter(l=>l.frequency===a),c=[n.building||n.name,n.cluster||n.flatUnit].filter(Boolean).join(" \u2022 ");return'<div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("Building2",16)+" "+M(c)+'</span><span class="pill">'+n.people.length+' residents</span></div><small>Organise daily, weekly, and monthly shared-space tasks fairly across your building or flat. Completing a task rotates to the next housemate automatically.</small><div class="pair"><button type="button" class="soft" data-do="choreRebalance">'+q("ArrowLeftRight",15)+' Fair auto-balance</button><button type="button" class="outline" data-do="flat">'+q("UserRoundPlus",15)+' Invite resident</button></div></div><div class="seg" role="group" aria-label="Filter chore frequency">'+[["all","All ("+s.length+")"],["daily","Daily"],["weekly","Weekly"],["monthly","Monthly"]].map(([l,d])=>'<button type="button" class="'+(a===l?"on":"")+'" data-do="choreFilter" data-val="'+l+'">'+d+"</button>").join("")+"</div>"+(o.length?o.map(l=>{let d=t(l.assignee);return'<div class="choreRow">'+i(l.assignee,"mini")+'<span class="flex"><b>'+M(l.title)+"</b><small>"+M(l.frequency.toUpperCase()+" \u2022 "+l.zone+" \u2022 "+d.name.split(" ")[0]+(l.assignee===e?" (you)":"")+" \u2022 "+r(l.due))+(l.streak?" \u2022 Streak "+l.streak:"")+'</small></span><div class="choreActions"><button type="button" class="chipBtn" data-do="choreComplete" data-val="'+l.id+'" aria-label="Complete '+M(l.title)+'">'+q("Check",14)+' Done</button><button type="button" class="ib" data-do="choreSwapPrompt" data-val="'+l.id+'" aria-label="Swap assignee" title="Swap resident">'+q("ArrowLeftRight",16)+"</button></div></div>"}).join(""):'<p class="muted">No tasks scheduled in this frequency yet.</p>')+'<div class="divider"></div><h3>Add a shared task to rotation</h3><form id="choreForm"><label>Task name<input name="title" placeholder="e.g. Empty kitchen recycling & general bins" maxlength="72" required /></label><div class="pair"><label>Frequency<select name="frequency"><option value="daily">Daily</option><option value="weekly" selected>Weekly</option><option value="monthly">Monthly</option></select></label><label>Shared zone<input name="zone" value="Kitchen / Bathroom" maxlength="40" /></label></div><label>First assignee<select name="assignee">'+n.people.map(l=>'<option value="'+l.id+'" '+(l.id===e?"selected":"")+">"+M(l.name+(n.rooms?.[l.id]?" ("+n.rooms[l.id]+")":""))+"</option>").join("")+'</select></label><label class="toggle"><input type="checkbox" name="postToChat" checked /><span>Announce task in building/flat group chat</span></label><button type="submit" class="primary wide">Add task to rota</button></form>'}function jo(n,e){let t=n.compliance||{},i=n.meters||[];return'<h3>UK Housing Safety & Compliance Checklist</h3><form id="complianceForm">'+[["gasSafety","Annual Gas Safety Certificate (CP12)","Required annually where gas appliances are fitted."],["eicr","Electrical Installation Condition Report (EICR)","Required every 5 years in England."],["epc","Energy Performance Certificate (EPC E or above)","Confirms minimum energy efficiency rating."],["alarms","Working Smoke & Carbon Monoxide Alarms","Tested at start of tenancy; never obstruct or tamper."],["howToRent","UK Government \u201CHow to Rent\u201D Guide Received","Statutory landlord document required at check-in."]].map(([a,s,o])=>'<label class="toggle"><input type="checkbox" name="'+a+'" '+(t[a]?"checked":"")+" /><span><b>"+s+"</b><small>"+o+"</small></span></label>").join("")+'<button type="submit" class="primary wide">Save safety compliance</button></form><div class="divider"></div><h3>Electricity, Gas & Water Meter Vault</h3><p class="muted">'+(n.billsIncluded?"Your contract is marked All-Inclusive Utilities. You can still log optional Fair-Use check readings below.":"Private tenancy detected: log timestamped Electricity, Gas, and Water meter readings on move-in and move-out to prevent billing disputes.")+'</p><form id="meterForm"><div class="pair"><label>Utility<select name="utility"><option value="electricity">Electricity</option><option value="gas">Gas</option><option value="water">Water Bill Meter</option></select></label><label>Stage<select name="stage"><option value="move_in">Move-in</option><option value="monthly">Monthly check</option><option value="move_out">Move-out</option></select></label></div><label>Meter reading<input name="reading" placeholder="e.g. 48219 kWh or 142 m\xB3" maxlength="32" required /></label><label>Note (optional)<input name="note" placeholder="e.g. Hallway meter cupboard" maxlength="200" /></label><button type="submit" class="soft wide">'+q("Gauge",16)+" Log SHA-256 timestamped reading</button></form>"+(i.length?'<div style="margin-top:14px">'+i.slice(0,8).map(a=>'<div class="splitline"><span class="flex"><b>'+M(a.utility.toUpperCase()+" \u2022 "+a.reading)+"</b><small>"+M(a.stage.replace("_","-")+" \u2022 "+a.name+" \u2022 "+e(a.at))+'</small></span><span class="pill">'+M((a.hash||"").slice(0,8))+"</span></div>").join("")+"</div>":"")}function xs(n,e){let t=n.tenantProfile||{},i=n.buildingRooms||[],r=(n.people||[]).find(a=>a.id===e);return'<p class="muted">Manage your real tenant profile, landlord &amp; property management details, portal access, billing mode, and building room directory. Every field is editable and saved on-device.</p>'+(t.portalUrl?'<div class="hubCard"><div class="hubCardHead"><div><span class="hubBadge">Active Tenancy Portal</span><h4>'+M(n.providerName||"Property Management")+'</h4><p class="hubSub">'+M(t.agentAddress||n.building||"")+'</p></div><button type="button" class="primary" data-do="web" data-val="'+M(t.portalUrl)+'">'+q("ExternalLink",15)+" Open Portal</button></div></div>":"")+'<form id="buildingForm"><h3>Tenant &amp; Contract Holder</h3><label>Your full name<input name="tenantName" value="'+M(t.tenantName||r?.name||"")+'" maxlength="64" required /></label><div class="pair"><label>Email address<input name="tenantEmail" type="email" value="'+M(t.tenantEmail||"")+'" placeholder="you@university.ac.uk" maxlength="96" /></label><label>Mobile phone (optional)<input name="tenantPhone" type="tel" value="'+M(t.tenantPhone||"")+'" placeholder="+44..." maxlength="32" /></label></div><div class="divider"></div><h3>Residence &amp; Billing Mode</h3><label>Residence group name<input name="name" value="'+M(n.name||"")+'" maxlength="50" required /></label><div class="pair"><label>Building address<input name="building" value="'+M(n.building||"")+'" placeholder="e.g. Burgess House, 93-105 St James\u2019 Blvd, Newcastle" maxlength="80" /></label><label>Room / Flat unit<input name="flatUnit" value="'+M(n.flatUnit||"")+'" placeholder="e.g. Room BH_124" maxlength="32" /></label></div><div class="pair"><label>Floor &amp; Cluster<input name="cluster" value="'+M(n.cluster||"")+'" placeholder="e.g. Floor 1, Cluster 1 \u2022 Premium Studio" maxlength="48" /></label><label>UK Postcode<input name="postcode" value="'+M(n.postcode||"")+'" placeholder="e.g. NE1 4BW" maxlength="16" /></label></div><label>Your room label<input name="room" value="'+M(n.rooms?.[e]||"")+'" placeholder="e.g. Room BH_124 \u2022 Premium Studio" maxlength="40" /></label><div class="divider"></div><h3>Landlord &amp; Property Management</h3><label>Landlord name<input name="landlordName" value="'+M(t.landlordName||"")+'" placeholder="Landlord named on AST" maxlength="96" /></label><label>Letting Agent / Management Team<input name="providerName" value="'+M(n.providerName||"")+'" placeholder="e.g. Student Facility Management Ltd (StudentFM)" maxlength="80" /></label><label>Agent registered address<input name="agentAddress" value="'+M(t.agentAddress||"")+'" placeholder="e.g. 5-7 Mill Fold, Mill Fold Way, Ripponden, West Yorks HX6 4DJ" maxlength="160" /></label><div class="pair"><label>Tenancy Portal URL<input name="portalUrl" type="url" value="'+M(t.portalUrl||"")+'" placeholder="https://..." maxlength="180" /></label><label>Guarantor / payment basis<input name="guarantorStatus" value="'+M(t.guarantorStatus||"UK-resident guarantor (monthly instalments)")+'" maxlength="64" /></label></div><label class="toggle"><input type="checkbox" name="billsIncluded" '+(n.billsIncluded?"checked":"")+' /><span>All-inclusive rent (electricity, gas, water &amp; internet included \u2014 focus on council tax, deposit &amp; maintenance)</span></label><div class="pair"><label>Tenancy start<input type="date" name="tenancyStart" value="'+M(n.tenancyStart||"")+'" /></label><label>Tenancy end<input type="date" name="tenancyEnd" value="'+M(n.tenancyEnd||"")+'" /></label></div><button type="submit" class="primary wide">Save tenancy &amp; profile details</button></form><div class="divider"></div><div class="hubCard"><h4>Building Room &amp; Cluster Directory ('+i.length+' units)</h4><p class="hubSub">Track studios and flats in your building (e.g. Burgess House Floors 1\u20133) for neighbour chats and shared-space coordination, or add units as needed.</p>'+(i.length?'<div class="hubRows" style="max-height:220px;overflow:auto">'+i.map(a=>'<div class="hubRowCard"><div class="hubRowMeta"><strong>'+M(a.code)+(n.flatUnit&&n.flatUnit.includes(a.code)?" (Your Studio)":"")+"</strong><small>"+M([a.floor,a.cluster,a.type].filter(Boolean).join(" \u2022 "))+'</small></div><button type="button" class="iconBtn" data-do="deleteRoom" data-val="'+M(a.id||a.code)+'" aria-label="Remove room">'+q("Trash2",14)+"</button></div>").join("")+"</div>":'<p class="muted">No rooms listed yet.</p>')+'<form id="addRoomForm" style="margin-top:12px"><div class="pair"><label>Room code<input name="code" placeholder="e.g. BH_128" required maxlength="24" /></label><label>Floor<input name="floor" placeholder="e.g. Floor 1" maxlength="24" /></label></div><div class="pair"><label>Cluster<input name="cluster" placeholder="e.g. Cluster 1" maxlength="24" /></label><label>Room type<input name="type" placeholder="e.g. Premium Studio" maxlength="36" /></label></div><button type="submit" class="soft wide">'+q("Plus",15)+" Add Room / Unit</button></form></div>"}function ri(n,e,t,i={},r="bills"){let a=(n.threads||[]).filter(l=>l.kind==="bill"),s=a.reduce((l,d)=>l+(d.total||0),0),o=a.flatMap(l=>l.shares||[]).filter(l=>l.id===e&&l.state==="owed").reduce((l,d)=>l+d.amount,0),c=n.documents||[];return'<div class="seg" role="group" aria-label="Bills and Documents view"><button type="button" class="'+(r==="bills"?"on":"")+'" data-do="billScanner" data-val="bills">'+q("ScanLine",15)+" Scan & Split Bills ("+a.length+')</button><button type="button" class="'+(r==="docs"?"on":"")+'" data-do="billScanner" data-val="docs">'+q("FileText",15)+" /documents ("+c.length+")</button></div>"+(r==="bills"?'<div class="cardBlock"><div class="cardTop"><span class="billTotal">'+$e(s)+'</span><span class="stageTag bill">'+$e(o)+" your share owed</span></div><small>Combined total across "+a.length+" active flat bill"+(a.length===1?"":"s")+'. Scan or upload any invoice to attach the original bill copy, calculate exact penny shares, and send automated reminders to flatmates.</small></div><div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("ScanLine",16)+' Scan Original Invoice & Auto-Split</span><span class="pill">Original Proof Attached</span></div><div class="pair"><button type="button" class="primary" data-do="openDocScanner" data-val="bill">'+q("Camera",16)+' Live Camera Scan (OCR)</button><button type="button" class="soft" data-do="pickBillScan">'+q("Upload",16)+" Upload Photo / PDF</button></div>"+(i.photo?'<img class="preview" alt="Scanned original invoice copy" src="'+i.photo+'" />':i.fileName?'<div class="note">Invoice loaded: <b>'+M(i.fileName)+"</b>"+(i.sha256?" \u2022 SHA-256 "+M(i.sha256.slice(0,10)):"")+"</div>":"")+'<form id="billScanForm"><div class="pair"><label>Bill title / supplier<input name="title" value="'+M(i.title||"")+'" placeholder="e.g. Northumbrian Water / Oct Electricity" maxlength="72" required /></label><label>Invoice total (\xA3)<input name="amount" inputmode="decimal" value="'+M(i.amount||"")+'" placeholder="e.g. 94.60" required /></label></div><div class="pair"><label>Due date<input type="datetime-local" name="due" value="'+M(i.dueLocal||"")+'" required /></label><label>Category<select name="category"><option value="Electricity">Electricity</option><option value="Gas">Gas</option><option value="Water">Water Bill</option><option value="Broadband">Broadband / Wi-Fi</option><option value="TV Licence">TV Licence</option><option value="Other">Other Shared Bill</option></select></label></div><label>Invoice reference / billing period<input name="text" value="'+M(i.notes||"")+'" placeholder="Original invoice amount and billing period" maxlength="400" /></label><label class="toggle"><input type="checkbox" name="postToChat" checked /><span>Send split card & reminder with original invoice to flat group chat</span></label><button type="submit" class="primary wide">'+q("ReceiptText",16)+" Calculate Equal Split & Notify Flatmates</button></form></div><h3>All Flat Bills & Totals</h3>"+(a.length?a.map(l=>{let d=l.shares?.find(u=>u.id===e),h=l.events?.some(u=>u.photo);return'<button type="button" class="choreRow" style="width:100%;text-align:left" data-do="open" data-val="'+l.id+'"><span class="miniicon bill">'+q("ReceiptText",17)+'</span><span class="flex"><b>'+M(l.title)+" \u2022 "+$e(l.total)+"</b><small>"+M((d?"Your share "+$e(d.amount)+" ("+d.state+")":l.state)+(l.due?" \u2022 Due "+t(l.due):"")+(h?" \u2022 Original invoice attached":""))+"</small></span>"+q("ChevronRight",16,"muted")+"</button>"}).join(""):'<p class="muted">No shared bills scanned yet.</p>'):'<div class="cardBlock"><div class="cardTop"><span class="cardTitle">'+q("FileText",16)+' /documents Submission Vault</span><span class="pill">SHA-256 Verified</span></div><small>Store and hash submission documents for Newcastle City Council, StudentFM / landlord, deposit scheme ADR, or flatmate invoice records.</small><div class="pair"><button type="button" class="primary" data-do="openDocScanner" data-val="doc">'+q("Camera",16)+' Live Camera Scan (OCR)</button><button type="button" class="soft" data-do="pickDocUpload">'+q("Upload",16)+' Upload File (Photo, PDF, TXT)</button></div><button type="button" class="outline wide" style="margin:8px 0" data-do="exportDossier">'+q("FileDown",16)+" Export Complete ADR / Tenancy PDF Dossier</button>"+(i.docPhoto?'<img class="preview" alt="Uploaded submission document" src="'+i.docPhoto+'" />':i.docFileName?'<div class="note">Ready to save: <b>'+M(i.docFileName)+"</b></div>":"")+'<form id="docUploadForm"><label>Document title<input name="title" value="'+M(i.docTitle||"")+'" placeholder="e.g. Council Tax Student Exemption Certificate" maxlength="90" required /></label><div class="pair"><label>Category<select name="category"><option value="council_tax">Council Tax Exemption</option><option value="invoice">Original Bill / Invoice</option><option value="contract">Tenancy Contract</option><option value="deposit">Deposit / Inventory</option><option value="id_student">Student Enrolment / ID</option><option value="submission">Other Submission</option></select></label><label>Submission target<input name="target" placeholder="e.g. Newcastle City Council" value="Newcastle City Council" maxlength="64" /></label></div><label>Notes / reference number<input name="notes" placeholder="e.g. Exemption Ref NCL-2026-8841" maxlength="250" /></label><button type="submit" class="primary wide">Save to /documents Vault</button></form></div><h3>Stored Submission Documents ('+c.length+")</h3>"+(c.length?c.map(l=>'<div class="choreRow"><span class="miniicon council">'+q("FileCheck2",17)+'</span><span class="flex"><b>'+M(l.title)+"</b><small>"+M((l.verified===!1?"ACTION NEEDED \u2022 ":"VERIFIED \u2022 ")+l.category.replace("_"," ").toUpperCase()+" \u2022 "+(l.target||"Vault")+(l.amountPence?" \u2022 "+$e(l.amountPence):""))+"</small>"+(l.notes?"<small>"+M(l.notes)+"</small>":"")+(l.photo?'<img class="preview" style="max-height:110px;margin-top:6px" alt="'+M(l.title)+'" src="'+l.photo+'" />':"")+'</span><div class="choreActions"><button type="button" class="ib" data-do="docToggleVerified" data-val="'+l.id+'" aria-label="Toggle verified status" title="'+(l.verified===!1?"Mark verified / received":"Mark pending")+'">'+q(l.verified===!1?"Square":"CheckSquare",16)+'</button><button type="button" class="ib" data-do="docEdit" data-val="'+l.id+'" aria-label="Edit or attach file" title="Edit details or attach scan">'+q("SlidersHorizontal",15)+'</button><button type="button" class="ib" data-do="docDelete" data-val="'+l.id+'" aria-label="Delete document">'+q("Trash2",16)+"</button></div></div>").join(""):'<p class="muted">No submission documents stored yet.</p>'))}function rf(n,e=""){return'<form id="docEditForm"><input type="hidden" name="docId" value="'+M(n.id)+'" /><label>Document title<input name="title" value="'+M(n.title||"")+'" maxlength="90" required /></label><div class="pair"><label>Category<select name="category">'+[["contract","Tenancy Contract"],["council_tax","Council Tax Exemption"],["deposit","Deposit / Inventory"],["invoice","Original Bill / Invoice"],["id_student","Student Enrolment / ID"],["evidence","Inspection / Evidence"],["submission","Statutory / Other Document"]].map(([t,i])=>'<option value="'+t+'" '+(n.category===t?"selected":"")+">"+i+"</option>").join("")+'</select></label><label>Recipient / Authority<input name="target" value="'+M(n.target||"")+'" maxlength="64" /></label></div><label>Notes / Reference / Clause details<textarea name="notes" rows="3" maxlength="300">'+M(n.notes||"")+'</textarea></label><label class="toggle"><input type="checkbox" name="verified" '+(n.verified!==!1?"checked":"")+" /><span>Received / verified &amp; vaulted</span></label>"+(e||n.photo?'<img class="preview" alt="'+M(n.title)+'" src="'+(e||n.photo)+'" />':"")+'<div class="pair"><button type="button" class="soft" data-do="openDocScanner" data-val="doc">'+q("Camera",15)+' Attach via Live Camera</button><button type="button" class="soft" data-do="pickDocUpload">'+q("Upload",15)+' Upload File / PDF</button></div><button type="submit" class="primary wide">Save Document Changes</button></form>'}function vg(n){let e=n.due?new Date(n.due-new Date(n.due).getTimezoneOffset()*6e4).toISOString().slice(0,16):"";return'<form id="todoEditForm"><input type="hidden" name="todoId" value="'+M(n.id)+'" /><label>Task title<input name="title" value="'+M(n.title)+'" maxlength="120" required /></label><div class="pair"><label>Priority<select name="priority"><option value="normal" '+(n.priority!=="urgent"?"selected":"")+'>Normal</option><option value="urgent" '+(n.priority==="urgent"?"selected":"")+'>Urgent</option></select></label><label>Due date (optional)<input type="datetime-local" name="due" value="'+M(e)+'" /></label></div><label>Notes<textarea name="notes" rows="3" maxlength="300">'+M(n.notes||"")+'</textarea></label><label class="toggle"><input type="checkbox" name="done" '+(n.done?"checked":"")+' /><span>Mark task completed</span></label><button type="submit" class="primary wide">Save changes</button><button type="button" class="outline wide" data-do="todoDelete" data-val="'+M(n.id)+'">'+q("Trash2",16)+" Delete task</button></form>"}var yg="fl.contacts.v1";function Qr(n){try{let t=JSON.parse(localStorage.getItem(yg)||"null");if(Array.isArray(t)&&t.length)return t}catch{}let e=[];return n?.emergencyDesk?.name&&e.push({id:"ct_mgmt",name:n.emergencyDesk.name,role:"Property Management",phone:n.emergencyDesk.officePhone||"",email:n.emergencyDesk.email||"",handle:"management",wifiReady:!0}),e.push({id:"ct_family",name:"Emergency Family Contact",role:"Family / Guarantor",phone:"",email:"",handle:"wifi-link",wifiReady:!0}),e}function vs(n){try{localStorage.setItem(yg,JSON.stringify(n.slice(0,120)))}catch{}return n}function bg(n){let e=String(n||"").split(/BEGIN:VCARD/i).slice(1),t=[];for(let i of e){let r=i.match(/^FN[^:]*:(.+)$/im)?.[1]?.trim(),a=i.match(/^N[^:]*:([^;]*);([^;]*)/im),s=r||(a?`${a[2]} ${a[1]}`.trim():"");if(!s)continue;let o=i.match(/^TEL[^:]*:(.+)$/im)?.[1]?.trim()||"",c=i.match(/^EMAIL[^:]*:(.+)$/im)?.[1]?.trim()||"",l=i.match(/^ORG[^:]*:([^;\r\n]+)/im)?.[1]?.trim()||"";t.push({id:"ct_"+Math.random().toString(36).slice(2,9),name:s.slice(0,64),role:l?l.slice(0,40):"Phone Contact",phone:o.replace(/[^\d+\s()-]/g,"").slice(0,26),email:c.slice(0,80),handle:c?c.split("@")[0]:"wifi-link",wifiReady:!0})}return t}async function _g(){let n=await ag().catch(()=>null);if(n)return n.cancelled?[]:(n.contacts||[]).map(e=>({id:"ct_"+Math.random().toString(36).slice(2,9),name:String(e.name||"Contact").slice(0,64),role:String(e.role||"iPhone Contact").slice(0,40),phone:String(e.phone||"").slice(0,26),email:String(e.email||"").slice(0,80),handle:e.email?String(e.email).split("@")[0]:"wifi-link",wifiReady:!0})).filter(e=>e.name);if(navigator.contacts&&typeof navigator.contacts.select=="function"){let e=["name","tel","email"];return(await navigator.contacts.select(e,{multiple:!0})||[]).map(i=>({id:"ct_"+Math.random().toString(36).slice(2,9),name:String(i.name?.[0]||"Contact").slice(0,64),role:"Phone Contact",phone:String(i.tel?.[0]||"").slice(0,26),email:String(i.email?.[0]||"").slice(0,80),handle:i.email?.[0]?String(i.email[0]).split("@")[0]:"wifi-link",wifiReady:!0})).filter(i=>i.name)}return null}function jr(n){let e=String(Math.floor(n/60)).padStart(2,"0"),t=String(n%60).padStart(2,"0");return`${e}:${t}`}function Sg({getServer:n,getToken:e,getActor:t,getFlat:i,getIceServers:r,onToast:a,onUpdate:s,onIncoming:o,onEvidenceSnapshot:c}){let l={active:!1,minimized:!1,mode:"walkthrough",callId:"",guestUrl:"",peerName:"",peerPhone:"",targetIds:[],threadId:"",statusText:"Idle",connected:!1,muted:!1,camOff:!1,facing:"environment",dualCamActive:!1,dualCamSupported:!1,elapsed:0,incoming:null,lastSnapshotHash:"",isLocalPreview:!1},d=null,h=null,u=null,f=null,m=null,v=null,g=0,p=null,y=null,T=null,b=null;function A(){s?.({...l}),ht()}async function C(J,oe){let Ue=n(),Oe=e();if(!Ue||!Oe)return null;let qe=await fetch(Ue+J,{method:oe?"POST":"GET",headers:{Authorization:"Bearer "+Oe,...oe?{"Content-Type":"application/json"}:{}},body:oe?JSON.stringify(oe):void 0}),Xe=await qe.json().catch(()=>({}));if(!qe.ok)throw new Error(Xe.error||"Call service error.");return Xe}function x(J){try{J?.getTracks().forEach(oe=>oe.stop())}catch{}}function S(){g&&cancelAnimationFrame(g),g=0,x(f),f=null,p=null,y=null,v=null,l.dualCamActive=!1}function L(){S(),x(h),x(u),h=null,u=null,m=null;try{d?.close()}catch{}d=null,T&&clearInterval(T),T=null}async function R(){if(!navigator.mediaDevices?.enumerateDevices)return[];try{return(await navigator.mediaDevices.enumerateDevices()).filter(oe=>oe.kind==="videoinput")}catch{return[]}}async function I(){let J=await R();if(l.dualCamSupported=J.length>=2||!!window.Capacitor?.Plugins?.FlatloopDualCam,J.length<2)return!1;try{let oe=J.find(Pt=>/back|rear|environment/i.test(Pt.label))||J[0],Ue=J.find(Pt=>Pt.deviceId!==oe.deviceId&&/front|user|facetime/i.test(Pt.label))||J.find(Pt=>Pt.deviceId!==oe.deviceId);if(!Ue)return!1;let Oe=await navigator.mediaDevices.getUserMedia({audio:!0,video:{deviceId:{exact:oe.deviceId},width:{ideal:1280},height:{ideal:720}}}),qe;try{qe=await navigator.mediaDevices.getUserMedia({audio:!1,video:{deviceId:{exact:Ue.deviceId},width:{ideal:480},height:{ideal:480}}})}catch{return h=Oe,l.dualCamActive=!1,!1}h=Oe,u=qe,p=document.createElement("video"),p.srcObject=Oe,p.muted=!0,p.playsInline=!0,await p.play().catch(()=>{}),y=document.createElement("video"),y.srcObject=qe,y.muted=!0,y.playsInline=!0,await y.play().catch(()=>{}),v=document.createElement("canvas"),v.width=1280,v.height=720;let Xe=v.getContext("2d"),rt=()=>{if(!(!v||!Xe)){if(Xe.fillStyle="#090e1c",Xe.fillRect(0,0,v.width,v.height),p?.readyState>=2&&Xe.drawImage(p,0,0,v.width,v.height),y?.readyState>=2){let Ct=v.width-290-28,vt=28,ze=22;Xe.save(),Xe.beginPath(),Xe.roundRect(Ct,vt,290,218,ze),Xe.clip(),Xe.drawImage(y,Ct,vt,290,218),Xe.restore(),Xe.strokeStyle="rgba(255,255,255,0.85)",Xe.lineWidth=4,Xe.beginPath(),Xe.roundRect(Ct,vt,290,218,ze),Xe.stroke()}g=requestAnimationFrame(rt)}};rt();let Rt=v.captureStream(24).getVideoTracks()[0],Vt=Oe.getAudioTracks()[0];return f=new MediaStream([Rt,...Vt?[Vt]:[]]),l.dualCamActive=!0,!0}catch{return!1}}function F(J,oe=3500){return Promise.race([J,new Promise((Ue,Oe)=>setTimeout(()=>Oe(new Error("Camera timeout")),oe))])}async function W(J,oe="environment",Ue=!1){if(!navigator.mediaDevices?.getUserMedia)return null;if(J==="audio")try{return h=await F(navigator.mediaDevices.getUserMedia({audio:!0,video:!1})),h}catch{return null}if(Ue&&await F(I(),3500).catch(()=>!1)&&f)return f;try{h=await F(navigator.mediaDevices.getUserMedia({audio:!0,video:{facingMode:oe,width:{ideal:1280},height:{ideal:720}}}));let Oe=await R();return l.dualCamSupported=Oe.length>=2||!!window.Capacitor?.Plugins?.FlatloopDualCam,h}catch{try{return h=await F(navigator.mediaDevices.getUserMedia({audio:!0,video:!0}),2e3),h}catch{return null}}}function P(){return f||h}function B(){let J=document.getElementById("callMainVideo"),oe=document.getElementById("callSelfPipVideo"),Ue=document.getElementById("pipDockVideo"),Oe=P();J&&(J.srcObject=m||Oe||null,J.muted=!m),oe&&(oe.srcObject=u||(m?Oe:null),oe.hidden=!oe.srcObject),Ue&&(Ue.srcObject=m||Oe||null,Ue.muted=!m)}function Y(J,oe){let Ue=r?.()||[{urls:"stun:stun.l.google.com:19302"}];d=new RTCPeerConnection({iceServers:Ue});let Oe=P();if(Oe)for(let qe of Oe.getTracks())d.addTrack(qe,Oe);return d.ontrack=qe=>{qe.streams?.[0]&&(m=qe.streams[0],l.connected=!0,l.statusText="Connected over encrypted Wi-Fi WebRTC",A(),B())},d.onicecandidate=qe=>{qe.candidate&&J&&C(`/api/calls/${encodeURIComponent(J)}/signal`,{type:"ice",data:qe.candidate}).catch(()=>{})},d.onconnectionstatechange=()=>{d&&(d.connectionState==="connected"?(l.connected=!0,l.statusText="Connected over encrypted Wi-Fi",A()):d.connectionState==="failed"&&(l.statusText="Reconnecting Wi-Fi media\u2026",A()))},oe?d.createOffer().then(async qe=>{await d.setLocalDescription(qe),await C(`/api/calls/${encodeURIComponent(J)}/signal`,{type:"offer",data:d.localDescription})}):Promise.resolve()}async function O({mode:J="walkthrough",peerName:oe="Flatmate",peerPhone:Ue="",targetIds:Oe=[],threadId:qe=""}={}){L();let Xe=J==="walkthrough"?"environment":"user";if(l={...l,active:!0,minimized:!1,mode:J,callId:"",guestUrl:"",peerName:oe,peerPhone:Ue,targetIds:Oe,threadId:qe,facing:Xe,muted:!1,camOff:J==="audio",connected:!1,elapsed:0,lastSnapshotHash:"",statusText:"Starting encrypted Wi-Fi "+(J==="audio"?"voice":"video")+" call\u2026",isLocalPreview:!e()},A(),await W(J,Xe,J==="walkthrough"),B(),T=setInterval(()=>{l.elapsed+=1;let rt=document.getElementById("callTimer"),Rt=document.getElementById("pipDockTimer");rt&&(rt.textContent=jr(l.elapsed)),Rt&&(Rt.textContent=jr(l.elapsed))},1e3),n()&&e())try{let rt=i(),Rt=await C("/api/calls/start",{mode:J,homeId:rt?.id||"",threadId:qe,targetIds:Oe,targetName:oe});l.callId=Rt.callId,l.guestUrl=Rt.guestUrl,l.isLocalPreview=!1,l.statusText=Oe.length?`Ringing ${oe} over Wi-Fi\u2026`:`Wi-Fi Call Room ready \u2014 share link with ${oe}`,await Y(Rt.callId,!0)}catch(rt){l.statusText="Local Wi-Fi walkthrough active ("+(rt?.message||"offline")+")",l.isLocalPreview=!0}else l.isLocalPreview=!0,l.statusText=J==="walkthrough"?l.dualCamActive?"Dual-Cam PiP Walkthrough live (Rear property + Front selfie)":"Live Property Walkthrough active (Rear view + Floating PiP ready)":"Wi-Fi Call Studio ready \u2014 connect server for live peer ringing";A(),B()}async function se(J=!0){let oe=l.incoming;oe&&(L(),l={...l,active:!0,minimized:!1,incoming:null,callId:oe.callId,guestUrl:oe.guestUrl||"",mode:J?oe.mode||"video":"audio",peerName:oe.callerName||"Resident",peerPhone:"",facing:oe.mode==="walkthrough"?"environment":"user",muted:!1,camOff:!J,connected:!1,elapsed:0,statusText:"Connecting over Wi-Fi\u2026",isLocalPreview:!1},A(),await W(l.mode,l.facing,!1),await C(`/api/calls/${encodeURIComponent(oe.callId)}/join`,{}),await Y(oe.callId,!1),T=setInterval(()=>{l.elapsed+=1;let Ue=document.getElementById("callTimer"),Oe=document.getElementById("pipDockTimer");Ue&&(Ue.textContent=jr(l.elapsed)),Oe&&(Oe.textContent=jr(l.elapsed))},1e3),A(),B())}async function X(){let J=l.incoming;l.incoming=null,A(),J?.callId&&C(`/api/calls/${encodeURIComponent(J.callId)}/end`,{reason:"declined"}).catch(()=>{})}async function ne(J=!1){let oe=l.callId;L(),l.active=!1,l.minimized=!1,l.connected=!1,l.callId="",l.statusText="Ended",A(),!J&&oe&&e()&&C(`/api/calls/${encodeURIComponent(oe)}/end`,{reason:"hangup"}).catch(()=>{})}function ae(){l.muted=!l.muted,P()?.getAudioTracks().forEach(oe=>oe.enabled=!l.muted),h?.getAudioTracks().forEach(oe=>oe.enabled=!l.muted),A()}function Pe(){l.camOff=!l.camOff,P()?.getVideoTracks().forEach(oe=>oe.enabled=!l.camOff),A()}async function Ve(){if(l.dualCamActive){S(),await W(l.mode==="audio"?"video":l.mode,l.facing,!1),le(),l.statusText="Single-camera view active",A(),B();return}await I()?(le(),l.statusText="Dual-Cam PiP live \u2014 Rear property + Front selfie simultaneously",a?.("Dual-Camera PiP enabled")):a?.("Dual sensors unavailable in this WebView \u2014 use Flip Camera + Floating PiP"),A(),B()}async function K(){l.facing=l.facing==="environment"?"user":"environment",S(),x(h),h=null,await W("video",l.facing,!1),le(),l.statusText=l.facing==="environment"?"Rear camera showing property \u2014 call audio & PiP active":"Front camera active",A(),B()}function le(){let J=P()?.getVideoTracks()?.[0];if(d&&J){let oe=d.getSenders().find(Ue=>Ue.track?.kind==="video");oe&&oe.replaceTrack(J).catch(()=>{})}}function Te(J){l.minimized=!!J,A(),B()}async function Fe(){let J=document.getElementById("pipDockVideo")||document.getElementById("callMainVideo");if(J)try{document.pictureInPictureElement?await document.exitPictureInPicture():J.requestPictureInPicture&&J.srcObject?(await J.requestPictureInPicture(),a?.("System Picture-in-Picture active")):(Te(!0),a?.("Floating in-app Picture-in-Picture active"))}catch{Te(!0),a?.("Floating in-app Picture-in-Picture active")}}async function ve(){let J=document.getElementById("callMainVideo")||document.getElementById("pipDockVideo"),oe="",Ue="";if(J&&J.videoWidth>0&&J.videoHeight>0){let Oe=document.createElement("canvas");Oe.width=Math.min(1280,J.videoWidth),Oe.height=Math.round(Oe.width/J.videoWidth*J.videoHeight),Oe.getContext("2d").drawImage(J,0,0,Oe.width,Oe.height),oe=Oe.toDataURL("image/jpeg",.86);let qe=Uint8Array.from(atob(oe.split(",")[1]),Xe=>Xe.charCodeAt(0));Ue=zt(qe)}else{let Oe=new TextEncoder().encode(`flatloop-walkthrough-${Date.now()}-${l.peerName}`);Ue=zt(Oe)}l.lastSnapshotHash=Ue,A(),await c?.({sha256:Ue,dataUrl:oe,peerName:l.peerName,threadId:l.threadId,mode:l.mode})}async function Ke(){let J=l.guestUrl;if(!J){a?.("Connect Flatloop server (or Docker backend) to generate live guest call links.");return}await ms(`Join my Flatloop Wi-Fi call (${l.mode}): ${J}`),a?.("Wi-Fi call invite link copied/shared")}async function Mt(J,oe){if(J==="call:ring"&&!l.active)l.incoming=oe,A(),o?.(oe);else if(J==="call:joined"&&l.active&&l.callId===oe.callId){if(l.connected=!0,l.statusText=`${oe.peerName||"Contact"} joined over Wi-Fi`,A(),d&&d.signalingState==="stable"){let Ue=await d.createOffer();await d.setLocalDescription(Ue),await C(`/api/calls/${encodeURIComponent(l.callId)}/signal`,{type:"offer",data:d.localDescription}).catch(()=>{})}}else if(J==="call:signal"&&l.active&&l.callId===oe.callId)if(d||await Y(l.callId,!1),oe.type==="offer"&&oe.data){await d.setRemoteDescription(new RTCSessionDescription(oe.data));let Ue=await d.createAnswer();await d.setLocalDescription(Ue),await C(`/api/calls/${encodeURIComponent(l.callId)}/signal`,{type:"answer",data:d.localDescription}).catch(()=>{})}else oe.type==="answer"&&oe.data?await d.setRemoteDescription(new RTCSessionDescription(oe.data)).catch(()=>{}):oe.type==="ice"&&oe.data&&await d.addIceCandidate(new RTCIceCandidate(oe.data)).catch(()=>{});else J==="call:ended"&&(l.callId===oe.callId||l.incoming?.callId===oe.callId)&&(l.incoming?.callId===oe.callId?(l.incoming=null,A()):(a?.("Wi-Fi call ended"),ne(!0)))}function Ne(){st();let J=n(),oe=e();!J||!oe||(b=new AbortController,(async()=>{try{let Ue=await fetch(J+"/api/calls/stream",{headers:{Authorization:"Bearer "+oe},signal:b.signal});if(!Ue.ok||!Ue.body)return;let Oe=Ue.body.getReader(),qe=new TextDecoder,Xe="";for(;;){let{done:rt,value:Rt}=await Oe.read();if(rt)break;Xe+=qe.decode(Rt,{stream:!0});let Vt=Xe.split(`

`);Xe=Vt.pop()||"";for(let Pt of Vt){let N=Pt.match(/^event:\s*(.+)$/m)?.[1]?.trim(),Ct=Pt.match(/^data:\s*(.+)$/m)?.[1]?.trim();if(N&&Ct)try{await Mt(N,JSON.parse(Ct))}catch{}}}}catch{}})())}function st(){try{b?.abort()}catch{}b=null}function ht(){let J=document.getElementById("callPipDock");if(J){if(l.incoming&&!l.active){J.hidden=!1,J.className="callPipDock incoming",J.innerHTML=`<div class="pipHeader"><span class="pipLiveDot"></span><strong>Incoming Wi-Fi ${M(l.incoming.mode||"call")}</strong></div><div class="pipPeer">${M(l.incoming.callerName||"Resident")}</div><div class="pipActions"><button type="button" class="primary" data-do="callAnswerVideo">${q("Video",15)} Video</button><button type="button" class="soft" data-do="callAnswerAudio">${q("PhoneCall",15)} Audio</button><button type="button" class="dangerBtn" data-do="callDecline">${q("X",15)}</button></div>`;return}if(!l.active||!l.minimized){J.hidden=!0,J.innerHTML="";return}J.hidden=!1,J.className="callPipDock active",J.innerHTML=`<div class="pipVideoWrap"><video id="pipDockVideo" class="pipDockVideo" autoplay playsinline muted></video><div class="pipOverlayTop"><span class="pipLiveDot"></span><span>${M(l.peerName)}</span><span id="pipDockTimer">${jr(l.elapsed)}</span></div></div><div class="pipActions"><button type="button" class="iconBtn" data-do="callToggleMute" aria-label="${l.muted?"Unmute":"Mute"}">${q(l.muted?"MicOff":"Mic",15)}</button><button type="button" class="iconBtn" data-do="callFlipCam" aria-label="Flip camera">${q("RefreshCw",15)}</button><button type="button" class="iconBtn" data-do="callCaptureSnap" aria-label="Capture evidence snapshot">${q("Camera",15)}</button><button type="button" class="iconBtn" data-do="callExpand" aria-label="Expand call">${q("Maximize2",15)}</button><button type="button" class="dangerBtn" data-do="callEnd" aria-label="End call">${q("PhoneOff",15)}</button></div>`,B()}}return{getState:()=>({...l}),startCall:O,answerIncoming:se,declineIncoming:X,endCall:ne,toggleMute:ae,toggleCamera:Pe,toggleDualCam:Ve,flipCamera:K,setMinimized:Te,popOutSystemPip:Fe,captureLiveSnapshot:ve,shareGuestCallLink:Ke,bindVideos:B,connectSignaling:Ne,disconnectSignaling:st}}function wg(n,e,t,i,r="call"){let a=(n?.people||[]).filter(o=>o.id!==e),s=`<div class="subTabs"><button type="button" class="chipBtn ${r==="call"?"active":""}" data-do="openCallsHub" data-val="call">${q("Video",15)} Wi-Fi Calls &amp; Walkthrough</button><button type="button" class="chipBtn ${r==="contacts"?"active":""}" data-do="openCallsHub" data-val="contacts">${q("UsersRound",15)} Linked Phone Contacts (${t.length})</button></div>`;return i?.active&&!i.minimized?`<div class="callStage"><div class="callStageHead"><div><span class="hubBadge">${i.dualCamActive?"Dual-Cam PiP Live":"Encrypted Wi-Fi WebRTC"}</span><h3>${M(i.peerName)}</h3><small id="callStatusLine">${M(i.statusText)}</small></div><div class="callTimerPill" id="callTimer">${jr(i.elapsed)}</div></div><div class="callViewport"><video id="callMainVideo" class="callRemoteVideo" autoplay playsinline muted></video><video id="callSelfPipVideo" class="callLocalPip" autoplay playsinline muted hidden></video><div class="callViewportBadge">${i.facing==="environment"?"Property Rear View":"Front Camera"}${i.dualCamActive?" + Selfie PiP":""}</div></div><div class="callControlsBar"><button type="button" class="soft" data-do="callToggleMute">${q(i.muted?"MicOff":"Mic",16)} ${i.muted?"Unmute":"Mute"}</button><button type="button" class="soft" data-do="callToggleCam">${q(i.camOff?"VideoOff":"Video",16)} ${i.camOff?"Cam On":"Cam Off"}</button><button type="button" class="soft" data-do="callFlipCam">${q("RefreshCw",16)} Flip Cam</button><button type="button" class="soft" data-do="nativeDualCam">${q("PictureInPicture2",16)} ${i.dualCamActive?"Single View":"Dual-Cam PiP"}</button><button type="button" class="soft" data-do="callMinimize">${q("Minimize2",16)} Float PiP</button><button type="button" class="soft" data-do="callSystemPip">${q("ExternalLink",16)} OS PiP</button><button type="button" class="primary" data-do="callCaptureSnap">${q("Camera",16)} Capture Evidence</button><button type="button" class="dangerBtn" data-do="callEnd">${q("PhoneOff",16)} End</button></div>`+(i.guestUrl?`<div class="hubCard"><div class="hubCardHead"><div><h4>Shareable Wi-Fi Call Link (No Phone Number Needed)</h4><p class="hubSub">Send to any phone contact, flatmate, or landlord to join directly in their browser.</p></div><button type="button" class="soft" data-do="callShareLink">${q("Share2",15)} Share Link</button></div><div class="monoHash">${M(i.guestUrl)}</div></div>`:'<p class="hubSub">Using local Walkthrough Studio. Connect your Flatloop server (or Docker backend) to generate live shareable Wi-Fi call links.</p>')+(i.lastSnapshotHash?`<div class="hubBanner ok">${q("CheckCircle2",16)} Evidence snapshot vaulted to repair/documents \u2022 SHA-256: <code>${M(i.lastSnapshotHash.slice(0,18))}\u2026</code></div>`:"")+"</div>":r==="contacts"?s+`<div class="hubCard"><div class="hubCardHead"><div><span class="hubBadge">Wi-Fi + Optional Phone Number</span><h4>Link Phone Contacts</h4><p class="hubSub">Call contacts over Wi-Fi even without a SIM or phone number (via Flatloop handle or 1-tap browser call link), or dial normally when a number is stored.</p></div></div><div class="pair"><button type="button" class="primary" data-do="importDeviceContacts">${q("UserPlus",16)} Pick from Phone Contacts</button><button type="button" class="soft" data-do="pickVcfImport">${q("Upload",16)} Import vCard (.vcf)</button></div></div><div class="hubCard"><h4>Add Contact Manually (Phone Number Optional)</h4><form id="addContactForm" class="formStack"><div class="gridTwo"><div><label for="ctName">Full name</label><input id="ctName" name="name" required maxlength="64" placeholder="e.g. Sam Taylor or Site Warden" /></div><div><label for="ctRole">Role / group</label><input id="ctRole" name="role" maxlength="40" placeholder="Flatmate / Landlord / Family" /></div></div><div class="gridTwo"><div><label for="ctPhone">Phone number (optional)</label><input id="ctPhone" name="phone" type="tel" maxlength="26" placeholder="Leave blank for Wi-Fi only" /></div><div><label for="ctEmail">Email or Flatloop handle (optional)</label><input id="ctEmail" name="email" maxlength="80" placeholder="name@university.ac.uk" /></div></div><button type="submit" class="primary wide">${q("Plus",16)} Save Linked Contact</button></form></div><div class="hubCard"><h4>Your Linked Contacts</h4><div class="hubRows">`+t.map(o=>`<div class="hubRowCard"><div class="hubRowMeta"><strong>${M(o.name)}</strong><small>${M(o.role||"Contact")} \u2022 ${o.phone?M(o.phone):"Wi-Fi only (no phone number)"}${o.email?" \u2022 "+M(o.email):""}</small></div><div class="hubRowBtns"><button type="button" class="soft" data-do="startWifiCall" data-val="audio|${M(o.name)}|${M(o.phone||"")}|">${q("PhoneCall",15)} Wi-Fi</button><button type="button" class="primary" data-do="startWifiCall" data-val="walkthrough|${M(o.name)}|${M(o.phone||"")}|">${q("Video",15)} Video</button>`+(o.phone?`<a class="soft callDialLink" href="tel:${M(o.phone.replace(/\s+/g,""))}">${q("Smartphone",15)} Dial</a>`:"")+`<button type="button" class="iconBtn" data-do="deleteContact" data-val="${M(o.id)}" aria-label="Remove contact">${q("Trash2",15)}</button></div></div>`).join("")+"</div></div>":s+`<div class="hubCard"><div class="hubCardHead"><div><span class="hubBadge">Wi-Fi VoIP \u2022 Zero SIM Required</span><h4>Direct In-App Audio, Video &amp; Live Property Walkthrough</h4><p class="hubSub">Make encrypted calls directly inside Flatloop over Wi-Fi or mobile data \u2014 no phone number needed. Minimize into floating Picture-in-Picture (PiP) while checking contracts, bills, or repairs, and use Dual-Cam PiP where supported.</p></div></div><div class="pair"><button type="button" class="primary" data-do="startWifiCall" data-val="walkthrough|${M(n?.name||"Flat Group")}|${M(n?.emergencyDesk?.officePhone||"")}|ALL">${q("Video",16)} Start Live Property Walkthrough (PiP)</button><button type="button" class="soft" data-do="startWifiCall" data-val="audio|${M(n?.name||"Flat Group")}||ALL">${q("PhoneCall",16)} Start Wi-Fi Voice Call</button></div><div class="pair" style="margin-top:8px"><button type="button" class="soft" data-do="nativeDualCam">${q("PictureInPicture2",15)} Native Dual-Cam PiP (Rear + Front)</button><button type="button" class="outline" data-do="server">${q("ExternalLink",15)} Connect Wi-Fi Call Server</button></div></div><div class="hubCard"><h4>Flatmates in ${M(n?.name||"Residence")} (No Phone Number Needed)</h4>`+(a.length?'<div class="hubRows">'+a.map(o=>`<div class="hubRowCard"><div class="hubRowMeta"><strong>${M(o.name)}</strong><small>${M(n?.rooms?.[o.id]||"Residence Member")} \u2022 Direct Wi-Fi WebRTC</small></div><div class="hubRowBtns"><button type="button" class="soft" data-do="startWifiCall" data-val="audio|${M(o.name)}||${M(o.id)}">${q("PhoneCall",15)} Voice</button><button type="button" class="primary" data-do="startWifiCall" data-val="video|${M(o.name)}||${M(o.id)}">${q("Video",15)} Video</button><button type="button" class="soft" data-do="startWifiCall" data-val="walkthrough|${M(o.name)}||${M(o.id)}">${q("PictureInPicture2",15)} Walkthrough</button></div></div>`).join("")+"</div>":'<p class="hubSub">Invite flatmates from Profile \u2192 Manage residence members, or call anyone via Linked Phone Contacts.</p>')+'</div><div class="hubCard"><h4>Quick Call Linked Contacts</h4><div class="hubRows">'+t.slice(0,6).map(o=>`<div class="hubRowCard"><div class="hubRowMeta"><strong>${M(o.name)}</strong><small>${M(o.role||"Contact")} \u2022 ${o.phone?M(o.phone):"Wi-Fi link (no number needed)"}</small></div><div class="hubRowBtns"><button type="button" class="soft" data-do="startWifiCall" data-val="audio|${M(o.name)}|${M(o.phone||"")}|">${q("PhoneCall",15)} Wi-Fi</button><button type="button" class="primary" data-do="startWifiCall" data-val="walkthrough|${M(o.name)}|${M(o.phone||"")}|">${q("Video",15)} Video</button>`+(o.phone?`<a class="soft callDialLink" href="tel:${M(o.phone.replace(/\s+/g,""))}">${q("Smartphone",15)} Dial</a>`:"")+"</div></div>").join("")+"</div></div>"}var ys=null,Qo=null;function Vv(){return window.Tesseract?Promise.resolve(window.Tesseract):Qo||(Qo=new Promise((n,e)=>{let t=document.createElement("script");t.src="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js",t.async=!0,t.onload=()=>window.Tesseract?n(window.Tesseract):e(new Error("OCR unavailable")),t.onerror=()=>e(new Error("Offline OCR library unavailable")),document.head.appendChild(t)}),Qo)}function Gv(n){let e=String(n||"").replace(/\s+/g," ").trim();if(!e)return{};let i=[["Octopus Energy",/octopus/i],["British Gas",/british\s*gas/i],["EDF Energy",/\bedf\b/i],["OVO Energy",/\bovo\b/i],["Northumbrian Water",/northumbrian\s*water/i],["Thames Water",/thames\s*water/i],["United Utilities",/united\s*utilities/i],["Severn Trent Water",/severn\s*trent/i],["Virgin Media",/virgin\s*media/i],["Hyperoptic Broadband",/hyperoptic/i],["BT Broadband",/\bbt\b.*broadband|british\s*telecom/i],["Council Tax Statement",/council\s*tax/i],["StudentFM",/studentfm|student\s*facility/i]].find(([,d])=>d.test(e))?.[0]||"",r=e.match(/(?:total\s*(?:due|payable|amount)?|amount\s*due|balance\s*due)\s*[:£$]?\s*£?\s*(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i)||e.match(/£\s*(\d{1,4}(?:,\d{3})*\.\d{2})/)||e.match(/\b(\d{1,4}\.\d{2})\b/),a=r?r[1].replace(/,/g,""):"",s=e.match(/(?:account|invoice|ref(?:erence)?)\s*(?:no\.?|number|#|:)?\s*([A-Z0-9-]{4,20})/i),o=e.match(/(\d{1,2})[\/-](\d{1,2})[\/-](20\d{2})/),c="";if(o){let[,d,h,u]=o;c=`${u}-${h.padStart(2,"0")}-${d.padStart(2,"0")}T12:00`}let l=/water|sewer/i.test(e)?"Water":/broadband|fibre|virgin|hyperoptic|internet/i.test(e)?"Internet":/gas|electric|energy|octopus|edf|ovo/i.test(e)?"Energy":/council/i.test(e)?"Council Tax":"Bill";return{title:i?`${i} Invoice`:"",amount:a,dueIso:c,ref:s?s[1]:"",category:l,preview:e.slice(0,220)}}async function af(n,e){try{e?.("Loading on-device OCR engine\u2026");let i=await(await Vv()).recognize(n,"eng",{logger:r=>{r?.status==="recognizing text"&&typeof r.progress=="number"&&e?.(`Reading document on device (${Math.round(r.progress*100)}%)\u2026`)}});return{ok:!0,text:i?.data?.text||"",parsed:Gv(i?.data?.text||"")}}catch{return{ok:!1,text:"",parsed:{}}}}function ea(){try{ys?.getTracks().forEach(n=>n.stop())}catch{}ys=null}async function Mg(n){if(ea(),!navigator.mediaDevices?.getUserMedia)return!1;let e=(t,i=3500)=>Promise.race([t,new Promise((r,a)=>setTimeout(()=>a(new Error("timeout")),i))]);try{ys=await e(navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"environment",width:{ideal:1920},height:{ideal:1080}}}))}catch{try{ys=await e(navigator.mediaDevices.getUserMedia({audio:!1,video:!0}),2e3)}catch{return!1}}return n&&(n.srcObject=ys,await n.play().catch(()=>{})),!0}function Tg(n,e=!0){if(!n||!n.videoWidth)return null;let t=document.createElement("canvas"),i=Math.min(1600,n.videoWidth),r=Math.round(i/n.videoWidth*n.videoHeight);t.width=i,t.height=r;let a=t.getContext("2d");e&&(a.filter="contrast(1.22) brightness(1.04) saturate(0.85)"),a.drawImage(n,0,0,i,r);let s=t.toDataURL("image/jpeg",.88),o=Uint8Array.from(atob(s.split(",")[1]),c=>c.charCodeAt(0));return{dataUrl:s,sha256:zt(o),fileName:`Flatloop-Scan-${new Date().toISOString().slice(0,10)}.jpg`}}function Cg(n="bill",e="Point rear camera at invoice or document",t=!0){return`<div class="scannerWrap"><div class="scannerViewfinder"><video id="docScannerVideo" class="scannerVideo" autoplay playsinline muted></video><div class="scannerReticle" aria-hidden="true"><span></span><span></span><span></span><span></span></div><div class="scannerStatus" id="docScannerStatus">${M(e)}</div></div><div class="pair"><button type="button" class="primary" data-do="captureDocScan" data-val="${M(n)}">${q("Camera",16)} Capture &amp; Read On-Device</button><button type="button" class="soft" data-do="${n==="doc"?"pickDocUpload":"pickBillScan"}">${q("Upload",16)} Choose Photo / PDF</button></div><label class="checkRow"><input type="checkbox" id="scanEnhanceToggle" ${t?"checked":""} /> <span>Auto-enhance document contrast for crisp OCR reading</span></label><p class="hubSub">All scanning and OCR text extraction run privately on this device. Every capture is sealed with a SHA-256 digest.</p></div>`}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Jg=0,kf=1,jg=2;var Xs=1,Qg=2,Ea=3,nr=0,yn=1,hi=2,Dr=0,Ra=1,Ff=2,Nf=3,Uf=4,e0=5;var Lr=100,t0=101,n0=102,i0=103,r0=104,a0=200,s0=201,o0=202,l0=203,Of=204,Bf=205,c0=206,d0=207,u0=208,h0=209,f0=210,p0=211,m0=212,g0=213,x0=214,Sl=0,wl=1,Ml=2,ma=3,Tl=4,Cl=5,Al=6,El=7,zf=0,v0=1,y0=2,fi=0,Hf=1,Vf=2,Gf=3,Wf=4,qf=5,Xf=6,$f=7;var Yf=300,Ir=301,Pa=302,ec=303,tc=304,Rl=1e3,si=1001,Pl=1002,nn=1003,b0=1004;var $s=1005;var xn=1006,nc=1007;var Di=1008;var Sn=1009,Kf=1010,Zf=1011,Da=1012,ic=1013,Qn=1014,ei=1015,ti=1016,rc=1017,ac=1018,kr=1020,Jf=35902,jf=35899,Qf=1021,ep=1022,ni=1023,Ei=1026,Li=1027,tp=1028,sc=1029,ir=1030,oc=1031;var lc=1033,Ys=33776,Ks=33777,Zs=33778,Js=33779,cc=35840,dc=35841,uc=35842,hc=35843,fc=36196,pc=37492,mc=37496,gc=37488,xc=37489,js=37490,vc=37491,yc=37808,bc=37809,_c=37810,Sc=37811,wc=37812,Mc=37813,Tc=37814,Cc=37815,Ac=37816,Ec=37817,Rc=37818,Pc=37819,Dc=37820,Lc=37821,Ic=36492,kc=36494,Fc=36495,Nc=36283,Uc=36284,Qs=36285,Oc=36286;var Cs=2300,Dl=2301,bl=2302,Cf=2303,Af=2400,Ef=2401,Rf=2402;var _0=3200;var Bc=0,S0=1,Ii="",Pn="srgb",As="srgb-linear",Es="linear",yt="srgb";var _l=7680;var w0=519,M0=512,T0=513,C0=514,np=515,A0=516,E0=517,ip=518,rp=519,R0=35044;var ap="300 es",Gn=2e3,ga=2001;function Wv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Rs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function P0(){let n=Rs("canvas");return n.style.display="block",n}var Ag={},xa=null;function sp(...n){let e="THREE."+n.shift();xa?xa("log",e,...n):console.log(e,...n)}function D0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=D0(n);let e="THREE."+n.shift();if(xa)xa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=D0(n);let e="THREE."+n.shift();if(xa)xa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Cr(...n){let e=n.join(" ");e in Ag||(Ag[e]=!0,Ye(...n))}function L0(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var I0={[Sl]:Sl,[Ml]:Al,[Tl]:Tl,[ma]:Cl,[wl]:wl,[Al]:Ml,[El]:El,[Cl]:ma},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eg=1234567,Ms=Math.PI/180,va=180/Math.PI;function La(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function op(n,e){return(n%e+e)%e}function Xv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function $v(n,e,t){return n!==e?(t-n)/(e-n):0}function Ts(n,e,t){return(1-t)*n+t*e}function Yv(n,e,t,i){return Ts(n,e,1-Math.exp(-t*i))}function Kv(n,e=1){return e-Math.abs(op(n,e*2)-e)}function Zv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Jv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qv(n,e){return n+Math.random()*(e-n)}function ey(n){return n*(.5-Math.random())}function ty(n){n!==void 0&&(Eg=n);let e=Eg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ny(n){return n*Ms}function iy(n){return n*va}function ry(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ay(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sy(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),d=s((e+i)/2),h=a((e-i)/2),u=s((e-i)/2),f=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*d,c*h,c*u,o*l);break;case"YZY":n.set(c*u,o*d,c*h,o*l);break;case"ZXZ":n.set(c*h,c*u,o*d,o*l);break;case"XZX":n.set(o*d,c*m,c*f,o*l);break;case"YXY":n.set(c*f,o*d,c*m,o*l);break;case"ZYZ":n.set(c*m,c*f,o*d,o*l);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function cp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function k0(n,e){if(e.constructor===Float32Array)return n;let t=cp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function F0(n,e){if(e.constructor===Float32Array)return n;let t=cp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var zc={DEG2RAD:Ms,RAD2DEG:va,generateUUID:La,clamp:ot,euclideanModulo:op,mapLinear:Xv,inverseLerp:$v,lerp:Ts,damp:Yv,pingpong:Kv,smoothstep:Zv,smootherstep:Jv,randInt:jv,randFloat:Qv,randFloatSpread:ey,seededRandom:ty,degToRad:ny,radToDeg:iy,isPowerOfTwo:ry,ceilPowerOfTwo:ay,floorPowerOfTwo:lp,setQuaternionFromProperEuler:sy,normalize:F0,denormalize:k0},pp=class pp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pp.prototype.isVector2=!0;var at=pp,di=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],d=i[r+2],h=i[r+3],u=a[s+0],f=a[s+1],m=a[s+2],v=a[s+3];if(h!==v||c!==u||l!==f||d!==m){let g=c*u+l*f+d*m+h*v;g<0&&(u=-u,f=-f,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),T=Math.sin(y);p=Math.sin(p*y)/T,o=Math.sin(o*y)/T,c=c*p+u*o,l=l*p+f*o,d=d*p+m*o,h=h*p+v*o}else{c=c*p+u*o,l=l*p+f*o,d=d*p+m*o,h=h*p+v*o;let y=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=y,l*=y,d*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],d=i[r+3],h=a[s],u=a[s+1],f=a[s+2],m=a[s+3];return e[t]=o*m+d*h+c*f-l*u,e[t+1]=c*m+d*u+l*h-o*f,e[t+2]=l*m+d*f+o*u-c*h,e[t+3]=d*m-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(r/2),h=o(a/2),u=c(i/2),f=c(r/2),m=c(a/2);switch(s){case"XYZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"YZX":this._x=u*d*h+l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h-u*f*m;break;case"XZY":this._x=u*d*h-l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h+u*f*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(s-r)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(a-l)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(s-r)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+s*o+r*l-a*c,this._y=r*d+s*c+a*o-i*l,this._z=a*d+s*l+i*c-r*o,this._w=s*d-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mp=class mp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),d=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+c*l+s*h-o*d,this.y=i+c*d+o*l-a*h,this.z=r+c*h+a*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sf.copy(this).projectOnVector(e),this.sub(sf)}reflect(e){return this.sub(sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mp.prototype.isVector3=!0;var z=mp,sf=new z,Rg=new di,gp=class gp{constructor(e,t,i,r,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],f=i[5],m=i[8],v=r[0],g=r[3],p=r[6],y=r[1],T=r[4],b=r[7],A=r[2],C=r[5],x=r[8];return a[0]=s*v+o*y+c*A,a[3]=s*g+o*T+c*C,a[6]=s*p+o*b+c*x,a[1]=l*v+d*y+h*A,a[4]=l*g+d*T+h*C,a[7]=l*p+d*b+h*x,a[2]=u*v+f*y+m*A,a[5]=u*g+f*T+m*C,a[8]=u*p+f*b+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-i*a*d+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*s-o*l,u=o*c-d*a,f=l*a-s*c,m=t*h+i*u+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(r*l-d*i)*v,e[2]=(o*i-r*s)*v,e[3]=u*v,e[4]=(d*t-r*c)*v,e[5]=(r*a-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return Cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(of.makeScale(e,t)),this}rotate(e){return Cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(of.makeRotation(-e)),this}translate(e,t){return Cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gp.prototype.isMatrix3=!0;var Je=gp,of=new Je,Pg=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dg=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oy(){let n={enabled:!0,workingColorSpace:As,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===yt&&(r.r=Ai(r.r),r.g=Ai(r.g),r.b=Ai(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===yt&&(r.r=pa(r.r),r.g=pa(r.g),r.b=pa(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ii?Es:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[As]:{primaries:e,whitePoint:i,transfer:Es,toXYZ:Pg,fromXYZ:Dg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Pg,fromXYZ:Dg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var ut=oy();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ta,Ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ta===void 0&&(ta=Rs("canvas")),ta.width=e.width,ta.height=e.height;let r=ta.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ta}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Ai(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ai(t[i]/255)*255):t[i]=Ai(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ly=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=La(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(lf(r[s].image)):a.push(lf(r[s]))}else a=lf(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function lf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ll.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var cy=0,cf=new z,_n=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,r=si,a=xn,s=Di,o=ni,c=Sn,l=n.DEFAULT_ANISOTROPY,d=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=La(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cf).x}get height(){return this.source.getSize(cf).y}get depth(){return this.source.getSize(cf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rl:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rl:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Yf;_n.DEFAULT_ANISOTROPY=1;var xp=class xp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,b=(f+1)/2,A=(p+1)/2,C=(d+u)/4,x=(h+v)/4,S=(m+g)/4;return T>b&&T>A?T<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(T),r=C/i,a=x/i):b>A?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=C/r,a=S/r):A<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),i=x/a,r=S/a),this.set(i,r,a,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xp.prototype.isVector4=!0;var kt=xp,Il=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new _n({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Il{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ps=class extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ql=class Ql{constructor(e,t,i,r,a,s,o,c,l,d,h,u,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,d,h,u,f,m,v,g)}set(e,t,i,r,a,s,o,c,l,d,h,u,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=a,p[5]=s,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ql().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/na.setFromMatrixColumn(e,0).length(),a=1/na.setFromMatrixColumn(e,1).length(),s=1/na.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let u=s*d,f=s*h,m=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=m+f*l,t[10]=s*c}else if(e.order==="YXZ"){let u=c*d,f=c*h,m=l*d,v=l*h;t[0]=u+v*o,t[4]=m*o-f,t[8]=s*l,t[1]=s*h,t[5]=s*d,t[9]=-o,t[2]=f*o-m,t[6]=v+u*o,t[10]=s*c}else if(e.order==="ZXY"){let u=c*d,f=c*h,m=l*d,v=l*h;t[0]=u-v*o,t[4]=-s*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*d,t[9]=v-u*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let u=s*d,f=s*h,m=o*d,v=o*h;t[0]=c*d,t[4]=m*l-f,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let u=s*c,f=s*l,m=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=m*h+f,t[1]=h,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+m,t[10]=u-v*h}else if(e.order==="XZY"){let u=s*c,f=s*l,m=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=s*d,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dy,e,uy)}lookAt(e,t,i){let r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Gi.crossVectors(i,En),Gi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Gi.crossVectors(i,En)),Gi.normalize(),el.crossVectors(En,Gi),r[0]=Gi.x,r[4]=el.x,r[8]=En.x,r[1]=Gi.y,r[5]=el.y,r[9]=En.y,r[2]=Gi.z,r[6]=el.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],y=i[3],T=i[7],b=i[11],A=i[15],C=r[0],x=r[4],S=r[8],L=r[12],R=r[1],I=r[5],F=r[9],W=r[13],P=r[2],B=r[6],Y=r[10],O=r[14],se=r[3],X=r[7],ne=r[11],ae=r[15];return a[0]=s*C+o*R+c*P+l*se,a[4]=s*x+o*I+c*B+l*X,a[8]=s*S+o*F+c*Y+l*ne,a[12]=s*L+o*W+c*O+l*ae,a[1]=d*C+h*R+u*P+f*se,a[5]=d*x+h*I+u*B+f*X,a[9]=d*S+h*F+u*Y+f*ne,a[13]=d*L+h*W+u*O+f*ae,a[2]=m*C+v*R+g*P+p*se,a[6]=m*x+v*I+g*B+p*X,a[10]=m*S+v*F+g*Y+p*ne,a[14]=m*L+v*W+g*O+p*ae,a[3]=y*C+T*R+b*P+A*se,a[7]=y*x+T*I+b*B+A*X,a[11]=y*S+T*F+b*Y+A*ne,a[15]=y*L+T*W+b*O+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15],y=c*f-l*u,T=o*f-l*h,b=o*u-c*h,A=s*f-l*d,C=s*u-c*d,x=s*h-o*d;return t*(v*y-g*T+p*b)-i*(m*y-g*A+p*C)+r*(m*T-v*A+p*x)-a*(m*b-v*C+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(s*d-o*l)-i*(a*d-o*c)+r*(a*l-s*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],y=t*o-i*s,T=t*c-r*s,b=t*l-a*s,A=i*c-r*o,C=i*l-a*o,x=r*l-a*c,S=d*v-h*m,L=d*g-u*m,R=d*p-f*m,I=h*g-u*v,F=h*p-f*v,W=u*p-f*g,P=y*W-T*F+b*I+A*R-C*L+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return e[0]=(o*W-c*F+l*I)*B,e[1]=(r*F-i*W-a*I)*B,e[2]=(v*x-g*C+p*A)*B,e[3]=(u*C-h*x-f*A)*B,e[4]=(c*R-s*W-l*L)*B,e[5]=(t*W-r*R+a*L)*B,e[6]=(g*b-m*x-p*T)*B,e[7]=(d*x-u*b+f*T)*B,e[8]=(s*F-o*R+l*S)*B,e[9]=(i*R-t*F-a*S)*B,e[10]=(m*C-v*b+p*y)*B,e[11]=(h*b-d*C-f*y)*B,e[12]=(o*L-s*I-c*S)*B,e[13]=(t*I-i*L+r*S)*B,e[14]=(v*T-m*A-g*y)*B,e[15]=(d*A-h*T+u*y)*B,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,d=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+i,d*c-r*s,0,l*c-r*o,d*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,d=s+s,h=o+o,u=a*l,f=a*d,m=a*h,v=s*d,g=s*h,p=o*h,y=c*l,T=c*d,b=c*h,A=i.x,C=i.y,x=i.z;return r[0]=(1-(v+p))*A,r[1]=(f+b)*A,r[2]=(m-T)*A,r[3]=0,r[4]=(f-b)*C,r[5]=(1-(u+p))*C,r[6]=(g+y)*C,r[7]=0,r[8]=(m+T)*x,r[9]=(g-y)*x,r[10]=(1-(u+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=na.set(r[0],r[1],r[2]).length(),o=na.set(r[4],r[5],r[6]).length(),c=na.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Kn.copy(this);let l=1/s,d=1/o,h=1/c;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=d,Kn.elements[5]*=d,Kn.elements[6]*=d,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,r,a,s,o=Gn,c=!1){let l=this.elements,d=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r),m,v;if(c)m=a/(s-a),v=s*a/(s-a);else if(o===Gn)m=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===ga)m=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Gn,c=!1){let l=this.elements,d=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r),m,v;if(c)m=1/(s-a),v=s/(s-a);else if(o===Gn)m=-2/(s-a),v=-(s+a)/(s-a);else if(o===ga)m=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ql.prototype.isMatrix4=!0;var Lt=Ql,na=new z,Kn=new Lt,dy=new z(0,0,0),uy=new z(1,1,1),Gi=new z,el=new z,En=new z,Lg=new Lt,Ig=new di,Ri=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],d=r[9],h=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ig.setFromEuler(this),this.setFromQuaternion(Ig,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hy=0,kg=new z,ia=new di,Si=new Lt,tl=new z,bs=new z,fy=new z,py=new di,Fg=new z(1,0,0),Ng=new z(0,1,0),Ug=new z(0,0,1),Og={type:"added"},my={type:"removed"},ra={type:"childadded",child:null},df={type:"childremoved",child:null},vn=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=La(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Ri,i=new di,r=new z(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Je}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(Fg,e)}rotateY(e){return this.rotateOnAxis(Ng,e)}rotateZ(e){return this.rotateOnAxis(Ug,e)}translateOnAxis(e,t){return kg.copy(e).applyQuaternion(this.quaternion),this.position.add(kg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fg,e)}translateY(e){return this.translateOnAxis(Ng,e)}translateZ(e){return this.translateOnAxis(Ug,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tl.copy(e):tl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(bs,tl,this.up):Si.lookAt(tl,bs,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),ia.setFromRotationMatrix(Si),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Og),ra.child=e,this.dispatchEvent(ra),ra.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(my),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Og),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,fy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,py,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),d=s(e.images),h=s(e.shapes),u=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new z(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gy={type:"move"},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new oi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},N0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},nl={h:0,s:0,l:0};function uf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=op(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=uf(s,a,e+1/3),this.g=uf(s,a,e),this.b=uf(s,a,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=Pn){function i(a){a!==void 0&&parseFloat(a)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=N0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return ut.workingToColorSpace(hn.copy(this),e),Math.round(ot(hn.r*255,0,255))*65536+Math.round(ot(hn.g*255,0,255))*256+Math.round(ot(hn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(hn.copy(this),t);let i=hn.r,r=hn.g,a=hn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,d=(o+s)/2;if(o===s)c=0,l=0;else{let h=s-o;switch(l=d<=.5?h/(s+o):h/(2-s-o),s){case i:c=(r-a)/h+(r<a?6:0);break;case r:c=(a-i)/h+2;break;case a:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Pn){ut.workingToColorSpace(hn.copy(this),e);let t=hn.r,i=hn.g,r=hn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(nl);let i=Ts(Wi.h,nl.h,t),r=Ts(Wi.s,nl.s,t),a=Ts(Wi.l,nl.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new et;et.NAMES=N0;var _a=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new z,wi=new z,hf=new z,Mi=new z,aa=new z,sa=new z,Bg=new z,ff=new z,pf=new z,mf=new z,gf=new kt,xf=new kt,vf=new kt,Yi=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zn.subVectors(e,t),r.cross(Zn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Zn.subVectors(r,t),wi.subVectors(i,t),hf.subVectors(e,t);let s=Zn.dot(Zn),o=Zn.dot(wi),c=Zn.dot(hf),l=wi.dot(wi),d=wi.dot(hf),h=s*l-o*o;if(h===0)return a.set(0,0,0),null;let u=1/h,f=(l*c-o*d)*u,m=(s*d-o*c)*u;return a.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Mi.x),c.addScaledVector(s,Mi.y),c.addScaledVector(o,Mi.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return gf.setScalar(0),xf.setScalar(0),vf.setScalar(0),gf.fromBufferAttribute(e,t),xf.fromBufferAttribute(e,i),vf.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(gf,a.x),s.addScaledVector(xf,a.y),s.addScaledVector(vf,a.z),s}static isFrontFacing(e,t,i,r){return Zn.subVectors(i,t),wi.subVectors(e,t),Zn.cross(wi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;aa.subVectors(r,i),sa.subVectors(a,i),ff.subVectors(e,i);let c=aa.dot(ff),l=sa.dot(ff);if(c<=0&&l<=0)return t.copy(i);pf.subVectors(e,r);let d=aa.dot(pf),h=sa.dot(pf);if(d>=0&&h<=d)return t.copy(r);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return s=c/(c-d),t.copy(i).addScaledVector(aa,s);mf.subVectors(e,a);let f=aa.dot(mf),m=sa.dot(mf);if(m>=0&&f<=m)return t.copy(a);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(sa,o);let g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return Bg.subVectors(a,r),o=(h-d)/(h-d+(f-m)),t.copy(r).addScaledVector(Bg,o);let p=1/(g+v+u);return s=v*p,o=u*p,t.copy(i).addScaledVector(aa,s).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ki=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Jn):Jn.fromBufferAttribute(a,s),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),il.copy(i.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),rl.subVectors(this.max,_s),oa.subVectors(e.a,_s),la.subVectors(e.b,_s),ca.subVectors(e.c,_s),qi.subVectors(la,oa),Xi.subVectors(ca,la),Sr.subVectors(oa,ca);let t=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-Sr.z,Sr.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,Sr.z,0,-Sr.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-Sr.y,Sr.x,0];return!yf(t,oa,la,ca,rl)||(t=[1,0,0,0,1,0,0,0,1],!yf(t,oa,la,ca,rl))?!1:(al.crossVectors(qi,Xi),t=[al.x,al.y,al.z],yf(t,oa,la,ca,rl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new z,new z,new z,new z,new z,new z,new z,new z],Jn=new z,il=new Ki,oa=new z,la=new z,ca=new z,qi=new z,Xi=new z,Sr=new z,_s=new z,rl=new z,al=new z,wr=new z;function yf(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){wr.fromArray(n,a);let o=r.x*Math.abs(wr.x)+r.y*Math.abs(wr.y)+r.z*Math.abs(wr.z),c=e.dot(wr),l=t.dot(wr),d=i.dot(wr);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Xt=new z,sl=new at,xy=0,li=class extends ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=R0,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?cp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):k0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):F0(e,this.array)}};var Ls=class extends li{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Is=class extends li{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var It=class extends li{constructor(e,t,i){super(new Float32Array(e),t,i)}},vy=new Ki,Ss=new z,bf=new z,Sa=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vy.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ss,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(bf)),this.expandByPoint(Ss.copy(e.center).sub(bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yy=0,Vn=new Lt,_f=new vn,da=new z,Rn=new Ki,ws=new Ki,tn=new z,Wn=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=La(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wv(e)?Is:Ls)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return _f.lookAt(e),_f.updateMatrix(),this.applyMatrix4(_f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Rn.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Rn.min,ws.min),Rn.expandByPoint(tn),tn.addVectors(Rn.max,ws.max),Rn.expandByPoint(tn)):(Rn.expandByPoint(ws.min),Rn.expandByPoint(ws.max))}Rn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)tn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(tn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)tn.fromBufferAttribute(o,l),c&&(da.fromBufferAttribute(e,l),tn.add(da)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new li(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new z,c[L]=new z;let d=new z,h=new z,u=new z,f=new at,m=new at,v=new at,g=new z,p=new z;function y(L,R,I){l[L]=l[R]=l[I]=1,d.fromBufferAttribute(i,L),h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,I),f.fromBufferAttribute(a,L),m.fromBufferAttribute(a,R),v.fromBufferAttribute(a,I),h.sub(d),u.sub(d),m.sub(f),v.sub(f);let F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(F),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(F),o[L].add(g),o[R].add(g),o[I].add(g),c[L].add(p),c[R].add(p),c[I].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,R=T.length;L<R;++L){let I=T[L],F=I.start,W=I.count;for(let P=F,B=F+W;P<B;P+=3)y(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let b=new z,A=new z,C=new z,x=new z;function S(L){C.fromBufferAttribute(r,L),x.copy(C);let R=o[L];b.copy(R),b.sub(C.multiplyScalar(C.dot(R))).normalize(),A.crossVectors(x,R);let F=A.dot(c[L])<0?-1:1;s.setXYZW(L,b.x,b.y,b.z,F)}for(let L=0,R=i.count;L<R;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new li(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new z,a=new z,s=new z,o=new z,c=new z,l=new z,d=new z,h=new z;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),d.subVectors(s,a),h.subVectors(r,a),d.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),h.subVectors(r,a),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d),f=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let p=0;p<d;p++)u[m++]=l[f++]}return new li(u,d,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let d=0,h=l.length;d<h;d++){let u=l[d],f=e(u,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(r[c]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let d=r[l];this.setAttribute(l,d.clone(t))}let a=e.morphAttributes;for(let l in a){let d=[],h=a[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,d=s.length;l<d;l++){let h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sf=new z,by=new z,_y=new Je,jn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Sf.subVectors(i,t).cross(by.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Sf),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_y.getNormalMatrix(e),r=this.coplanarPoint(Sf).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sy=0,Zi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=La(),this.name="",this.type="Material",this.blending=Ra,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Of,this.blendDst=Bf,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new jn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ci=new z,wf=new z,ol=new z,ll=new z,Fl=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){wf.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(wf);let a=e.distanceTo(t)*.5,s=-this.direction.dot(ol),o=ll.dot(this.direction),c=-ll.dot(ol),l=ll.lengthSq(),d=Math.abs(1-s*s),h,u,f,m;if(d>0)if(h=s*c-o,u=s*o-c,m=a*d,h>=0)if(u>=-m)if(u<=m){let v=1/d;h*=v,u*=v,f=h*(h+s*u+2*o)+u*(s*h+u+2*c)+l}else u=a,h=Math.max(0,-(s*u+o)),f=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(s*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-s*a+o)),u=h>0?-a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(h=Math.max(0,-(s*a+o)),u=h>0?a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l);else u=s>0?-a:a,h=Math.max(0,-(s*u+o)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(wf).addScaledVector(ol,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-s.x,u=e.y-s.y,f=e.z-s.z,m=t.x-s.x,v=t.y-s.y,g=t.z-s.z,p=i.x-s.x,y=i.y-s.y,T=i.z-s.z,b=Math.abs(c),A=Math.abs(l),C=Math.abs(d),x,S,L,R,I,F,W,P,B,Y,O,se;if(b>=A&&b>=C?(L=c,F=h,B=m,se=p,c>=0?(x=l,S=d,R=u,I=f,W=v,P=g,Y=y,O=T):(x=d,S=l,R=f,I=u,W=g,P=v,Y=T,O=y)):A>=C?(L=l,F=u,B=v,se=y,l>=0?(x=d,S=c,R=f,I=h,W=g,P=m,Y=T,O=p):(x=c,S=d,R=h,I=f,W=m,P=g,Y=p,O=T)):(L=d,F=f,B=g,se=T,d>=0?(x=c,S=l,R=h,I=u,W=m,P=v,Y=p,O=y):(x=l,S=c,R=u,I=h,W=v,P=m,Y=y,O=p)),L===0)return null;let X=x/L,ne=S/L,ae=1/L,Pe=R-X*F,Ve=I-ne*F,K=W-X*B,le=P-ne*B,Te=Y-X*se,Fe=O-ne*se,ve=Te*le-Fe*K,Ke=Pe*Fe-Ve*Te,Mt=K*Ve-le*Pe;if(r){if(ve<0||Ke<0||Mt<0)return null}else if((ve<0||Ke<0||Mt<0)&&(ve>0||Ke>0||Mt>0))return null;let Ne=ve+Ke+Mt;if(Ne===0)return null;let st=ae*(ve*F+Ke*B+Mt*se);return(Ne>0?st<0:st>0)?null:this.at(st/Ne,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nl=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zg=new Lt,Mr=new Fl,cl=new Sa,Hg=new z,dl=new z,ul=new z,hl=new z,Mf=new z,fl=new z,Vg=new z,pl=new z,fn=class extends vn{constructor(e=new Wn,t=new Nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){fl.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let d=o[c],h=a[c];d!==0&&(Mf.fromBufferAttribute(h,e),s?fl.addScaledVector(Mf,d):fl.addScaledVector(Mf.sub(t),d))}t.add(fl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(a),Mr.copy(e.ray).recast(e.near),!(cl.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(cl,Hg)===null||Mr.origin.distanceToSquared(Hg)>(e.far-e.near)**2))&&(zg.copy(a).invert(),Mr.copy(e.ray).applyMatrix4(zg),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=s[g.materialIndex],y=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,A=T;b<A;b+=3){let C=o.getX(b),x=o.getX(b+1),S=o.getX(b+2);r=ml(this,p,e,i,l,d,h,C,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);r=ml(this,s,e,i,l,d,h,y,T,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=s[g.materialIndex],y=Math.max(g.start,f.start),T=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,A=T;b<A;b+=3){let C=b,x=b+1,S=b+2;r=ml(this,p,e,i,l,d,h,C,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=g,T=g+1,b=g+2;r=ml(this,s,e,i,l,d,h,y,T,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function wy(n,e,t,i,r,a,s,o){let c;if(e.side===yn?c=i.intersectTriangle(s,a,r,!0,o):c=i.intersectTriangle(r,a,s,e.side===nr,o),c===null)return null;pl.copy(o),pl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(pl);return l<t.near||l>t.far?null:{distance:l,point:pl.clone(),object:n}}function ml(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,dl),n.getVertexPosition(c,ul),n.getVertexPosition(l,hl);let d=wy(n,e,t,i,dl,ul,hl,Vg);if(d){let h=new z;Yi.getBarycoord(Vg,dl,ul,hl,h),r&&(d.uv=Yi.getInterpolatedAttribute(r,o,c,l,h,new at)),a&&(d.uv1=Yi.getInterpolatedAttribute(a,o,c,l,h,new at)),s&&(d.normal=Yi.getInterpolatedAttribute(s,o,c,l,h,new z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new z,materialIndex:0};Yi.getNormal(dl,ul,hl,u.normal),d.face=u,d.barycoord=h}return d}var Ul=class extends _n{constructor(e=null,t=1,i=1,r,a,s,o,c,l=nn,d=nn,h,u){super(null,s,o,c,l,d,r,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=new Sa,My=new at(.5,.5),gl=new z,Ji=class{constructor(e=new jn,t=new jn,i=new jn,r=new jn,a=new jn,s=new jn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gn,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],d=a[4],h=a[5],u=a[6],f=a[7],m=a[8],v=a[9],g=a[10],p=a[11],y=a[12],T=a[13],b=a[14],A=a[15];if(r[0].setComponents(l-s,f-d,p-m,A-y).normalize(),r[1].setComponents(l+s,f+d,p+m,A+y).normalize(),r[2].setComponents(l+o,f+h,p+v,A+T).normalize(),r[3].setComponents(l-o,f-h,p-v,A-T).normalize(),i)r[4].setComponents(c,u,g,b).normalize(),r[5].setComponents(l-c,f-u,p-g,A-b).normalize();else if(r[4].setComponents(l-c,f-u,p-g,A-b).normalize(),t===Gn)r[5].setComponents(l+c,f+u,p+g,A+b).normalize();else if(t===ga)r[5].setComponents(c,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);let t=My.distanceTo(e.center);return Tr.radius=.7071067811865476+t,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(gl.x=r.normal.x>0?e.max.x:e.min.x,gl.y=r.normal.y>0?e.max.y:e.min.y,gl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gg=new Lt,Ol=class n{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Gg.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ji),i[r].setFromProjectionMatrix(Gg,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ji),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ks=class extends _n{constructor(e=[],t=Ir,i,r,a,s,o,c,l,d){super(e,t,i,r,a,s,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Pi=class extends _n{constructor(e,t,i=Qn,r,a,s,o=nn,c=nn,l,d=Ei,h=1){if(d!==Ei&&d!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,r,a,s,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fs=class extends Pi{constructor(e,t=Qn,i=Ir,r,a,s=nn,o=nn,c,l=Ei){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,r,a,s,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ns=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wa=class n extends Wn{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],d=[],h=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(h,2));function m(v,g,p,y,T,b,A,C,x,S,L){let R=b/x,I=A/S,F=b/2,W=A/2,P=C/2,B=x+1,Y=S+1,O=0,se=0,X=new z;for(let ne=0;ne<Y;ne++){let ae=ne*I-W;for(let Pe=0;Pe<B;Pe++){let Ve=Pe*R-F;X[v]=Ve*y,X[g]=ae*T,X[p]=P,l.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[p]=C>0?1:-1,d.push(X.x,X.y,X.z),h.push(Pe/x),h.push(1-ne/S),O+=1}}for(let ne=0;ne<S;ne++)for(let ae=0;ae<x;ae++){let Pe=u+ae+B*ne,Ve=u+ae+B*(ne+1),K=u+(ae+1)+B*(ne+1),le=u+(ae+1)+B*ne;c.push(Pe,Ve,le),c.push(Ve,K,le),se+=6}o.addGroup(f,se,L),f+=se,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Us=class n extends Wn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),l(i),d(),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(a.slice(),3)),this.setAttribute("uv",new It(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new z,b=new z,A=new z;for(let C=0;C<t.length;C+=3)f(t[C+0],T),f(t[C+1],b),f(t[C+2],A),c(T,b,A,y)}function c(y,T,b,A){let C=A+1,x=[];for(let S=0;S<=C;S++){x[S]=[];let L=y.clone().lerp(b,S/C),R=T.clone().lerp(b,S/C),I=C-S;for(let F=0;F<=I;F++)F===0&&S===C?x[S][F]=L:x[S][F]=L.clone().lerp(R,F/I)}for(let S=0;S<C;S++)for(let L=0;L<2*(C-S)-1;L++){let R=Math.floor(L/2);L%2===0?(u(x[S][R+1]),u(x[S+1][R]),u(x[S][R])):(u(x[S][R+1]),u(x[S+1][R+1]),u(x[S+1][R]))}}function l(y){let T=new z;for(let b=0;b<a.length;b+=3)T.x=a[b+0],T.y=a[b+1],T.z=a[b+2],T.normalize().multiplyScalar(y),a[b+0]=T.x,a[b+1]=T.y,a[b+2]=T.z}function d(){let y=new z;for(let T=0;T<a.length;T+=3){y.x=a[T+0],y.y=a[T+1],y.z=a[T+2];let b=g(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;s.push(b,1-A)}m(),h()}function h(){for(let y=0;y<s.length;y+=6){let T=s[y+0],b=s[y+2],A=s[y+4],C=Math.max(T,b,A),x=Math.min(T,b,A);C>.9&&x<.1&&(T<.2&&(s[y+0]+=1),b<.2&&(s[y+2]+=1),A<.2&&(s[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,T){let b=y*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function m(){let y=new z,T=new z,b=new z,A=new z,C=new at,x=new at,S=new at;for(let L=0,R=0;L<a.length;L+=9,R+=6){y.set(a[L+0],a[L+1],a[L+2]),T.set(a[L+3],a[L+4],a[L+5]),b.set(a[L+6],a[L+7],a[L+8]),C.set(s[R+0],s[R+1]),x.set(s[R+2],s[R+3]),S.set(s[R+4],s[R+5]),A.copy(y).add(T).add(b).divideScalar(3);let I=g(A);v(C,R+0,y,I),v(x,R+2,T,I),v(S,R+4,b,I)}}function v(y,T,b,A){A<0&&y.x===1&&(s[T]=y.x-1),b.x===0&&b.z===0&&(s[T]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ar=class n extends Us{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ma=class n extends Us{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Os=class n extends Wn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,d=c+1,h=e/o,u=t/c,f=[],m=[],v=[],g=[];for(let p=0;p<d;p++){let y=p*u-s;for(let T=0;T<l;T++){let b=T*h-a;m.push(b,-y,0),v.push(0,0,1),g.push(T/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let T=y+l*p,b=y+l*(p+1),A=y+1+l*(p+1),C=y+1+l*p;f.push(T,b,C),f.push(b,A,C)}this.setIndex(f),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bs=class n extends Wn{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,d=[],h=new z,u=new z,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let y=[],T=p/i,b=s+T*o,A=e*Math.cos(b),C=Math.sqrt(e*e-A*A),x=0;p===0&&s===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let L=S/t,R=r+L*a;h.x=-C*Math.cos(R),h.y=A,h.z=C*Math.sin(R),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(L+x,1-T),y.push(l++)}d.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let T=d[p][y+1],b=d[p][y],A=d[p+1][y],C=d[p+1][y+1];(p!==0||s>0)&&f.push(T,b,C),(p!==i-1||c<Math.PI)&&f.push(b,A,C)}this.setIndex(f),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Er=class n extends Wn{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],d=[],h=[],u=new z,f=new z,m=new z;for(let v=0;v<=i;v++){let g=s+v/i*o;for(let p=0;p<=r;p++){let y=p/r*a;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),m.subVectors(f,u).normalize(),d.push(m.x,m.y,m.z),h.push(p/r),h.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){let p=(r+1)*v+g-1,y=(r+1)*(v-1)+g-1,T=(r+1)*(v-1)+g,b=(r+1)*v+g;c.push(p,y,b),c.push(y,T,b)}this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},zs=class n extends Wn{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],l=[],d=[],h=new z,u=new z,f=new z,m=new z,v=new z,g=new z,p=new z;for(let T=0;T<=i;++T){let b=T/i*a*Math.PI*2;y(b,a,s,e,f),y(b+.01,a,s,e,m),g.subVectors(m,f),p.addVectors(m,f),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let A=0;A<=r;++A){let C=A/r*Math.PI*2,x=-t*Math.cos(C),S=t*Math.sin(C);h.x=f.x+(x*p.x+S*v.x),h.y=f.y+(x*p.y+S*v.y),h.z=f.z+(x*p.z+S*v.z),c.push(h.x,h.y,h.z),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),d.push(T/i),d.push(A/r)}}for(let T=1;T<=i;T++)for(let b=1;b<=r;b++){let A=(r+1)*(T-1)+(b-1),C=(r+1)*T+(b-1),x=(r+1)*T+b,S=(r+1)*(T-1)+b;o.push(A,C,S),o.push(C,x,S)}this.setIndex(o),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(d,2));function y(T,b,A,C,x){let S=Math.cos(T),L=Math.sin(T),R=A/b*T,I=Math.cos(R);x.x=C*(2+I)*.5*S,x.y=C*(2+I)*L*.5,x.z=C*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}};function Fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Wg(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Wg(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=Fr(n[t]);for(let r in i)e[r]=i[r]}return e}function Wg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ty(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var U0={clone:Fr,merge:pn},Cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ay=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cy,this.fragmentShader=Ay,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=Ty(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(r.value);break;case"v2":this.uniforms[i].value=new at().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bl=class extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rr=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pr=class extends Rr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zl=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ua(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ji=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vl=class extends ji{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Af,endingEnd:Af}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ef:a=e,o=2*t-i;break;case Rf:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ef:s=e,c=2*i-t;break;case Rf:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=(i-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*d,this._offsetNext=s*d}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,T=(-1-f)*g+(1.5+f)*v+.5*m,b=f*g-f*v;for(let A=0;A!==o;++A)a[A]=p*s[d+A]+y*s[l+A]+T*s[c+A]+b*s[h+A];return a}},Gl=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(i-t)/(r-t),h=1-d;for(let u=0;u!==o;++u)a[u]=s[l+u]*h+s[c+u]*d;return a}},Wl=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ql=class extends ji{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let m=(i-t)/(r-t),v=1-m;for(let g=0;g!==o;++g)a[g]=s[l+g]*v+s[c+g]*m;return a}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let v=s[l+m],g=s[c+m],p=f*u+m*2,y=h[p],T=h[p+1],b=e*u+m*2,A=d[b],C=d[b+1],x=Ry(i,t,y,A,r);a[m]=O0(x,v,T,C,g)}return a}};function O0(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function Ey(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function Ry(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=O0(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=Ey(a,e,t,i,r);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}var Ln=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),xl(e.settings)&&(i.settings={inTangents:ua(e.settings.inTangents,Array),outTangents:ua(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ql(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Dl:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break;case Cf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return Cf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;xl(this.settings)&&(qg(this.settings.inTangents,e),qg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;xl(this.settings)&&(Xg(this.settings.inTangents,e),Xg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){Ze("KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&qv(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){Ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bl,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,u=h-i,f=h+i;for(let m=0;m!==i;++m){let v=t[h+m];if(v!==t[u+m]||v!==t[f+m]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let f=0;f!==i;++f)t[u+f]=t[h+f]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,xl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function qg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Xg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Dl;var Qi=class extends Ln{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Cs;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Ln{constructor(e,t,i,r){super(e,t,i,r)}};Xl.prototype.ValueTypeName="color";var $l=class extends Ln{constructor(e,t,i,r){super(e,t,i,r)}};$l.prototype.ValueTypeName="number";var Yl=class extends ji{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let d=l+o;l!==d;l+=4)di.slerpFlat(a,0,s,l-o,s,l,c);return a}},Hs=class extends Ln{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Ln{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Cs;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Ln{constructor(e,t,i,r){super(e,t,i,r)}};Kl.prototype.ValueTypeName="vector";var Zl=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&r.onStart!==void 0&&r.onStart(d,s,o),a=!0},this.itemEnd=function(d){s++,r.onProgress!==void 0&&r.onProgress(d,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},B0=new Zl,Jl=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Tf=new Lt,$g=new z,Yg=new z,Vs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$g.setFromMatrixPosition(e.matrixWorld),t.position.copy($g),Yg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Tf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Tf,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,c=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===ga||e.reversedDepth?t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Tf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vl=new z,yl=new di,ai=new z,Gs=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vl,yl,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(vl,yl,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new z,Kg=new at,Zg=new at,sn=class extends Gs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Kg,Zg),t.subVectors(Zg,Kg)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ms*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pf=class extends Vs{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},tr=class extends Ta{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Pf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ws=class extends Gs{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Df=class extends Vs{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Df}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ca=class extends Ta{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ha=-90,fa=1,Aa=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sn(ha,fa,e,t);r.layers=this.layers,this.add(r);let a=new sn(ha,fa,e,t);a.layers=this.layers,this.add(a);let s=new sn(ha,fa,e,t);s.layers=this.layers,this.add(s);let o=new sn(ha,fa,e,t);o.layers=this.layers,this.add(o);let c=new sn(ha,fa,e,t);c.layers=this.layers,this.add(c);let l=new sn(ha,fa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},jl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var up="\\[\\]\\.:\\/",Py=new RegExp("["+up+"]","g"),hp="[^"+up+"]",Dy="[^"+up.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",hp),Iy=/(WCOD+)?/.source.replace("WCOD",Dy),ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hp),Fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hp),Ny=new RegExp("^"+Ly+Iy+ky+Fy+"$"),Uy=["material","materials","bones","map"],Lf=class{constructor(e,t,i){let r=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Py,"")}static parseTrackName(e){let t=Ny.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Uy.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Lf;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yR=new Float32Array(1);var vp=class vp{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};vp.prototype.isMatrix2=!0;var If=vp;function fp(n,e,t,i){let r=Oy(i);switch(t){case Qf:return n*e;case tp:return n*e/r.components*r.byteLength;case sc:return n*e/r.components*r.byteLength;case ir:return n*e*2/r.components*r.byteLength;case oc:return n*e*2/r.components*r.byteLength;case ep:return n*e*3/r.components*r.byteLength;case ni:return n*e*4/r.components*r.byteLength;case lc:return n*e*4/r.components*r.byteLength;case Ys:case Ks:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zs:case Js:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:case hc:return Math.max(n,16)*Math.max(e,8)/4;case cc:case uc:return Math.max(n,8)*Math.max(e,8)/2;case fc:case pc:case gc:case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mc:case js:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ic:case kc:case Fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nc:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qs:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oy(n){switch(n){case Sn:case Kf:return{byteLength:1,components:1};case Da:case Zf:case ti:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case Qn:case ic:case ei:return{byteLength:4,components:1};case Jf:case jf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ox(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function zy(n){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let d=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let v=h[f];n.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:a,update:s}}var Hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$y=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ky=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Zy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,eb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,db=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ub=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,hb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gb="gl_FragColor = linearToOutputTexel( gl_FragColor );",xb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_b=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ab=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Db=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Lb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ib=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ub=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ob=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$b=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,M_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,T_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,P_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,F_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Y_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,K_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,aS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,oS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,uS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:Hy,alphahash_pars_fragment:Vy,alphamap_fragment:Gy,alphamap_pars_fragment:Wy,alphatest_fragment:qy,alphatest_pars_fragment:Xy,aomap_fragment:$y,aomap_pars_fragment:Yy,batching_pars_vertex:Ky,batching_vertex:Zy,begin_vertex:Jy,beginnormal_vertex:jy,bsdfs:Qy,iridescence_fragment:eb,bumpmap_pars_fragment:tb,clipping_planes_fragment:nb,clipping_planes_pars_fragment:ib,clipping_planes_pars_vertex:rb,clipping_planes_vertex:ab,color_fragment:sb,color_pars_fragment:ob,color_pars_vertex:lb,color_vertex:cb,common:db,defaultnormal_vertex:ub,displacementmap_pars_vertex:hb,displacementmap_vertex:fb,emissivemap_fragment:pb,emissivemap_pars_fragment:mb,colorspace_fragment:gb,colorspace_pars_fragment:xb,envmap_fragment:vb,envmap_common_pars_fragment:yb,envmap_pars_fragment:bb,envmap_pars_vertex:_b,envmap_physical_pars_fragment:Lb,envmap_vertex:Sb,fog_vertex:wb,fog_pars_vertex:Mb,fog_fragment:Tb,fog_pars_fragment:Cb,gradientmap_pars_fragment:Ab,lightmap_pars_fragment:Eb,lights_lambert_fragment:Rb,lights_lambert_pars_fragment:Pb,lights_pars_begin:Db,lights_toon_fragment:Ib,lights_toon_pars_fragment:kb,lights_phong_fragment:Fb,lights_phong_pars_fragment:Nb,lights_physical_fragment:Ub,lights_physical_pars_fragment:Ob,lights_fragment_begin:Bb,lights_fragment_maps:zb,lights_fragment_end:Hb,lightprobes_pars_fragment:Vb,logdepthbuf_fragment:Gb,logdepthbuf_pars_fragment:Wb,logdepthbuf_pars_vertex:qb,logdepthbuf_vertex:Xb,map_fragment:$b,map_pars_fragment:Yb,map_particle_fragment:Kb,map_particle_pars_fragment:Zb,metalnessmap_fragment:Jb,metalnessmap_pars_fragment:jb,morphinstance_vertex:Qb,morphcolor_vertex:e_,morphnormal_vertex:t_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:r_,normal_fragment_maps:a_,normal_pars_fragment:s_,normal_pars_vertex:o_,normal_vertex:l_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:f_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:x_,dithering_fragment:v_,dithering_pars_fragment:y_,roughnessmap_fragment:b_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:w_,shadowmap_vertex:M_,shadowmask_pars_fragment:T_,skinbase_vertex:C_,skinning_pars_vertex:A_,skinning_vertex:E_,skinnormal_vertex:R_,specularmap_fragment:P_,specularmap_pars_fragment:D_,tonemapping_fragment:L_,tonemapping_pars_fragment:I_,transmission_fragment:k_,transmission_pars_fragment:F_,uv_pars_fragment:N_,uv_pars_vertex:U_,uv_vertex:O_,worldpos_vertex:B_,background_vert:z_,background_frag:H_,backgroundCube_vert:V_,backgroundCube_frag:G_,cube_vert:W_,cube_frag:q_,depth_vert:X_,depth_frag:$_,distance_vert:Y_,distance_frag:K_,equirect_vert:Z_,equirect_frag:J_,linedashed_vert:j_,linedashed_frag:Q_,meshbasic_vert:eS,meshbasic_frag:tS,meshlambert_vert:nS,meshlambert_frag:iS,meshmatcap_vert:rS,meshmatcap_frag:aS,meshnormal_vert:sS,meshnormal_frag:oS,meshphong_vert:lS,meshphong_frag:cS,meshphysical_vert:dS,meshphysical_frag:uS,meshtoon_vert:hS,meshtoon_frag:fS,points_vert:pS,points_frag:mS,shadow_vert:gS,shadow_frag:xS,sprite_vert:vS,sprite_frag:yS},Ee={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},mi={basic:{uniforms:pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:pn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:pn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new et(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:pn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:pn([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:pn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:pn([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:pn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:pn([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:pn([Ee.common,Ee.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:pn([Ee.lights,Ee.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};mi.physical={uniforms:pn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Hc={r:0,b:0,g:0},bS=new Lt,lx=new Je;lx.set(-1,0,0,0,1,0,0,0,1);function _S(n,e,t,i,r,a){let s=new et(0),o=r===!0?0:1,c,l,d=null,h=0,u=null;function f(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let b=y.backgroundBlurriness>0;T=e.get(T,b)}return T}function m(y){let T=!1,b=f(y);b===null?g(s,o):b&&b.isColor&&(g(b,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,T){let b=f(T);b&&b.isCubeTexture?(l===void 0&&(l=new fn(new wa(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Fr(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,C,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bS.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lx),l.material.toneMapped=ut.getTransfer(b.colorSpace)!==yt,(d!==b||h!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=b,h=b.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new fn(new Os(2,2),new ui({name:"BackgroundMaterial",uniforms:Fr(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ut.getTransfer(b.colorSpace)!==yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=b,h=b.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,T){y.getRGB(Hc,dp(n)),t.buffers.color.setClear(Hc.r,Hc.g,Hc.b,T,a)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,T=1){s.set(y),o=T,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(s,o)},render:m,addToRenderList:v,dispose:p}}function SS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),a=r,s=!1;function o(I,F,W,P,B){let Y=!1,O=h(I,P,W,F);a!==O&&(a=O,l(a.object)),Y=f(I,P,W,B),Y&&m(I,P,W,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(Y||s)&&(s=!1,b(I,F,W,P),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function d(I){return n.deleteVertexArray(I)}function h(I,F,W,P){let B=P.wireframe===!0,Y=i[F.id];Y===void 0&&(Y={},i[F.id]=Y);let O=I.isInstancedMesh===!0?I.id:0,se=Y[O];se===void 0&&(se={},Y[O]=se);let X=se[W.id];X===void 0&&(X={},se[W.id]=X);let ne=X[B];return ne===void 0&&(ne=u(c()),X[B]=ne),ne}function u(I){let F=[],W=[],P=[];for(let B=0;B<t;B++)F[B]=0,W[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,F,W,P){let B=a.attributes,Y=F.attributes,O=0,se=W.getAttributes();for(let X in se)if(se[X].location>=0){let ae=B[X],Pe=Y[X];if(Pe===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Pe=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Pe=I.instanceColor)),ae===void 0||ae.attribute!==Pe||Pe&&ae.data!==Pe.data)return!0;O++}return a.attributesNum!==O||a.index!==P}function m(I,F,W,P){let B={},Y=F.attributes,O=0,se=W.getAttributes();for(let X in se)if(se[X].location>=0){let ae=Y[X];ae===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor));let Pe={};Pe.attribute=ae,ae&&ae.data&&(Pe.data=ae.data),B[X]=Pe,O++}a.attributes=B,a.attributesNum=O,a.index=P}function v(){let I=a.newAttributes;for(let F=0,W=I.length;F<W;F++)I[F]=0}function g(I){p(I,0)}function p(I,F){let W=a.newAttributes,P=a.enabledAttributes,B=a.attributeDivisors;W[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),B[I]!==F&&(n.vertexAttribDivisor(I,F),B[I]=F)}function y(){let I=a.newAttributes,F=a.enabledAttributes;for(let W=0,P=F.length;W<P;W++)F[W]!==I[W]&&(n.disableVertexAttribArray(W),F[W]=0)}function T(I,F,W,P,B,Y,O){O===!0?n.vertexAttribIPointer(I,F,W,B,Y):n.vertexAttribPointer(I,F,W,P,B,Y)}function b(I,F,W,P){v();let B=P.attributes,Y=W.getAttributes(),O=F.defaultAttributeValues;for(let se in Y){let X=Y[se];if(X.location>=0){let ne=B[se];if(ne===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor)),ne!==void 0){let ae=ne.normalized,Pe=ne.itemSize,Ve=e.get(ne);if(Ve===void 0)continue;let K=Ve.buffer,le=Ve.type,Te=Ve.bytesPerElement,Fe=le===n.INT||le===n.UNSIGNED_INT||ne.gpuType===ic;if(ne.isInterleavedBufferAttribute){let ve=ne.data,Ke=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Mt=ne.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ne=0;Ne<X.locationSize;Ne++)p(X.location+Ne,ve.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ne=0;Ne<X.locationSize;Ne++)g(X.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ne=0;Ne<X.locationSize;Ne++)T(X.location+Ne,Pe/X.locationSize,le,ae,Ke*Te,(Mt+Pe/X.locationSize*Ne)*Te,Fe)}else{if(ne.isInstancedBufferAttribute){for(let ve=0;ve<X.locationSize;ve++)p(X.location+ve,ne.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ve=0;ve<X.locationSize;ve++)g(X.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<X.locationSize;ve++)T(X.location+ve,Pe/X.locationSize,le,ae,Pe*Te,Pe/X.locationSize*ve*Te,Fe)}}else if(O!==void 0){let ae=O[se];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(X.location,ae);break;case 3:n.vertexAttrib3fv(X.location,ae);break;case 4:n.vertexAttrib4fv(X.location,ae);break;default:n.vertexAttrib1fv(X.location,ae)}}}}y()}function A(){L();for(let I in i){let F=i[I];for(let W in F){let P=F[W];for(let B in P){let Y=P[B];for(let O in Y)d(Y[O].object),delete Y[O];delete P[B]}}delete i[I]}}function C(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let W in F){let P=F[W];for(let B in P){let Y=P[B];for(let O in Y)d(Y[O].object),delete Y[O];delete P[B]}}delete i[I.id]}function x(I){for(let F in i){let W=i[F];for(let P in W){let B=W[P];if(B[I.id]===void 0)continue;let Y=B[I.id];for(let O in Y)d(Y[O].object),delete Y[O];delete B[I.id]}}}function S(I){for(let F in i){let W=i[F],P=I.isInstancedMesh===!0?I.id:0,B=W[P];if(B!==void 0){for(let Y in B){let O=B[Y];for(let se in O)d(O[se].object),delete O[se];delete B[Y]}delete W[P],Object.keys(W).length===0&&delete i[F]}}}function L(){R(),s=!0,a!==r&&(a=r,l(a.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function wS(n,e,t){let i;function r(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let f=0;f<d;f++)u+=l[f];t.update(u,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function MS(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==ni&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==ei&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(Ye("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:C}}function TS(n){let e=this,t=null,i=0,r=!1,a=!1,s=new jn,o=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||r;return r=u,i=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||a&&!g)a?d(null):l();else{let y=a?0:i,T=y*4,b=p.clippingState||null;c.value=b,b=d(m,u,T,f);for(let A=0;A!==T;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,f,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,b=f;T!==v;++T,b+=4)s.copy(h[T]).applyMatrix4(y,o),s.normal.toArray(g,b),g[b+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var no=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ks(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wa(5,5,5),a=new ui({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Dr});a.uniforms.tEquirect.value=t;let s=new fn(r,a),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=xn),new Aa(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},z0=256,CS=3,AS=20,cx=256,dx=16,ES=3,RS=new z,PS=new et,Gc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Aa(1,10,null),this._boxMesh=new fn(new wa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=RS}=a,c=this._renderer;this._setSize(s);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(PS));let g=new Aa(i,r,d);return g.position.copy(o),g.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(z0,lp(e))}_fromTexture(e,t){e.mapping===Ir||e.mapping===Pa?this._setSize(e.image.length===0?z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=H0(e,!1,!1),i=Math.log2(e)-CS;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=H0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ir||e.mapping===Pa?(this._cubemapMaterial===null&&(this._cubemapMaterial=G0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=DS(),this._integrationMaterial=LS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/dx);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-ES)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(cx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=IS());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(a,0,i)}};function H0(n,e,t){return new no(n,{minFilter:Di,generateMipmaps:e,type:ti,colorSpace:As,depthBuffer:t})}function ro(n,e,t){return new ui({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:yn,blending:Dr,depthTest:!1,depthWrite:!1})}function DS(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LS(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function IS(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function V0(){return ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function G0(){return ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kS(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?s(u):a(u)}function a(u){if(u&&u.isTexture){let f=u.mapping;if(f===ec||f===tc)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new no(m.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===ec||f===tc,v=f===Ir||f===Pa;if(m||v){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Gc(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new Gc(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,f){return f===ec?u.mapping=Ir:f===tc&&(u.mapping=Pa),u}function c(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function FS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Cr("WebGLRenderer: "+i+" extension not supported."),r}}}function NS(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(m=>delete r[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],s.unregister(m);let v=a.get(m);v&&(e.remove(v),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),s.register(v,v.id,v),t.memory.geometries++),v}function d(m){let v=m.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=v!==null?v.array.length:g.array.length/3-1,T=g.count>=65535?Is:Ls,b=new T(Math.ceil(y/3)*6,1),A=b.array;if(v!==null){let x=v.array;p=v.version;for(let S=0,L=0;S<y;S+=3){let R=x[S+0],I=x[S+1],F=x[S+2];A[L++]=R,A[L++]=I,A[L++]=I,A[L++]=F,A[L++]=F,A[L++]=R}}else{p=g.version;for(let x=0,S=0;x<y;x+=3){let L=x+0,R=x+1,I=x+2;A[S++]=L,A[S++]=R,A[S++]=R,A[S++]=I,A[S++]=I,A[S++]=L}}b.version=p;let C=a.get(m);C&&e.remove(C),a.set(m,b)}function u(m){let v=a.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return a.get(m)}function f(){for(let m in r){let v=r[m].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:f}}function US(n,e,t){let i;function r(h){i=h}let a,s;function o(h){a=h.type,s=h.bytesPerElement}function c(h,u){n.drawElements(i,u,a,h*s),t.update(u,i,1)}function l(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,a,h*s,f),t.update(u,i,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,h,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function OS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ze("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function BS(n,e,t){let i=new WeakMap,r=new kt;function a(s,o,c){let l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==h){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let b=o.attributes.position.count*T,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*A*4*h),x=new Ps(C,b,A,h);x.type=ei,x.needsUpdate=!0;let S=T*4;for(let R=0;R<h;R++){let I=g[R],F=p[R],W=y[R],P=b*A*4*R;for(let B=0;B<I.count;B++){let Y=B*S;f===!0&&(r.fromBufferAttribute(I,B),C[P+Y+0]=r.x,C[P+Y+1]=r.y,C[P+Y+2]=r.z,C[P+Y+3]=0),m===!0&&(r.fromBufferAttribute(F,B),C[P+Y+4]=r.x,C[P+Y+5]=r.y,C[P+Y+6]=r.z,C[P+Y+7]=0),v===!0&&(r.fromBufferAttribute(W,B),C[P+Y+8]=r.x,C[P+Y+9]=r.y,C[P+Y+10]=r.z,C[P+Y+11]=W.itemSize===4?r.w:1)}}u={count:h,texture:x,size:new at(b,A)},i.set(o,u),o.addEventListener("dispose",L)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function zS(n,e,t,i,r){let a=new WeakMap;function s(l){let d=r.render.frame,h=l.geometry,u=e.get(l,h);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){let f=l.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return u}function o(){a=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}var HS={[Hf]:"LINEAR_TONE_MAPPING",[Vf]:"REINHARD_TONE_MAPPING",[Gf]:"CINEON_TONE_MAPPING",[Wf]:"ACES_FILMIC_TONE_MAPPING",[Xf]:"AGX_TONE_MAPPING",[$f]:"NEUTRAL_TONE_MAPPING",[qf]:"CUSTOM_TONE_MAPPING"};function VS(n,e,t,i,r,a){let s=new Dn(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Wn;d.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new It([0,2,0,0,2,0],2));let h=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new fn(d,h),f=new Ws(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,y=null,T=[],b=!1;this.setSize=function(A,C){s.setSize(A,C),o!==null&&o.setSize(A,C),c!==null&&c.setSize(A,C);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(A,C)}},this.setEffects=function(A){T=A,b=T.length>0&&T[0].isRenderPass===!0;let C=s.width,x=s.height;T.length>0&&o===null&&(o=new Dn(C,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(C,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&T.some(L=>L.needsDepthTexture===!0);S!==(s.depthTexture!==null)&&(S===!0&&l===null&&(l=new Pi(C,x),a===!0&&(l.format=Li,l.type=kr)),s.dispose(),s.depthTexture=S?l:null,s.resolveDepthBuffer=S,s.storeMultisampledDepthBuffer=S);for(let L=0;L<T.length;L++){let R=T[L];R.setSize&&R.setSize(C,x),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(A,C){if(g||A.toneMapping===fi&&T.length===0)return!1;if(y=C,C!==null){let x=C.width,S=C.height;(s.width!==x||s.height!==S)&&this.setSize(x,S)}return b===!1&&A.setRenderTarget(s),p=A.toneMapping,A.toneMapping=fi,!0},this.hasRenderPass=function(){return b},this.end=function(A,C){A.toneMapping=p,g=!0;let x=s,S=o;for(let L=0;L<T.length;L++){let R=T[L];R.enabled!==!1&&(R.render(A,S,x,C),R.needsSwap!==!1&&(x=S,S=S===o?c:o))}if(m!==A.outputColorSpace||v!==A.toneMapping){m=A.outputColorSpace,v=A.toneMapping,h.defines={},ut.getTransfer(m)===yt&&(h.defines.SRGB_TRANSFER="");let L=HS[v];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var ux=new _n,hx=new Pi(1,1),fx=new Fs(1),px=new Ps,mx=new kl,gx=new ks,W0=[],q0=[],X0=new Float32Array(16),$0=new Float32Array(9),Y0=new Float32Array(4);function ka(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=W0[r];if(a===void 0&&(a=new Float32Array(r),W0[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wc(n,e){let t=q0[e];t===void 0&&(t=new Int32Array(e),q0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function GS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function WS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function qS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function XS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function $S(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Y0.set(i),n.uniformMatrix2fv(this.addr,!1,Y0),Jt(t,i)}}function YS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;$0.set(i),n.uniformMatrix3fv(this.addr,!1,$0),Jt(t,i)}}function KS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;X0.set(i),n.uniformMatrix4fv(this.addr,!1,X0),Jt(t,i)}}function ZS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function JS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function jS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function QS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function e1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function qc(n){return n.version===0&&(n.compareFunction=rp,n.needsUpdate=!0),n}function r1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=qc(hx):a=ux,t.setTexture2D(e||a,r)}function a1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||mx,r)}function s1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=qc(fx):a=gx,t.setTextureCube(e||a,r)}function o1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||px,r)}function l1(n){switch(n){case 5126:return GS;case 35664:return WS;case 35665:return qS;case 35666:return XS;case 35674:return $S;case 35675:return YS;case 35676:return KS;case 5124:case 35670:return ZS;case 35667:case 35671:return JS;case 35668:case 35672:return jS;case 35669:case 35673:return QS;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return o1}}function c1(n,e){n.uniform1fv(this.addr,e)}function d1(n,e){let t=ka(e,this.size,2);n.uniform2fv(this.addr,t)}function u1(n,e){let t=ka(e,this.size,3);n.uniform3fv(this.addr,t)}function h1(n,e){let t=ka(e,this.size,4);n.uniform4fv(this.addr,t)}function f1(n,e){let t=ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p1(n,e){let t=ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m1(n,e){let t=ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g1(n,e){n.uniform1iv(this.addr,e)}function x1(n,e){n.uniform2iv(this.addr,e)}function v1(n,e){n.uniform3iv(this.addr,e)}function y1(n,e){n.uniform4iv(this.addr,e)}function b1(n,e){n.uniform1uiv(this.addr,e)}function _1(n,e){n.uniform2uiv(this.addr,e)}function S1(n,e){n.uniform3uiv(this.addr,e)}function w1(n,e){n.uniform4uiv(this.addr,e)}function M1(n,e,t){let i=this.cache,r=e.length,a=Wc(t,r);Zt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=qc(hx):s=ux;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function T1(n,e,t){let i=this.cache,r=e.length,a=Wc(t,r);Zt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||mx,a[s])}function C1(n,e,t){let i=this.cache,r=e.length,a=Wc(t,r);Zt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=qc(fx):s=gx;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function A1(n,e,t){let i=this.cache,r=e.length,a=Wc(t,r);Zt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||px,a[s])}function E1(n){switch(n){case 5126:return c1;case 35664:return d1;case 35665:return u1;case 35666:return h1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return b1;case 36294:return _1;case 36295:return S1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return A1}}var _p=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=l1(t.type)}},Sp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E1(t.type)}},wp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},yp=/(\w+)(\])?(\[|\.)?/g;function K0(n,e){n.seq.push(e),n.map[e.id]=e}function R1(n,e,t){let i=n.name,r=i.length;for(yp.lastIndex=0;;){let a=yp.exec(i),s=yp.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===r){K0(t,l===void 0?new _p(o,n,e):new Sp(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new wp(o),K0(t,h)),t=h}}}var Ia=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);R1(o,c,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Z0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var P1=37297,D1=0;function L1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var J0=new Je;function I1(n){ut._getMatrix(J0,ut.workingColorSpace,n);let e=`mat3( ${J0.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Es:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function j0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+L1(n.getShaderSource(e),o)}else return a}function k1(n,e){let t=I1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F1={[Hf]:"Linear",[Vf]:"Reinhard",[Gf]:"Cineon",[Wf]:"ACESFilmic",[Xf]:"AgX",[$f]:"Neutral",[qf]:"Custom"};function N1(n,e){let t=F1[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new z;function U1(){ut.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function B1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function z1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function to(n){return n!==""}function Q0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ex(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mp(n){return n.replace(H1,V1)}function V1(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mp(t)}var G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tx(n){return n.replace(G1,W1)}function W1(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function nx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var q1={[Xs]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function X1(n){return q1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $1={[Pa]:"ENVMAP_MODE_REFRACTION"};function Y1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K1={[zf]:"ENVMAP_BLENDING_MULTIPLY",[v0]:"ENVMAP_BLENDING_MIX",[y0]:"ENVMAP_BLENDING_ADD"};function Z1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":K1[n.combine]||"ENVMAP_BLENDING_NONE"}function J1(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=X1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Y1(t),h=Z1(t),u=O1(t),f=B1(a),m=r.createProgram(),v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(to).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(to).join(`
`),g.length>0&&(g+=`
`)):(v=[nx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),g=[nx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?it.tonemapping_pars_fragment:"",t.toneMapping!==fi?N1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,k1("linearToOutputTexel",t.outputColorSpace),U1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(to).join(`
`)),s=Mp(s),s=Q0(s,t),s=ex(s,t),o=Mp(o),o=Q0(o,t),o=ex(o,t),s=tx(s),o=tx(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===ap?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ap?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+v+s,T=p+g+o,b=Z0(r,r.VERTEX_SHADER,y),A=Z0(r,r.FRAGMENT_SHADER,T);r.attachShader(m,b),r.attachShader(m,A),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function C(R){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(m)||"",F=r.getShaderInfoLog(b)||"",W=r.getShaderInfoLog(A)||"",P=I.trim(),B=F.trim(),Y=W.trim(),O=!0,se=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,b,A);else{let X=j0(r,b,"vertex"),ne=j0(r,A,"fragment");Ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+X+`
`+ne)}else P!==""?Ye("WebGLProgram: Program Info Log:",P):(B===""||Y==="")&&(se=!1);se&&(R.diagnostics={runnable:O,programLog:P,vertexShader:{log:B,prefix:v},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(b),r.deleteShader(A),x=new Ia(r,m),S=z1(r,m)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(m,P1)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}var j1=0,Tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Cp(e),t.set(e,i)),i}},Cp=class{constructor(e){this.id=j1++,this.code=e,this.usedTimes=0}};function Q1(n){return n===ir||n===js||n===Qs}function ew(n,e,t,i,r,a){let s=new Ds,o=new Tp,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,L,R,I,F){let W=R.fog,P=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||B,Y),se=u[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ae=ne!==void 0?ne.length:0,Pe=0;P.morphAttributes.position!==void 0&&(Pe=1),P.morphAttributes.normal!==void 0&&(Pe=2),P.morphAttributes.color!==void 0&&(Pe=3);let Ve,K,le,Te;if(se){let Ae=mi[se];Ve=Ae.vertexShader,K=Ae.fragmentShader}else{Ve=x.vertexShader,K=x.fragmentShader;let Ae=o.getVertexShaderStage(x),_t=o.getFragmentShaderStage(x);o.update(x,Ae,_t),le=Ae.id,Te=_t.id}let Fe=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ke=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,Ne=!!x.map,st=!!x.matcap,ht=!!O,J=ht&&O.isPMREMTexture===!0,oe=!!x.aoMap,Ue=!!x.lightMap,Oe=!!x.bumpMap&&x.wireframe===!1,qe=!!x.normalMap,Xe=!!x.displacementMap,rt=!!x.emissiveMap,Rt=!!x.metalnessMap,Vt=!!x.roughnessMap,Pt=x.anisotropy>0,N=x.clearcoat>0,Ct=x.diffuseRoughness>0,vt=x.dispersion>0,ze=x.retroreflectivity>0,_e=x.iridescence>0,$t=x.sheen>0,We=x.transmission>0,je=Pt&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,_=N&&!!x.clearcoatNormalMap,V=N&&!!x.clearcoatRoughnessMap,ce=Ct&&!!x.diffuseRoughnessMap,re=_e&&!!x.iridescenceMap,he=_e&&!!x.iridescenceThicknessMap,ye=$t&&!!x.sheenColorMap,j=$t&&!!x.sheenRoughnessMap,ee=!!x.specularMap,pe=!!x.specularColorMap,D=!!x.specularIntensityMap,te=We&&!!x.transmissionMap,Z=We&&!!x.thicknessMap,me=!!x.gradientMap,ue=!!x.alphaMap,fe=x.alphaTest>0,Be=!!x.alphaHash,nt=!!x.extensions,de=fi;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(de=n.toneMapping);let Ge=J?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,tt={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Ve,fragmentShader:K,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&I.instanceColor!==null,instancingMorph:Ke&&I.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:st,envMap:ht,envMapMode:ht&&O.mapping,envMapPMREM:J,envMapMaxLod:J?Ge.length-1:null,envMapSize:J?Ge[0].width:null,aoMap:oe,lightMap:Ue,bumpMap:Oe,normalMap:qe,displacementMap:Xe,emissiveMap:rt,normalMapObjectSpace:qe&&x.normalMapType===S0,normalMapTangentSpace:qe&&x.normalMapType===Bc,packedNormalMap:qe&&x.normalMapType===Bc&&Q1(x.normalMap.format),metalnessMap:Rt,roughnessMap:Vt,anisotropy:Pt,anisotropyMap:je,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:V,diffuseRoughness:Ct,diffuseRoughnessMap:ce,dispersion:vt,retroreflection:ze,iridescence:_e,iridescenceMap:re,iridescenceThicknessMap:he,sheen:$t,sheenColorMap:ye,sheenRoughnessMap:j,specularMap:ee,specularColorMap:pe,specularIntensityMap:D,transmission:We,transmissionMap:te,thicknessMap:Z,gradientMap:me,opaque:x.transparent===!1&&x.blending===Ra&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:fe,alphaHash:Be,combine:x.combine,mapUv:Ne&&f(x.map.channel),aoMapUv:oe&&f(x.aoMap.channel),lightMapUv:Ue&&f(x.lightMap.channel),bumpMapUv:Oe&&f(x.bumpMap.channel),normalMapUv:qe&&f(x.normalMap.channel),displacementMapUv:Xe&&f(x.displacementMap.channel),emissiveMapUv:rt&&f(x.emissiveMap.channel),metalnessMapUv:Rt&&f(x.metalnessMap.channel),roughnessMapUv:Vt&&f(x.roughnessMap.channel),anisotropyMapUv:je&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:ee&&f(x.specularMap.channel),specularColorMapUv:pe&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:ue&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(qe||Pt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Ne||ue),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&qe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===yt,decodeVideoTextureEmissive:rt&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===yt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hi,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(g(S,x),p(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function y(x){let S=u[x.type],L;if(S){let R=mi[S];L=U0.clone(R.uniforms)}else L=x.uniforms;return L}function T(x,S){let L=d.get(S);return L!==void 0?++L.usedTimes:(L=new J1(n,S,x,r),l.push(L),d.set(S,L)),L}function b(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function C(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:C}}function tw(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,c){n.get(s)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function nw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ix(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rx(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,v,g,p){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:s(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},n[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=s(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=p),e++,y}function c(u,f,m,v,g,p,y){y.reversedDepth===!0&&(g=-g);let T=o(u,f,m,v,g,p);m.transmission>0?i.push(T):m.transparent===!0?r.push(T):t.push(T)}function l(u,f,m,v,g,p){let y=o(u,f,m,v,g,p);m.transmission>0?i.unshift(y):m.transparent===!0?r.unshift(y):t.unshift(y)}function d(u,f){t.length>1&&t.sort(u||nw),i.length>1&&i.sort(f||ix),r.length>1&&r.sort(f||ix)}function h(){for(let u=e,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:c,unshift:l,finish:h,sort:d}}function iw(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new rx,n.set(i,[s])):r>=a.length?(s=new rx,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function rw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new et};break;case"SpotLight":t={position:new z,direction:new z,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function aw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var sw=0;function ow(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lw(n){let e=new rw,t=aw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let r=new z,a=new Lt,s=new Lt;function o(l){let d=0,h=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,T=0,b=0,A=0,C=0,x=0,S=0,L=0,R=0;l.sort(ow);for(let F=0,W=l.length;F<W;F++){let P=l[F],B=P.color,Y=P.intensity,O=P.distance,se=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ir?se=P.shadow.map.texture:se=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=B.r*Y,h+=B.g*Y,u+=B.b*Y;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],Y);R++}else if(P.isSunLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,ae=t.get(P);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[m]=ae,i.sunShadowMap[m]=se;let Pe=ne.getViewportCount();for(let Ve=0;Ve<Pe;Ve++)i.sunShadowMatrix[v+Ve]=ne.getMatrix(Ve),i.sunShadowCascade[v+Ve]=ne._cascadeData[Ve];v+=Pe,m++}i.sun[f]=X,f++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,ae=t.get(P);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,i.directionalShadow[g]=ae,i.directionalShadowMap[g]=se,i.directionalShadowMatrix[g]=P.shadow.matrix,A++}i.directional[g]=X,g++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(B).multiplyScalar(Y),X.distance=O,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[y]=X;let ne=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,ne.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[y]=ne.matrix,P.castShadow){let ae=t.get(P);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,i.spotShadow[y]=ae,i.spotShadowMap[y]=se,x++}y++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(B).multiplyScalar(Y),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=X,T++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ne=P.shadow,ae=t.get(P);ae.shadowIntensity=ne.intensity,ae.shadowBias=ne.bias,ae.shadowNormalBias=ne.normalBias,ae.shadowRadius=ne.radius,ae.shadowMapSize=ne.mapSize,ae.shadowCameraNear=ne.camera.near,ae.shadowCameraFar=ne.camera.far,i.pointShadow[p]=ae,i.pointShadowMap[p]=se,i.pointShadowMatrix[p]=P.shadow.matrix,C++}i.point[p]=X,p++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(Y),X.groundColor.copy(P.groundColor).multiplyScalar(Y),i.hemi[b]=X,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==y||I.rectAreaLength!==T||I.hemiLength!==b||I.numSunShadows!==m||I.numDirectionalShadows!==A||I.numPointShadows!==C||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=T,i.point.length=p,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=y,I.rectAreaLength=T,I.hemiLength=b,I.numSunShadows=m,I.numDirectionalShadows=A,I.numPointShadows=C,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=R,i.version=sw++)}function c(l,d){let h=0,u=0,f=0,m=0,v=0,g=0,p=d.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let b=l[y];if(b.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),h++}else if(b.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),u++}else if(b.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),s.identity(),a.copy(b.matrixWorld),a.premultiply(p),s.extractRotation(a),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),v++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function ax(n){let e=new lw(n),t=[],i=[],r=[];function a(h){d.camera=h,t.length=0,i.length=0,r.length=0}function s(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),r.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:o}}function cw(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new ax(n),e.set(r,[o])):a>=s.length?(o=new ax(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hw=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],fw=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],sx=new Lt,eo=new z,bp=new z;function pw(n,e,t){let i=new Ji,r=new at,a=new at,s=new kt,o=new zl,c=new Hl,l={},d=t.maxTextureSize,h={[nr]:yn,[yn]:nr,[hi]:hi},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:dw,fragmentShader:uw}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Wn;m.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fn(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let p=this.type;this.render=function(C,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===Qg&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Dr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let W=p!==this.type;W&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=C.length;P<B;P++){let Y=C[P],O=Y.shadow;if(O===void 0){Ye("WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let se=O.getFrameExtents();r.multiply(se),a.copy(O.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/se.x),r.x=a.x*se.x,O.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/se.y),r.y=a.y*se.y,O.mapSize.y=a.y));let X=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||W===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ea){if(Y.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Dn(r.x,r.y,{format:ir,type:ti,minFilter:xn,magFilter:xn,generateMipmaps:!1}),O.map.texture.name=Y.name+".shadowMap",O.map.depthTexture=new Pi(r.x,r.y,ei),O.map.depthTexture.name=Y.name+".shadowMapDepth",O.map.depthTexture.format=Ei,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn}else Y.isPointLight?(O.map=new no(r.x),O.map.depthTexture=new Fs(r.x,Qn)):(O.map=new Dn(r.x,r.y),O.map.depthTexture=new Pi(r.x,r.y,Qn)),O.map.depthTexture.name=Y.name+".shadowMap",O.map.depthTexture.format=Ei,this.type===Xs?(O.map.depthTexture.compareFunction=X?ip:np,O.map.depthTexture.minFilter=xn,O.map.depthTexture.magFilter=xn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let ne=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Y.isPointLight!==!0&&O.updateMatrices(Y,S);let ae=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let Pe=0;Pe<ne;Pe++){let Ve=O.getCamera(Pe);if(Y.isPointLight){let K=O.camera,le=O.matrix,Te=Y.distance||K.far;Te!==K.far&&(K.far=Te,K.updateProjectionMatrix()),eo.setFromMatrixPosition(Y.matrixWorld),K.position.copy(eo),bp.copy(K.position),bp.add(hw[Pe]),K.up.copy(fw[Pe]),K.lookAt(bp),K.updateMatrixWorld(),le.makeTranslation(-eo.x,-eo.y,-eo.z),sx.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(sx,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Pe),n.clear();else{Pe===0&&(n.setRenderTarget(O.map),n.clear());let K=O.getViewport(Pe);s.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),F.viewport(s)}i=O.getFrustum(Pe),b(x,S,Ve,Y,ae,this.type)}O.isPointLightShadow!==!0&&this.type===Ea&&y(O,S),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(L,R,I)};function y(C,x){let S=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new Dn(r.x,r.y,{format:ir,type:ti}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(x,null,S,u,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(x,null,S,f,v,null)}function T(C,x,S,L){let R=null,I=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,W=x.uuid,P=l[F];P===void 0&&(P={},l[F]=P);let B=P[W];B===void 0&&(B=R.clone(),P[W]=B,x.addEventListener("dispose",A)),R=B}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Ea?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=S}return R}function b(C,x,S,L,R,I){if(C.visible===!1)return;if(C.layers.test(R)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&I===Ea)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);let P=e.update(C),B=C.material;if(Array.isArray(B)){let Y=P.groups;for(let O=0,se=Y.length;O<se;O++){let X=Y[O],ne=B[X.materialIndex];if(ne&&ne.visible){let ae=T(C,ne,L,I);C.onBeforeShadow(n,C,x,S,P,ae,X),n.renderBufferDirect(S,null,P,ae,C,X),C.onAfterShadow(n,C,x,S,P,ae,X)}}}else if(B.visible){let Y=T(C,B,L,I);C.onBeforeShadow(n,C,x,S,P,Y,null),n.renderBufferDirect(S,null,P,Y,C,null),C.onAfterShadow(n,C,x,S,P,Y,null)}}let W=C.children;for(let P=0,B=W.length;P<B;P++)b(W[P],x,S,L,R,I)}function A(C){C.target.removeEventListener("dispose",A);for(let S in l){let L=l[S],R=C.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function mw(n,e){function t(){let D=!1,te=new kt,Z=null,me=new kt(0,0,0,0);return{setMask:function(ue){Z!==ue&&!D&&(n.colorMask(ue,ue,ue,ue),Z=ue)},setLocked:function(ue){D=ue},setClear:function(ue,fe,Be,nt,de){de===!0&&(ue*=nt,fe*=nt,Be*=nt),te.set(ue,fe,Be,nt),me.equals(te)===!1&&(n.clearColor(ue,fe,Be,nt),me.copy(te))},reset:function(){D=!1,Z=null,me.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,Z=null,me=null,ue=null;return{setReversed:function(fe){if(te!==fe){let Be=e.get("EXT_clip_control");fe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),te=fe;let nt=ue;ue=null,this.setClear(nt)}},getReversed:function(){return te},setTest:function(fe){fe?ve(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(fe){Z!==fe&&!D&&(n.depthMask(fe),Z=fe)},setFunc:function(fe){if(te&&(fe=I0[fe]),me!==fe){switch(fe){case Sl:n.depthFunc(n.NEVER);break;case wl:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case ma:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case Cl:n.depthFunc(n.GEQUAL);break;case Al:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=fe}},setLocked:function(fe){D=fe},setClear:function(fe){ue!==fe&&(ue=fe,te&&(fe=1-fe),n.clearDepth(fe))},reset:function(){D=!1,Z=null,me=null,ue=null,te=!1}}}function r(){let D=!1,te=null,Z=null,me=null,ue=null,fe=null,Be=null,nt=null,de=null;return{setTest:function(Ge){D||(Ge?ve(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(Ge){te!==Ge&&!D&&(n.stencilMask(Ge),te=Ge)},setFunc:function(Ge,tt,Ae){(Z!==Ge||me!==tt||ue!==Ae)&&(n.stencilFunc(Ge,tt,Ae),Z=Ge,me=tt,ue=Ae)},setOp:function(Ge,tt,Ae){(fe!==Ge||Be!==tt||nt!==Ae)&&(n.stencilOp(Ge,tt,Ae),fe=Ge,Be=tt,nt=Ae)},setLocked:function(Ge){D=Ge},setClear:function(Ge){de!==Ge&&(n.clearStencil(Ge),de=Ge)},reset:function(){D=!1,te=null,Z=null,me=null,ue=null,fe=null,Be=null,nt=null,de=null}}}let a=new t,s=new i,o=new r,c={},l=new WeakMap,d={},h={},u={},f=new WeakMap,m=[],v=null,g=!1,p=null,y=null,T=null,b=null,A=null,C=null,x=null,S=new et(0,0,0),L=0,R=!1,I=null,F=null,W=null,P=null,B=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,se=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=se>=2);let ne=null,ae={},Pe=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),K=new kt().fromArray(Pe),le=new kt().fromArray(Ve);function Te(D,te,Z,me){let ue=new Uint8Array(4),fe=n.createTexture();n.bindTexture(D,fe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Z;Be++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(te+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return fe}let Fe={};Fe[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),s.setFunc(ma),Oe(!1),qe(kf),ve(n.CULL_FACE),oe(Dr);function ve(D){d[D]!==!0&&(n.enable(D),d[D]=!0)}function Ke(D){d[D]!==!1&&(n.disable(D),d[D]=!1)}function Mt(D,te){return u[D]!==te?(n.bindFramebuffer(D,te),u[D]=te,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=te),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Ne(D,te){let Z=m,me=!1;if(D){Z=f.get(te),Z===void 0&&(Z=[],f.set(te,Z));let ue=D.textures;if(Z.length!==ue.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Be=ue.length;fe<Be;fe++)Z[fe]=n.COLOR_ATTACHMENT0+fe;Z.length=ue.length,me=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,me=!0);me&&n.drawBuffers(Z)}function st(D){return v!==D?(n.useProgram(D),v=D,!0):!1}let ht={[Lr]:n.FUNC_ADD,[t0]:n.FUNC_SUBTRACT,[n0]:n.FUNC_REVERSE_SUBTRACT};ht[i0]=n.MIN,ht[r0]=n.MAX;let J={[a0]:n.ZERO,[s0]:n.ONE,[o0]:n.SRC_COLOR,[Of]:n.SRC_ALPHA,[f0]:n.SRC_ALPHA_SATURATE,[u0]:n.DST_COLOR,[c0]:n.DST_ALPHA,[l0]:n.ONE_MINUS_SRC_COLOR,[Bf]:n.ONE_MINUS_SRC_ALPHA,[h0]:n.ONE_MINUS_DST_COLOR,[d0]:n.ONE_MINUS_DST_ALPHA,[p0]:n.CONSTANT_COLOR,[m0]:n.ONE_MINUS_CONSTANT_COLOR,[g0]:n.CONSTANT_ALPHA,[x0]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(D,te,Z,me,ue,fe,Be,nt,de,Ge){if(D===Dr){g===!0&&(Ke(n.BLEND),g=!1);return}if(g===!1&&(ve(n.BLEND),g=!0),D!==e0){if(D!==p||Ge!==R){if((y!==Lr||A!==Lr)&&(n.blendEquation(n.FUNC_ADD),y=Lr,A=Lr),Ge)switch(D){case Ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ff:n.blendFunc(n.ONE,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",D);break}else switch(D){case Ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ff:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nf:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uf:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",D);break}T=null,b=null,C=null,x=null,S.set(0,0,0),L=0,p=D,R=Ge}return}ue=ue||te,fe=fe||Z,Be=Be||me,(te!==y||ue!==A)&&(n.blendEquationSeparate(ht[te],ht[ue]),y=te,A=ue),(Z!==T||me!==b||fe!==C||Be!==x)&&(n.blendFuncSeparate(J[Z],J[me],J[fe],J[Be]),T=Z,b=me,C=fe,x=Be),(nt.equals(S)===!1||de!==L)&&(n.blendColor(nt.r,nt.g,nt.b,de),S.copy(nt),L=de),p=D,R=!1}function Ue(D,te){D.side===hi?Ke(n.CULL_FACE):ve(n.CULL_FACE);let Z=D.side===yn;te&&(Z=!Z),Oe(Z),D.blending===Ra&&D.transparent===!1?oe(Dr):oe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);let me=D.stencilWrite;o.setTest(me),me&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function qe(D){D!==Jg?(ve(n.CULL_FACE),D!==F&&(D===kf?n.cullFace(n.BACK):D===jg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),F=D}function Xe(D){D!==W&&(O&&n.lineWidth(D),W=D)}function rt(D,te,Z){D?(ve(n.POLYGON_OFFSET_FILL),(P!==te||B!==Z)&&(P=te,B=Z,s.getReversed()&&(te=-te,Z=-Z),n.polygonOffset(te,Z))):Ke(n.POLYGON_OFFSET_FILL)}function Rt(D){D?ve(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function Vt(D){D===void 0&&(D=n.TEXTURE0+Y-1),ne!==D&&(n.activeTexture(D),ne=D)}function Pt(D,te,Z){Z===void 0&&(ne===null?Z=n.TEXTURE0+Y-1:Z=ne);let me=ae[Z];me===void 0&&(me={type:void 0,texture:void 0},ae[Z]=me),(me.type!==D||me.texture!==te)&&(ne!==Z&&(n.activeTexture(Z),ne=Z),n.bindTexture(D,te||Fe[D]),me.type=D,me.texture=te)}function N(){let D=ae[ne];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function vt(){try{n.compressedTexImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function ze(){try{n.texSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function _e(){try{n.texSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function je(){try{n.texStorage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function E(){try{n.texStorage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function _(){try{n.texImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function V(){try{n.texImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function ce(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function re(D,te){h[D]!==te&&(n.pixelStorei(D,te),h[D]=te)}function he(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function ye(D){le.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function j(D,te){let Z=l.get(te);Z===void 0&&(Z=new WeakMap,l.set(te,Z));let me=Z.get(D);me===void 0&&(me=n.getUniformBlockIndex(te,D.name),n.uniformBlockBinding(te,me,me),Z.set(D,me))}function ee(D,te,Z){let ue=l.get(te).get(D);c[ue]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,Z),c[ue]=Z)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},ne=null,ae={},u={},c={},f=new WeakMap,m=[],v=null,g=!1,p=null,y=null,T=null,b=null,A=null,C=null,x=null,S=new et(0,0,0),L=0,R=!1,I=null,F=null,W=null,P=null,B=null,K.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:ve,disable:Ke,bindFramebuffer:Mt,drawBuffers:Ne,useProgram:st,setBlending:oe,setMaterial:Ue,setFlipSided:Oe,setCullFace:qe,setLineWidth:Xe,setPolygonOffset:rt,setScissorTest:Rt,activeTexture:Vt,bindTexture:Pt,unbindTexture:N,compressedTexImage2D:Ct,compressedTexImage3D:vt,texImage2D:_,texImage3D:V,pixelStorei:re,getParameter:ce,updateUBOMapping:j,uniformBlockBinding:ee,texStorage2D:je,texStorage3D:E,texSubImage2D:ze,texSubImage3D:_e,compressedTexSubImage2D:$t,compressedTexSubImage3D:We,scissor:he,viewport:ye,reset:pe}}function gw(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,d=new WeakMap,h=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(E=>m.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,_){return g?new OffscreenCanvas(E,_):Rs("canvas")}function y(E,_,V){let ce=1,re=je(E);if((re.width>V||re.height>V)&&(ce=V/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let he=Math.floor(ce*re.width),ye=Math.floor(ce*re.height);u===void 0&&(u=p(he,ye));let j=_?p(he,ye):u;return j.width=he,j.height=ye,j.getContext("2d").drawImage(E,0,0,he,ye),Ye("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+he+"x"+ye+")."),j}else return"data"in E&&Ye("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),E;return E}function T(E){return E.generateMipmaps}function b(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(E,_,V,ce,re,he=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=_;if(_===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8),V===n.UNSIGNED_SHORT&&ye&&(j=ye.R16_EXT),V===n.SHORT&&ye&&(j=ye.R16_SNORM_EXT)),_===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),_===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8),V===n.UNSIGNED_SHORT&&ye&&(j=ye.RG16_EXT),V===n.SHORT&&ye&&(j=ye.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),_===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),_===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),_===n.RGB&&(V===n.UNSIGNED_SHORT&&ye&&(j=ye.RGB16_EXT),V===n.SHORT&&ye&&(j=ye.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),_===n.RGBA){let ee=he?Es:ut.getTransfer(re);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=ee===yt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ye&&(j=ye.RGBA16_EXT),V===n.SHORT&&ye&&(j=ye.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(E,_){let V;return E?_===null||_===Qn||_===kr?V=n.DEPTH24_STENCIL8:_===ei?V=n.DEPTH32F_STENCIL8:_===Da&&(V=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Qn||_===kr?V=n.DEPTH_COMPONENT24:_===ei?V=n.DEPTH_COMPONENT32F:_===Da&&(V=n.DEPTH_COMPONENT16),V}function S(E,_){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==nn&&E.minFilter!==xn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function L(E){let _=new WeakRef(E);i.get(E).__ref=_,m.add(_),v.register(E,_,_)}function R(E){let _=i.get(E).__ref;_!==void 0&&(m.delete(_),v.unregister(_))}function I(E){W(E.target)}function F(E){P(E.target)}function W(E){E.removeEventListener("dispose",I),R(E),Y(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&h.delete(E)}function P(E){E.removeEventListener("dispose",F),R(E),se(E)}function B(){for(let E of m){let _=E.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):W(_))}m.clear(),h.clear()}function Y(E){let _=i.get(E);if(_.__webglInit===void 0)return;let V=E.source,ce=f.get(V);if(ce){let re=ce[_.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(E),Object.keys(ce).length===0&&f.delete(V)}i.remove(E)}function O(E){let _=i.get(E);n.deleteTexture(_.__webglTexture);let V=E.source,ce=f.get(V);delete ce[_.__cacheKey],s.memory.textures--}function se(E){let _=i.get(E);_.__depthDisposeCallback&&_.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&W(V),E.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(_.__webglFramebuffer[re]))for(let he=0;he<_.__webglFramebuffer[re].length;he++)n.deleteFramebuffer(_.__webglFramebuffer[re][he]);else n.deleteFramebuffer(_.__webglFramebuffer[re]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[re])}else{if(Array.isArray(_.__webglFramebuffer))for(let re=0;re<_.__webglFramebuffer.length;re++)n.deleteFramebuffer(_.__webglFramebuffer[re]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let re=0;re<_.__webglColorRenderbuffer.length;re++)_.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[re]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ce=E.textures;for(let re=0,he=ce.length;re<he;re++){let ye=i.get(ce[re]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),s.memory.textures--),i.remove(ce[re])}i.remove(E)}let X=0;function ne(){X=0}function ae(){return X}function Pe(E){X=E}function Ve(){let E=X;return E>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,E}function K(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function le(E,_){let V=i.get(E);if(E.isVideoTexture&&$t(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let ce=E.image;if(ce===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(V,E,_);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+_)}function Te(E,_){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Ue(V,E,_);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+_)}function Fe(E,_){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Ue(V,E,_);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+_)}function ve(E,_){let V=i.get(E);if(E.version>0&&V.__version!==E.version){Oe(V,E,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+_)}let Ke={[Rl]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[Pl]:n.MIRRORED_REPEAT},Mt={[nn]:n.NEAREST,[b0]:n.NEAREST_MIPMAP_NEAREST,[$s]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[nc]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},Ne={[M0]:n.NEVER,[rp]:n.ALWAYS,[T0]:n.LESS,[np]:n.LEQUAL,[C0]:n.EQUAL,[ip]:n.GEQUAL,[A0]:n.GREATER,[E0]:n.NOTEQUAL};function st(E,_){if(_.type===ei&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===xn||_.magFilter===nc||_.magFilter===$s||_.magFilter===Di||_.minFilter===xn||_.minFilter===nc||_.minFilter===$s||_.minFilter===Di)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Ke[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Ke[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Ke[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Mt[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Mt[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ne[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===nn||_.minFilter!==$s&&_.minFilter!==Di||_.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ht(E,_){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",I),L(_));let ce=_.source,re=f.get(ce);re===void 0&&(re={},f.set(ce,re));let he=K(_);if(he!==E.__cacheKey){re[he]===void 0&&(re[he]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,V=!0),re[he].usedTimes++;let ye=re[E.__cacheKey];ye!==void 0&&(re[E.__cacheKey].usedTimes--,ye.usedTimes===0&&O(_)),E.__cacheKey=he,E.__webglTexture=re[he].texture}return V}function J(E,_,V){return Math.floor(Math.floor(E/V)/_)}function oe(E,_,V,ce){let he=E.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,V,ce,_.data);else{he.sort((D,te)=>D.start-te.start);let ye=0;for(let D=1;D<he.length;D++){let te=he[ye],Z=he[D],me=te.start+te.count,ue=J(Z.start,_.width,4),fe=J(te.start,_.width,4);Z.start<=me+1&&ue===fe&&J(Z.start+Z.count-1,_.width,4)===ue?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++ye,he[ye]=Z)}he.length=ye+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let D=0,te=he.length;D<te;D++){let Z=he[D],me=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),fe=me%_.width,Be=Math.floor(me/_.width),nt=ue,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,fe,Be,nt,de,V,ce,_.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Ue(E,_,V){let ce=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ce=n.TEXTURE_3D);let re=ht(E,_),he=_.source;t.bindTexture(ce,E.__webglTexture,n.TEXTURE0+V);let ye=i.get(he);if(he.version!==ye.__version||re===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let de=ut.getPrimaries(ut.workingColorSpace),Ge=_.colorSpace===Ii?null:ut.getPrimaries(_.colorSpace),tt=_.colorSpace===Ii||de===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=y(_.image,!1,r.maxTextureSize);ee=We(_,ee);let pe=a.convert(_.format,_.colorSpace),D=a.convert(_.type),te=C(_.internalFormat,pe,D,_.normalized,_.colorSpace,_.isVideoTexture);st(ce,_);let Z,me=_.mipmaps,ue=_.isVideoTexture!==!0,fe=ye.__version===void 0||re===!0,Be=he.dataReady,nt=S(_,ee);if(_.isDepthTexture)te=x(_.format===Li,_.type),fe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,pe,D,null));else if(_.isDataTexture)if(me.length>0){ue&&fe&&t.texStorage2D(n.TEXTURE_2D,nt,te,me[0].width,me[0].height);for(let de=0,Ge=me.length;de<Ge;de++)Z=me[de],ue?Be&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Z.width,Z.height,pe,D,Z.data):t.texImage2D(n.TEXTURE_2D,de,te,Z.width,Z.height,0,pe,D,Z.data);_.generateMipmaps=!1}else ue?(fe&&t.texStorage2D(n.TEXTURE_2D,nt,te,ee.width,ee.height),Be&&oe(_,ee,pe,D)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,pe,D,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ue&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,te,me[0].width,me[0].height,ee.depth);for(let de=0,Ge=me.length;de<Ge;de++)if(Z=me[de],_.format!==ni)if(pe!==null)if(ue){if(Be)if(_.layerUpdates.size>0){let tt=fp(Z.width,Z.height,_.format,_.type);for(let Ae of _.layerUpdates){let _t=Z.data.subarray(Ae*tt/Z.data.BYTES_PER_ELEMENT,(Ae+1)*tt/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ae,Z.width,Z.height,1,pe,_t)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Z.width,Z.height,ee.depth,pe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,te,Z.width,Z.height,ee.depth,0,Z.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Z.width,Z.height,ee.depth,pe,D,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,te,Z.width,Z.height,ee.depth,0,pe,D,Z.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ue&&fe&&t.texStorage2D(n.TEXTURE_2D,nt,te,me[0].width,me[0].height);for(let de=0,Ge=me.length;de<Ge;de++)Z=me[de],_.format!==ni?pe!==null?ue?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,de,te,Z.width,Z.height,0,Z.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Be&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Z.width,Z.height,pe,D,Z.data):t.texImage2D(n.TEXTURE_2D,de,te,Z.width,Z.height,0,pe,D,Z.data)}else if(_.isDataArrayTexture)if(ue){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,te,ee.width,ee.height,ee.depth),Be)if(_.layerUpdates.size>0){let de=fp(ee.width,ee.height,_.format,_.type);for(let Ge of _.layerUpdates){let tt=ee.data.subarray(Ge*de/ee.data.BYTES_PER_ELEMENT,(Ge+1)*de/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,ee.width,ee.height,1,pe,D,tt)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,D,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,pe,D,ee.data);else if(_.isData3DTexture)ue?(fe&&t.texStorage3D(n.TEXTURE_3D,nt,te,ee.width,ee.height,ee.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,D,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,pe,D,ee.data);else if(_.isFramebufferTexture){if(fe)if(ue)t.texStorage2D(n.TEXTURE_2D,nt,te,ee.width,ee.height);else{let de=ee.width,Ge=ee.height;for(let tt=0;tt<nt;tt++)t.texImage2D(n.TEXTURE_2D,tt,te,de,Ge,0,pe,D,null),de>>=1,Ge>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ee.parentNode!==de){de.appendChild(ee),h.add(_),de.onpaint=Ge=>{let tt=Ge.changedElements;for(let Ae of h)tt.includes(Ae.image)&&(Ae.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let tt=n.RGBA,Ae=n.RGBA,_t=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,tt,Ae,_t,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(ue&&fe){let de=je(me[0]);t.texStorage2D(n.TEXTURE_2D,nt,te,de.width,de.height)}for(let de=0,Ge=me.length;de<Ge;de++)Z=me[de],ue?Be&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,pe,D,Z):t.texImage2D(n.TEXTURE_2D,de,te,pe,D,Z);_.generateMipmaps=!1}else if(ue){if(fe){let de=je(ee);t.texStorage2D(n.TEXTURE_2D,nt,te,de.width,de.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,D,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,pe,D,ee);T(_)&&_.mipmapsAutoUpdate===!0&&b(ce),ye.__version=he.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Oe(E,_,V){if(_.image.length!==6)return;let ce=ht(E,_),re=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+V);let he=i.get(re);if(re.version!==he.__version||ce===!0){t.activeTexture(n.TEXTURE0+V);let ye=ut.getPrimaries(ut.workingColorSpace),j=_.colorSpace===Ii?null:ut.getPrimaries(_.colorSpace),ee=_.colorSpace===Ii||ye===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let pe=_.isCompressedTexture||_.image[0].isCompressedTexture,D=_.image[0]&&_.image[0].isDataTexture,te=[];for(let Ae=0;Ae<6;Ae++)!pe&&!D?te[Ae]=y(_.image[Ae],!0,r.maxCubemapSize):te[Ae]=D?_.image[Ae].image:_.image[Ae],te[Ae]=We(_,te[Ae]);let Z=te[0],me=a.convert(_.format,_.colorSpace),ue=a.convert(_.type),fe=C(_.internalFormat,me,ue,_.normalized,_.colorSpace),Be=_.isVideoTexture!==!0,nt=he.__version===void 0||ce===!0,de=re.dataReady,Ge=S(_,Z);st(n.TEXTURE_CUBE_MAP,_);let tt;if(_.isDepthTexture){if(fe=x(_.format===Li,_.type),nt)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,Z.width,Z.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,fe,Z.width,Z.height,0,me,ue,null)}else if(pe){Be&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,fe,Z.width,Z.height);for(let Ae=0;Ae<6;Ae++){tt=te[Ae].mipmaps;for(let _t=0;_t<tt.length;_t++){let Qt=tt[_t];_.format!==ni?me!==null?Be?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,0,0,Qt.width,Qt.height,me,Qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,fe,Qt.width,Qt.height,0,Qt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,0,0,Qt.width,Qt.height,me,ue,Qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,fe,Qt.width,Qt.height,0,me,ue,Qt.data)}}}else{if(tt=_.mipmaps,Be&&nt){tt.length>0&&Ge++;let Ae=je(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,fe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(D){Be?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,te[Ae].width,te[Ae].height,me,ue,te[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,fe,te[Ae].width,te[Ae].height,0,me,ue,te[Ae].data);for(let _t=0;_t<tt.length;_t++){let Ni=tt[_t].image[Ae].image;Be?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,0,0,Ni.width,Ni.height,me,ue,Ni.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,fe,Ni.width,Ni.height,0,me,ue,Ni.data)}}else{Be?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,me,ue,te[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,fe,me,ue,te[Ae]);for(let _t=0;_t<tt.length;_t++){let Qt=tt[_t];Be?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,0,0,me,ue,Qt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,fe,me,ue,Qt.image[Ae])}}}T(_)&&_.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),he.__version=re.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function qe(E,_,V,ce,re,he){let ye=a.convert(V.format,V.colorSpace),j=a.convert(V.type),ee=C(V.internalFormat,ye,j,V.normalized,V.colorSpace),pe=i.get(_),D=i.get(V);if(D.__renderTarget=_,!pe.__hasExternalTextures){let te=Math.max(1,_.width>>he),Z=Math.max(1,_.height>>he);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,he,ee,te,Z,_.depth,0,ye,j,null):t.texImage2D(re,he,ee,te,Z,0,ye,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),_e(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,re,D.__webglTexture,0,ze(_)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,re,D.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(E,_,V){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){let ce=_.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,he=x(_.stencilBuffer,re),ye=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(_),he,_.width,_.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(_),he,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,he,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,E)}else{let ce=_.textures;for(let re=0;re<ce.length;re++){let he=ce[re],ye=a.convert(he.format,he.colorSpace),j=a.convert(he.type),ee=C(he.internalFormat,ye,j,he.normalized,he.colorSpace);_e(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(_),ee,_.width,_.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(_),ee,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ee,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(E,_,V){let ce=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(_.depthTexture);re.__renderTarget=_;let he=ce?_.depthTexture.image[0]:_.depthTexture.image;(!re.__webglTexture||he.width!==_.width||he.height!==_.height)&&(he.width=_.width,he.height=_.height,_.depthTexture.needsUpdate=!0),ce?ve(_.depthTexture,0):le(_.depthTexture,0);let ye=re.__webglTexture,j=ze(_),ee=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,pe=_.depthTexture.format===Li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ei)_e(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ee,ye,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ee,ye,0);else if(_.depthTexture.format===Li)_e(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ee,ye,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ee,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(E){let _=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let ce=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ce){let re=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),_.__depthDisposeCallback=re}_.__boundDepthTexture=ce}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(V)for(let ce=0;ce<6;ce++)rt(_.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?rt(_.__webglFramebuffer[0],E,0):rt(_.__webglFramebuffer,E,0);else if(V){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]===void 0)_.__webglDepthbuffer[ce]=n.createRenderbuffer(),Xe(_.__webglDepthbuffer[ce],E,!1);else{let re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,he)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Xe(_.__webglDepthbuffer,E,!1);else{let re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(E,_,V){let ce=i.get(E);_!==void 0&&qe(ce.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Rt(E)}function Pt(E){let _=E.texture,V=i.get(E),ce=i.get(_);E.addEventListener("dispose",F),L(E);let re=E.textures,he=E.isWebGLCubeRenderTarget===!0,ye=re.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=_.version,s.memory.textures++),he){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(_.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let ee=0;ee<_.mipmaps.length;ee++)V.__webglFramebuffer[j][ee]=n.createFramebuffer()}else V.__webglFramebuffer[j]=n.createFramebuffer()}else{if(_.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<_.mipmaps.length;j++)V.__webglFramebuffer[j]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ye)for(let j=0,ee=re.length;j<ee;j++){let pe=i.get(re[j]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&_e(E)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<re.length;j++){let ee=re[j];V.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let pe=a.convert(ee.format,ee.colorSpace),D=a.convert(ee.type),te=C(ee.internalFormat,pe,D,ee.normalized,ee.colorSpace,E.isXRRenderTarget===!0),Z=ze(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,te,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),st(n.TEXTURE_CUBE_MAP,_);for(let j=0;j<6;j++)if(_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)qe(V.__webglFramebuffer[j][ee],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else qe(V.__webglFramebuffer[j],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(_)?b(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let j=0,ee=re.length;j<ee;j++){let pe=re[j],D=i.get(pe),te=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,D.__webglTexture),st(te,pe),qe(V.__webglFramebuffer,E,pe,n.COLOR_ATTACHMENT0+j,te,0),T(pe)&&b(te)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ce.__webglTexture),st(j,_),_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)qe(V.__webglFramebuffer[ee],E,_,n.COLOR_ATTACHMENT0,j,ee);else qe(V.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,j,0);T(_)?b(j):_.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Rt(E)}function N(E){let _=E.textures;for(let V=0,ce=_.length;V<ce;V++){let re=_[V];if(T(re)&&re.mipmapsAutoUpdate===!0){let he=A(E),ye=i.get(re).__webglTexture;t.bindTexture(he,ye),b(he),t.unbindTexture()}}}let Ct=[];function vt(E){if(E.samples>0){if(_e(E)===!1){let _=E.textures,V=E.width,ce=E.height,re=n.COLOR_BUFFER_BIT,he=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(E),j=_.length>1;if(j)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);let D=i.get(_[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,V,ce,0,0,V,ce,re,n.NEAREST),c===!0&&(Ct.length=0,Ct.push(n.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ct.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);let D=i.get(_[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ze(E){return Math.min(r.maxSamples,E.samples)}function _e(E){let _=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function $t(E){let _=s.render.frame;d.get(E)!==_&&(d.set(E,_),E.update())}function We(E,_){let V=E.colorSpace,ce=E.format,re=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==As&&V!==Ii&&(ut.getTransfer(V)===yt?(ce!==ni||re!==Sn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",V)),_}function je(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Ve,this.resetTextureUnits=ne,this.getTextureUnits=ae,this.setTextureUnits=Pe,this.setTexture2D=le,this.setTexture2DArray=Te,this.setTexture3D=Fe,this.setTextureCube=ve,this.rebindTextures=Vt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=_e,this.dispose=B}function xw(n,e){function t(i,r=Ii){let a,s=ut.getTransfer(r);if(i===Sn)return n.UNSIGNED_BYTE;if(i===rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kf)return n.BYTE;if(i===Zf)return n.SHORT;if(i===Da)return n.UNSIGNED_SHORT;if(i===ic)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===ti)return n.HALF_FLOAT;if(i===Qf)return n.ALPHA;if(i===ep)return n.RGB;if(i===ni)return n.RGBA;if(i===Ei)return n.DEPTH_COMPONENT;if(i===Li)return n.DEPTH_STENCIL;if(i===tp)return n.RED;if(i===sc)return n.RED_INTEGER;if(i===ir)return n.RG;if(i===oc)return n.RG_INTEGER;if(i===lc)return n.RGBA_INTEGER;if(i===Ys||i===Ks||i===Zs||i===Js)if(s===yt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ys)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ys)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ks)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Js)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===dc||i===uc||i===hc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===cc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fc||i===pc||i===mc||i===gc||i===xc||i===js||i===vc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===fc||i===pc)return s===yt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===mc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===gc)return a.COMPRESSED_R11_EAC;if(i===xc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===js)return a.COMPRESSED_RG11_EAC;if(i===vc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yc||i===bc||i===_c||i===Sc||i===wc||i===Mc||i===Tc||i===Cc||i===Ac||i===Ec||i===Rc||i===Pc||i===Dc||i===Lc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===yc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ac)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ec)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lc)return s===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===kc||i===Fc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ic)return s===yt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Uc||i===Qs||i===Oc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Nc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qs)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ui({vertexShader:vw,fragmentShader:yw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fn(new Os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ep=class extends ci{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new Ap,p={},y=t.getContextAttributes(),T=null,b=null,A=[],C=[],x=new at,S=null,L=null,R=new sn;R.viewport=new kt;let I=new sn;I.viewport=new kt;let F=[R,I],W=new jl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=A[K];return le===void 0&&(le=new ba,A[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=A[K];return le===void 0&&(le=new ba,A[K]=le),le.getGripSpace()},this.getHand=function(K){let le=A[K];return le===void 0&&(le=new ba,A[K]=le),le.getHandSpace()};function Y(K){let le=C.indexOf(K.inputSource);if(le===-1)return;let Te=A[le];Te!==void 0&&(Te.update(K.inputSource,K.frame,l||s),Te.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",se);for(let K=0;K<A.length;K++){let le=C[K];le!==null&&(C[K]=null,A[K].disconnect(le))}P=null,B=null,g.reset();for(let K in p)delete p[K];if(e.setRenderTarget(T),f=null,u=null,h=null,r=null,b=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",O),r.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Fe=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?Li:Ei,Fe=y.stencil?kr:Qn);let Ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(Ke),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Dn(u.textureWidth,u.textureHeight,{format:ni,type:Sn,depthTexture:new Pi(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Dn(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(K){for(let le=0;le<K.removed.length;le++){let Te=K.removed[le],Fe=C.indexOf(Te);Fe>=0&&(C[Fe]=null,A[Fe].disconnect(Te))}for(let le=0;le<K.added.length;le++){let Te=K.added[le],Fe=C.indexOf(Te);if(Fe===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=C.length){C.push(Te),Fe=Ke;break}else if(C[Ke]===null){C[Ke]=Te,Fe=Ke;break}if(Fe===-1)break}let ve=A[Fe];ve&&ve.connect(Te)}}function X(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let le=K.near,Te=K.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),W.near=I.near=R.near=le,W.far=I.far=R.far=Te,(P!==W.near||B!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),P=W.near,B=W.far),W.layers.mask=K.layers.mask|6,R.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;let Fe=K.parent,ve=W.cameras;X(W,Fe);for(let Ke=0;Ke<ve.length;Ke++)X(ve[Ke],Fe);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,W,Fe)};function ne(K,le,Te){Te===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=va*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(K){return p[K]};let ae=null;function Pe(K,le){if(d=le.getViewerPose(l||s),m=le,d!==null){let Te=d.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Fe=!1;Te.length!==W.cameras.length&&(W.cameras.length=0,Fe=!0);for(let Ne=0;Ne<Te.length;Ne++){let st=Te[Ne],ht=null;if(f!==null)ht=f.getViewport(st);else{let oe=h.getViewSubImage(u,st);ht=oe.viewport,Ne===0&&(e.setRenderTargetTextures(b,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(b))}let J=F[Ne];J===void 0&&(J=new sn,J.layers.enable(Ne),J.viewport=new kt,F[Ne]=J),J.matrix.fromArray(st.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(st.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ht.x,ht.y,ht.width,ht.height),Ne===0&&(W.matrix.copy(J.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Fe===!0&&W.cameras.push(J)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Ne=h.getDepthInformation(Te[0]);Ne&&Ne.isValid&&Ne.texture&&g.init(Ne,r.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Ne=0;Ne<Te.length;Ne++){let st=Te[Ne].camera;if(st){let ht=p[st];ht||(ht=new Ns,p[st]=ht);let J=h.getCameraImage(st);ht.sourceTexture=J}}}}for(let Te=0;Te<A.length;Te++){let Fe=C[Te],ve=A[Te];Fe!==null&&ve!==void 0&&ve.update(Fe,le,l||s)}ae&&ae(K,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}let Ve=new ox;Ve.setAnimationLoop(Pe),this.setAnimationLoop=function(K){ae=K},this.dispose=function(){}}},bw=new Lt,xx=new Je;xx.set(-1,0,0,0,1,0,0,0,1);function _w(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,dp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(g,p):p.isMeshLambertMaterial?(a(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(g,p),h(g,p)):p.isMeshPhongMaterial?(a(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),v(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,T):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),T=y.envMap,b=y.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(bw.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xx),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=T*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Sw(n,e,t,i){let r={},a={};function s(y,T){let b=T.program;i.uniformBlockBinding(y,b,r[y.id])}function o(y,T){let b=r[y.id];b===void 0&&(m(y),b=c(y),r[y.id]=b,y.addEventListener("dispose",g));let A=T.program;i.updateUBOMapping(y,A);let C=e.render.frame;a[y.id]!==C&&(l(y),a[y.id]=C)}function c(y){let T=n.createBuffer(),b=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(y){let T=r[y.id],b=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let C=0,x=b.length;C<x;C++){let S=b[C];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)d(S[L],C,L,A);else d(S,C,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,T,b,A){if(u(y,T,b,A)===!0){let C=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let L=0;L<x.length;L++){let R=x[L],I=v(R,!0);h(R,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,y.__data)}}function h(y,T,b){typeof y=="number"||typeof y=="boolean"?T[b]=y:y.isMatrix3?(T[b]=y.elements[0],T[b+1]=y.elements[1],T[b+2]=y.elements[2],T[b+3]=0,T[b+4]=y.elements[3],T[b+5]=y.elements[4],T[b+6]=y.elements[5],T[b+7]=0,T[b+8]=y.elements[6],T[b+9]=y.elements[7],T[b+10]=y.elements[8],T[b+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-b),b):y.toArray(T,b)}function u(y,T,b,A){let C=y.value,x=T+"_"+b;if(Array.isArray(C)){A[x]===void 0&&(A[x]=[]);let S=A[x],L=!1;for(let R=0;R<C.length;R++)f(C[R],S,R)===!0&&(L=!0);return L}return f(C,A,x)}function f(y,T,b){if(T[b]===void 0)return typeof y=="number"||typeof y=="boolean"?T[b]=y:ArrayBuffer.isView(y)?T[b]=y.slice():T[b]=y.clone(),!0;{let A=T[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let T=y.uniforms,b=0,A=16;for(let x=0,S=T.length;x<S;x++){let L=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,I=L.length;R<I;R++){let F=L[R],W=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(T[x])||Array.isArray(F.value),B=b;for(let O=0,se=W.length;O<se;O++){let X=W[O],ne=v(X,P),ae=b%A,Pe=ae%ne.boundary,Ve=ae+Pe;b+=Pe,Ve!==0&&A-Ve<ne.storage&&(b+=A-Ve),O===0&&(B=b),b+=ne.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((b-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let C=b%A;return C>0&&(b+=A-C),y.__size=b,y.__cache={},this}function v(y,T){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let T=y.target;T.removeEventListener("dispose",g),n.deleteBuffer(r[T.id]),delete r[T.id],delete a[T.id]}function p(){for(let y in r)n.deleteBuffer(r[y]);r={},a={}}return{bind:s,update:o,dispose:p}}var ww=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Mw(){return pi===null&&(pi=new Ul(ww,16,16,ir,ti),pi.name="DFG_LUT",pi.minFilter=xn,pi.magFilter=xn,pi.wrapS=si,pi.wrapT=si,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var io=class{constructor(e={}){let{canvas:t=P0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Sn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;let v=f,g=new Set([lc,oc,sc]),p=new Set([Sn,Qn,Da,kr,rc,ac]),y=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,C=null,x=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,F=null,W=null,P=null,B=null;this._outputColorSpace=Pn;let Y=0,O=0,se=null,X=-1,ne=null,ae=new kt,Pe=new kt,Ve=null,K=new et(0),le=0,Te=t.width,Fe=t.height,ve=1,Ke=null,Mt=null,Ne=new kt(0,0,Te,Fe),st=new kt(0,0,Te,Fe),ht=!1,J=new Ji,oe=new Ol,Ue=!1,Oe=!1,qe=new Lt,Xe=new z,rt=new kt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function Pt(){return se===null?ve:1}let N=i;function Ct(w,k){return t.getContext(w,k)}let vt,ze,_e,$t,We,je,E,_,V,ce,re,he,ye,j,ee,pe,D,te,Z,me,ue,fe,Be;try{let w={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),N===null){let k="webgl2";if(N=Ct(k,w),N===null)throw Ct(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ze("WebGLRenderer: "+w.message),w}function nt(){vt=new FS(N),vt.init(),ue=new xw(N,vt),ze=new MS(N,vt,e,ue),_e=new mw(N,vt),ze.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),W=N.createFramebuffer(),P=N.createFramebuffer(),B=N.createFramebuffer(),$t=new OS(N),We=new tw,je=new gw(N,vt,_e,We,ze,ue,$t),E=new kS(R),_=new zy(N),fe=new SS(N,_),V=new NS(N,_,$t,fe),ce=new zS(N,V,_,fe,$t),te=new BS(N,ze,je),ee=new TS(We),re=new ew(R,E,vt,ze,fe,ee),he=new _w(R,We),ye=new iw,j=new cw(vt),D=new _S(R,E,_e,ce,m,c),pe=new pw(R,ce,ze),Be=new Sw(N,$t,ze,_e),Z=new wS(N,vt,$t),me=new US(N,vt,$t),$t.programs=re.programs,R.capabilities=ze,R.extensions=vt,R.properties=We,R.renderLists=ye,R.shadowMap=pe,R.state=_e,R.info=$t}v!==Sn&&(L=new VS(v,t.width,t.height,o,r,a));let de=new Ep(R,N);this.xr=de,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(w){w!==void 0&&(ve=w,this.setSize(Te,Fe,!1))},this.getSize=function(w){return w.set(Te,Fe)},this.setSize=function(w,k,$=!0){if(de.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=w,Fe=k,t.width=Math.floor(w*ve),t.height=Math.floor(k*ve),$===!0&&(t.style.width=w+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Te*ve,Fe*ve).floor()},this.setDrawingBufferSize=function(w,k,$){Te=w,Fe=k,ve=$,t.width=Math.floor(w*$),t.height=Math.floor(k*$),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===Sn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ae)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,k,$,H){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,k,$,H),_e.viewport(ae.copy(Ne).multiplyScalar(Pt()).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,k,$,H){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,k,$,H),_e.scissor(Pe.copy(st).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(w){_e.setScissorTest(ht=w)},this.setOpaqueSort=function(w){Ke=w},this.setTransparentSort=function(w){Mt=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,$=!0){let H=0;if(w){let G=!1;if(se!==null){let be=se.texture.format;G=g.has(be)}if(G){let be=se.texture.type,De=p.has(be),xe=D.getClearColor(),Re=D.getClearAlpha(),ke=xe.r,Qe=xe.g,ct=xe.b;De?(y[0]=ke,y[1]=Qe,y[2]=ct,y[3]=Re,N.clearBufferuiv(N.COLOR,0,y)):(T[0]=ke,T[1]=Qe,T[2]=ct,T[3]=Re,N.clearBufferiv(N.COLOR,0,T))}else H|=N.COLOR_BUFFER_BIT}k&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),D.dispose(),ye.dispose(),j.dispose(),je.dispose(),We.dispose(),E.dispose(),ce.dispose(),V.dispose(),fe.dispose(),Be.dispose(),re.dispose(),de.dispose(),de.removeEventListener("sessionstart",Hp),de.removeEventListener("sessionend",Vp),lr.stop()};function Ge(w){w.preventDefault(),sp("WebGLRenderer: Context Lost."),I=!0}function tt(){sp("WebGLRenderer: Context Restored."),I=!1;let w=$t.autoReset,k=pe.enabled,$=pe.autoUpdate,H=pe.needsUpdate,G=pe.type;nt(),$t.autoReset=w,pe.enabled=k,pe.autoUpdate=$,pe.needsUpdate=H,pe.type=G}function Ae(w){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _t(w){let k=w.target;k.removeEventListener("dispose",_t),Qt(k)}function Qt(w){Ni(w),We.remove(w)}function Ni(w){let k=We.get(w).programs;k!==void 0&&(k.forEach(function($){re.releaseProgram($)}),w.isShaderMaterial&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,$,H,G,be){k===null&&(k=Rt);let De=G.isMesh&&G.matrixWorld.determinantAffine()<0,xe=qx(w,k,$,H,G);_e.setMaterial(H,De);let Re=$.index,ke=1;if(H.wireframe===!0){if(Re=V.getWireframeAttribute($),Re===void 0)return;ke=2}let Qe=$.drawRange,ct=$.attributes.position,Le=Qe.start*ke,dt=(Qe.start+Qe.count)*ke;be!==null&&(Le=Math.max(Le,be.start*ke),dt=Math.min(dt,(be.start+be.count)*ke)),Re!==null?(Le=Math.max(Le,0),dt=Math.min(dt,Re.count)):ct!=null&&(Le=Math.max(Le,0),dt=Math.min(dt,ct.count));let Gt=dt-Le;if(Gt<0||Gt===1/0)return;fe.setup(G,H,xe,$,Re);let At,Tt=Z;if(Re!==null&&(At=_.get(Re),Tt=me,Tt.setIndex(At)),G.isMesh)H.wireframe===!0?(_e.setLineWidth(H.wireframeLinewidth*Pt()),Tt.setMode(N.LINES)):Tt.setMode(N.TRIANGLES);else if(G.isLine){let on=H.linewidth;on===void 0&&(on=1),_e.setLineWidth(on*Pt()),G.isLineSegments?Tt.setMode(N.LINES):G.isLineLoop?Tt.setMode(N.LINE_LOOP):Tt.setMode(N.LINE_STRIP)}else G.isPoints?Tt.setMode(N.POINTS):G.isSprite&&Tt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let on=G._multiDrawStarts,Ie=G._multiDrawCounts,mn=G._multiDrawCount,gt=Re?_.get(Re).bytesPerElement:1,cr=We.get(H).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)cr.setValue(N,"_gl_DrawID",ln),Tt.render(on[ln]/gt,Ie[ln])}else if(G.isInstancedMesh)Tt.renderInstances(Le,Gt,G.count);else if($.isInstancedBufferGeometry){let on=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ie=Math.min($.instanceCount,on);Tt.renderInstances(Le,Gt,Ie)}else Tt.render(Le,Gt)};function zp(w,k,$,H){F!==null&&w.isNodeMaterial&&F.setObject(H,w),Ue===!0&&ee.setState(w,$,!1),w.transparent===!0&&w.side===hi&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,Ka(w,k,H),w.side=nr,w.needsUpdate=!0,Ka(w,k,H),w.side=hi):Ka(w,k,H)}this.compile=function(w,k,$=null){$===null&&($=w),F!==null&&F.renderStart(w,k,$),C=j.get($),C.init(k),S.push(C),$.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(C.pushLight(G),G.castShadow&&C.pushShadow(G))}),w!==$&&w.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(C.pushLight(G),G.castShadow&&C.pushShadow(G))}),C.setupLights(),F!==null&&F.updateLights(C.state.lightsArray),Oe=this.localClippingEnabled,Ue=ee.init(this.clippingPlanes,Oe),Ue===!0&&ee.setGlobalState(this.clippingPlanes,k),F!==null&&pe.render(C.state.shadowsArray,$,k);let H=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let be=G.material;if(be)if(Array.isArray(be))for(let De=0;De<be.length;De++){let xe=be[De];zp(xe,$,k,G),H.add(xe)}else zp(be,$,k,G),H.add(be)}),C=S.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(w,k,$=null){let H=this.compile(w,k,$);return new Promise(G=>{function be(){if(H.forEach(function(De){let Re=We.get(De).currentProgram;(Re===void 0||Re.isReady())&&H.delete(De)}),H.size===0){G(w);return}setTimeout(be,10)}vt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let rd=null;function Gx(w){rd&&rd(w)}function Hp(){lr.stop()}function Vp(){lr.start()}let lr=new ox;lr.setAnimationLoop(Gx),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(w){rd=w,de.setAnimationLoop(w),w===null?lr.stop():lr.start()},de.addEventListener("sessionstart",Hp),de.addEventListener("sessionend",Vp),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,k);let $=de.enabled===!0&&de.isPresenting===!0,H=L!==null&&(se===null||$)&&L.begin(R,se);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(k),k=de.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,k,se),C=j.get(w,S.length),C.init(k),C.state.textureUnits=je.getTextureUnits(),S.push(C),qe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?oe.setFromArrayCamera(k):J.setFromProjectionMatrix(qe,Gn,k.reversedDepth),Oe=this.localClippingEnabled,Ue=ee.init(this.clippingPlanes,Oe),A=ye.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let De=R.xr.getDepthSensingMesh();De!==null&&ad(De,k,-1/0,R.sortObjects)}ad(w,k,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(C.state.lightsArray),R.sortObjects===!0&&A.sort(Ke,Mt),Vt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Vt&&D.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&ee.beginShadows();let G=C.state.shadowsArray;if(pe.render(G,w,k),Ue===!0&&ee.endShadows(),(H&&L.hasRenderPass())===!1){let De=A.opaque,xe=A.transmissive;if(C.setupLights(),k.isArrayCamera){let Re=k.cameras;if(xe.length>0)for(let ke=0,Qe=Re.length;ke<Qe;ke++){let ct=Re[ke];Wp(De,xe,w,ct)}Vt&&D.render(w);for(let ke=0,Qe=Re.length;ke<Qe;ke++){let ct=Re[ke];Gp(A,w,ct,ct.viewport)}}else xe.length>0&&Wp(De,xe,w,k),Vt&&D.render(w),Gp(A,w,k)}se!==null&&O===0&&(je.updateMultisampleRenderTarget(se),je.updateRenderTargetMipmap(se)),H&&L.end(R),w.isScene===!0&&w.onAfterRender(R,w,k),fe.resetDefaultState(),X=-1,ne=null,S.pop(),S.length>0?(C=S[S.length-1],je.setTextureUnits(C.state.textureUnits),Ue===!0&&ee.setGlobalState(R.clippingPlanes,C.state.camera)):C=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function ad(w,k,$,H){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)C.pushLight(w),w.castShadow&&C.pushShadow(w);else if(w.isSprite){let De=k.isArrayCamera?oe:J;if(!w.frustumCulled||w.intersectsFrustum(De)){H&&rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qe);let xe=ce.update(w),Re=w.material;Re.visible&&A.push(w,xe,Re,$,rt.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let De=k.isArrayCamera?oe:J;if(!w.frustumCulled||w.intersectsFrustum(De)){let xe=ce.update(w),Re=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),rt.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),rt.copy(xe.boundingSphere.center)),rt.applyMatrix4(w.matrixWorld).applyMatrix4(qe)),Array.isArray(Re)){let ke=xe.groups;for(let Qe=0,ct=ke.length;Qe<ct;Qe++){let Le=ke[Qe],dt=Re[Le.materialIndex];dt&&dt.visible&&A.push(w,xe,dt,$,rt.z,Le,k)}}else Re.visible&&A.push(w,xe,Re,$,rt.z,null,k)}}}let be=w.children;for(let De=0,xe=be.length;De<xe;De++)ad(be[De],k,$,H)}function Gp(w,k,$,H){let{opaque:G,transmissive:be,transparent:De}=w;C.setupLightsView($),Ue===!0&&ee.setGlobalState(R.clippingPlanes,$),H&&_e.viewport(ae.copy(H)),G.length>0&&fo(G,k,$),be.length>0&&fo(be,k,$),De.length>0&&fo(De,k,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Wp(w,k,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[H.id]===void 0){let Le=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[H.id]=new Dn(1,1,{generateMipmaps:!0,type:Le?ti:Sn,minFilter:Di,samples:Math.max(4,ze.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let be=C.state.transmissionRenderTarget[H.id],De=H.viewport||ae;be.setSize(De.z*R.transmissionResolutionScale,De.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),Re=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(K),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),Vt&&D.render($);let Qe=R.toneMapping;R.toneMapping=fi;let ct=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),C.setupLightsView(H),Ue===!0&&ee.setGlobalState(R.clippingPlanes,H),fo(w,$,H),je.updateMultisampleRenderTarget(be),je.updateRenderTargetMipmap(be),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let dt=0,Gt=k.length;dt<Gt;dt++){let At=k[dt],{object:Tt,geometry:on,material:Ie,group:mn}=At;if(Ie.side===hi&&Tt.layers.test(H.layers)){let gt=Ie.side;Ie.side=yn,Ie.needsUpdate=!0,qp(Tt,$,H,on,Ie,mn),Ie.side=gt,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(je.updateMultisampleRenderTarget(be),je.updateRenderTargetMipmap(be))}R.setRenderTarget(xe,Re,ke),R.setClearColor(K,le),ct!==void 0&&(H.viewport=ct),R.toneMapping=Qe}function fo(w,k,$){let H=k.isScene===!0?k.overrideMaterial:null;for(let G=0,be=w.length;G<be;G++){let De=w[G],{object:xe,geometry:Re,group:ke}=De,Qe=De.material;Qe.allowOverride===!0&&H!==null&&(Qe=H),xe.layers.test($.layers)&&qp(xe,k,$,Re,Qe,ke)}}function qp(w,k,$,H,G,be){F!==null&&G.isNodeMaterial&&F.setObject(w,G),w.onBeforeRender(R,k,$,H,G,be),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(R,k,$,H,w,be),G.transparent===!0&&G.side===hi&&G.forceSinglePass===!1?(G.side=yn,G.needsUpdate=!0,R.renderBufferDirect($,k,H,G,w,be),G.side=nr,G.needsUpdate=!0,R.renderBufferDirect($,k,H,G,w,be),G.side=hi):R.renderBufferDirect($,k,H,G,w,be),w.onAfterRender(R,k,$,H,G,be)}function Xp(w){let k=0;for(let $ of w)$.texture!==null&&k++;return k}function Ka(w,k,$){k.isScene!==!0&&(k=Rt);let H=We.get(w),G=C.state.lights,be=C.state.shadowsArray,De=G.state.version,xe=re.getParameters(w,G.state,be,k,$,C.state.lightProbeGridArray),Re=re.getProgramCacheKey(xe),ke=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let Qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=E.get(w.envMap||H.environment,Qe),H.envMapRotation=H.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",_t),ke=new Map,H.programs=ke,H.programVariants=new Map);let ct=ke.get(Re);if(ct!==void 0){if(H.currentProgram===ct&&H.lightsStateVersion===De)return Yp(w,xe),ct}else xe.uniforms=re.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,$,xe),w.onBeforeCompile(xe,R),ct=re.acquireProgram(xe,Re),ke.set(Re,ct),H.uniforms=xe.uniforms;let Le=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Le.clippingPlanes=ee.uniform),Yp(w,xe),H.needsLights=$x(w),H.lightsStateVersion=De,H.needsLights&&(Le.ambientLightColor.value=G.state.ambient,Le.lightProbe.value=G.state.probe,Le.sunLights.value=G.state.sun,Le.sunLightShadows.value=G.state.sunShadow,Le.directionalLights.value=G.state.directional,Le.directionalLightShadows.value=G.state.directionalShadow,Le.spotLights.value=G.state.spot,Le.spotLightShadows.value=G.state.spotShadow,Le.rectAreaLights.value=G.state.rectArea,Le.ltc_1.value=G.state.rectAreaLTC1,Le.ltc_2.value=G.state.rectAreaLTC2,Le.pointLights.value=G.state.point,Le.pointLightShadows.value=G.state.pointShadow,Le.hemisphereLights.value=G.state.hemi,Le.sunShadowMatrix.value=G.state.sunShadowMatrix,Le.sunShadowCascade.value=G.state.sunShadowCascade,Le.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Le.spotLightMatrix.value=G.state.spotLightMatrix,Le.spotLightMap.value=G.state.spotLightMap,Le.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=Xp(C.state.lightProbeGridArray),H.currentProgram=ct,H.uniformsList=null,ct}function Wx(w,k,$,H,G){let be=We.get(w),De=be.currentProgram.id+","+H+","+G,xe=be.programVariants.get(De);return xe===void 0?(xe=Ka(w,k,$),be.programVariants.set(De,xe)):(be.currentProgram=xe,be.uniformsList=null,be.outputColorSpace=H,be.toneMapping=G),xe}function $p(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Ia.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Yp(w,k){let $=We.get(w);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function qx(w,k,$,H,G){k.isScene!==!0&&(k=Rt),je.resetTextureUnits();let be=k.fog,De=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,xe=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ut.workingColorSpace,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ke=E.get(H.envMap||De,Re),Qe=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ct=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!$.morphAttributes.position,dt=!!$.morphAttributes.normal,Gt=!!$.morphAttributes.color,At=fi;H.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(At=R.toneMapping);let Tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,on=Tt!==void 0?Tt.length:0,Ie=We.get(H),mn=C.state.lights;if(Ue===!0&&(Oe===!0||w!==ne)){let Nt=w===ne&&H.id===X;ee.setState(H,w,Nt)}let gt=!1,cr=!1;H.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==mn.state.version||G.isBatchedMesh&&Ie.batching===!1||!G.isBatchedMesh&&Ie.batching===!0||G.isBatchedMesh&&Ie.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ie.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ie.instancing===!1||!G.isInstancedMesh&&Ie.instancing===!0||G.isSkinnedMesh&&Ie.skinning===!1||!G.isSkinnedMesh&&Ie.skinning===!0||G.isInstancedMesh&&Ie.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ie.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ie.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ie.instancingMorph===!1&&G.morphTexture!==null||Ie.envMap!==ke||H.fog===!0&&Ie.fog!==be||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ee.numPlanes||Ie.numIntersection!==ee.numIntersection)||Ie.vertexAlphas!==Qe||Ie.vertexTangents!==ct||Ie.morphTargets!==Le||Ie.morphNormals!==dt||Ie.morphColors!==Gt||Ie.morphTargetsCount!==on||Ie.numLightProbeGrids!==Xp(C.state.lightProbeGridArray)?gt=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==At)&&(cr=!0):(gt=!0,Ie.__version=H.version);let ln=Ie.currentProgram;(gt===!0||cr===!0)&&(ln=cr===!0?Wx(H,k,G,xe,At):Ka(H,k,G),F&&H.isNodeMaterial&&F.onUpdateProgram(H,ln,Ie));let po=!1,Ui=!1,dr=!1,ft=ln.getUniforms(),rn=Ie.uniforms;if(_e.useProgram(ln.program)&&(po=!0,Ui=!0,dr=!0),H.id!==X&&(X=H.id,Ui=!0),po||ne!==w){_e.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ft.setValue(N,"projectionMatrix",w.projectionMatrix),ft.setValue(N,"viewMatrix",w.matrixWorldInverse);let en=ft.map.cameraPosition;en!==void 0&&en.setValue(N,Xe.setFromMatrixPosition(w.matrixWorld)),ze.logarithmicDepthBuffer&&ft.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),ne!==w&&(ne=w,Ui=!0,dr=!0)}if(Ie.needsLights&&(mn.state.sunShadowMap.length>0&&ft.setValue(N,"sunShadowMap",mn.state.sunShadowMap,je),mn.state.directionalShadowMap.length>0&&ft.setValue(N,"directionalShadowMap",mn.state.directionalShadowMap,je),mn.state.spotShadowMap.length>0&&ft.setValue(N,"spotShadowMap",mn.state.spotShadowMap,je),mn.state.pointShadowMap.length>0&&ft.setValue(N,"pointShadowMap",mn.state.pointShadowMap,je)),G.isSkinnedMesh){ft.setOptional(N,G,"bindMatrix"),ft.setOptional(N,G,"bindMatrixInverse");let Nt=G.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ft.setValue(N,"boneTexture",Nt.boneTexture,je))}G.isBatchedMesh&&(ft.setOptional(N,G,"batchingTexture"),ft.setValue(N,"batchingTexture",G._matricesTexture,je),ft.setOptional(N,G,"batchingIdTexture"),ft.setValue(N,"batchingIdTexture",G._indirectTexture,je),ft.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&ft.setValue(N,"batchingColorTexture",G._colorsTexture,je));let Yn=$.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&te.update(G,$,ln),(Ui||Ie.receiveShadow!==G.receiveShadow)&&(Ie.receiveShadow=G.receiveShadow,ft.setValue(N,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(rn.envMapIntensity.value=k.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Mw()),Ui){if(ft.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&Xx(rn,dr),be&&H.fog===!0&&he.refreshFogUniforms(rn,be),he.refreshMaterialUniforms(rn,H,ve,Fe,C.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Nt=b,en=0;for(let xi of C.state.lightProbeGridArray)xi.texture!==null&&(Nt.textures[en]=xi.texture,Nt.min[en]=xi.boundingBox.min,Nt.max[en]=xi.boundingBox.max,Nt.resolution[en]=xi.resolution,en++);for(let xi in Nt)Nt[xi].length=en;rn.probesSH.value=Nt.textures,rn.probesMin.value=Nt.min,rn.probesMax.value=Nt.max,rn.probesResolution.value=Nt.resolution}Ia.upload(N,$p(Ie),rn,je)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ia.upload(N,$p(Ie),rn,je),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(N,"center",G.center),ft.setValue(N,"modelViewMatrix",G.modelViewMatrix),ft.setValue(N,"normalMatrix",G.normalMatrix),ft.setValue(N,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Nt=H.uniformsGroups;for(let en=0,xi=Nt.length;en<xi;en++){let Zp=Nt[en];Be.update(Zp,ln),Be.bind(Zp,ln)}}return ln}function Xx(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function $x(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(w,k,$){let H=We.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),We.get(w.texture).__webglTexture=k,We.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let $=We.get(w);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,$=0){se=w,Y=k,O=$;let H=null,G=!1,be=!1;if(w){let xe=We.get(w);if(xe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(N.FRAMEBUFFER,xe.__webglFramebuffer),ae.copy(w.viewport),Pe.copy(w.scissor),Ve=w.scissorTest,_e.viewport(ae),_e.scissor(Pe),_e.setScissorTest(Ve),X=-1;return}else if(xe.__webglFramebuffer===void 0)je.setupRenderTarget(w);else if(xe.__hasExternalTextures)je.rebindTextures(w,We.get(w.texture).__webglTexture,We.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qe=w.depthTexture;if(xe.__boundDepthTexture!==Qe){if(Qe!==null&&We.has(Qe)&&(w.width!==Qe.image.width||w.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(w)}}let Re=w.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(be=!0);let ke=We.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[k])?H=ke[k][$]:H=ke[k],G=!0):w.samples>0&&je.useMultisampledRTT(w)===!1?H=We.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?H=ke[$]:H=ke,ae.copy(w.viewport),Pe.copy(w.scissor),Ve=w.scissorTest}else ae.copy(Ne).multiplyScalar(ve).floor(),Pe.copy(st).multiplyScalar(ve).floor(),Ve=ht;if($!==0&&(H=W),_e.bindFramebuffer(N.FRAMEBUFFER,H)&&_e.drawBuffers(w,H),_e.viewport(ae),_e.scissor(Pe),_e.setScissorTest(Ve),G){let xe=We.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,xe.__webglTexture,$)}else if(be){let xe=k;for(let Re=0;Re<w.textures.length;Re++){let ke=We.get(w.textures[Re]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Re,ke.__webglTexture,$,xe)}}else if(w!==null&&$!==0){let xe=We.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xe.__webglTexture,$)}X=-1};function Kp(w){let k=We.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=ze.textureFormatReadable(w.format),k.__typeReadable=ze.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,$,H,G,be,De,xe=0){if(!(w&&w.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De],Array.isArray(Re)&&(Re=Re[0])),Re){_e.bindFramebuffer(N.FRAMEBUFFER,Re);try{let ke=w.textures[xe],Qe=ke.format,ct=ke.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xe);let Le=Kp(ke);if(Le.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-H&&$>=0&&$<=w.height-G&&N.readPixels(k,$,H,G,ue.convert(Qe),ue.convert(ct),be)}finally{let ke=se!==null?We.get(se).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,k,$,H,G,be,De,xe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De],Array.isArray(Re)&&(Re=Re[0])),Re)if(k>=0&&k<=w.width-H&&$>=0&&$<=w.height-G){_e.bindFramebuffer(N.FRAMEBUFFER,Re);let ke=w.textures[xe],Qe=ke.format,ct=ke.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xe);let Le=Kp(ke);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,dt),N.bufferData(N.PIXEL_PACK_BUFFER,be.byteLength,N.STREAM_READ),N.readPixels(k,$,H,G,ue.convert(Qe),ue.convert(ct),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Gt=se!==null?We.get(se).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,Gt);let At=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await L0(N,At,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,dt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,be),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(dt),N.deleteSync(At),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,$=0){let H=Math.pow(2,-$),G=Math.floor(w.image.width*H),be=Math.floor(w.image.height*H),De=k!==null?k.x:0,xe=k!==null?k.y:0;je.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,De,xe,G,be),_e.unbindTexture()},this.copyTextureToTexture=function(w,k,$=null,H=null,G=0,be=0){let De,xe,Re,ke,Qe,ct,Le,dt,Gt,At=w.isCompressedTexture?w.mipmaps[be]:w.image;if($!==null)De=$.max.x-$.min.x,xe=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,Qe=$.min.y,ct=$.isBox3?$.min.z:0;else{let ft=Math.pow(2,-G);De=Math.floor(At.width*ft),xe=Math.floor(At.height*ft),w.isDataArrayTexture?Re=At.depth:w.isData3DTexture?Re=Math.floor(At.depth*ft):Re=1,ke=0,Qe=0,ct=0}H!==null?(Le=H.x,dt=H.y,Gt=H.z):(Le=0,dt=0,Gt=0);let Tt=ue.convert(k.format),on=ue.convert(k.type),Ie;k.isData3DTexture?(je.setTexture3D(k,0),Ie=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(je.setTexture2DArray(k,0),Ie=N.TEXTURE_2D_ARRAY):(je.setTexture2D(k,0),Ie=N.TEXTURE_2D),_e.activeTexture(N.TEXTURE0),_e.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let mn=_e.getParameter(N.UNPACK_ROW_LENGTH),gt=_e.getParameter(N.UNPACK_IMAGE_HEIGHT),cr=_e.getParameter(N.UNPACK_SKIP_PIXELS),ln=_e.getParameter(N.UNPACK_SKIP_ROWS),po=_e.getParameter(N.UNPACK_SKIP_IMAGES);_e.pixelStorei(N.UNPACK_ROW_LENGTH,At.width),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,At.height),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,ke),_e.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,ct);let Ui=w.isDataArrayTexture||w.isData3DTexture,dr=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let ft=We.get(w),rn=We.get(k),Yn=We.get(ft.__renderTarget),Nt=We.get(rn.__renderTarget);_e.bindFramebuffer(N.READ_FRAMEBUFFER,Yn.__webglFramebuffer),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let en=0;en<Re;en++)Ui&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.get(w).__webglTexture,G,ct+en),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.get(k).__webglTexture,be,Gt+en)),N.blitFramebuffer(ke,Qe,ke+De,Qe+xe,Le,dt,Le+De,dt+xe,N.DEPTH_BUFFER_BIT,N.NEAREST);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||We.has(w)){let ft=We.get(w),rn=We.get(k);_e.bindFramebuffer(N.READ_FRAMEBUFFER,P),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let Yn=0;Yn<Re;Yn++)Ui?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ft.__webglTexture,G,ct+Yn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ft.__webglTexture,G),dr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rn.__webglTexture,be,Gt+Yn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rn.__webglTexture,be),G!==0?N.blitFramebuffer(ke,Qe,ke+De,Qe+xe,Le,dt,Le+De,dt+xe,N.COLOR_BUFFER_BIT,N.NEAREST):dr?N.copyTexSubImage3D(Ie,be,Le,dt,Gt+Yn,ke,Qe,De,xe):N.copyTexSubImage2D(Ie,be,Le,dt,ke,Qe,De,xe);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else dr?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Ie,be,Le,dt,Gt,De,xe,Re,Tt,on,At.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ie,be,Le,dt,Gt,De,xe,Re,Tt,At.data):N.texSubImage3D(Ie,be,Le,dt,Gt,De,xe,Re,Tt,on,At):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,be,Le,dt,De,xe,Tt,on,At.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,be,Le,dt,At.width,At.height,Tt,At.data):N.texSubImage2D(N.TEXTURE_2D,be,Le,dt,De,xe,Tt,on,At);_e.pixelStorei(N.UNPACK_ROW_LENGTH,mn),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gt),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,cr),_e.pixelStorei(N.UNPACK_SKIP_ROWS,ln),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,po),be===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&N.generateMipmap(Ie),_e.unbindTexture()},this.initRenderTarget=function(w){We.get(w).__webglFramebuffer===void 0&&je.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?je.setTextureCube(w,0):w.isData3DTexture?je.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?je.setTexture2DArray(w,0):je.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){Y=0,O=0,se=null,_e.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var In=null,qn=null,kn=null,Tw=0,Xc=null,vx=[],Nr=null,Ur=null,Fa=null,rr=null,Na=null,ao=null,Rp=0,Pp=0,$c=0,Yc=0,gi=0,Ua=!1,Dp=null;function yx(n,e="#4f46e5"){return/^#[0-9a-fA-F]{6}$/.test(String(n||""))?n:e}function bx(n){try{return n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})||null}catch{return null}}function Kc(n,e){if(!qn||!Nr||!Ur||!Fa)return;let t=n==="dark"||n==="system"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches,i=new et(yx(e,t?"#818cf8":"#4f46e5")),r=i.clone().offsetHSL(.06,.05,t?.12:.06);Nr.color.set(t?"#e0e7ff":"#ffffff"),Nr.emissive.copy(i).multiplyScalar(t?.22:.08),Nr.opacity=t?.92:.86,Ur.color.copy(i),Ur.emissive.copy(i).multiplyScalar(t?.42:.18),Ur.opacity=t?.88:.78,Fa.color.copy(r),Fa.emissive.copy(i).multiplyScalar(t?.24:.07),Fa.opacity=t?.52:.36,rr&&(rr.color.copy(i),rr.intensity=t?4.2:2.6),Na&&(Na.color.copy(r),Na.intensity=t?3.2:2.2),ao&&(ao.intensity=t?2.4:2.9),In&&qn&&kn&&Ua&&In.render(qn,kn)}function Oa(n=1){Ua||(gi=Math.min(1.6,gi+n))}function _x(n){let e=document.getElementById("spatial3dCanvas");if(!e||In)return;Ua=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;let t=bx(e);if(!t)return;try{In=new io({canvas:e,context:t,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{In=null;return}In.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),In.setSize(window.innerWidth,window.innerHeight,!1),qn=new _a,kn=new sn(42,window.innerWidth/Math.max(1,window.innerHeight),.1,100),kn.position.set(0,0,12.5);let i=new Ca("#c7d2fe",1.15);qn.add(i),ao=new qs("#ffffff",2.6),ao.position.set(6,9,10),qn.add(ao),rr=new tr("#6366f1",3.8,36),rr.position.set(-7,4,6),qn.add(rr),Na=new tr("#38bdf8",2.8,34),Na.position.set(7,-5,5),qn.add(Na),Nr=new Pr({color:"#ffffff",emissive:"#4f46e5",emissiveIntensity:.18,metalness:.18,roughness:.16,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:.88}),Ur=new Pr({color:"#6366f1",emissive:"#4338ca",emissiveIntensity:.32,metalness:.25,roughness:.14,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.84}),Fa=new Rr({color:"#818cf8",emissive:"#4f46e5",emissiveIntensity:.22,metalness:.32,roughness:.22,transparent:!0,opacity:.44}),Xc=new oi,qn.add(Xc);let r=new oi,a=new fn(new Er(1.75,.42,28,72),Nr);a.position.set(-.92,-.25,0),a.rotation.set(.32,.42,-.35);let s=new fn(new Er(1.75,.42,28,72),Ur);s.position.set(.92,.28,-.15),s.rotation.set(-.28,-.46,.35),r.add(a,s),r.position.set(3.2,1.5,-2.8),r.scale.setScalar(.95),Xc.add(r),vx=[{geo:new Ar(.95,0),pos:[-5.4,3.2,-3.5],speed:.35},{geo:new Ma(.85,0),pos:[-4.8,-3.1,-2.6],speed:-.42},{geo:new Bs(.62,28,28),pos:[5.5,-2.9,-2.2],speed:.28},{geo:new Er(.82,.22,18,48),pos:[.4,-3.9,-4.2],speed:.38},{geo:new Ar(.55,1),pos:[5.8,3.6,-4.6],speed:-.32},{geo:new Ma(.62,0),pos:[-1.4,4.1,-4.8],speed:.26}].map((u,f)=>{let m=new fn(u.geo,f%2===0?Fa:Ur);return m.position.set(...u.pos),m.userData={baseY:u.pos[1],speed:u.speed,phase:f*1.15},Xc.add(m),m});let c=n?.()||{mode:"system",accent:"#4f46e5"};Kc(c.mode,c.accent);let l=()=>{if(!In||!kn)return;let u=window.innerWidth,f=Math.max(1,window.innerHeight);kn.aspect=u/f,kn.updateProjectionMatrix(),In.setSize(u,f,!1),Ua&&In.render(qn,kn)};window.addEventListener("resize",l,{passive:!0}),window.addEventListener("pointermove",u=>{Rp=(u.clientX/Math.max(1,window.innerWidth)-.5)*1.4,Pp=(u.clientY/Math.max(1,window.innerHeight)-.5)*1},{passive:!0}),window.addEventListener("deviceorientation",u=>{typeof u.gamma=="number"&&typeof u.beta=="number"&&(Rp=zc.clamp(u.gamma/32,-1,1)*.9,Pp=zc.clamp((u.beta-45)/40,-1,1)*.7)},{passive:!0});let d=0,h=()=>{if(Tw=requestAnimationFrame(h),!(document.hidden||!In)){gi*=.92,gi<.005&&(gi=0),d+=.008+gi*.032,$c+=(Rp-$c)*.05,Yc+=(Pp-Yc)*.05,r.rotation.y=d*.55+$c*.45,r.rotation.x=Math.sin(d*.6)*.22+Yc*.35,r.position.y=1.5+Math.sin(d*.9)*.24,r.scale.setScalar(.95+gi*.09),rr&&(rr.intensity=(Nr.opacity>.89?4.2:2.6)+gi*3.5);for(let u of vx){let{baseY:f,speed:m,phase:v}=u.userData;u.rotation.x+=(.004+gi*.02)*m,u.rotation.y+=(.006+gi*.025)*m,u.position.y=f+Math.sin(d*1.1+v)*.28}kn.position.x=$c*.75,kn.position.y=-Yc*.55,kn.lookAt(0,0,-2),In.render(qn,kn)}};Ua?In.render(qn,kn):h()}function so(){try{Dp?.()}catch{}Dp=null}function Lp(n,e,t){if(so(),!n)return;let i=document.createElement("canvas"),r=bx(i);if(!r)return;let a;try{a=new io({canvas:i,context:r,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return}let s=148;a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(s,s),a.domElement.className="voiceOrbCanvas",a.domElement.setAttribute("aria-hidden","true"),n.prepend(a.domElement);let o=new _a,c=new sn(40,1,.1,40);c.position.z=5.4;let l=new et(yx(t?.(),"#6366f1"));o.add(new Ca("#e0e7ff",1.2));let d=new tr(l,5,20);d.position.set(3,3,4),o.add(d);let h=new tr("#38bdf8",3.4,20);h.position.set(-3,-2,3),o.add(h);let u=new Pr({color:"#ffffff",emissive:l,emissiveIntensity:.45,metalness:.28,roughness:.12,clearcoat:1,clearcoatRoughness:.05}),f=new Rr({color:"#93c5fd",emissive:l,emissiveIntensity:.35,wireframe:!0,transparent:!0,opacity:.42}),m=new fn(new zs(.95,.31,96,20,2,3),u),v=new fn(new Ar(1.62,1),f);o.add(m,v);let g=0,p=!1,y=0,T=()=>{if(p||(g=requestAnimationFrame(T),document.hidden))return;let b=e?.()||"idle";y+=b==="speaking"?.045:b==="listening"||b==="thinking"?.032:.011,m.rotation.x=y*.9,m.rotation.y=y*1.25,v.rotation.y=-y*.55,v.rotation.z=y*.35;let C=b==="speaking"?1+Math.sin(y*4.5)*.11:b==="listening"?1+Math.sin(y*3)*.07:1;m.scale.setScalar(C),a.render(o,c)};Ua?a.render(o,c):T(),Dp=()=>{p=!0,g&&cancelAnimationFrame(g),m.geometry.dispose(),v.geometry.dispose(),u.dispose(),f.dispose(),a.dispose(),a.domElement.remove()}}function Sx(){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||window.matchMedia?.("(pointer: coarse)").matches)return;let n=".metricCard, .hero, .row, .triageBtn, .welcomeBox",e=null;document.addEventListener("pointermove",t=>{let i=t.target?.closest?.(n);if(e&&e!==i&&(e.style.removeProperty("--rx"),e.style.removeProperty("--ry"),e.style.removeProperty("--mx"),e.style.removeProperty("--my"),e=null),!i)return;e=i;let r=i.getBoundingClientRect();if(!r.width||!r.height)return;let a=(t.clientX-r.left)/r.width,s=(t.clientY-r.top)/r.height,o=((.5-s)*7.5).toFixed(2),c=((a-.5)*7.5).toFixed(2);i.style.setProperty("--rx",`${o}deg`),i.style.setProperty("--ry",`${c}deg`),i.style.setProperty("--mx",`${(a*100).toFixed(1)}%`),i.style.setProperty("--my",`${(s*100).toFixed(1)}%`)},{passive:!0}),document.addEventListener("pointerleave",()=>{e&&(e.style.removeProperty("--rx"),e.style.removeProperty("--ry"),e.style.removeProperty("--mx"),e.style.removeProperty("--my"),e=null)},!0)}var Se=n=>document.querySelector(n),qa=Se("#root"),Et=Se("dialog"),nd=Se("#panel"),co=(n,e=null)=>{try{return JSON.parse(localStorage.getItem("fl."+n))??e}catch{return e}};function Ga(n,e){try{return localStorage.setItem("fl."+n,JSON.stringify(e)),!0}catch{return!1}}var Ax=location.protocol==="file:",jc=()=>matchMedia("(max-width:760px)").matches,bn=dn?co("server",""):Ax?"":location.origin,wn="",U=null,Ce="",Ht=!1,Bt=null,lt={},lo=[],uo=[],Ot={},Nn="Chats",or="All",Hr="",jt="",$n=!1,Xn=null,sr={},Un="",Wa=!1,Or=!0,On="",Xa="",Ex=null,Vr=!1,Br=0,wx,Ip="",ho=!1,Fi={},mt="",ar="all",Ba=-1,Zc=!1,ki=!1,zr="call";function Fn(){let n=bt.getState(),e=n.active&&!n.minimized?n.mode==="walkthrough"?"Live Property Walkthrough (PiP)":n.mode==="audio"?"Wi-Fi Voice Call":"Wi-Fi Video Call":zr==="contacts"?"Linked Phone Contacts":"Wi-Fi Calls & Live Walkthrough";ie(e,wg(U,Ce,Qr(U),n,zr),"calls"),bt.bindVideos()}var bt=Sg({getServer:()=>bn,getToken:()=>wn,getActor:()=>Ce,getFlat:()=>U,getIceServers:()=>lt?.iceServers||[{urls:"stun:stun.l.google.com:19302"}],onToast:n=>ge(n),onUpdate:()=>{mt==="calls"&&Et.open&&Fn()},onIncoming:n=>{ge("Incoming Wi-Fi "+(n?.mode||"call")+" from "+(n?.callerName||"Resident"))},onEvidenceSnapshot:async({sha256:n,dataUrl:e,peerName:t,mode:i})=>{U&&(await He({op:"document",action:"add",title:`Live ${i==="walkthrough"?"Property Walkthrough":"Call"} Snapshot (${t})`,category:"evidence",target:U.emergencyDesk?.name||"Property Management",fileName:`Flatloop-LiveSnap-${new Date().toISOString().slice(0,10)}.jpg`,sha256:n,notes:"Captured live during encrypted Wi-Fi walkthrough call.",photo:e||""}),ge("Live snapshot vaulted to /documents \u2022 SHA-256 "+n.slice(0,10)))}});recStream=null,mediaRecorder=null,recTimer=null,recState={active:!1,sec:0,lastHash:"",lastType:"video",lastSec:0},billScanState={},billModalMode="bills",hour=36e5,kinds=["repair","bill","dispute"],labels={group:"Flat chat",dm:"Direct message",repair:"Repair",bill:"Bill",dispute:"Dispute"},icons={group:"House",dm:"UserRound",repair:"Wrench",bill:"ReceiptText",dispute:"ShieldCheck"},titles={repair:"Report a repair",bill:"Split a bill",dispute:"Start a dispute"},people=()=>U?.people||[],person=n=>people().find(e=>e.id===n)||{name:"Former member",id:n},tBy=n=>U?.threads.find(e=>e.id===n),active=()=>tBy(jt),group=()=>U?.threads.find(n=>n.kind==="group"&&!n.archived),last=n=>n.events.at(-1),unread=n=>Math.max(0,n.events.length-(n.seen[Ce]||0)),tasks=()=>U?Gr(U,Ce):[],initials=n=>n.split(/\s+/).map(e=>e[0]).slice(0,2).join("").toUpperCase(),timeText=n=>new Date(n).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),dateText=n=>{let e=new Date(n),t=new Date;return e.toDateString()===t.toDateString()?"Today":(t.setDate(t.getDate()-1),e.toDateString()===t.toDateString()?"Yesterday":(t.setDate(t.getDate()+2),e.toDateString()===t.toDateString()?"Tomorrow":e.toLocaleDateString("en-GB",{day:"numeric",month:"short",...e.getFullYear()!==t.getFullYear()?{year:"numeric"}:{}})))},whenText=n=>n?dateText(n)+", "+timeText(n):"Complete",localTime=n=>new Date(n-new Date(n).getTimezoneOffset()*6e4).toISOString().slice(0,16),titleFor=n=>n.kind==="dm"?person(n.members.find(e=>e!==Ce)).name:n.title,ticks=(n,e)=>e.actor===Ce?q(n.members.some(t=>t!==Ce&&n.seen[t]>=e.seq)?"CheckCheck":"Check",15,"checks"):"",avatar=(n,e="")=>'<span class="avatar person p'+Math.max(0,people().findIndex(t=>t.id===n))%5+" "+e+'">'+M(initials(person(n).name))+"</span>",iconBadge=(n,e="")=>'<span class="avatar '+n+" "+e+'">'+q(icons[n],e==="mini"?18:23)+"</span>",threadAvatar=(n,e="")=>n.kind==="dm"?avatar(n.members.find(t=>t!==Ce),e):iconBadge(n.kind,e),button=(n,e,t="",i="",r="")=>'<button type="button" class="'+t+'" data-do="'+n+'" data-val="'+M(r)+'">'+(i?q(i):"")+e+"</button>",iconButton=(n,e,t,i="",r="")=>'<button type="button" aria-label="'+M(e)+'" title="'+M(e)+'" class="ib '+r+'" data-do="'+n+'" data-val="'+M(i)+'">'+q(t,21)+"</button>",row=(n,e,t,i="",r="",a="")=>button(n,'<span class="miniicon '+a+'">'+q(e,19)+'</span><span class="flex"><b>'+M(t)+"</b>"+(i?"<small>"+M(i)+"</small>":"")+"</span>"+q("ChevronRight",17,"muted"),"row","",r),note=n=>'<div class="note">'+n+"</div>",submitButton=n=>'<button class="primary wide" type="submit">'+M(n)+"</button>",input=(n,e,t="",i="",r="text")=>"<label>"+n+'<input type="'+r+'" name="'+e+'" value="'+M(t)+'" '+i+"></label>",textarea=(n,e,t="",i=1200,r=!0)=>"<label>"+n+'<textarea name="'+e+'" '+(r?"required":"")+' maxlength="'+i+'" rows="3">'+M(t)+"</textarea></label>",dropdown=(n,e,t,i)=>"<label>"+n+'<select name="'+e+'">'+t.map(([r,a])=>'<option value="'+M(r)+'" '+(r===i?"selected":"")+">"+M(a)+"</option>").join("")+"</select></label>",toggle=(n,e,t=!1,i=!1)=>'<label class="toggle"><input name="'+e+'" type="checkbox" '+(t?"checked":"")+(i?" disabled":"")+"><span>"+n+"</span></label>",dueAt=(n=24)=>input("Next check \u2022 your local time","due",localTime(Date.now()+n*hour),"required","datetime-local"),form=(n,e)=>'<form id="'+n+'">'+e+"</form>",muted=n=>'<p class="muted">'+n+"</p>",caution='<div class="warning">'+q("TriangleAlert",18)+'<span>Immediate danger in the UK? Call <a href="tel:999">999</a>. For a suspected gas leak in Great Britain call <a href="tel:0800111999">0800 111 999</a> from a safe place. Don\u2019t wait for a chat reply.</span></div>',demoTag=()=>Ht?button("demo","Switch","demo"):"",brand=()=>'<div class="brand">'+wm+"Flatloop</div>";function ge(n){(Et.open?Et:document.body).appendChild(Se("#toast")),clearTimeout(wx),Se("#toast").textContent=n,Se("#toast").hidden=!1,wx=setTimeout(()=>Se("#toast").hidden=!0,3400)}function Ha(n){if(n.name==="AbortError")return;let e=n.message||"Unable to finish this request.";Et.open?(Se("#error").textContent=e,Se("#error").hidden=!1,Se("#error").scrollIntoView({block:"nearest"})):ge(e)}function ie(n,e,t=""){let i=Et.open;mt=t,i||(Ex=document.activeElement),nd.innerHTML='<header><h2 id="dialogTitle">'+M(n)+"</h2>"+iconButton("close","Close","X")+'</header><div class="inside">'+e+'<div id="error" class="warning" role="alert" hidden></div></div>',i||Et.showModal(),Et.scrollTop=0,Oa(i?.5:.95),t==="voice"?Lp(Se(".arcReactor"),()=>Me.status,()=>Kt().accent):so()}function Qc(){if(clearInterval(recTimer),recTimer=null,mediaRecorder&&mediaRecorder.state!=="inactive")try{mediaRecorder.stop()}catch{}recStream&&(recStream.getTracks().forEach(n=>n.stop()),recStream=null),recState.active=!1}function ed(){Zc=!1,Ba=-1,vr()}function St(){mt==="voice"&&(Qh(),so()),mt==="contracts"&&ed(),mt==="evidence"&&Qc(),mt==="docScanner"&&ea(),mt==="calls"&&bt.getState().active&&bt.setMinimized(!0),mt="",Et.open&&Et.close(),Se("#toast")&&document.body.appendChild(Se("#toast")),nd.innerHTML="",Ex?.focus?.({preventScroll:!0})}function Cw(n){let e=new URL(n.trim());return we(e.protocol==="https:"&&!e.username&&!e.password&&e.pathname==="/"&&!e.search&&!e.hash,"Enter an HTTPS origin with no path."),e.origin}async function Ft(n,e,t=!0){we(bn,"Connect a service first.");let i=await fetch(bn+"/api/"+n,{method:e?"POST":"GET",headers:{...e?{"Content-Type":"application/json"}:{},...wn&&t?{Authorization:"Bearer "+wn}:{}},body:e?JSON.stringify(e):void 0,signal:AbortSignal.timeout(22e3),credentials:"omit",redirect:"error",cache:"no-store"}),r=await i.json().catch(()=>({error:"The service did not return data."}));if(i.status===401&&t&&wn)throw Lx(!1),Error("Session expired. Please sign in.");if(!i.ok||r.error)throw Error(r.error||"Could not complete request.");return r}function Rx(n){if(!Ga("sample",n))throw Error("Local storage is full or unavailable. Remove large sample photos or reset the demo.")}function Jc(n=!1){if(Object.keys(Fi).forEach(t=>delete Fi[t]),Un="",Xa="",sr={},n&&window.fullSample)for(let t of window.fullSample.people)Ga("contact."+window.fullSample.id+"."+t.id,{});let e=n?Th():co("sample")||Th();Ht=!0,wn="",Bt=null,Vr=co("alerts.demo",!1),n&&Ga("sample",e),Ce=e.me,U=es(e.h,Ce),window.fullSample=e.h,Px()}function Px(){Br++,Nn="Chats",or="All",Hr=On="",Xn=null,$n=!1,jt=group()?.id||"",Ot=co("contact."+U?.id+"."+Ce,{}),Or=!0,St(),wt(),id(),Ya()}async function $a(n){let e=await Ft("me");Bt=e.user,Ce=Bt.id,lo=e.homes,uo=e.deliveries,Vr=co("alerts."+Ce,!1);let t=lo.find(i=>i.id===n)?.id||lo[0]?.id;U=t?await Ft("homes/"+t):null,!Ht&&wn&&bt.connectSignaling(),U?Px():(St(),jt="",Aw())}async function Dx(){if(Ht||!wn||!U||Wa||document.hidden)return;let n=Br,e=U.id;try{let t=await Ft("homes/"+e+"?rev="+U.rev);if(n!==Br||Wa||Ht)return;let i=!t.same;i&&(U=t,Br++,active()||(jt=group().id,$n=!1,Xn=null)),(i||!Or)&&(Or=!0,wt(),id(),Ya())}catch(t){if(n!==Br)return;if(t.message.includes("No access")){await $a();return}Or&&U&&(Or=!1,wt())}}async function He(n,e=!1){let t;if(Ht){let i=structuredClone(window.fullSample);t=pt(i,Ce,n),Rx({h:i,me:Ce}),window.fullSample=i,U=es(i,Ce)}else{let i="homes/"+U.id,r=U.id,a=Wt();try{t=(await Ft(i+"/action",{command:n,key:a})).id}catch(s){if(!(s instanceof TypeError||s.name==="TimeoutError"))throw s;t=(await Ft(i+"/action",{command:n,key:a})).id}if(n.op==="remove"&&n.person===Ce){await $a();return}try{U=await Ft(i)}catch{throw Error("Saved on the server. Refresh this flat before doing anything else.")}if(r!==U.id)return}return Br++,active()||(jt=group()?.id,$n=!1),e&&(jt=t,$n=!0,Nn="Chats",Xn=null,On="",or="All",Hr=""),n.op!=="seen"?(ho=e||["message","reference","advance","share"].includes(n.op),wt(),id()):Fx(),t}function Ya(){let n=active();!n||On||!$n&&jc()||document.hidden||!unread(n)||Et.open||setTimeout(()=>{!Wa&&active()===n&&unread(n)&&(!jc()||$n)&&!document.hidden&&!Et.open&&He({op:"seen",id:n.id,seq:n.events.length}).catch(()=>{})},260)}async function Lx(n=!0){bt.disconnectSignaling(),bt.getState().active&&bt.endCall(!0),wn&&n&&Ft("logout",{}).catch(()=>{}),Br++,wn="",Ht=!1,Ce="",Bt=null,U=null,jt="",delete window.fullSample,Ot={},Un="",Xa="",Xn=null,sr={},lo=[],uo=[],Ip="",Object.keys(Fi).forEach(e=>delete Fi[e]),St(),Vo(null,"",!1).catch(()=>{}),Up()}function id(){if(!U)return;let n=U.id+Ce+Vr+JSON.stringify(tasks().map(e=>[e.id,e.due]));n!==Ip&&(Ip=n,Vo(U,Ce,Vr).catch(e=>ge(e.message)))}function Up(){document.title="Sign in \u2022 Flatloop Student Housing";let n=!!bn&&lt.connected;qa.className="welcome",qa.innerHTML='<div class="welcomeBox"><div class="heading">'+brand()+iconButton("theme","Theme and colour studio","Palette")+'</div><div class="hero welcomeHero">'+Mh+'<span class="hudBadge"><span class="hudDot"></span>STUDENT RESIDENCE PLATFORM</span><h1>One command hub.<br>Your whole flat.</h1></div><h2>Sign in</h2>'+(n?(lt.dev?note("Local test service. Find the code in the server terminal. Use fictitious contacts only."):"")+(lt.dev||lt.email||lt.sms?form("login",input("Your name","name","",'required maxlength="40" autocomplete="name"')+input("Email or mobile number","addr","",'required autocomplete="username" maxlength="200"')+submitButton("Send sign-in code")):"")+(lt.oidc?button("sso","University sign-in","outline wide","GraduationCap"):"")+(!lt.dev&&!lt.oidc&&!lt.email&&!lt.sms?note("This service needs an email, SMS or campus sign-in provider."):""):muted("Connect your university or pilot service to sign in."))+(dn||Ax?button("server",bn?"Change service":"Connect service","outline wide","Settings2"):"")+button("sample","Open Residence Workspace","soft wide","House")+muted("Local records stay private on this device.")+"</div>"}function Aw(){qa.className="welcome",qa.innerHTML='<div class="welcomeBox">'+brand()+"<h1>Your flat</h1>"+Ix()+row("archive","FileDown","My move-out records")+button("logout","Sign out","soft wide","LogOut")+"</div>"}var Ix=()=>form("home",input("Create a flat","name","",'maxlength="50" required placeholder="A nickname, e.g. Willow House"')+submitButton("Create flat"))+form("join",input("Or join with a one-use code","invite","",'maxlength="80" required')+submitButton("Join flat"));function Op(){let n=U.threads.filter(r=>r.kind==="repair"&&r.state!=="confirmed").length,e=U.threads.flatMap(r=>r.shares||[]).filter(r=>r.id===Ce&&r.state==="owed").reduce((r,a)=>r+a.amount,0),t=[U.flatUnit,U.postcode].filter(Boolean).join(" \u2022 "),i=U.billsIncluded?"ALL-INCLUSIVE":"SEPARATE BILLS";return button("flat",Mh+'<span class="hudBadge"><span class="hudDot"></span>'+i+(t?" \xB7 "+M(t):"")+'</span><span class="hname">'+M(U.name)+q("ChevronDown",15)+'</span><span class="sub">'+people().length+" member"+(people().length===1?"":"s")+(U.building?" \u2022 "+M(U.building):"")+'</span><span class="totals">'+n+" open repair"+(n===1?"":"s")+(U.billsIncluded?" <i></i> Bills included":" <i></i> "+$e(e)+" to pay")+"</span>","hero")}function kx(){let n=U.councilTax,e=n?cn.filter(a=>a.critical&&!n.docs?.[a.id]).length:cn.filter(a=>a.critical).length,t=U.rent?.nextDue?Math.max(0,Math.ceil((U.rent.nextDue-Date.now())/864e5)):null,i=(U.calendar||[]).find(a=>a.start>=Date.now()),r=U.contracts?.[0]?.flagCount||0;return'<div class="metricGrid">'+button("emergency",'<span class="metricTop"><span>Emergency</span>'+q("Siren",14)+'</span><span class="metricVal">1-Click</span><span class="metricSub">Lockout \u2022 999 \u2022 Triage</span>',"metricCard")+button("rent",'<span class="metricTop"><span>Next Rent</span>'+q("Banknote",14)+'</span><span class="metricVal">'+(U.rent?$e(U.rent.amount):"Set up")+'</span><span class="metricSub">'+(t!==null?"Due in "+t+"d":"Monthly / Termly")+"</span>","metricCard")+button("councilTax",'<span class="metricTop"><span>Council Tax</span>'+q("Landmark",14)+'</span><span class="metricVal">'+(n?.status==="exempt_confirmed"?"Exempt":e?e+" Missing":"Ready")+'</span><span class="metricSub">'+M(n?n.councilName.replace(" City Council",""):"Class N Filing")+"</span>","metricCard")+button("contracts",'<span class="metricTop"><span>Contract Audit</span>'+q("FileCheck2",14)+'</span><span class="metricVal">'+(U.contracts?.length?r?r+" Flag"+(r===1?"":"s"):"Clear":"Import")+'</span><span class="metricSub">'+(i?"Score "+(U.contracts?.[0]?.score||100)+"/100":"Plain-English Guide")+"</span>","metricCard")+"</div>"}var Ew=[["Chats","MessagesSquare","Chats"],["To do","ListChecks","To do"],["Skills","LayoutGrid","Hub"],["Profile","UserRound","Profile"]];function Rw(){let n=tasks().some(e=>e.due<=Date.now())||(U?ts(U,Ce).some(e=>e.due<=Date.now()):!1);return'<nav aria-label="Main navigation">'+Ew.map(([e,t,i])=>button("tab",q(t,21)+"<span>"+i+"</span>"+(e==="To do"&&n?"<i></i>":""),e===Nn?"on":"","",e)).join("")+"</nav>"}function Fx(){Nn==="Chats"&&Se("#list")&&(Se("#list").innerHTML=Nx())}function Pw(){let n=["listening","speaking","thinking"].includes(Me.status);return'<header class="brandbar">'+brand()+demoTag()+'<span class="grow"></span><button type="button" aria-label="Active voice assistant" title="Loop Voice (Kokoro Neural)" class="voiceBtn '+(n?"live":"")+'" data-do="voice">'+q("AudioLines",19)+"</button>"+iconButton("theme","Theme and colour picker","Palette")+iconButton("alerts","Follow-ups and alerts","Bell")+button("profile",avatar(Ce,"mini"),"self")+'</header><div class="sidebody">'+(Nn==="Chats"?'<div class="mobile">'+Op()+kx()+'</div><div class="heading"><h1>Chats</h1>'+iconButton("new","New conversation","Plus","","add")+'</div><div class="finder">'+q("Search",18)+'<input type="search" aria-label="Search chats" id="find" placeholder="Search chats and updates" value="'+M(Hr)+'"></div><div class="chips">'+["All","Unread","Repairs","Bills","Disputes"].map(e=>button("filter",e,e===or?"chosen":"","",e)).join("")+'</div><div id="list">'+Nx()+"</div>":'<div class="section"><h1>'+(Nn==="Skills"?"Housing Hub":Nn)+"</h1>"+(Nn==="To do"?Va():Nn==="Skills"?Dw():Lw())+"</div>")+"</div>"+Rw()}function Nx(){let n=U.threads.filter(t=>or==="All"||(or==="Unread"?unread(t)>0:or.toLowerCase()===t.kind+"s")).filter(t=>!Hr||[titleFor(t),Mn[t.state],...t.events.map(i=>zi(i))].join(" ").toLowerCase().includes(Hr.toLowerCase())),e=group();return n.sort((t,i)=>t===e?-1:i===e?1:(last(i)?.at||0)-(last(t)?.at||0)),n.map(t=>{let i=last(t),r=i?dateText(i.at)==="Today"?timeText(i.at):dateText(i.at):"",a=unread(t),s=i?(t.kind==="group"?M(i.actor===Ce?"You":i.name.split(" ")[0])+": ":"")+M(zi(i)):"Start a conversation";return button("open",threadAvatar(t)+'<span class="flex"><span class="listline"><b>'+M(titleFor(t))+"</b><time>"+r+'</time></span><span class="listline bottom"><span class="snippet">'+(i?ticks(t,i):"")+s+"</span>"+(a?"<em>"+a+"</em>":t===e?q("Pin",13):"")+"</span>"+(t.state?'<span class="miniStatus '+t.kind+'">'+M(Mn[t.state])+"</span>":t.archived?"<small>Archived</small>":"")+"</span>","chatrow "+(jt===t.id?"selected ":"")+(a?"new":""),"",t.id)}).join("")||'<div class="empty">'+q("Search",24)+"<b>No matching chats</b>"+muted("Try a different filter or start a new chat.")+button("new","New chat","soft","Plus")+"</div>"}function Va(){let n=U?.todos||[],e=n.filter(t=>!t.done).length;return muted("Create, edit, complete, or delete tasks by hand or voice, alongside your automated residence check-ins.")+'<div class="cardBlock" style="margin-bottom:14px"><div class="cardTop"><span class="cardTitle">'+q("ListChecks",16)+" My Tasks ("+e+' open)</span><button type="button" class="chipBtn subtle" data-do="todoDictate">'+q("Mic",14)+' Add by Voice</button></div><form id="todoCreateForm"><input name="title" placeholder="Add a new to-do task\u2026" maxlength="120" required style="padding:10px 12px;border-radius:12px;border:1px solid var(--stroke-strong);background:var(--surface)" /><div class="pair"><select name="priority" aria-label="Task priority" style="padding:9px 11px;border-radius:12px;border:1px solid var(--stroke-strong);background:var(--surface)"><option value="normal">Normal</option><option value="urgent">Urgent</option></select><input type="datetime-local" name="due" aria-label="Optional due date" style="padding:9px 11px;border-radius:12px;border:1px solid var(--stroke-strong);background:var(--surface)" /></div><button type="submit" class="primary wide">'+q("Plus",16)+" Add to-do</button></form></div>"+(n.length?n.map(t=>'<div class="choreRow"><button type="button" class="ib" data-do="todoToggle" data-val="'+t.id+'" aria-label="'+(t.done?"Mark incomplete ":"Complete ")+M(t.title)+'">'+q(t.done?"CheckSquare":"Square",20)+'</button><span class="flex" style="'+(t.done?"opacity:0.55;text-decoration:line-through":"")+'"><b>'+M(t.title)+"</b><small>"+M((t.priority==="urgent"?"URGENT \u2022 ":"")+(t.due?whenText(t.due):"No due date")+(t.notes?" \u2022 "+t.notes:""))+'</small></span><div class="choreActions"><button type="button" class="ib" data-do="todoEdit" data-val="'+t.id+'" aria-label="Edit '+M(t.title)+'" title="Edit task">'+q("SlidersHorizontal",16)+'</button><button type="button" class="ib" data-do="todoDelete" data-val="'+t.id+'" aria-label="Delete '+M(t.title)+'" title="Delete task">'+q("Trash2",16)+"</button></div></div>").join(""):'<p class="muted" style="margin-bottom:12px">No custom tasks yet. Add one above or dictate by voice.</p>')+'<div class="divider"></div><h3>Automated Residence Check-Ins</h3>'+Ux(999)+row("notifications","BellRing","Manage reminders","Device and connected channels")+row("refresh","RefreshCw","Check for updates")}function Ux(n){let e=tasks().slice(0,n).map(i=>row("open",icons[i.kind],titleFor(i),(i.due<Date.now()?"Overdue \u2022 ":"")+whenText(i.due),i.id,i.kind)),t=U?ts(U,Ce).slice(0,Math.max(0,n-e.length+4)).map(i=>{let r={chore:"chores",rent:"rent",council:"councilTax",deposit:"deposit",calendar:"calendar"},a={chore:"Repeat",rent:"Banknote",council:"Landmark",deposit:"ShieldCheck",calendar:"Calendar"};return row(r[i.kind]||"alerts",a[i.kind]||"CalendarClock",i.title,(i.due<Date.now()?"Overdue \u2022 ":"")+whenText(i.due)+" \u2022 "+i.subtitle,"",i.kind)}):[];return[...e,...t].slice(0,n).join("")||muted("You\u2019re all caught up.")}var td=()=>kinds.map((n,e)=>row("create",icons[n],titles[n],["Track visits and check the fix","Assign shares and track receipts","Keep a private case record"][e],n,n)).join("");function Ox(){let n=U.councilTax,e=n?cn.filter(t=>t.critical&&!n.docs?.[t.id]).length:0;return row("emergency","Siren","Emergency, lockout & 1-click triage","Call 999, lockout desk & urgent faults (hot water, heating, leaks)","","dispute")+row("openCallsHub","Video","Wi-Fi calls, live PiP & phone contacts","Call flatmates or contacts over Wi-Fi (no phone number needed) with PiP walkthrough","call","contract")+row("contracts","FileCheck2","Contract analysis & obligations",U.contracts?.length?U.contracts[0].title+" \u2022 Score "+U.contracts[0].score+"/100":"Import contract for Do\u2019s/Don\u2019ts, accountability & red flags","","contract")+row("billScanner","ScanLine","Scan bills, totals & /documents",(U.threads?.filter(t=>t.kind==="bill").length||0)+" bills \u2022 "+(U.documents?.length||0)+" vaulted submission docs","bills","bill")+row("councilTax","Landmark","Council tax auto-filing & renewals",n?n.councilName+(e?" \u2022 "+e+" doc missing":" \u2022 "+n.status.replace(/_/g," ")):"Student exemption ref, renewals & graduation alerts","","council")+row("calendar","Calendar","Inspections, fixes & uni calendar",(U.calendar?.length||0)+" scheduled \u2022 Outlook & Apple/Google .ics sync","","bill")+row("evidence","Video","Photo & live video evidence",(U.evidenceMedia?.length||0)+" SHA-256 scene records (flat & shared spaces)","","repair")+row("accessPass","QrCode","Digital key pass & Find My Key","Biometric QR pass, PIN & 3\u20135m separation alert guard","","chore")+row("deposit","ShieldCheck","Deposit shield & refund",U.deposit?$e(U.deposit.amount)+" \u2022 "+U.deposit.scheme+" \u2022 "+U.deposit.status.replace(/_/g," "):"30-day statutory check & automated refund letter","","deposit")+row("rent","Banknote","Rent & payment reminders",U.rent?$e(U.rent.amount)+" \u2022 "+(U.billsIncluded?"All-inclusive":"Rent + separate bills"):"Monthly, termly (SFE) & weekly alerts","","rent")+row("chores","Repeat","Chores rota (Daily / Weekly / Monthly)",(U.chores?.length||0)+" active tasks \u2022 fair housemate rotation","","chore")+row("vault","Gauge","Electricity, gas & water meter vault",(U.meters?.length||0)+" hashed readings \u2022 CP12 / EICR / EPC radar","","meter")}function Dw(){return muted("Manage emergencies, tenancy contracts, council tax, inspections, shared chores, and evidence from one place.")+'<div class="pair">'+button("voice","Active Voice","primary","AudioLines")+button("route","Quick Action from Note","soft","SlidersHorizontal")+"</div><h3>Residence & Tenancy Tools</h3>"+Ox()+'<div class="divider"></div><h3>Cases & Flat Actions</h3>'+td()+row("newDM","MessageCircle","Message a flatmate")+row("contacts","ContactRound","Contact property management")+row("guidance","BookOpen","UK housing rights & support","England \u2022 Newcastle")+caution}function Lw(){let{mode:n,accent:e}=Kt();return'<div class="profile">'+avatar(Ce)+"<div><b>"+M(person(Ce).name)+"</b><small>"+(Ht?"Verified resident":Bt.campus?"University ID linked":"Verified contact")+(U.rooms?.[Ce]?" \u2022 "+M(U.rooms[Ce]):"")+"</small></div></div>"+Op()+row("theme","Palette","Theme & colour studio",n+" mode \u2022 accent "+e.toUpperCase())+row("voice","AudioLines","Active voice assistant","Kokoro-82M neural human voice")+row("emergency","Siren","Emergency & lockout desk",U.emergencyDesk?.name||"Configure provider call lines")+row("openCallsHub","Video","Wi-Fi calls & phone contacts","In-app audio/video calling & PiP walkthroughs")+row("exportDossier","FileDown","Export ADR / Tenancy PDF Dossier","Printable SHA-256 evidence pack for MyDeposits or landlord")+row("building","Building2","My tenancy, landlord & room directory",[U.building,U.flatUnit,U.postcode].filter(Boolean).join(" \u2022 ")||"Edit personal & tenancy details")+row("flat","UsersRound","Manage residence members","Residents and room-sharing invites")+row("contacts","ContactRound","Property management contacts","Stored on this device")+row("notifications","BellRing","Notifications")+(Ht?row("demo","UsersRound","Switch resident view","Test flatmate permissions or reset workspace"):row("identity","GraduationCap","Sign-in methods","Email, phone and campus access")+row("homes","House","Switch or add a residence")+row("archive","FileDown","Move-out records"))+row("privacy","LockKeyhole","Privacy and evidence")+row("about","Info","About Flatloop","Platform overview, architecture & UK housing scope")+row("logout","LogOut","Sign out")+muted("Flatloop Residence Platform \u2022 v0.2.0")}function Iw(){return'<div class="heading"><h2>Residence overview</h2>'+iconButton("building","Residence and billing setup","Building2")+"</div>"+Op()+kx()+'<div class="memberstrip">'+people().slice(0,5).map(n=>button("member",avatar(n.id,"mini"),"","",n.id)).join("")+'<span class="grow"></span>'+button("flat","Residents","textBtn")+'</div><div class="divider"></div><div class="heading"><h3>Up next</h3>'+button("alerts","View all","textBtn")+"</div>"+Ux(4)+'<div class="divider"></div><h3>Quick command</h3>'+button("voice","Talk to Flatloop Voice","primary wide","AudioLines")+Ox()+td()+button("route","Quick Action from Note","soft wide","SlidersHorizontal")}function wt(){if(!U)return;let n=active();document.title=($n&&n?titleFor(n):Nn==="Skills"?"Housing Hub":Nn)+" \u2022 "+U.name+" \u2022 Flatloop";let e=document.activeElement?.id,t=document.activeElement?.selectionStart,i=Se("#feed"),r=i?.scrollTop,a=i?i.scrollHeight-i.clientHeight-i.scrollTop:0,s=Se(".sidebody")?.scrollTop||0,o=i?.dataset.id!==jt;qa.className="shell "+($n?"opened":""),qa.innerHTML='<section class="side">'+Pw()+"</section><main>"+(Or?"":'<div class="warning">Connection lost \u2022 changes need a connection</div>')+kw()+"</main><aside>"+Iw()+"</aside>";let c=Se("#feed");if(c&&(c.scrollTop=ho||o||a<70?c.scrollHeight:r),ho=!1,Se(".sidebody")&&(Se(".sidebody").scrollTop=s),["message","find","inChat"].includes(e)&&document.getElementById(e)){let l=document.getElementById(e);l.focus({preventScroll:!0}),l.setSelectionRange(t,t)}}function kw(){let n=active();if(!n)return"";let e=n.kind==="group"?n.members.map(c=>c===Ce?"You":person(c).name.split(" ")[0]).join(", "):n.kind==="dm"?"Direct message":labels[n.kind]+" \u2022 "+(n.members.length===1?"Private":n.members.length+" members"),t='<header class="chathead">'+iconButton("back","Back to chats","ArrowLeft","","mobOnly")+button("details",threadAvatar(n,"compact")+'<span class="flex"><b>'+M(titleFor(n))+"</b><small>"+M(e)+"</small></span>","threadTitle")+iconButton("chatCallAudio","Wi-Fi voice call (no phone number needed)","PhoneCall")+iconButton("chatCallVideo","Live Wi-Fi video & PiP walkthrough","Video")+iconButton("searchChat","Search this chat","Search")+iconButton("details","Chat details","EllipsisVertical")+"</header>",i=On!==null&&On!==""?'<div class="findchat"><input id="inChat" aria-label="Find messages" value="'+M(On.trim())+'" placeholder="Find messages">'+iconButton("endSearch","Close search","X")+"</div>":"",r="",a="",s=On.trim().toLowerCase();for(let c of n.events){if(s&&!zi(c).toLowerCase().includes(s))continue;let l=dateText(c.at);r!==l&&(a+='<div class="date"><span>'+l+"</span></div>"),r=l,a+=Fw(n,c)}let o=n.archived?'<div class="archived">This conversation closed when the flat membership changed.</div>':"<footer>"+(Xn?'<div class="quoted">'+q("Reply",16)+'<span class="snippet">'+M(zi(Xn))+"</span>"+iconButton("noReply","Cancel reply","X")+"</div>":"")+'<form id="compose">'+iconButton("attach","Attach a photo or use a skill","Plus","","round")+'<div class="messagebox"><textarea id="message" rows="1" maxlength="2000" placeholder="Message" aria-label="Message">'+M(Fi[jt]||"")+"</textarea>"+iconButton("voice","Speak a command with Loop Voice","Mic")+iconButton("camera","Attach photo","Camera")+'</div><button aria-label="Send message" class="send" type="submit">'+q("SendHorizontal",20)+"</button></form></footer>";return t+i+(n.state?Nw(n):"")+'<div id="feed" data-id="'+n.id+'"><div class="thread">'+(a||'<div class="empty"><b>'+(s?"No messages found":"Start the conversation")+"</b>"+muted(n.kind==="group"?"Only members of this conversation can read its messages.":"Write a message below.")+"</div>")+"</div></div>"+o}function Fw(n,e){let t=e.actor===Ce,i=!t&&n.kind!=="dm",r=tBy(e.link),a=n.events.find(c=>c.id===e.quote),s=Object.values(n.reactions[e.id]||{}),o="";if(a&&(o+='<span class="quote">'+M(a.name)+"<small>"+M(zi(a))+"</small></span>"),e.photo&&(o+='<img src="'+e.photo+'" alt="Attached photo copy">'),r){let c=r.shares?.find(l=>l.id===Ce);o+='<span class="cardhead">'+iconBadge(r.kind,"mini")+'<span class="flex"><strong>'+M(titleFor(r))+"</strong><small>"+M(c?$e(c.amount)+" your share \u2022 "+c.state:Mn[r.state])+"</small></span>"+q("ChevronRight",16)+"</span>"}else e.type==="created"&&(o+='<span class="eventLabel">'+M(labels[n.kind])+" recorded</span>"),e.type==="observation"&&(o+='<span class="eventLabel">Second check \u2022 '+M(e.verdict)+"</span>"),e.type==="stage"&&(o+='<span class="eventLabel">'+M(Mn[e.state])+"</span>"),e.type==="share"&&(o+='<span class="eventLabel">'+M(e.party)+" \u2022 "+$e(e.amount)+" \u2022 "+M(e.share)+"</span>"),o+='<span class="bodyText">'+M(e.text)+"</span>",e.due&&(o+="<small>Check on "+whenText(e.due)+"</small>");return'<div class="line '+(t?"mine":"theirs")+" "+(s.length?"reacted":"")+'">'+(i?avatar(e.actor,"tiny"):"")+button(r?"open":"messageActions",(i?'<span class="sender p'+Math.max(0,people().findIndex(c=>c.id===e.actor))%5+'">'+M(e.actor==="external"?"Reply link holder":e.name.split(" ")[0])+"</span>":"")+o+'<span class="stamp">'+timeText(e.at)+ticks(n,e)+"</span>"+(s.length?'<span class="reaction">'+s.join("")+"</span>":""),"bubble "+(r?"linked":""),"",r?r.id:e.id)+"</div>"}function Nw(n){let e=n.shares?.find(i=>i.id===Ce),t=e?$e(e.amount)+" \u2022 "+e.state:n.due?"Check "+whenText(n.due):"Record available";return'<div class="summary">'+button("manage",'<span class="flex"><b>'+M(Mn[n.state])+"</b><small>"+M(t)+'</small></span><span class="action">'+(e?"View split":"Manage")+q("ChevronRight",15)+"</span>","casebar "+n.kind)+"</div>"}var Bx=null,oo=0,zx="";function Bp(n){we(tBy(n),"Conversation unavailable."),jt=n,$n=!0,On="",Xn=null,ho=!0,St(),wt(),Ya()}function Uw(){ie(U.name,'<div class="memberList">'+people().map(n=>button("member",avatar(n.id,"mini")+'<span class="flex"><b>'+M(n.name)+(n.id===Ce?" (you)":"")+"</b><small>"+(n.id===U.owner?"Organiser":"Flatmate")+"</small></span>"+q("ChevronRight",17),"row","",n.id)).join("")+"</div>"+(Ht?button("demo","Switch demo flatmate","soft wide","RotateCcw"):(Ce===U.owner?button("invite","Generate one-use invite","primary wide","UserRoundPlus"):row("remove","LogOut","Leave flat","Export your records first.",Ce))+row("homes","House","Manage your flats"))+note("A membership change starts a new group chat. New members do not receive past conversations. Removed members lose live access and retain move-out copies of the cases they created."))}function za(n,e={}){if(we(kinds.includes(n)),n==="bill"&&people().length<2){ie("Split a bill",note("Invite at least one flatmate before you split costs.")+button("flat","Manage flat","primary wide"));return}Bx={kind:n,roster:people().map(a=>a.id).join(",")},Un=e.photo||"";let t=U.threads.filter(a=>a.kind==="repair"),i=dropdown("Provider type","route",yi.map(a=>[a,a]),e.route||yi[0]),r=input("Invoice total in pounds","amount",e.amount||"",'required inputmode="decimal" placeholder="0.00" maxlength="10"')+"<label>Split weights</label>"+muted("You paid the supplier. Use 1 each for equal shares, enter days lived here for a weighted split, or 0 to exclude someone.")+people().map((a,s)=>'<label class="weight">'+avatar(a.id,"tiny")+'<span class="flex">'+M(a.name)+(a.id===Ce?" \u2022 you":"")+'</span><input type="number" name="w'+s+'" min="'+(a.id===Ce?1:0)+'" max="366" value="1" aria-label="Weight for '+M(a.name)+'" required><b id="part'+s+'">\u2014</b></label>').join("")+'<div id="splitNote" class="muted"></div>';ie(titles[n],form("caseForm",(e.via?note("Suggested by "+M(e.via)+". Check and edit all fields."):"")+(n==="repair"?caution:"")+input("Title","title",e.title||"",'maxlength="72" required placeholder="'+{repair:"e.g. Broken extractor fan",bill:"e.g. November electricity",dispute:"e.g. Deposit deduction"}[n]+'"')+(n==="bill"?r:n==="repair"?input("Room or location","room",e.room||"",'required maxlength="64"')+i:i+dropdown("Related repair","link",[["","None"],...t.map(a=>[a.id,a.title])],e.link))+textarea(n==="bill"?"Billing period and notes (optional)":"What happened?","text",e.text||"",1200,n!=="bill")+(n==="dispute"?textarea("What would put this right?","remedy",e.remedy||"",400)+note("This case is private to you. Linking a repair saves its ID and current digest. Export the repair separately if you need its contents."):"")+dueAt(n==="bill"?72:24)+muted("This is a personal reminder, not a legal deadline.")+(n==="repair"?toggle("Share this repair with the current flatmates. Leave off to keep it private.","shared"):"")+(n==="bill"?note("Only included flatmates see this bill. Payment is recorded manually. No money moves in Flatloop."):"")+'<div id="preview">'+(Un?'<img class="preview" alt="Selected photo" src="'+Un+'">':"")+"</div>"+button("casePhoto","Add a photo","outline wide","Camera")+muted("A resized JPEG copy is saved with this record. Keep the original separately.")+submitButton(n==="bill"?"Create split":n==="dispute"?"Save private case":"Log repair"))),Hx()}function Hx(){let n=Se("#caseForm");if(!(!n||!n.elements.amount))try{let e=xd(vi(n.elements.amount.value),people().map((t,i)=>+n.elements["w"+i].value));e.forEach((t,i)=>Se("#part"+i).textContent=$e(t)),Se("#splitNote").textContent="All shares add up to "+$e(e.reduce((t,i)=>t+i,0))+"."}catch(e){people().forEach((t,i)=>{let r=Se("#part"+i);r&&(r.textContent="\u2014")}),Se("#splitNote").textContent=n.elements.amount.value?e.message:""}}function kp(){let n=active();oo=n.events.length;let e=Ce===n.owner,t=group().members.every(a=>n.members.includes(a)),i=n.kind==="bill",r="";if(i)r='<div class="billTotal">'+$e(n.total)+"</div>"+muted("Collected by "+M(person(n.owner).name)+" \u2022 weights "+n.shares.map(a=>a.weight).join(" / "))+n.shares.map(a=>'<div class="splitline"><span class="flex"><b>'+M(a.name)+"</b><small>"+M(a.state)+"</small></span><b>"+$e(a.amount)+"</b></div>"+(a.id===Ce&&a.state==="owed"?'<div class="pair">'+button("pay","I sent it","primary","",a.id+"|sent")+button("pay","Dispute share","outline","",a.id+"|disputed")+"</div>":"")+(e&&a.state==="sent"?'<div class="pair">'+button("pay","Confirm receipt","primary","",a.id+"|received")+button("pay","Missing","outline","",a.id+"|owed")+"</div>":"")+(a.id===Ce&&a.state==="disputed"?button("pay","Withdraw challenge","soft wide","",a.id+"|owed"):"")).join("")+muted("\u201CSent\u201D is the payer\u2019s entry. Only the collector may confirm receipt. Share errors should be discussed before settlement.");else{let a=[...n.events].reverse().find(o=>o.type==="stage"&&o.state==="claimed"),s=a?n.events.filter(o=>o.type==="observation"&&o.claim===a.id):[];r=(a?note("Other participants on this fix \u2022 "+(s.map(o=>M(o.name)+" \u2014 "+M(o.verdict)).join(", ")||"no checks yet")):"")+(!e&&a&&["claimed","confirmed"].includes(n.state)&&!s.some(o=>o.actor===Ce)?button("observe","Add my own check","primary wide","ClipboardCheck"):"")+muted(M([n.room,n.route,n.remedy].filter(Boolean).join(" \u2022 ")))+(n.link&&tBy(n.link)?row("open","Wrench","Related repair",tBy(n.link).title,n.link):"")+(e?Object.entries(Qa[n.kind][n.state]).map(([o,c],l)=>button("stage",M(c),(l?"outline":"primary")+" wide","",o)).join(""):muted("Only "+M(person(n.owner).name)+" can change the stage. Add your observations in the chat."))+row("composeExternal","Mail","Draft a message","Review before opening email, SMS or WhatsApp")+(!Ht&&e&&mm(n).length?row("replyLink","KeyRound","Request a provider update","One-use link \u2022 no access to your chat"):"")+(n.kind==="repair"?row("escalate","ShieldCheck","Open a private dispute","Link the current repair record"):row("guidance","BookOpen","Check complaint routes",n.route))}ie(n.title,'<div class="stageTag '+n.kind+'">'+M(Mn[n.state])+"</div>"+note(M(dm[n.state]))+r+(e&&n.due?row("snooze","CalendarClock","Change check-in",whenText(n.due)):"")+(t&&n.kind!=="dispute"&&n.members.length>1?row("reference","Forward","Post card to flat chat","Visible to current members"):"")+row("brief","Share2","Share a minimal timeline","No names, photos, amounts or chat text")+row("export","FileDown","Export this record","Review and download a private ZIP")+row("details","Info","Record details","Participants and event integrity"))}function Ow(){let n=[["England \u2022 private renting","Contact the landlord first. Check council routes if the issue continues.","https://www.gov.uk/private-renting/repairs"],["Newcastle City Council","Private housing complaints in Newcastle.","https://new.newcastle.gov.uk/private-housing/private-housing-complaint"],["Managed halls \u2022 National Code","Check membership, Code coverage and the internal complaint process first.","https://www.nationalcode.org/for-students/problems-complaints/how-the-complaints-process-works/"],["Tenancy deposits","Check the deposit protection scheme and its dispute procedure.","https://www.gov.uk/tenancy-deposit-protection/disputes-and-problems"],["Unipol Code","Check the property and the correct Code before using this route.","https://www.unipol.org.uk/the-code/how-to-complain/"],["Newcastle Students\u2019 Union","Housing support and advice.","https://nusu.co.uk/support/housing/"],["Northumbria Students\u2019 Union","Ask about current housing support.","https://mynsu.co.uk/contact-us"],["Shelter England","Reporting repairs in writing.","https://england.shelter.org.uk/housing_advice/repairs/how_to_report_repairs_to_a_private_landlord"]];ie("Housing support",caution+note("England pilot. For university halls, start with the accommodation provider\u2019s complaints procedure. Check current rules and dates with an adviser. No automatic referrals or legal decisions.")+n.map(([e,t,i])=>row("web","ExternalLink",e,t,i)).join(""))}function Mx(n=!1){n&&(Xa=Se("[name=external]").value),ie("Provider contacts",form("contactForm",input("Provider name","name",Ot.name||"",'maxlength="65"')+input("Email","email",Ot.email||"",'maxlength="150"',"email")+input("Phone in international format","phone",Ot.phone||"",'placeholder="+44\u2026" maxlength="18"',"tel")+'<input type="hidden" name="back" value="'+(n?"yes":"")+'">'+note("Saved to this device for this flat. This does not verify the recipient. Only contact someone who expects your message.")+submitButton("Save contact"))+(Ot.phone?row("call","PhoneCall","Call provider",Ot.phone):""))}function Fp(){let n=active();Xa=fm(n),ie("Review message",note("Opening a draft does not prove sending or delivery. Check the address and remove information you do not want to share.")+'<div class="splitline"><span class="flex"><b>'+M(Ot.name||"Provider")+"</b><small>"+M([Ot.email,Ot.phone].filter(Boolean).join(" \u2022 ")||"Add provider details")+"</small></span>"+button("editContact","Edit","soft")+"</div>"+textarea("Message","external",Xa,3500)+button("copy","Copy text","primary wide","Copy","external")+(Ot.email?row("sendVia","Mail","Open email",Ot.email,"email"):"")+(Ot.phone?row("sendVia","MessageCircle","Open WhatsApp",Ot.phone,"wa")+row("sendVia","MessageSquareText","Open SMS",Ot.phone,"sms")+row("call","PhoneCall","Call provider",Ot.phone):"")+muted("No attachments are sent automatically. Return to Manage to record the actual outcome."))}function Bw(){ie("Notifications",form("alertsForm",note("Follow-ups also appear in To do. Lock-screen notices do not show case details.")+(dn?toggle("Schedule device reminders for the active flat","local",Vr):muted("Device reminders are available in the installed iOS and Android app. Keep this window open for in-app reminders."))+(Ht?muted("Email, SMS and WhatsApp are off in the sample flat."):toggle("Email me when a check-in is due","email",Bt.prefs.email,!lt.email||!Bt.email)+toggle("Text me when a check-in is due","sms",Bt.prefs.sms,!lt.sms||!Bt.phone)+toggle("I opt in to Flatloop WhatsApp reminders and private repair intake for this flat. Reply STOP or turn this off to disconnect.","wa",Bt.prefs.wa&&Bt.prefs.waHome===U.id,!lt.wa||!Bt.phone)+muted("Unavailable channels need a linked contact and a configured provider. WhatsApp supports one flat per account.")+(lt.wa&&Bt.prefs.wa&&lt.waNumber?button("waFlow","Open WhatsApp repair intake","soft wide","MessageCircle"):"")+row("identity","KeyRound","Link contact details"))+(dn||!Ht?submitButton("Save reminders"):"")+(uo.length?"<h3>Recent delivery attempts</h3>"+uo.map(n=>muted(M(n.channel+" \u2022 "+n.stage+" \u2022 "+whenText(n.updated)))).join(""):"")))}function zw(){ie("Sign-in methods",note("A code verifies access to an inbox or phone. A university link verifies the identity returned by its configured provider. Neither proves a tenancy.")+(Bt.email?muted("Email \u2022 "+M(Bt.email)):lt.dev||lt.email?row("link","Mail","Verify email","","email"):"")+(Bt.phone?muted("Phone \u2022 "+M(Bt.phone)):lt.dev||lt.sms?row("link","Phone","Verify phone","","tel"):"")+(Bt.campus?muted("University account linked"):lt.oidc?row("sso","GraduationCap","Connect university sign-in"):muted("Campus sign-in needs an approved university identity provider.")))}async function Hw(){let n=await Ft("auth/begin",{});ie("University sign-in",muted("Continue in the secure browser and return here after sign-in. This request expires after five minutes.")+button("web","Open university sign-in","primary wide","ExternalLink",n.url)+'<div id="poll"></div>');for(let e=0;e<100;e++){if(await new Promise(i=>setTimeout(i,2900)),!Se("#poll"))return;let t=await Ft("claim",{poll:n.poll,state:n.state});if(!t.waiting){t.token&&(wn=t.token),await $a(U?.id);return}}throw Error("Sign-in expired. Start again.")}function Vw(n){let e=active(),t=e.events.find(i=>i.id===n);we(t),ie(t.name+" \u2022 "+timeText(t.at),(t.photo?'<img class="preview" alt="Photo" src="'+t.photo+'">':"")+muted(M(zi(t)))+(e.archived?"":'<div class="emoji">'+["\u{1F44D}","\u2764\uFE0F","\u2705","\u{1F440}","\u{1F602}"].map(i=>button("react",i,"","",n+"|"+i)).join("")+"</div>"+row("reply","Reply","Reply","",n))+(t.text?row("fromNote","SlidersHorizontal","Use this text for an action","Review a new repair, bill or dispute",n):"")+muted("Source \u2022 "+M(t.channel)+" \u2022 "+new Date(t.at).toISOString())+(t.actor===Ce?muted("Read in this chat by "+(e.members.filter(i=>i!==Ce&&e.seen[i]>=t.seq).map(i=>M(person(i).name)).join(", ")||"no other members yet")):"")+(t.photo?muted("JPEG copy \u2022 SHA-256 "+t.sha256):"")+muted("Event \u2022 "+t.hash))}function Tx(n=""){ie("Turn a note into an action",form("routeForm",'<div class="pair">'+button("dictateNote","Dictate by Voice","soft","Mic")+button("readRouteHelp","Read Prompt Aloud","outline","Volume2")+"</div>"+textarea("Describe the issue, dictate by voice, or paste a message","note",n)+muted("Try \u201CSplit the \xA367.50 gas bill\u201D, \u201CThe bedroom window is leaking\u201D, or \u201CAdd to-do: upload council tax letter\u201D.")+(!Ht&&lt.model?toggle("Use the configured AI model on this note only. Remove names, addresses, identifiers and sensitive details first.","remote"):muted("Local rules are active. Your note stays on this device until you save the record."))+submitButton("Review suggestion")),"route")}function Gw(){let n=active();ie(titleFor(n),muted((n.members.length===1?"Private \u2022 ":"Members \u2022 ")+n.members.map(e=>M(person(e).name)).join(", "))+(n.state?button("manage","Manage "+labels[n.kind].toLowerCase(),"primary wide","ClipboardCheck"):"")+(n.kind==="group"?row("flat","UsersRound","Flat members"):"")+row("searchChat","Search","Search messages")+note((bo(n.events)?"Event hashes match":"Integrity check failed")+" \u2022 "+n.events.length+" entries. Read receipts and reactions are separate.")+(last(n)?muted("Latest digest \u2022 "+last(n).hash):"")+row("privacy","Shield","What this proves"))}async function Vx(n,e){let t=active();switch(n){case"close":St();break;case"theme":ie("Theme & Colour Studio",yr(),"theme");break;case"setMode":{let i=Kt();An({mode:e,accent:i.accent}),mt==="theme"?ie("Theme & Colour Studio",yr(),"theme"):wt();break}case"setAccent":{let i=Kt();An({mode:i.mode,accent:e}),mt==="theme"?ie("Theme & Colour Studio",yr(),"theme"):wt();break}case"setFontSize":{let i=Kt();An({...i,fontSize:e}),mt==="theme"?ie("Theme & Colour Studio",yr(),"theme"):wt();break}case"toggleBoldText":{let i=Kt();An({...i,boldText:!i.boldText}),mt==="theme"?ie("Theme & Colour Studio",yr(),"theme"):wt();break}case"billScanner":billModalMode=e==="docs"?"docs":"bills",billScanState.dueLocal||(billScanState.dueLocal=localTime(Date.now()+72*hour)),ie(billModalMode==="docs"?"/documents Vault":"Scan Bills & Totals",ri(U,Ce,whenText,billScanState,billModalMode),"billScanner");break;case"pickBillScan":Se("#billScanPicker").value="",Se("#billScanPicker").click();break;case"pickDocUpload":ea(),Se("#docPicker").value="",Se("#docPicker").click();break;case"openDocScanner":{let i=e==="doc"?"doc":"bill";ie(i==="doc"?"Live Camera Document Scanner":"Live Camera Invoice Scanner (OCR)",Cg(i,"Starting rear camera\u2026",!0),"docScanner");let r=Se("#docScannerVideo");Mg(r).then(a=>{let s=Se("#docScannerStatus");s&&(s.textContent=a?"Align document inside brackets \u2014 tap Capture & Read On-Device":"Camera unavailable here \u2014 tap Choose Photo / PDF to scan & read")});break}case"captureDocScan":{let i=e==="doc"?"doc":"bill",r=Se("#docScannerVideo"),a=!!Se("#scanEnhanceToggle")?.checked,s=Tg(r,a);if(!s){ge("Camera feed unavailable \u2014 choose an invoice photo or PDF instead."),Se(i==="doc"?"#docPicker":"#billScanPicker").click();break}let o=Se("#docScannerStatus");o&&(o.textContent="Running on-device OCR\u2026"),ea();let c=await af(s.dataUrl,l=>{o&&(o.textContent=l)});i==="doc"?(billScanState.docPhoto=s.dataUrl,billScanState.docSha256=s.sha256,billScanState.docFileName=s.fileName,billScanState.docTitle=c.parsed?.title||"Scanned Housing Document",ie("/documents Vault",ri(U,Ce,whenText,billScanState,"docs"),"billScanner"),ge(c.ok&&c.parsed?.title?"Document scanned & read on-device (SHA-256)":"Document scanned & SHA-256 verified")):(billScanState.photo=s.dataUrl,billScanState.sha256=s.sha256,billScanState.fileName=s.fileName,c.parsed?.title?billScanState.title=c.parsed.title:billScanState.title||(billScanState.title="Scanned Utility Invoice"),c.parsed?.amount&&(billScanState.amount=c.parsed.amount),c.parsed?.dueIso&&(billScanState.dueLocal=c.parsed.dueIso),billScanState.dueLocal||(billScanState.dueLocal=localTime(Date.now()+72*hour)),c.parsed?.preview&&(billScanState.notes=(c.parsed.ref?"Ref "+c.parsed.ref+" \u2022 ":"")+c.parsed.preview),ie("Scan Bills & Totals",ri(U,Ce,whenText,billScanState,"bills"),"billScanner"),ge(c.ok&&c.parsed?.amount?"Invoice scanned \u2022 Detected \xA3"+c.parsed.amount+" on-device":"Invoice captured & SHA-256 verified \u2014 confirm total to split"));break}case"openCallsHub":{zr=e==="contacts"?"contacts":"call",bt.getState().active&&bt.setMinimized(!1),Fn();break}case"chatCallAudio":case"chatCallVideo":{let i=active();if(!i)break;let r=(i.members||[]).filter(a=>a!==Ce);bt.startCall({mode:name==="chatCallAudio"?"audio":"walkthrough",peerName:titleFor(i),targetIds:r,threadId:i.id}).catch(Ha),Fn();break}case"startWifiCall":{let[i="walkthrough",r="Resident",a="",s=""]=String(e||"").split("|"),o=s==="ALL"?people().filter(c=>c.id!==Ce).map(c=>c.id):s?[s]:[];bt.startCall({mode:i,peerName:r||"Contact",peerPhone:a,targetIds:o,threadId:active()?.id||""}).catch(Ha),Fn();break}case"callToggleMute":bt.toggleMute();break;case"callToggleCam":bt.toggleCamera();break;case"callFlipCam":await bt.flipCamera();break;case"callDualCam":await bt.toggleDualCam();break;case"nativeDualCam":{let i=await og().catch(r=>(ge(r?.message||"Camera access required for Dual-Cam PiP."),{handled:!0}));if(i&&i.supported){if(i.captured&&i.dataUrl){let r=Uint8Array.from(atob(i.dataUrl.split(",")[1]),s=>s.charCodeAt(0)),a=zt(r);await He({op:"document",action:"add",title:"Dual-Cam PiP Property Walkthrough Evidence",category:"evidence",target:U.emergencyDesk?.name||"Property Management",fileName:"Flatloop-DualCam-"+new Date().toISOString().slice(0,10)+".jpg",sha256:a,notes:"Simultaneous Rear + Front iPhone MultiCam evidence capture.",photo:i.dataUrl}),ge("Dual-Cam PiP evidence vaulted to /documents (SHA-256 "+a.slice(0,10)+")")}}else i?.handled||(bt.getState().active?await bt.toggleDualCam():(bt.startCall({mode:"walkthrough",peerName:U?.name||"Property Walkthrough",targetIds:[],threadId:active()?.id||""}).catch(Ha),Fn()));break}case"exportDossier":{let i=await lg(U,Ce);ge("ADR / Tenancy Dossier ready ("+i+")");break}case"callMinimize":bt.setMinimized(!0),St(),ge("Call minimized to Floating Picture-in-Picture");break;case"callExpand":bt.setMinimized(!1),Fn();break;case"callSystemPip":await bt.popOutSystemPip();break;case"callCaptureSnap":await bt.captureLiveSnapshot();break;case"callShareLink":await bt.shareGuestCallLink();break;case"callEnd":await bt.endCall(),mt==="calls"&&Fn();break;case"callAnswerVideo":await bt.answerIncoming(!0),Fn();break;case"callAnswerAudio":await bt.answerIncoming(!1),Fn();break;case"callDecline":await bt.declineIncoming();break;case"importDeviceContacts":{try{let i=await _g();if(i&&i.length){let r=vs([...i,...Qr(U)]);ge("Linked "+i.length+" phone contact"+(i.length===1?"":"s")+" ("+r.length+" total)"),zr="contacts",Fn()}else Array.isArray(i)?ge("No contacts selected"):(ge("Direct Contact Picker unavailable in this browser \u2014 import a .vcf file or add manually below."),Se("#vcfPicker").value="",Se("#vcfPicker").click())}catch{ge("Contact access cancelled \u2014 you can also import a .vcf file or add manually.")}break}case"pickVcfImport":Se("#vcfPicker").value="",Se("#vcfPicker").click();break;case"deleteContact":{let i=vs(Qr(U).filter(r=>r.id!==e));ge("Contact removed ("+i.length+" linked)"),zr="contacts",Fn();break}case"docDelete":await He({op:"document",action:"delete",docId:e}),ge("Document removed from /documents"),ie("/documents Vault",ri(U,Ce,whenText,billScanState,"docs"),"billScanner");break;case"docToggleVerified":await He({op:"document",action:"toggleVerified",docId:e}),ge("Document verification status updated"),ie("/documents Vault",ri(U,Ce,whenText,billScanState,"docs"),"billScanner");break;case"docEdit":{let i=(U.documents||[]).find(r=>r.id===e);if(!i)break;billScanState.editingDocId=i.id,ie("Edit Document",rf(i,billScanState.docPhoto||""),"docEdit");break}case"rentToggleInstalment":await He({op:"rent",action:"toggleInstalment",instalmentId:e}),ge("Instalment payment status updated"),ie("Rent & Payment Reminders",_r(U,whenText),"rent");break;case"rentDeleteInstalment":await He({op:"rent",action:"deleteInstalment",instalmentId:e}),ge("Instalment removed"),ie("Rent & Payment Reminders",_r(U,whenText),"rent");break;case"deleteRoom":await He({op:"building",action:"deleteRoom",roomId:e}),ge("Room removed from directory"),ie("My Tenancy, Landlord & Room Directory",xs(U,Ce),"building");break;case"todoToggle":await He({op:"todo",action:"toggle",todoId:e}),mt==="alerts"&&Et.open&&ie("Follow-ups & Tasks",Va(),"alerts");break;case"todoEdit":{let i=(U.todos||[]).find(r=>r.id===e);we(i,"To-do item unavailable."),ie("Edit To-Do Task",vg(i),"todoEdit");break}case"todoDelete":await He({op:"todo",action:"delete",todoId:e}),mt==="todoEdit"?St():mt==="alerts"&&Et.open&&ie("Follow-ups & Tasks",Va(),"alerts"),ge("Task deleted");break;case"todoDictate":Zo(i=>ii(async()=>{await He({op:"todo",action:"create",title:i.slice(0,120),priority:/\burgent|asap|important\b/i.test(i)?"urgent":"normal",due:Date.now()+24*hour}),ge("Added by voice: "+i.slice(0,50)),mt==="alerts"&&Et.open&&ie("Follow-ups & Tasks",Va(),"alerts")}),i=>{ge(i),ie("Flatloop Voice",Hi(lt),"voice")});break;case"dictateNote":Zo(i=>{let r=Se('#routeForm [name="note"]');r&&(r.value=(r.value?r.value+" ":"")+i,r.focus(),ge("Dictation captured"))},i=>ge(i));break;case"readRouteHelp":Ko("Describe your issue, paste a message, or tap Dictate by Voice. For example, say Split the 67 pound 50 gas bill, or The bedroom window is leaking.",{server:bn,token:wn,config:lt});break;case"voice":ie("Flatloop Voice",Hi(lt),"voice");break;case"emergency":ie("Emergency, Lockout & Triage",tf(U),"emergency");break;case"quickComplaint":{let[i,r]=e.split("|"),a=(rs[i]||[]).find(o=>o.id===r);we(a,"Triage option unavailable."),za("repair",{title:((i==="urgent"?"[PRIORITY 1] ":"[STANDARD] ")+a.label).slice(0,72),room:U.flatUnit?U.flatUnit+" \u2022 "+a.room:a.room,route:U.billsIncluded?yi[1]:yi[0],text:a.text,via:i==="urgent"?"Priority 1 Triage":"Standard Triage"});break}case"evidence":ie("Photo & Live Video Evidence",Zr(U,whenText,recState),"evidence");break;case"startVideoRec":{Qc();try{recStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:!0}),recState={active:!0,sec:0,lastHash:"",lastType:"video",lastSec:0},ie("Photo & Live Video Evidence",Zr(U,whenText,recState),"evidence");let i=Se("#liveVideoPreview");i&&(i.srcObject=recStream);let r=[];mediaRecorder=new MediaRecorder(recStream),mediaRecorder.ondataavailable=a=>a.data?.size&&r.push(a.data),mediaRecorder.onstop=async()=>{let a=new Blob(r,{type:mediaRecorder.mimeType||"video/webm"}),s=new Uint8Array(await a.arrayBuffer());recState.lastHash=zt(s),recState.lastType="video",recState.lastSec=Math.max(1,recState.sec),recState.active=!1,mt==="evidence"&&ie("Photo & Live Video Evidence",Zr(U,whenText,recState),"evidence"),ge("Video clip hashed (SHA-256)")},mediaRecorder.start(),recTimer=setInterval(()=>{recState.sec++;let a=Se(".videoStage")?.previousElementSibling?.querySelector(".pill");a&&(a.textContent="Recording "+recState.sec+"s")},1e3)}catch{ge("Camera stream unavailable here \u2014 use Capture Photo / Video button instead.")}break}case"stopVideoRec":Qc();break;case"pickSceneMedia":Se("#videoPicker").value="",Se("#videoPicker").click();break;case"calendar":ie("Inspections & Uni Calendar",gs(U,whenText),"calendar");break;case"importIcs":Se("#icsPicker").value="",Se("#icsPicker").click();break;case"exportIcs":{let i=[];U.rent?.nextDue&&i.push({id:"rent-due",title:"Rent Payment Due ("+$e(U.rent.amount)+")",start:U.rent.nextDue}),U.councilTax?.renewalDate&&i.push({id:"ct-renew",title:"Council Tax Student Exemption Renewal",start:Date.parse(U.councilTax.renewalDate)||Date.now()+864e5});let r=_m(U,i),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([r],{type:"text/calendar;charset=utf-8"})),a.download="Flatloop-Schedule.ics",document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),1e4),ge("Exported Flatloop-Schedule.ics for Outlook / Apple / Google Calendar");break}case"deleteCalEvent":await He({op:"calendar",action:"delete",eventId:e}),ie("Inspections & Uni Calendar",gs(U,whenText),"calendar");break;case"accessPass":ie("Digital Key Pass & Find My Key",Jr(U,ki,whenText),"accessPass");break;case"unlockAccessPass":{try{let i=await sg("Unlock your Flatloop Digital Key Pass and intercom PIN.");if(i){ki=!!i.ok,ie("Digital Key Pass & Find My Key",Jr(U,ki,whenText),"accessPass"),ge("Digital Key Pass unlocked via "+(i.method==="faceID"?"Face ID":i.method||"Biometrics"));break}window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable?.(),ki=!0}catch{ki=!0}ge("Digital Access Pass unlocked"),ie("Digital Key Pass & Find My Key",Jr(U,ki,whenText),"accessPass");break}case"pingKeyGuard":{try{let i=window.AudioContext||window.webkitAudioContext;if(i){let r=new i;for(let a=0;a<3;a++){let s=r.createOscillator(),o=r.createGain();s.type="sine",s.frequency.value=1760,o.gain.value=.16,s.connect(o),o.connect(r.destination),s.start(r.currentTime+a*.22),s.stop(r.currentTime+a*.22+.14)}}}catch{}await He({op:"accessPass",ping:!0}),ge("Find-My-Key acoustic alert played"),ie("Digital Key Pass & Find My Key",Jr(U,ki,whenText),"accessPass");break}case"voiceToggle":Me.status==="listening"?Yo():Me.status==="speaking"?vr():Zo(i=>ii(()=>Np(i)),i=>ge(i));break;case"voiceHandsFree":Me.handsFree=!Me.handsFree,mt==="voice"&&ie("Loop Voice \u2022 Active HUD",Hi(lt),"voice");break;case"voiceMute":Me.muted=!Me.muted,Me.muted&&vr(),mt==="voice"&&ie("Loop Voice \u2022 Active HUD",Hi(lt),"voice");break;case"voiceQuick":await Np(e);break;case"voiceLoadKokoro":await mg(),mt==="voice"&&ie("Loop Voice \u2022 Active HUD",Hi(lt),"voice");break;case"councilTax":ie("Council Tax Auto-Filing",Jo(U),"councilTax");break;case"councilToggleDoc":{let i=U.councilTax||{councilId:"newcastle",councilName:"Newcastle City Council",docs:{}},r=!i.docs?.[e],a={...i.docs||{},[e]:r},s=cn.filter(o=>o.critical).every(o=>a[o.id]);await He({op:"council",councilId:i.councilId||"newcastle",councilName:i.councilName||"Newcastle City Council",status:i.status==="exempt_confirmed"||i.status==="submitted"?i.status:s?"ready_to_file":"gathering_docs",docs:{[e]:r},note:(r?"Marked ready: ":"Unchecked: ")+e}),ie("Council Tax Auto-Filing",Jo(U),"councilTax");break}case"deposit":ie("Deposit Shield & Refund",nf(U),"deposit");break;case"depositEscalate":{let i=U.deposit||{};za("dispute",{title:("Deposit refund \u2022 "+(i.scheme||"Scheme")).slice(0,72),route:yi[0],text:"Requesting full return of tenancy deposit "+(i.amount?$e(i.amount):"")+(i.certificateId?" (Ref "+i.certificateId+")":"")+(i.proposedDeduction?". Disputing proposed deduction of "+$e(i.proposedDeduction)+": "+(i.deductionReason||"unfair deduction"):"."),remedy:"Release full undisputed deposit balance and submit itemised evidence to scheme ADR."});break}case"contracts":ie("Contract Analysis",br(U,Ba),"contracts");break;case"loadProviderContract":{let i=Se("#providerPreset")?.value,r=Oi.find(s=>s.id===i)||Oi[0],a=Se("#contractForm");a&&(a.elements.title.value=r.sampleTitle,a.elements.rawText.value=r.sampleText,ge("Loaded "+r.name));break}case"pickContractFile":Se("#contractPicker").value="",Se("#contractPicker").click();break;case"contractAutoApply":{let i=U.contracts?.[0];we(i?.extracted,"Analyse a contract first.");let r=i.extracted;await He({op:"building",building:r.buildingName||U.building,flatUnit:r.roomUnit||U.flatUnit,postcode:r.postcode||U.postcode,tenancyStart:r.tenancyStart||U.tenancyStart,tenancyEnd:r.tenancyEnd||U.tenancyEnd,providerName:r.providerName||U.providerName,billsIncluded:!!r.billsIncluded}),r.monthlyRentPence>0&&await He({op:"rent",amount:r.monthlyRentPence,frequency:r.rentFrequency||"monthly",dueDay:r.rentDueDay||1,providerRef:(U.flatUnit||U.name||"FLAT").toUpperCase().slice(0,16)+"-RENT"}),r.depositTotalPence>0&&await He({op:"deposit",amount:r.depositTotalPence,scheme:r.depositScheme||"MyDeposits",tenancyEnd:r.tenancyEnd||U.tenancyEnd,status:r.depositScheme==="Unprotected"?"pending_protection":"protected"}),r.councilId&&await He({op:"council",councilId:r.councilId,councilName:r.councilName,moveInDate:r.tenancyStart||U.tenancyStart,docs:{tenancy_agreement:!0},status:U.councilTax?.status||"gathering_docs"}),ge("Residence billing mode, Rent, Deposit & Council Tax configured from contract"),ie("Contract Analysis",br(U,Ba),"contracts");break}case"contractStopRead":ed(),ie("Contract Analysis",br(U,-1),"contracts");break;case"contractSpeak":{let i=U.contracts?.[0];if(!i)break;ed(),Zc=!0;let r=[i.summaryPlain||i.summary8yo,...i.clauses.map(a=>(a.risk==="flag"?"Red flag. ":"")+a.title+". "+(a.plainEnglish||a.simple8yo))];(async()=>{for(let a=0;a<r.length&&!(!Zc||mt!=="contracts"||!Et.open);a++)Ba=a,ie("Contract Analysis",br(U,Ba),"contracts"),Se("#clause-read-"+a)?.scrollIntoView({behavior:"smooth",block:"center"}),await Ko(r[a],{server:bn,token:wn,config:lt});Zc=!1,Ba=-1,mt==="contracts"&&Et.open&&ie("Contract Analysis",br(U,-1),"contracts")})();break}case"rent":ie("Rent & Payment Reminders",_r(U,whenText),"rent");break;case"rentMarkPaid":await He({op:"rent",action:"markPaid",note:"Confirmed by "+person(Ce).name}),ge("Rent payment logged & next reminder scheduled"),ie("Rent & Payment Reminders",_r(U,whenText),"rent");break;case"chores":ie("Chores Rota \u2022 "+U.name,Vi(U,Ce,person,avatar,whenText,ar),"chores");break;case"choreFilter":ar=e,ie("Chores Rota \u2022 "+U.name,Vi(U,Ce,person,avatar,whenText,ar),"chores");break;case"choreComplete":await He({op:"chore",action:"complete",choreId:e,postToChat:!0}),ge("Chore completed & rotated to next housemate"),ie("Chores Rota \u2022 "+U.name,Vi(U,Ce,person,avatar,whenText,ar),"chores");break;case"choreRebalance":await He({op:"chore",action:"rebalance"}),ge("Chores rebalanced fairly across all housemates"),ie("Chores Rota \u2022 "+U.name,Vi(U,Ce,person,avatar,whenText,ar),"chores");break;case"choreSwapPrompt":{let i=(U.chores||[]).find(r=>r.id===e);we(i,"Chore unavailable."),ie("Swap chore \u2022 "+i.title,people().map(r=>row("choreSwap","UserRound",r.name,r.id===i.assignee?"Currently assigned":"Reassign to this housemate",i.id+"|"+r.id)).join("")+row("choreDelete","Trash2","Delete this chore","Remove from flat rota",i.id,"dispute"),"choreSwap");break}case"choreSwap":{let[i,r]=e.split("|");await He({op:"chore",action:"swap",choreId:i,toPerson:r}),ge("Chore reassigned"),ie("Chores Rota \u2022 "+U.name,Vi(U,Ce,person,avatar,whenText,ar),"chores");break}case"choreDelete":await He({op:"chore",action:"delete",choreId:e}),ge("Chore removed"),ie("Chores Rota \u2022 "+U.name,Vi(U,Ce,person,avatar,whenText,ar),"chores");break;case"vault":ie("Meter Vault & Safety Radar",jo(U,whenText),"vault");break;case"building":ie("Building, Flat & Room Setup",xs(U,Ce),"building");break;case"sample":Jc();break;case"reset":Jc(!0);break;case"server":ie("Connect a pilot service",form("serverForm",input("Trusted HTTPS origin","url",bn,'placeholder="https://\u2026" required',"url")+note("Use only an operator you trust. This service handles your verification codes and housing records.")+submitButton("Connect")));break;case"logout":await Lx();break;case"demo":ie("Sample flat",muted("Switch roles to test access and receipts. All people and events are fictional.")+people().map(i=>row("switch","UserRound",i.name,i.id===Ce?"Current view":"View as this flatmate",i.id)).join("")+row("confirmReset","RotateCcw","Reset sample data")+row("logout","LogOut","Exit demo"));break;case"confirmReset":ie("Reset sample?",muted("Replace this device\u2019s practice conversations and bills with the original samples.")+button("reset","Reset sample","primary wide"));break;case"switch":Rx({h:window.fullSample,me:e}),Jc();break;case"open":Oa(.6),Bp(e);break;case"back":$n=!1,Xn=null,Oa(.5),wt();break;case"tab":Nn=e,Hr="",or="All",Oa(.8),wt(),Se(".sidebody").scrollTop=0;break;case"profile":Nn="Profile",Oa(.8),wt(),Se(".sidebody").scrollTop=0;break;case"filter":or=e,wt();break;case"new":ie("Start something",row("emergency","Siren","Emergency, lockout & 1-click triage")+row("newDM","MessageCircle","New direct message")+td()+button("route","Quick Action from Note","soft wide","SlidersHorizontal"));break;case"newDM":ie("Message a flatmate",people().filter(i=>i.id!==Ce).map(i=>row("dm","MessageCircle",i.name,"",i.id)).join("")||row("flat","UserRoundPlus","Invite someone"));break;case"dm":await He({op:"create",kind:"dm",person:e},!0),St(),Ya();break;case"flat":Uw();break;case"member":ie(person(e).name,(e!==Ce?row("dm","MessageCircle","Send a message","",e):"")+(Ht?row("switch","RotateCcw","View as this flatmate","",e):Ce===U.owner&&e!==Ce?row("remove","UserRound","Remove from flat","Access will be revoked",e)+row("transfer","KeyRound","Transfer organiser role","",e):"")+row("flat","UsersRound","Flat members"));break;case"remove":case"transfer":ie(n==="remove"?"Remove access?":"Transfer control?",note("This changes flat access for "+M(person(e).name)+". Check outstanding cases and export any records you need first.")+button("confirmMember","Confirm","primary wide","",n+"|"+e));break;case"confirmMember":{let[i,r]=e.split("|");await He({op:i,person:r}),St();break}case"homes":ie("Your flats",lo.map(i=>row("chooseHome","House",i.name,i.id===U.id?"Active flat":"",i.id)).join("")+Ix());break;case"chooseHome":await $a(e);break;case"invite":{let{code:i}=await Ft("homes/"+U.id+"/invite",{});ie("One-use invite",note("Valid for 24 hours. This replaces any earlier unused code. Share it privately with one flatmate.")+input("Invitation code","inviteCode",i,"readonly")+button("copy","Copy code","primary wide","Copy","inviteCode")+button("inviteShare","Share invitation","outline wide","Share2",i));break}case"inviteShare":await ms("Join my Flatloop flat with the one-use code "+e+". It expires in 24 hours.");break;case"create":za(e);break;case"route":Tx(Fi[jt]||"");break;case"fromNote":Tx(t.events.find(i=>i.id===e).text);break;case"proposed":za(e,sr);break;case"details":Gw();break;case"searchChat":St(),On=" ",wt(),Se("#inChat").focus();break;case"endSearch":On="",wt();break;case"messageActions":Vw(e);break;case"react":{let[i,r]=e.split("|");await He({op:"react",id:jt,event:i,emoji:r}),St();break}case"reply":Xn=t.events.find(i=>i.id===e),St(),wt(),Se("#message").focus();break;case"noReply":Xn=null,wt();break;case"attach":ie("Add to conversation",row("camera","Camera","Attach a photo","Review the copy before sending")+row("evidence","Video","Record live video / scene evidence","SHA-256 stamped for flat or shared spaces")+row("route","SlidersHorizontal","Quick Action from Note")+td());break;case"casePhoto":case"camera":zx=n,Se("#photoPicker").value="",Se("#photoPicker").click();break;case"removePhoto":Un="",Se("#preview").innerHTML="";break;case"manage":kp();break;case"observe":ie("Second check",form("observation",note("A second account adds a separate observation. Reporting a remaining fault reopens the issue with a 24-hour check-in. Only the original reporter can close it.")+dropdown("Your own observation","verdict",["looks fixed","still faulty","cannot check"].map(i=>[i,i]),"cannot check")+textarea("What did you check?","text","",800)+submitButton("Record my check")));break;case"archive":{let i=await Ft("archive");ie("My move-out records",note("Your own cases are snapshotted when you leave or are removed. These exports contain the entire selected record, including names and photos. Review privately.")+(i.map(r=>row("archiveZip","Download",r.title,whenText(r.created),r.tid)).join("")||muted("No move-out records yet.")));break}case"archiveZip":{let i=await Ft("archive/"+e);await qh(i.record,i.seal),St(),ge("Archived ZIP prepared");break}case"brief":ie("Review minimal timeline",note("Only stage labels and UTC dates are included. Timing can still identify you. Check before sharing. This summary is unsigned.")+'<label>Summary<textarea readonly rows="9" name="brief">'+M(pm(t))+"</textarea></label>"+button("copy","Copy summary","primary wide","Copy","brief")+(dn||navigator.share?button("briefShare","Share summary","outline wide","Share2"):""));break;case"briefShare":await ms(Se("[name=brief]").value);break;case"stage":{let i=["confirmed","resolved"].includes(e);ie(Qa[t.kind][t.state][e],form("advance",'<input type="hidden" name="next" value="'+e+'">'+note("Record only what actually happened. This entry is your account of events. No provider is contacted here.")+textarea("Details, date and reference","text","",800)+(i?"":dueAt())+submitButton("Record update")));break}case"snooze":ie("Change check-in",form("snoozeForm",dueAt()+submitButton("Save new date")));break;case"pay":{let[i,r]=e.split("|"),a=t.shares.find(s=>s.id===i);ie({sent:"Record payment",received:"Confirm receipt",disputed:"Challenge share",owed:"Return share to unpaid"}[r],form("payForm",'<input type="hidden" name="person" value="'+i+'"><input type="hidden" name="next" value="'+r+'">'+note(M(a.name)+" \u2022 "+$e(a.amount)+". Record real transfers only. No money will move.")+textarea(["disputed","owed"].includes(r)?"Reason":"Note (optional)","text","",450,["disputed","owed"].includes(r))+submitButton("Confirm entry")));break}case"reference":await He({op:"reference",id:group().id,link:jt},!0),St();break;case"escalate":za("dispute",{title:("Repair \u2022 "+t.title).slice(0,72),link:t.id,route:t.route,text:t.events[0].text});break;case"replyLink":ie("Request an update",note("The link expires in 72 hours, after one reply or when the case stage changes. Anyone with it can record a limited update. It reveals no chat or photos. You still decide when to close the case.")+button("issueLink","Create and review link","primary wide")+button("revokeLink","Revoke earlier link","outline wide"));break;case"issueLink":{let i=await Ft("homes/"+U.id+"/link",{thread:t.id});Fp();let r=Se("[name=external]");r.value="Please provide an update on "+t.title+". This one-use reply link expires "+whenText(i.exp)+` (my local time).
`+i.url+`
Please keep the link private. Your response will appear in the case record.`;break}case"revokeLink":await Ft("homes/"+U.id+"/link",{thread:t.id,revoke:!0}),St(),ge("Link revoked");break;case"contacts":Mx();break;case"editContact":Mx(!0);break;case"composeExternal":Fp();break;case"call":location.href="tel:"+Ot.phone;break;case"copy":{let i=nd.querySelector('[name="'+e+'"]');try{await navigator.clipboard.writeText(i.value),ge("Copied")}catch{i.select(),document.execCommand("copy"),ge("Text selected for copying")}break}case"sendVia":{let i=encodeURIComponent(Q(Se('[name="external"]').value,3500));e==="wa"?Ho("https://wa.me/"+Ot.phone.slice(1)+"?text="+i):location.href=e==="email"?"mailto:"+encodeURIComponent(Ot.email).replace("%40","@")+"?subject="+encodeURIComponent(t.title)+"&body="+i:"sms:"+Ot.phone+"?body="+i;break}case"export":ie("Export private evidence",note("This ZIP includes every message and photo copy from \u201C"+M(t.title)+"\u201D, participant names and IDs, dates and digests. No other chat is included. Check the contents before sharing.")+muted("It contains a printable HTML timeline and a JSON manifest. A matching hash cannot prove the allegation or the date the photo was taken.")+button("download","Prepare ZIP","primary wide","Download"));break;case"download":{let i=Ht?null:await Ft("homes/"+U.id+"/attest",{thread:t.id});await qh(t,i),St(),ge("Evidence ZIP prepared");break}case"alerts":ie("Follow-ups & Tasks",Va(),"alerts");break;case"notifications":if(!Ht){let i=await Ft("me");Bt=i.user,uo=i.deliveries}Bw();break;case"refresh":Ht||(U=await Ft("homes/"+U.id),active()||(jt=group()?.id),Or=!0),wt(),id(),St(),ge("Updated");break;case"identity":zw();break;case"link":ie("Link a contact",form("linkForm",input(e==="tel"?"Mobile number":"Email","addr","","required",e)+submitButton("Send verification code")));break;case"sso":Hw().catch(Ha);break;case"waFlow":we(/^\+?\d{8,15}$/.test(lt.waNumber)),Ho("https://wa.me/"+lt.waNumber.replace("+","")+"?text=REPAIR");break;case"guidance":Ow();break;case"web":Ho(e);break;case"about":ie("About Flatloop",'<div class="hubCard"><div class="hubCardHead"><div><span class="hubBadge">Version 0.2.0</span><h4>UK Student Housing &amp; Tenancy Operating System</h4></div></div><p class="hubSub">Flatloop unifies residence communication, legally grounded UK tenancy workflows, emergency dispatch, plain-English contract review, bill scanning, and accessible human-voice assistance across Web, iOS, Android, and Docker.</p></div><div class="hubCard"><h4>Core Platform Scope</h4><ul class="hubList"><li><strong>Emergency &amp; Maintenance Triage:</strong> 1-click 999, Gas Emergency, on-site management, lockout desk, and Priority 1 / Priority 2 fault reporting.</li><li><strong>Tenancy Automation:</strong> Plain-English AST contract analysis with Tenant Fees Act 2019 checks, Council Tax Class N lifecycle, Deposit Protection Shield, and rent schedules.</li><li><strong>Shared Living &amp; Finance:</strong> Bill Scanner with original invoice proof, combined bill totals, <code>/documents</code> submission vault, building/cluster chores rota, and Outlook/Apple/Google <code>.ics</code> calendar sync.</li><li><strong>Active Voice &amp; Accessibility:</strong> Open-source Kokoro-82M neural speech synthesis, voice dictation in Quick Action notes, scalable font sizes, and bold text controls.</li></ul></div><div class="hubCard"><h4>Security &amp; Statutory Scope</h4><p class="hubSub">Evidence entries, photos, live video scenes, meter readings, and archived submissions are SHA-256 hashed and Ed25519-signed for independent verification. Statutory checklists reference England housing legislation (Housing Act 1988, Landlord &amp; Tenant Act 1985 s.11, Tenant Fees Act 2019, Local Government Finance Act Class N) for guidance and do not replace formal legal advice.</p></div>'+row("privacy","LockKeyhole","Privacy and evidence architecture")+row("guidance","BookOpen","UK housing rights & support"));break;case"privacy":ie("Privacy and evidence",muted("Flatloop is independent of WhatsApp. Conversations use the configured service and are readable by its operator. There is no end-to-end encryption. Demo records stay in local storage.")+muted("Repairs start private. Sharing includes current flatmates and the photos you add. Disputes stay private to the case owner within the flat. A provider does not see your chats automatically.")+muted("The service timestamps entries. A chain of hashes links them. Signing a chain detects later changes when verified against a trusted key. It cannot establish that a report is true, or that someone received it.")+muted("Photo uploads are resized copies. Keep originals. Avoid faces, IDs and private papers. The app stores provider contacts on this device. Clear both contact fields and save to remove them.")+row("guidance","BookOpen","Housing support"));break}}async function Ww(n){let e=Object.fromEntries(new FormData(n)),t=active(),i=Date.parse(e.due);switch(n.id){case"serverForm":{let r=bn;bn=Cw(e.url);try{lt={...await Ft("config",null,!1),connected:!0},Ga("server",bn),St(),Up()}catch{throw bn=r,Error("Cannot connect. Check the service address and network.")}break}case"login":case"linkForm":{await Ft("auth/request",{addr:e.addr}),ie("Enter your code",form("verifyForm",muted((lt.dev?"See the local service terminal.":"Check "+M(e.addr)+".")+" The code expires in 10 minutes.")+'<input type="hidden" name="addr" value="'+M(e.addr)+'"><input type="hidden" name="name" value="'+M(e.name||"")+'">'+input("Six-digit code","code","",'required maxlength="6" inputmode="numeric" pattern="[0-9]{6}" autocomplete="one-time-code"')+submitButton("Verify")));break}case"verifyForm":{let r=await Ft("auth/verify",e);r.token&&(wn=r.token),await $a(U?.id);break}case"home":case"join":{let r=await Ft("homes",e);await $a(r.id);break}case"compose":case"imageForm":{let r=n.id==="compose"?Se("#message").value:e.caption;if(n.id==="compose"&&!r.trim())return;let a=jt;await He({op:"message",id:jt,text:r,quote:Xn?.id,photo:n.id==="imageForm"?Un:""}),Fi[a]="",Xn=null,Un="",St(),ho=!0,wt(),jc()||Se("#message")?.focus(),yo(r)&&ie("Urgent help",caution);break}case"caseForm":{let{kind:r,roster:a}=Bx,s={op:"create",kind:r,title:e.title,text:e.text,room:e.room,route:e.route,remedy:e.remedy,link:e.link,shared:!!e.shared,amount:e.amount,weights:people().map((o,c)=>+e["w"+c]),roster:a,due:i,photo:Un};await He(s,!0),Un="",sr={},St(),r==="bill"?kp():yo(s.text+" "+s.title)?ie("Urgent help",caution):ge(r==="repair"?"Repair logged \u2022 provider not yet contacted":"Private case saved");break}case"routeForm":{sr=e.remote?await Ft("suggest",{note:e.note,consent:!0}):{...ns(e.note),via:"Local rules"},ie("Choose an action",(yo(e.note)?caution:"")+note("Suggested by "+M(sr.via)+". Confirm the action to edit the details.")+[sr.kind,...kinds.filter(r=>r!==sr.kind)].map((r,a)=>row("proposed",icons[r],titles[r],a?"":"Suggested",r,r)).join(""));break}case"observation":await He({op:"observe",id:t.id,verdict:e.verdict,text:e.text,expected:oo}),St(),ge("Second check saved");break;case"advance":await He({op:"advance",id:t.id,next:e.next,text:e.text,due:i,expected:oo}),St(),ge("Update recorded");break;case"snoozeForm":await He({op:"remind",id:t.id,due:i,expected:oo}),St(),ge("Check-in rescheduled");break;case"payForm":await He({op:"share",id:t.id,person:e.person,next:e.next,text:e.text,expected:oo}),kp();break;case"contactForm":{let r=e.phone.trim().replace(/[ ()-]/g,"").replace(/^07/,"+447");if(we(!r||/^\+[1-9]\d{7,14}$/.test(r),"Include the country code starting with +."),Ot={name:e.name,email:e.email,phone:r},we(Ga("contact."+U.id+"."+Ce,Ot),"Unable to store contacts on this device."),e.back){let a=Xa;Fp(),Se("[name=external]").value=a}else St(),ge("Provider saved");break}case"alertsForm":{if(!Ht){let r=Bt.prefs.wa&&Bt.prefs.waHome!==U.id&&!e.wa;await Ft("prefs",{email:!!e.email,sms:!!e.sms,wa:!!e.wa||r,waHome:r?Bt.prefs.waHome:U.id})}dn&&(Vr=await Vo(U,Ce,!!e.local,!0),Ga("alerts."+(Ht?"demo":Ce),Vr)),St(),ge("Reminder preferences updated");break}case"voicePromptForm":{let r=(e.utterance||"").trim();if(!r)return;n.reset(),await Np(r);break}case"councilForm":{let r=as(e.councilId);await He({op:"council",councilId:r.id,councilName:r.name,status:e.status,courseStatus:e.courseStatus,university:e.university,moveInDate:e.moveInDate,renewalDate:e.renewalDate,courseEnd:e.courseEnd,studentRef:e.studentRef,submissionRef:e.submissionRef,previousCouncil:e.previousCouncil,previousCloseoutDone:!!e.previousCloseoutDone,postToChat:!!e.postToChat,note:"Council tax registry saved ("+e.status+")"}),ge("Council tax & renewal reminders saved"),ie("Council Tax Auto-Filing",Jo(U),"councilTax");break}case"emergencyForm":{await He({op:"emergency",providerId:e.providerId,name:e.name,onsitePhone:e.onsitePhone,lockoutPhone:e.lockoutPhone,lockoutCost:e.lockoutCost,lockoutObligations:e.lockoutObligations}),ge("Emergency & lockout desk saved"),ie("Emergency, Lockout & Triage",tf(U),"emergency");break}case"evidenceForm":{await He({op:"evidence",title:e.title,scope:e.scope,room:e.room,notes:e.notes,mediaType:e.mediaType||"video",durationSec:Number(e.durationSec||0),sha256:e.sha256||void 0,postToChat:!!e.postToChat}),recState={active:!1,sec:0,lastHash:"",lastType:"video",lastSec:0},ge("Timestamped scene evidence saved"),ie("Photo & Live Video Evidence",Zr(U,whenText,recState),"evidence");break}case"calendarForm":{await He({op:"calendar",action:"add",title:e.title,category:e.category,start:Date.parse(e.start),location:e.location,notes:e.notes,postToChat:!!e.postToChat}),ge("Scheduled on Residence Calendar"),ie("Inspections & Uni Calendar",gs(U,whenText),"calendar");break}case"accessPassForm":{await He({op:"accessPass",cardLabel:e.cardLabel,cardUid:e.cardUid,intercomPin:e.intercomPin,qrPayload:e.qrPayload,bleTagName:e.bleTagName,proximityAlertMeters:Number(e.proximityAlertMeters||4),spareKeyHolder:e.spareKeyHolder,biometricRequired:!!e.biometricRequired}),ge("Digital Access Pass & Key Guard saved"),ie("Digital Key Pass & Find My Key",Jr(U,ki,whenText),"accessPass");break}case"todoCreateForm":{await He({op:"todo",action:"create",title:e.title,priority:e.priority||"normal",due:e.due?Date.parse(e.due):null}),n.reset(),mt==="alerts"&&Et.open&&ie("Follow-ups & Tasks",Va(),"alerts"),ge("To-do task added");break}case"todoEditForm":{await He({op:"todo",action:"update",todoId:e.todoId,title:e.title,priority:e.priority||"normal",due:e.due?Date.parse(e.due):null,notes:e.notes,done:!!e.done}),St(),ge("To-do task updated");break}case"billScanForm":{we(people().length>=2,"Invite at least one flatmate before splitting bills.");let r=Date.parse(e.due)||Date.now()+72*hour,a=(e.title||e.category||"Shared Bill").slice(0,72),s="["+(e.category||"Bill")+"] Original invoice total \xA3"+e.amount+(e.text?" \u2022 "+e.text:""),o=await He({op:"create",kind:"bill",title:a,amount:e.amount,weights:people().map(()=>1),roster:people().map(c=>c.id).join(","),text:s,due:r,photo:billScanState.photo||""},!1);await He({op:"document",title:a+" (Original Invoice)",category:"invoice",target:"Flatmates Split",fileName:billScanState.fileName||a+".jpg",amountPence:vi(e.amount),dueDate:new Date(r).toISOString().slice(0,10),notes:s,photo:billScanState.photo||"",sha256:billScanState.sha256||void 0}),e.postToChat&&group()&&await He({op:"reference",id:group().id,link:o}),billScanState={},ge("Bill split created with original invoice attached & flatmates notified"),Bp(o);break}case"docUploadForm":{await He({op:"document",title:e.title,category:e.category,target:e.target,fileName:billScanState.docFileName||"",notes:e.notes,photo:billScanState.docPhoto||"",sha256:billScanState.docSha256||void 0}),billScanState.docPhoto="",billScanState.docFileName="",billScanState.docTitle="",billScanState.docSha256="",ge("Document saved to /documents vault"),ie("/documents Vault",ri(U,Ce,whenText,billScanState,"docs"),"billScanner");break}case"depositForm":{await He({op:"deposit",amount:e.amount,scheme:e.scheme,certificateId:e.certificateId,paidDate:e.paidDate,protectedDate:e.protectedDate,prescribedInfoReceived:!!e.prescribedInfoReceived,tenancyEnd:e.tenancyEnd,checkinInventoryDone:!!e.checkinInventoryDone,checkoutInventoryDone:!!e.checkoutInventoryDone,proposedDeduction:e.proposedDeduction||"0",deductionReason:e.deductionReason,status:e.status}),ge("Deposit shield updated"),ie("Deposit Shield & Refund",nf(U),"deposit");break}case"contractForm":{let r=ss(e.rawText,{title:e.title,source:e.providerPreset?"Property Management Provider":"Imported Agreement"});await He({op:"contract",...r}),ge("Contract analysis complete"),ie("Contract Analysis",br(U,-1),"contracts");break}case"rentForm":{let r=Number(e.dueDay||1),a=new Date,s=new Date(a.getFullYear(),a.getMonth(),r,9,0,0);s.getTime()<=Date.now()&&s.setMonth(s.getMonth()+1),await He({op:"rent",amount:e.amount,frequency:e.frequency,dueDay:r,reminderDays:Number(e.reminderDays||3),providerRef:e.providerRef,nextDue:s.getTime()}),ge("Rent reminder schedule saved"),ie("Rent & Payment Reminders",_r(U,whenText),"rent");break}case"choreForm":{await He({op:"chore",action:"create",title:e.title,zone:e.zone,frequency:e.frequency,assignee:e.assignee,postToChat:!!e.postToChat}),ge("Chore added to flat rotation"),ie("Chores Rota \u2022 "+U.name,Vi(U,Ce,person,avatar,whenText,ar),"chores");break}case"complianceForm":{await He({op:"compliance",gasSafety:!!e.gasSafety,eicr:!!e.eicr,epc:!!e.epc,alarms:!!e.alarms,howToRent:!!e.howToRent}),ge("Safety compliance updated"),ie("Meter Vault & Safety Radar",jo(U,whenText),"vault");break}case"meterForm":{await He({op:"meter",utility:e.utility,stage:e.stage,reading:e.reading,note:e.note}),ge("Timestamped meter reading vaulted"),ie("Meter Vault & Safety Radar",jo(U,whenText),"vault");break}case"buildingForm":{await He({op:"building",name:e.name,building:e.building,flatUnit:e.flatUnit,cluster:e.cluster,postcode:e.postcode,room:e.room,providerName:e.providerName,billsIncluded:!!e.billsIncluded,tenancyStart:e.tenancyStart,tenancyEnd:e.tenancyEnd,tenantName:e.tenantName,tenantEmail:e.tenantEmail,tenantPhone:e.tenantPhone,landlordName:e.landlordName,agentAddress:e.agentAddress,portalUrl:e.portalUrl,guarantorStatus:e.guarantorStatus}),ie("My Tenancy, Landlord & Room Directory",xs(U,Ce),"building"),ge("Tenancy & profile details saved");break}case"addRoomForm":{await He({op:"building",action:"addRoom",code:e.code,floor:e.floor,cluster:e.cluster,type:e.type}),ie("My Tenancy, Landlord & Room Directory",xs(U,Ce),"building"),ge("Added room "+e.code+" to directory");break}case"addInstalmentForm":{await He({op:"rent",action:"addInstalment",chargeDate:e.chargeDate,amount:e.amount,note:e.note}),ie("Rent & Payment Reminders",_r(U,whenText),"rent"),ge("Payment instalment added");break}case"docEditForm":{await He({op:"document",action:"update",docId:e.docId,title:e.title,category:e.category,target:e.target,notes:e.notes,verified:!!e.verified,fileName:billScanState.docFileName||void 0,sha256:billScanState.docSha256||void 0,photo:billScanState.docPhoto||void 0}),billScanState={},ie("/documents Vault",ri(U,Ce,whenText,billScanState,"docs"),"billScanner"),ge("Document updated & vaulted");break}case"addContactForm":{let r=Qr(U),a={id:"ct_"+Math.random().toString(36).slice(2,9),name:String(e.name||"").trim().slice(0,64),role:String(e.role||"Phone Contact").trim().slice(0,40),phone:String(e.phone||"").trim().slice(0,26),email:String(e.email||"").trim().slice(0,80),handle:e.email?String(e.email).split("@")[0]:"wifi-link",wifiReady:!0};we(a.name.length>0,"Enter a contact name."),vs([a,...r]),zr="contacts",Fn(),ge("Saved "+a.name+" for Wi-Fi"+(a.phone?" & phone":"")+" calling");break}}}async function ii(n){if(!Wa){Wa=!0,document.body.classList.add("working");try{await n()}catch(e){Ha(e)}finally{Wa=!1,document.body.classList.remove("working")}}}async function Np(n){await xg(n,{flat:U,me:Ce,person,group,command:He,server:bn,token:wn,config:lt,actions:{setThemeMode:e=>{let t=Kt();An({mode:e,accent:t.accent}),wt()},setThemeAccent:e=>{let t=Kt();An({...t,accent:e}),wt()},setFontSize:e=>{let t=Kt();An({...t,fontSize:e}),wt()},setBoldText:e=>{let t=Kt();An({...t,boldText:e}),wt()},openPrefilledCase:(e,t)=>{za(e,{...t,via:"Loop Voice"})}}}),mt==="voice"&&Et.open&&ie("Flatloop Voice",Hi(lt),"voice")}pg(()=>{mt==="voice"&&Et.open&&document.activeElement?.name!=="utterance"&&(nd.innerHTML='<header><h2 id="dialogTitle">Flatloop Voice</h2>'+iconButton("close","Close","X")+'</header><div class="inside">'+Hi(lt)+'<div id="error" class="warning" role="alert" hidden></div></div>',Lp(Se(".arcReactor"),()=>Me.status,()=>Kt().accent))});Et.addEventListener("close",()=>{mt==="voice"&&(Qh(),so()),mt==="contracts"&&ed(),mt==="evidence"&&Qc(),mt==="docScanner"&&ea(),mt==="calls"&&bt.getState().active&&bt.setMinimized(!0),mt="",Se("#toast")&&document.body.appendChild(Se("#toast"))});document.addEventListener("click",n=>{let e=n.target.closest("[data-do]");if(e)n.preventDefault(),ii(()=>Vx(e.dataset.do,e.dataset.val));else if(!("closedBy"in HTMLDialogElement.prototype)&&n.target===Et){let t=Et.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&St()}});document.addEventListener("change",n=>{if(n.target.id==="voiceProfileSelect"&&(Me.selectedVoice=n.target.value,ge("Voice profile updated")),n.target.id==="emergencyPreset"){let e=fr.find(i=>i.id===n.target.value),t=Se("#emergencyForm");e&&t&&(t.elements.name.value=e.name,t.elements.onsitePhone.value=e.onsitePhone,t.elements.lockoutPhone.value=e.lockoutPhone,t.elements.lockoutCost.value=e.lockoutCost,t.elements.lockoutObligations.value=e.lockoutObligations)}});document.addEventListener("submit",n=>{n.preventDefault(),ii(()=>Ww(n.target))});document.addEventListener("keydown",n=>{n.target.id==="message"&&n.key==="Enter"&&!n.shiftKey&&!n.isComposing&&!jc()&&(n.preventDefault(),Se("#compose").requestSubmit()),n.key==="Escape"&&!Et.open&&On&&(On="",wt())});document.addEventListener("input",n=>{let e=n.target;if(e.id==="accentPicker"){let t=Kt();An({mode:t.mode,accent:e.value});return}e.id==="message"?(Fi[jt]=e.value,e.style.height="auto",e.style.height=Math.min(125,e.scrollHeight)+"px"):e.id==="find"?(Hr=e.value,Fx()):e.id==="inChat"?(On=e.value||" ",wt()):e.form?.id==="caseForm"&&Hx()});Se("#billScanPicker")?.addEventListener("change",n=>ii(async()=>{let e=n.target.files?.[0];if(!e)return;let t=new Uint8Array(await e.arrayBuffer());if(billScanState.sha256=zt(t),billScanState.fileName=e.name,billScanState.title=e.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").slice(0,60),e.type.startsWith("image/")){billScanState.photo=await Go(e);let i=await af(billScanState.photo);i.ok&&i.parsed&&(i.parsed.title&&(billScanState.title=i.parsed.title),i.parsed.amount&&(billScanState.amount=i.parsed.amount),i.parsed.dueIso&&(billScanState.dueLocal=i.parsed.dueIso),i.parsed.preview&&(billScanState.notes=i.parsed.preview))}else{billScanState.photo="";let i=await e.text(),r=i.match(/£\s*(\d+(?:\.\d{1,2})?)/);r&&(billScanState.amount=r[1]);let a=i.replace(/[^\x20-\x7E£\n]/g," ").replace(/\s+/g," ").trim();billScanState.notes=a.slice(0,180)}billScanState.dueLocal||(billScanState.dueLocal=localTime(Date.now()+72*hour)),ie("Scan Bills & Totals",ri(U,Ce,whenText,billScanState,"bills"),"billScanner"),ge("Invoice scanned & SHA-256 verified")}));Se("#vcfPicker")?.addEventListener("change",n=>ii(async()=>{let e=n.target.files?.[0];if(!e)return;let t=bg(await e.text());we(t.length>0,"No contacts found in this .vcf file."),vs([...t,...Qr(U)]),zr="contacts",Fn(),ge("Imported "+t.length+" phone contact"+(t.length===1?"":"s"))}));Se("#docPicker")?.addEventListener("change",n=>ii(async()=>{let e=n.target.files?.[0];if(!e)return;let t=new Uint8Array(await e.arrayBuffer());billScanState.docSha256=zt(t),billScanState.docFileName=e.name,billScanState.docTitle=e.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").slice(0,80),billScanState.docPhoto=e.type.startsWith("image/")?await Go(e):"";let i=billScanState.editingDocId&&(U.documents||[]).find(r=>r.id===billScanState.editingDocId);i?(ie("Edit Document",rf(i,billScanState.docPhoto||""),"docEdit"),ge("Scan attached \u2014 tap Save Document Changes")):(ie("/documents Vault",ri(U,Ce,whenText,billScanState,"docs"),"billScanner"),ge("Document ready to vault ("+e.name+")"))}));Se("#videoPicker")?.addEventListener("change",n=>ii(async()=>{let e=n.target.files?.[0];if(!e)return;let t=new Uint8Array(await e.arrayBuffer());recState.lastHash=zt(t),recState.lastType=e.type.startsWith("image/")?"image":"video",recState.lastSec=0,ie("Photo & Live Video Evidence",Zr(U,whenText,recState),"evidence"),ge("Hashed "+e.name+" (SHA-256)")}));Se("#icsPicker")?.addEventListener("change",n=>ii(async()=>{let e=n.target.files?.[0];if(!e)return;let t=await e.text(),i=bm(t);we(i.length>0,"No calendar events found in this .ics file."),await He({op:"calendar",action:"importBatch",events:i}),ge("Imported "+i.length+" university / Outlook events"),ie("Inspections & Uni Calendar",gs(U,whenText),"calendar")}));Se("#contractPicker")?.addEventListener("change",n=>ii(async()=>{let e=n.target.files?.[0];if(!e)return;let i=(await e.text()).replace(/<[^>]+>/g," ").replace(/[^\x20-\x7E£€\n\r\t]/g," ").replace(/[ \t]{2,}/g," ").trim(),r=Se("#contractForm");r&&(r.elements.title.value=e.name.replace(/\.[^.]+$/,"").slice(0,72),r.elements.rawText.value=i.slice(0,12e3),ge("Extracted text from "+e.name))}));Se("#photoPicker").addEventListener("change",n=>ii(async()=>{let e=n.target.files?.[0];if(e){if(Un=await Go(e),zx==="casePhoto"){Se("#preview").innerHTML='<img src="'+Un+'" class="preview" alt="Selected image">'+button("removePhoto","Remove photo","textBtn");return}ie("Review photo",form("imageForm",'<img class="preview" alt="Photo copy" src="'+Un+'">'+muted("A resized JPEG copy will be visible to everyone in this chat. Keep the original and avoid personal details.")+textarea("Caption","caption",Fi[jt]||"",2e3,!1)+submitButton("Send photo")))}}));ig(()=>Et.open?(St(),!0):$n?($n=!1,wt(),!0):!1);rg(n=>{n?.home===U?.id&&tBy(n.thread)&&Bp(n.thread)});var Cx=Date.now();setInterval(()=>{if(!U)return;let n=Date.now(),e=tasks().filter(t=>t.due<=n&&t.due>Cx);Cx=n,e.length&&(ge("A follow-up is due. Check To do."),Et.open||wt())},5e3);setInterval(()=>Dx().catch(()=>{}),4500);document.addEventListener("visibilitychange",()=>{document.hidden||(Dx().catch(()=>{}),Ya())});matchMedia("(max-width:760px)").addEventListener("change",()=>{U&&(wt(),Ya())});dg(n=>{Kc(n.mode,n.accent),mt==="theme"&&Et.open&&ie("Theme & Colour Studio",yr(),"theme")});window.addEventListener("fl:theme",n=>{n.detail&&Kc(n.detail.mode,n.detail.accent)});_x(Kt);Sx();async function qw(){if(!bn&&dn){Jc(),(location.pathname==="/documents"||location.hash==="#documents")&&Vx("billScanner","docs");return}if(bn)try{lt={...await Ft("config",null,!1),connected:!0}}catch{ge("Service offline \u2022 demo available")}Up()}qw().catch(Ha);})();
