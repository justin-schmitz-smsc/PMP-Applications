System.register(["jimu-core/emotion","jimu-core","jimu-ui"],function(e,t){var i={},a={},n={};return{setters:[function(e){i.jsx=e.jsx,i.jsxs=e.jsxs},function(e){a.DataSourceComponent=e.DataSourceComponent,a.DataSourceManager=e.DataSourceManager,a.React=e.React,a.css=e.css},function(e){n.Alert=e.Alert,n.Button=e.Button,n.Option=e.Option,n.Select=e.Select,n.TextArea=e.TextArea,n.TextInput=e.TextInput}],execute:function(){e((()=>{var e={9244(e){"use strict";e.exports=a},7386(e){"use strict";e.exports=i},4321(e){"use strict";e.exports=n}},t={};function o(i){var a=t[i];if(void 0!==a)return a.exports;var n=t[i]={exports:{}};return e[i](n,n.exports,o),n.exports}o.d=(e,t)=>{for(var i in t)o.o(t,i)&&!o.o(e,i)&&Object.defineProperty(e,i,{enumerable:!0,get:t[i]})},o.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),o.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.p="";var l={};return o.p=window.jimuConfig.baseUrl,(()=>{"use strict";o.r(l),o.d(l,{__set_webpack_public_path__:()=>b,default:()=>S});var e=o(7386),t=o(9244);var i=o(4321),a=function(e,t,i,a){return new(i||(i=Promise))(function(n,o){function l(e){try{s(a.next(e))}catch(e){o(e)}}function r(e){try{s(a.throw(e))}catch(e){o(e)}}function s(e){var t;e.done?n(e.value):(t=e.value,t instanceof i?t:new i(function(e){e(t)})).then(l,r)}s((a=a.apply(e,t||[])).next())})};const n=e=>String(e).padStart(2,"0"),r=(e=new Date)=>`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())}T${n(e.getHours())}:${n(e.getMinutes())}`,s=e=>{if(!e)return null;const t=new Date(e).getTime();return Number.isNaN(t)?null:t},d=e=>`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())} ${n(e.getHours())}:${n(e.getMinutes())}:${n(e.getSeconds())}`,c=e=>{if("number"==typeof e)return Number.isNaN(e)?null:e;if("string"==typeof e&&e.trim()){const t=Date.parse(e);return Number.isNaN(t)?null:t}return null},u=(e,t,i,a)=>{const n=new Date(a.getFullYear(),a.getMonth(),a.getDate(),0,0,0,0),o=new Date(a.getFullYear(),a.getMonth(),a.getDate(),23,59,59,999),l=[`${e} >= TIMESTAMP '${d(n)}'`,`${e} <= TIMESTAMP '${d(o)}'`];if(t&&i.trim()){const e=i.trim().replace(/'/g,"''");l.push(`${t} = '${e}'`)}return l.join(" AND ")},p=e=>a(void 0,void 0,void 0,function*(){if(!e)return null;const i=t.DataSourceManager.getInstance();let a=i.getDataSource(e.dataSourceId);if(!a&&"function"==typeof i.createDataSourceByUseDataSource)try{a=yield i.createDataSourceByUseDataSource(e)}catch(t){console.warn(`[PMP] Failed to initialize DataSource ${e.dataSourceId}:`,t)}return null!=a?a:null}),m=(e,t,i)=>a(void 0,void 0,void 0,function*(){var n,o;const l=yield(e=>a(void 0,void 0,void 0,function*(){const t=e;let i=t.layer;return i||"function"!=typeof t.createJSAPILayerByDataSource||(i=yield t.createJSAPILayerByDataSource()),i&&"function"==typeof i.load&&!0!==i.loaded&&(yield i.load()),i}))(e);if(!l||"function"!=typeof l.applyEdits)throw new Error(`JS API FeatureLayer with applyEdits is unavailable for ${i} (${e.id}).`);console.log(`[PMP] ${i} payload:`,{dataSourceId:e.id,layerTitle:l.title,layerUrl:l.url,attributes:t});const r=yield l.applyEdits({addFeatures:[{attributes:t}]});console.log(`[PMP] ${i} applyEdits response:`,r);const s=null===(n=null==r?void 0:r.addFeatureResults)||void 0===n?void 0:n[0];if(null==s?void 0:s.error)throw console.error(`[PMP] ${i} addFeature error:`,{code:s.error.code,name:s.error.name,message:s.error.message,details:JSON.stringify(null!==(o=s.error.details)&&void 0!==o?o:s.error,null,2)}),new Error(s.error.message||`${i} applyEdits failed`);return s}),g=e=>(e&&"function"==typeof e.asMutable?e.asMutable({deep:!0}):Array.isArray(e)?[...e]:[]).filter(e=>e&&null!=e.label&&null!=e.value),x=e=>"__OTHER__"===e,h=(e,t)=>e?x(e)?t.trim():e:"",v=()=>`{${crypto.randomUUID().toUpperCase()}}`;function f(n){const{config:o,selectedAreaGuids:l,onClearSelection:d,appUseDs:f,appAreasUseDs:S,wxUseDs:b,weatherRefreshKey:w,styles:y}=n,[D,j]=t.React.useState(()=>r(new Date)),[R,A]=t.React.useState(""),[M,C]=t.React.useState(""),[F,I]=t.React.useState(""),[$,P]=t.React.useState(""),[N,T]=t.React.useState(""),[B,z]=t.React.useState(""),[U,L]=t.React.useState(""),[G,_]=t.React.useState(""),[O,E]=t.React.useState(""),[k,W]=t.React.useState(""),[H,J]=t.React.useState(""),[Y,q]=t.React.useState(""),[K,Q]=t.React.useState(""),[V,X]=t.React.useState(!1),[Z,ee]=t.React.useState(""),[te,ie]=t.React.useState(!1),[ae,ne]=t.React.useState(null),oe=(null==o?void 0:o.treatmentApplications)||(null==o?void 0:o.treatmentApplication),le=null==o?void 0:o.applicationAreas,re=null==o?void 0:o.weatherTable,se=(null==o?void 0:o.options)||(null==o?void 0:o.questionOptions),de=t.React.useMemo(()=>g(null==se?void 0:se.chemical),[null==se?void 0:se.chemical]),ce=t.React.useMemo(()=>g(null==se?void 0:se.applicator),[null==se?void 0:se.applicator]),ue=t.React.useMemo(()=>g(null==se?void 0:se.applicationMethod),[null==se?void 0:se.applicationMethod]),pe=t.React.useMemo(()=>g(null==se?void 0:se.applicationUnit),[null==se?void 0:se.applicationUnit]),me=h(R,M),ge=h(F,$),xe=h(N,B),he=h(U,G),ve=O.trim(),fe=H.trim(),Se=Y.trim(),be=K.trim(),we=""!==ve&&!Number.isNaN(Number(ve)),ye=""!==fe&&!Number.isNaN(Number(fe)),De=""!==Se&&!Number.isNaN(Number(Se)),je=l.length>0&&Boolean(D.trim())&&Boolean(me)&&Boolean(ge)&&Boolean(xe)&&we&&Boolean(he)&&ye&&De&&Boolean(be),Re=t.React.useCallback(()=>a(this,void 0,void 0,function*(){var e,t,i,a,n,o,l,r,d;const m=yield p(b),g=String(null!==(e=null==re?void 0:re.timeField)&&void 0!==e?e:"");if(!m||!g)return;const x=null!==(t=s(D))&&void 0!==t?t:Date.now(),h=new Date(x),v=String(null!==(i=null==re?void 0:re.stationNameField)&&void 0!==i?i:"station_name"),f=String(null!==(a=null==re?void 0:re.stationName)&&void 0!==a?a:"Dakota Parkway"),S=u(g,v,f,h);X(!0);try{const e=yield m.query({where:S,outFields:["*"],orderByFields:[`${g} ASC`],pageSize:1e3,returnGeometry:!1}),t=null!==(n=null==e?void 0:e.records)&&void 0!==n?n:[];if(0===t.length)return;let i=null,a=null,s=1/0;for(const e of t){const t=e.getData();if(!t||null==t[g])continue;const n=c(t[g]);if(null==n)continue;const o=Math.abs(n-x);o<s&&(s=o,i=t,a=n)}const u=null!=i?i:null===(o=t[0])||void 0===o?void 0:o.getData();if(!u)return;const p=String(null!==(l=null==re?void 0:re.temperatureField)&&void 0!==l?l:""),h=String(null!==(r=null==re?void 0:re.windSpeedField)&&void 0!==r?r:""),v=String(null!==(d=null==re?void 0:re.windDirectionField)&&void 0!==d?d:"");p&&null!=u[p]&&J(String(u[p])),h&&null!=u[h]&&q(String(u[h])),v&&null!=u[v]&&Q(String(u[v])),null!=a?ee(new Date(a).toLocaleTimeString()):null!=u[g]&&ee(String(u[g]))}catch(e){console.error("Error loading weather:",e)}finally{X(!1)}}),[b,re,D]);t.React.useEffect(()=>{b&&(null==re?void 0:re.timeField)&&Re()},[D,b,null==re?void 0:re.timeField,w,Re]);const Ae=(t,a,n,o,l,r)=>(0,e.jsxs)("div",{css:y.fieldGroup,children:[(0,e.jsx)("label",{css:y.fieldLabel,children:t}),(0,e.jsxs)(i.Select,{value:n,onChange:e=>{const t=e.target.value;o(t),x(t)||r("")},css:y.fullWidth,children:[(0,e.jsxs)(i.Option,{value:"",children:["-- Select ",t," --"]}),a.map(t=>(0,e.jsx)(i.Option,{value:String(t.value),children:t.label},String(t.value)))]}),x(n)&&(0,e.jsx)(i.TextInput,{value:l,onChange:e=>r(e.target.value),placeholder:`Specify ${t.toLowerCase()}...`,css:y.otherInput})]});return(0,e.jsxs)(t.React.Fragment,{children:[(0,e.jsx)("h3",{css:y.heading,children:"PMP Application Collector"}),(0,e.jsxs)("div",{css:y.areaStatus(l.length>0),children:[(0,e.jsx)("strong",{children:"Selected Treatment Areas:"})," ",l.length]}),ae&&(0,e.jsx)(i.Alert,{type:ae.type,text:ae.text,closable:!0,onClose:()=>ne(null),css:y.alert}),(0,e.jsxs)("form",{onSubmit:e=>a(this,void 0,void 0,function*(){var t,i,n,o,r,c,u,g,x,h,b,w,y,j;e.preventDefault(),ne(null);const R=yield p(f),M=yield p(S);if(!(R&&M&&oe&&le))return console.error("[PMP] Missing DataSource or config:",{hasAppDs:Boolean(R),hasAppAreasDs:Boolean(M),hasAppCfg:Boolean(oe),hasLinkCfg:Boolean(le)}),void ne({type:"error",text:"Configure treatment application and junction data sources in widget settings."});if(je){ie(!0);try{const e=v(),p={},f=String(null!==(t=oe.guidField)&&void 0!==t?t:""),S=String(null!==(i=oe.licensedApplicatorField)&&void 0!==i?i:""),F=String(null!==(n=oe.dateField)&&void 0!==n?n:""),$=String(null!==(o=oe.chemicalField)&&void 0!==o?o:""),N=String(null!==(r=oe.applicationMethodField)&&void 0!==r?r:""),B=String(null!==(c=oe.applicationRateField)&&void 0!==c?c:""),U=String(null!==(u=oe.applicationUnitField)&&void 0!==u?u:""),G=String(null!==(g=oe.commentField)&&void 0!==g?g:""),O=String(null!==(x=oe.temperatureField)&&void 0!==x?x:""),H=String(null!==(h=oe.windSpeedField)&&void 0!==h?h:""),J=String(null!==(b=oe.windDirectionField)&&void 0!==b?b:""),Y=s(D);f&&(p[f]=e),S&&(p[S]=ge),F&&null!=Y&&(p[F]=Y),$&&(p[$]=me),N&&(p[N]=xe),B&&(p[B]=Number(ve)),U&&(p[U]=he),G&&k.trim()&&(p[G]=k.trim()),O&&(p[O]=Number(fe)),H&&(p[H]=Number(Se)),J&&(p[J]=be);const q=yield m(R,p,"Parent Application"),K=(null==q?void 0:q.globalId)||e;console.log("[PMP] Using parentGuid for junction inserts:",K);const Q=String(null!==(w=le.guidField)&&void 0!==w?w:""),V=String(null!==(y=le.treatmentApplicationGUIDField)&&void 0!==y?y:""),X=String(null!==(j=le.treatmentAreaGUIDField)&&void 0!==j?j:"");yield Promise.all(l.map((e,t)=>a(this,void 0,void 0,function*(){const i={[V]:K,[X]:e};return Q&&"globalid"!==Q.toLowerCase()&&(i[Q]=v()),m(M,i,`Junction Record [${t+1}/${l.length}]`)}))),ne({type:"success",text:`Recorded application across ${l.length} treatment area(s).`}),A(""),C(""),I(""),P(""),T(""),z(""),L(""),_(""),E(""),W(""),null==d||d()}catch(e){console.error("[PMP] Failed to write application record:",e),ne({type:"error",text:(null==e?void 0:e.message)||"Could not save application."})}finally{ie(!1)}}else ne({type:"error",text:"Select at least one treatment area and fill in all required fields before submitting."})}),children:[(0,e.jsxs)("div",{css:y.fieldGroup,children:[(0,e.jsx)("label",{css:y.fieldLabel,children:"Application Date & Time"}),(0,e.jsx)("input",{type:"datetime-local",value:D,onChange:e=>j(e.target.value),css:y.datetimeInput})]}),Ae("Chemical",de,R,A,M,C),Ae("Licensed Applicator",ce,F,I,$,P),Ae("Application Method",ue,N,T,B,z),(0,e.jsxs)("div",{css:y.fieldGroup,children:[(0,e.jsx)("label",{css:y.fieldLabel,children:"Application Rate"}),(0,e.jsx)(i.TextInput,{type:"text",inputMode:"decimal",value:O,onChange:e=>E(e.target.value),placeholder:"e.g. 2.5",css:y.fullWidth})]}),Ae("Application Unit",pe,U,L,G,_),(0,e.jsxs)("div",{css:y.weatherBox,children:[(0,e.jsxs)("div",{css:y.weatherHeader,children:[(0,e.jsxs)("strong",{children:["Weather ",Z?`(${Z})`:""]}),(0,e.jsx)(i.Button,{size:"sm",onClick:Re,disabled:V,children:V?"Loading...":"Refresh Weather"})]}),(0,e.jsxs)("div",{css:y.weatherGrid,children:[(0,e.jsxs)("div",{css:y.weatherCell,children:[(0,e.jsx)("label",{css:y.weatherLabel,children:"Temp"}),(0,e.jsx)(i.TextInput,{type:"text",inputMode:"decimal",value:H,onChange:e=>J(e.target.value),css:y.fullWidth})]}),(0,e.jsxs)("div",{css:y.weatherCell,children:[(0,e.jsx)("label",{css:y.weatherLabel,children:"Wind Speed"}),(0,e.jsx)(i.TextInput,{type:"text",inputMode:"decimal",value:Y,onChange:e=>q(e.target.value),css:y.fullWidth})]}),(0,e.jsxs)("div",{css:y.weatherCell,children:[(0,e.jsx)("label",{css:y.weatherLabel,children:"Wind Dir"}),(0,e.jsx)(i.TextInput,{value:K,onChange:e=>Q(e.target.value),css:y.fullWidth})]})]})]}),(0,e.jsxs)("div",{css:y.fieldGroup,children:[(0,e.jsx)("label",{css:y.fieldLabel,children:"Comment (Optional)"}),(0,e.jsx)(i.TextArea,{value:k,onChange:e=>W(e.target.value),css:y.commentArea})]}),(0,e.jsx)(i.Button,{type:"primary",htmlType:"submit",disabled:te||!je,css:y.fullWidth,children:te?"Saving...":"Submit Application"})]})]})}function S(i){var a;const{id:n,config:o,useDataSources:l}=i,r=t.React.useMemo(()=>({root:t.css`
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
    `}),[]),[s,d]=t.React.useState([]),[c,u]=t.React.useState(0),p=null==l?void 0:l[0],m=null==l?void 0:l[1],g=null==l?void 0:l[2],x=null==l?void 0:l[3],h=null==p?void 0:p.dataSourceId,v=null==x?void 0:x.dataSourceId,S=(null===(a=null==o?void 0:o.treatmentAreas)||void 0===a?void 0:a.guidField)||"GlobalID",b=t.React.useCallback(()=>{var e;if(!h)return void d([]);const i=t.DataSourceManager.getInstance().getDataSource(h);if(!i)return void d([]);const a=(null!==(e=i.getSelectedRecords())&&void 0!==e?e:[]).map(e=>{var t,i;return String(null!==(i=null===(t=e.getData())||void 0===t?void 0:t[S])&&void 0!==i?i:"")}).filter(Boolean);d(a)},[h,S]),w=t.React.useCallback(()=>{if(d([]),!h)return;const e=t.DataSourceManager.getInstance().getDataSource(h);e&&("function"==typeof e.clearSelection&&e.clearSelection(),"function"==typeof e.selectRecordsByIds&&e.selectRecordsByIds([],[]))},[h]);return(0,e.jsxs)("div",{css:r.root,children:[null==l?void 0:l.map(i=>(0,e.jsx)(t.DataSourceComponent,{useDataSource:i,widgetId:n,onDataSourceCreated:e=>{e.id===h&&b(),e.id===v&&u(e=>e+1)},onSelectionChange:()=>{i.dataSourceId===h&&b()}},i.dataSourceId)),(0,e.jsx)(f,{config:o,selectedAreaGuids:s,onClearSelection:w,appUseDs:m,appAreasUseDs:g,wxUseDs:x,weatherRefreshKey:c,styles:r})]})}function b(e){o.p=e}})(),l})())}}});