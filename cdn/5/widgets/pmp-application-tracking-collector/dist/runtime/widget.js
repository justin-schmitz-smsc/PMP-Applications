System.register(["jimu-core/emotion","jimu-core","jimu-ui"],function(e,t){var i={},a={},n={};return{setters:[function(e){i.jsx=e.jsx,i.jsxs=e.jsxs},function(e){a.DataSourceComponent=e.DataSourceComponent,a.DataSourceManager=e.DataSourceManager,a.MessageManager=e.MessageManager,a.React=e.React,a.css=e.css},function(e){n.Alert=e.Alert,n.Button=e.Button,n.Option=e.Option,n.Select=e.Select,n.TextArea=e.TextArea,n.TextInput=e.TextInput}],execute:function(){e((()=>{var e={9244(e){"use strict";e.exports=a},7386(e){"use strict";e.exports=i},4321(e){"use strict";e.exports=n}},t={};function l(i){var a=t[i];if(void 0!==a)return a.exports;var n=t[i]={exports:{}};return e[i](n,n.exports,l),n.exports}l.d=(e,t)=>{for(var i in t)l.o(t,i)&&!l.o(e,i)&&Object.defineProperty(e,i,{enumerable:!0,get:t[i]})},l.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),l.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},l.p="";var o={};return l.p=window.jimuConfig.baseUrl,(()=>{"use strict";l.r(o),l.d(o,{__set_webpack_public_path__:()=>w,default:()=>b});var e=l(7386),t=l(9244);var i=l(4321),a=function(e,t,i,a){return new(i||(i=Promise))(function(n,l){function o(e){try{s(a.next(e))}catch(e){l(e)}}function r(e){try{s(a.throw(e))}catch(e){l(e)}}function s(e){var t;e.done?n(e.value):(t=e.value,t instanceof i?t:new i(function(e){e(t)})).then(o,r)}s((a=a.apply(e,t||[])).next())})};const n=e=>String(e).padStart(2,"0"),r=(e=new Date)=>`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`,s=e=>{if(!e)return null;const t=new Date(e).getTime();return Number.isNaN(t)?null:t},d=e=>{const t=String(null!=e?e:"").replace(/[{}]/g,"").trim().toUpperCase();return t?`{${t}}`:""},u=e=>`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())} ${n(e.getHours())}:${n(e.getMinutes())}:${n(e.getSeconds())}`,c=e=>{if("number"==typeof e)return Number.isNaN(e)?null:e;if("string"==typeof e&&e.trim()){const t=Date.parse(e);return Number.isNaN(t)?null:t}return null},p=(e,t,i,a)=>{const n=new Date(a.getFullYear(),a.getMonth(),a.getDate(),0,0,0,0),l=new Date(a.getFullYear(),a.getMonth(),a.getDate(),23,59,59,999),o=[`${e} >= TIMESTAMP '${u(n)}'`,`${e} <= TIMESTAMP '${u(l)}'`];if(t&&i.trim()){const e=i.trim().replace(/'/g,"''");o.push(`${t} = '${e}'`)}return o.join(" AND ")},g=e=>a(void 0,void 0,void 0,function*(){if(!e)return null;const i=t.DataSourceManager.getInstance();let a=i.getDataSource(e.dataSourceId);if(!a&&"function"==typeof i.createDataSourceByUseDataSource)try{a=yield i.createDataSourceByUseDataSource(e)}catch(t){console.warn(`[PMP] Failed to initialize DataSource ${e.dataSourceId}:`,t)}return null!=a?a:null}),m=(e,t,i)=>a(void 0,void 0,void 0,function*(){var n,l;const o=yield(e=>a(void 0,void 0,void 0,function*(){const t=e;let i=t.layer;return i||"function"!=typeof t.createJSAPILayerByDataSource||(i=yield t.createJSAPILayerByDataSource()),i&&"function"==typeof i.load&&!0!==i.loaded&&(yield i.load()),i}))(e);if(!o||"function"!=typeof o.applyEdits)throw new Error(`JS API FeatureLayer with applyEdits is unavailable for ${i} (${e.id}).`);console.log(`[PMP] ${i} payload:`,{dataSourceId:e.id,layerTitle:o.title,layerUrl:o.url,attributes:t});const r=yield o.applyEdits({addFeatures:[{attributes:t}]});console.log(`[PMP] ${i} applyEdits response:`,r);const s=null===(n=null==r?void 0:r.addFeatureResults)||void 0===n?void 0:n[0];if(null==s?void 0:s.error)throw console.error(`[PMP] ${i} addFeature error:`,{code:s.error.code,name:s.error.name,message:s.error.message,details:JSON.stringify(null!==(l=s.error.details)&&void 0!==l?l:s.error,null,2)}),new Error(s.error.message||`${i} applyEdits failed`);return s}),v=e=>(e&&"function"==typeof e.asMutable?e.asMutable({deep:!0}):Array.isArray(e)?[...e]:[]).filter(e=>e&&null!=e.label&&null!=e.value),x=e=>"__OTHER__"===e,h=(e,t)=>e?x(e)?t.trim():e:"",f=()=>`{${crypto.randomUUID().toUpperCase()}}`;function S(n){const{config:l,selectedAreaGuids:o,onClearSelection:u,appUseDs:S,appAreasUseDs:b,wxUseDs:w,weatherRefreshKey:y,styles:D}=n,[M,j]=t.React.useState(()=>r(new Date)),[A,R]=t.React.useState(""),[C,I]=t.React.useState(""),[F,P]=t.React.useState(""),[$,N]=t.React.useState(""),[T,B]=t.React.useState(""),[E,L]=t.React.useState(""),[_,z]=t.React.useState(""),[U,G]=t.React.useState(""),[O,k]=t.React.useState(""),[W,H]=t.React.useState(""),[J,Y]=t.React.useState(""),[q,K]=t.React.useState(""),[Q,V]=t.React.useState(""),[X,Z]=t.React.useState(!1),[ee,te]=t.React.useState(""),[ie,ae]=t.React.useState(!1),[ne,le]=t.React.useState(null),oe=(null==l?void 0:l.treatmentApplications)||(null==l?void 0:l.treatmentApplication),re=null==l?void 0:l.applicationAreas,se=null==l?void 0:l.weatherTable,de=(null==l?void 0:l.options)||(null==l?void 0:l.questionOptions),ue=t.React.useMemo(()=>v(null==de?void 0:de.chemical),[null==de?void 0:de.chemical]),ce=t.React.useMemo(()=>v(null==de?void 0:de.applicator),[null==de?void 0:de.applicator]),pe=t.React.useMemo(()=>v(null==de?void 0:de.applicationMethod),[null==de?void 0:de.applicationMethod]),ge=t.React.useMemo(()=>v(null==de?void 0:de.applicationUnit),[null==de?void 0:de.applicationUnit]),me=h(A,C),ve=h(F,$),xe=h(T,E),he=h(_,U),fe=O.trim(),Se=J.trim(),be=q.trim(),we=Q.trim(),ye=""!==fe&&!Number.isNaN(Number(fe)),De=""!==Se&&!Number.isNaN(Number(Se)),Me=""!==be&&!Number.isNaN(Number(be)),je=o.length>0&&Boolean(M.trim())&&Boolean(me)&&Boolean(ve)&&Boolean(xe)&&ye&&Boolean(he)&&De&&Me&&Boolean(we),Ae=t.React.useCallback(()=>a(this,void 0,void 0,function*(){var e,t,i,a,n,l,o,r,d;const u=yield g(w),m=String(null!==(e=null==se?void 0:se.timeField)&&void 0!==e?e:"");if(!u||!m)return;const v=null!==(t=s(M))&&void 0!==t?t:Date.now(),x=new Date(v),h=String(null!==(i=null==se?void 0:se.stationNameField)&&void 0!==i?i:"station_name"),f=String(null!==(a=null==se?void 0:se.stationName)&&void 0!==a?a:"Dakota Parkway"),S=p(m,h,f,x);Z(!0);try{const e=yield u.query({where:S,outFields:["*"],orderByFields:[`${m} ASC`],pageSize:1e3,returnGeometry:!1}),t=null!==(n=null==e?void 0:e.records)&&void 0!==n?n:[];if(0===t.length)return;let i=null,a=null,s=1/0;for(const e of t){const t=e.getData();if(!t||null==t[m])continue;const n=c(t[m]);if(null==n)continue;const l=Math.abs(n-v);l<s&&(s=l,i=t,a=n)}const p=null!=i?i:null===(l=t[0])||void 0===l?void 0:l.getData();if(!p)return;const g=String(null!==(o=null==se?void 0:se.temperatureField)&&void 0!==o?o:""),x=String(null!==(r=null==se?void 0:se.windSpeedField)&&void 0!==r?r:""),h=String(null!==(d=null==se?void 0:se.windDirectionField)&&void 0!==d?d:"");g&&null!=p[g]&&Y(String(p[g])),x&&null!=p[x]&&K(String(p[x])),h&&null!=p[h]&&V(String(p[h])),null!=a?te(new Date(a).toLocaleTimeString()):null!=p[m]&&te(String(p[m]))}catch(e){console.error("Error loading weather:",e)}finally{Z(!1)}}),[w,se,M]);t.React.useEffect(()=>{w&&(null==se?void 0:se.timeField)&&Ae()},[M,w,null==se?void 0:se.timeField,y,Ae]);const Re=(t,a,n,l,o,r)=>(0,e.jsxs)("div",{css:D.fieldGroup,children:[(0,e.jsx)("label",{css:D.fieldLabel,children:t}),(0,e.jsxs)(i.Select,{value:n,onChange:e=>{const t=e.target.value;l(t),x(t)||r("")},css:D.fullWidth,children:[(0,e.jsxs)(i.Option,{value:"",children:["-- Select ",t," --"]}),a.map(t=>(0,e.jsx)(i.Option,{value:String(t.value),children:t.label},String(t.value)))]}),x(n)&&(0,e.jsx)(i.TextInput,{value:o,onChange:e=>r(e.target.value),placeholder:`Specify ${t.toLowerCase()}...`,css:D.otherInput})]});return(0,e.jsxs)(t.React.Fragment,{children:[(0,e.jsx)("h3",{css:D.heading,children:"PMP Application Collector"}),(0,e.jsxs)("div",{css:D.areaStatus(o.length>0),children:[(0,e.jsx)("strong",{children:"Selected Treatment Areas:"})," ",o.length]}),ne&&(0,e.jsx)(i.Alert,{type:ne.type,text:ne.text,closable:!0,onClose:()=>le(null),css:D.alert}),(0,e.jsxs)("form",{onSubmit:e=>a(this,void 0,void 0,function*(){var t,i,n,l,r,c,p,v,x,h,w,y,D,j;e.preventDefault(),le(null);const A=yield g(S),C=yield g(b);if(!(A&&C&&oe&&re))return console.error("[PMP] Missing DataSource or config:",{hasAppDs:Boolean(A),hasAppAreasDs:Boolean(C),hasAppCfg:Boolean(oe),hasLinkCfg:Boolean(re)}),void le({type:"error",text:"Configure treatment application and junction data sources in widget settings."});if(je){ae(!0);try{const e=f(),g={},S=String(null!==(t=oe.guidField)&&void 0!==t?t:""),b=String(null!==(i=oe.licensedApplicatorField)&&void 0!==i?i:""),F=String(null!==(n=oe.dateField)&&void 0!==n?n:""),$=String(null!==(l=oe.chemicalField)&&void 0!==l?l:""),T=String(null!==(r=oe.applicationMethodField)&&void 0!==r?r:""),E=String(null!==(c=oe.applicationRateField)&&void 0!==c?c:""),_=String(null!==(p=oe.applicationUnitField)&&void 0!==p?p:""),U=String(null!==(v=oe.commentField)&&void 0!==v?v:""),O=String(null!==(x=oe.temperatureField)&&void 0!==x?x:""),J=String(null!==(h=oe.windSpeedField)&&void 0!==h?h:""),Y=String(null!==(w=oe.windDirectionField)&&void 0!==w?w:""),q=s(M);S&&(g[S]=e),b&&(g[b]=ve),F&&null!=q&&(g[F]=q),$&&(g[$]=me),T&&(g[T]=xe),E&&(g[E]=Number(fe)),_&&(g[_]=he),U&&W.trim()&&(g[U]=W.trim()),O&&(g[O]=Number(Se)),J&&(g[J]=Number(be)),Y&&(g[Y]=we);const K=yield m(A,g,"Parent Application"),Q=(null==K?void 0:K.globalId)||e;console.log("[PMP] Using parentGuid for junction inserts:",Q);const V=String(null!==(y=re.guidField)&&void 0!==y?y:"").trim(),X=String(null!==(D=re.treatmentApplicationGUIDField)&&void 0!==D?D:"treatment_application_guid").trim().toLowerCase(),Z=String(null!==(j=re.treatmentAreaGUIDField)&&void 0!==j?j:"treatment_area_guid").trim().toLowerCase();yield Promise.all(o.map((e,t)=>a(this,void 0,void 0,function*(){const i={[X]:d(Q),[Z]:d(e)};return V&&"globalid"!==V.toLowerCase()&&(i[V]=f()),m(C,i,`Junction Record [${t+1}/${o.length}]`)}))),le({type:"success",text:`Recorded application across ${o.length} treatment area(s).`}),R(""),I(""),P(""),N(""),B(""),L(""),z(""),G(""),k(""),H(""),null==u||u()}catch(e){console.error("[PMP] Failed to write application record:",e),le({type:"error",text:(null==e?void 0:e.message)||"Could not save application."})}finally{ae(!1)}}else le({type:"error",text:"Select at least one treatment area and fill in all required fields before submitting."})}),children:[(0,e.jsxs)("div",{css:D.fieldGroup,children:[(0,e.jsx)("label",{css:D.fieldLabel,children:"Application Date & Time"}),(0,e.jsx)("input",{type:"datetime-local",value:M,onChange:e=>j(e.target.value),css:D.datetimeInput})]}),Re("Chemical",ue,A,R,C,I),Re("Licensed Applicator",ce,F,P,$,N),Re("Application Method",pe,T,B,E,L),(0,e.jsxs)("div",{css:D.fieldGroup,children:[(0,e.jsx)("label",{css:D.fieldLabel,children:"Application Rate"}),(0,e.jsx)(i.TextInput,{type:"text",inputMode:"decimal",value:O,onChange:e=>k(e.target.value),placeholder:"e.g. 2.5",css:D.fullWidth})]}),Re("Application Unit",ge,_,z,U,G),(0,e.jsxs)("div",{css:D.weatherBox,children:[(0,e.jsxs)("div",{css:D.weatherHeader,children:[(0,e.jsxs)("strong",{children:["Weather ",ee?`(${ee})`:""]}),(0,e.jsx)(i.Button,{size:"sm",onClick:Ae,disabled:X,children:X?"Loading...":"Refresh Weather"})]}),(0,e.jsxs)("div",{css:D.weatherGrid,children:[(0,e.jsxs)("div",{css:D.weatherCell,children:[(0,e.jsx)("label",{css:D.weatherLabel,children:"Temp"}),(0,e.jsx)(i.TextInput,{type:"text",inputMode:"decimal",value:J,onChange:e=>Y(e.target.value),css:D.fullWidth})]}),(0,e.jsxs)("div",{css:D.weatherCell,children:[(0,e.jsx)("label",{css:D.weatherLabel,children:"Wind Speed"}),(0,e.jsx)(i.TextInput,{type:"text",inputMode:"decimal",value:q,onChange:e=>K(e.target.value),css:D.fullWidth})]}),(0,e.jsxs)("div",{css:D.weatherCell,children:[(0,e.jsx)("label",{css:D.weatherLabel,children:"Wind Dir"}),(0,e.jsx)(i.TextInput,{value:Q,onChange:e=>V(e.target.value),css:D.fullWidth})]})]})]}),(0,e.jsxs)("div",{css:D.fieldGroup,children:[(0,e.jsx)("label",{css:D.fieldLabel,children:"Comment (Optional)"}),(0,e.jsx)(i.TextArea,{value:W,onChange:e=>H(e.target.value),css:D.commentArea})]}),(0,e.jsx)(i.Button,{type:"primary",htmlType:"submit",disabled:ie||!je,css:D.fullWidth,children:ie?"Saving...":"Submit Application"})]})]})}function b(i){var a;const{id:n,config:l,useDataSources:o}=i,r=t.React.useMemo(()=>({root:t.css`
      box-sizing: border-box;
      padding: 14px;
      height: 100%;
      width: 100%;
      overflow-y: auto;
      overflow-x: hidden;

      @media (max-width: 900px) {
        padding: 12px;
      }

      @media (max-width: 600px) {
        padding: 10px;
      }
    `,heading:t.css`
      margin-top: 0;
      margin-bottom: 10px;
      font-size: 1.1rem;

      @media (max-width: 600px) {
        font-size: 1rem;
        margin-bottom: 8px;
      }
    `,areaStatus:e=>t.css`
      box-sizing: border-box;
      padding: 8px 10px;
      margin-bottom: 12px;
      border-radius: 4px;
      border: 1px solid #ccc;
      background-color: ${e?"#f3f8f3":"#fff8f6"};
      font-size: 0.75rem;

      @media (max-width: 600px) {
        padding: 7px 8px;
        margin-bottom: 10px;
        font-size: 0.75rem;
      }
    `,alert:t.css`
      margin-bottom: 12px;

      @media (max-width: 600px) {
        margin-bottom: 10px;
      }
    `,fieldGroup:t.css`
      min-width: 0;
      margin-bottom: 12px;

      @media (max-width: 600px) {
        margin-bottom: 10px;
      }
    `,fieldLabel:t.css`
      display: block;
      font-weight: 600;
      margin-bottom: 4px;
      font-size: 0.75rem;

      @media (max-width: 600px) {
        font-size: 0.825rem;
      }
    `,fullWidth:t.css`
      box-sizing: border-box;
      width: 100%;
      max-width: 100%;
      min-width: 0;
    `,otherInput:t.css`
      box-sizing: border-box;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      margin-top: 6px;
    `,datetimeInput:t.css`
      box-sizing: border-box;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      padding: 6px;
      font-size: 0.875rem;

      @media (max-width: 600px) {
        padding: 5px;
        font-size: 0.825rem;
      }
    `,weatherBox:t.css`
      box-sizing: border-box;
      width: 100%;
      max-width: 340px;
      padding: 8px 10px;
      margin-bottom: 12px;
      border: 1px solid #ddd;
      border-radius: 4px;

      @media (max-width: 900px) {
        max-width: 420px;
      }

      @media (max-width: 600px) {
        max-width: 100%;
        padding: 8px;
        margin-bottom: 10px;
      }
    `,weatherHeader:t.css`
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
      font-size: 0.875rem;

      @media (max-width: 600px) {
        font-size: 0.825rem;
      }
    `,weatherGrid:t.css`
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
      width: 100%;

      @media (max-width: 600px) {
        gap: 5px;
      }
    `,weatherCell:t.css`
      min-width: 0;
    `,weatherLabel:t.css`
      display: block;
      font-size: 11px;
      margin-bottom: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    `,commentArea:t.css`
      box-sizing: border-box;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      min-height: 72px;

      @media (max-width: 600px) {
        min-height: 60px;
      }
    `}),[]),[s,d]=t.React.useState([]),[u,c]=t.React.useState(0),p=null==o?void 0:o[0],g=null==o?void 0:o[1],m=null==o?void 0:o[2],v=null==o?void 0:o[3],x=null==p?void 0:p.dataSourceId,h=null==v?void 0:v.dataSourceId,f=(null===(a=null==l?void 0:l.treatmentAreas)||void 0===a?void 0:a.guidField)||"GlobalID",b=(null==l?void 0:l.selectionMessageType)||"PMP_AREA_SELECTION_CHANGE",w=(null==l?void 0:l.clearMessageType)||"PMP_AREA_SELECTION_CLEAR",y=t.React.useCallback(()=>{var e;if(!x)return void d([]);const i=t.DataSourceManager.getInstance().getDataSource(x);if(!i)return void d([]);const a=(null!==(e=i.getSelectedRecords())&&void 0!==e?e:[]).map(e=>{var t,i;return String(null!==(i=null===(t=e.getData())||void 0===t?void 0:t[f])&&void 0!==i?i:"")}).filter(Boolean);d(a)},[x,f]);t.React.useEffect(()=>{const e=e=>{const t=Array.isArray(e)?e.map(e=>String(null!=e?e:"").trim()).filter(Boolean):[];d(t)},i=t=>{const i=t.detail;i&&Array.isArray(i.guids)&&e(i.guids)},a=t.MessageManager.getInstance(),n="function"==typeof a.subscribeMessage?a.subscribeMessage({messageType:b,onMessageReceived:t=>{var i,a,n;if((null==t?void 0:t.type)!==b)return;const l=null!==(a=null===(i=null==t?void 0:t.payload)||void 0===i?void 0:i.guids)&&void 0!==a?a:null===(n=null==t?void 0:t.detail)||void 0===n?void 0:n.guids;Array.isArray(l)&&e(l)}}):null;return window.addEventListener(b,i),()=>{var e;window.removeEventListener(b,i),null===(e=null==n?void 0:n.unsubscribe)||void 0===e||e.call(n)}},[b]);const D=t.React.useCallback(()=>{if(d([]),window.dispatchEvent(new CustomEvent(w)),t.MessageManager.getInstance().publishMessage({type:w,widgetId:n}),!x)return;const e=t.DataSourceManager.getInstance().getDataSource(x);e&&("function"==typeof e.clearSelection&&e.clearSelection(),"function"==typeof e.selectRecordsByIds&&e.selectRecordsByIds([],[]))},[n,x,w]);return(0,e.jsxs)("div",{css:r.root,children:[null==o?void 0:o.map(i=>(0,e.jsx)(t.DataSourceComponent,{useDataSource:i,widgetId:n,onDataSourceCreated:e=>{e.id===x&&y(),e.id===h&&c(e=>e+1)},onSelectionChange:()=>{i.dataSourceId===x&&y()}},i.dataSourceId)),(0,e.jsx)(S,{config:l,selectedAreaGuids:s,onClearSelection:D,appUseDs:g,appAreasUseDs:m,wxUseDs:v,weatherRefreshKey:u,styles:r})]})}function w(e){l.p=e}})(),o})())}}});