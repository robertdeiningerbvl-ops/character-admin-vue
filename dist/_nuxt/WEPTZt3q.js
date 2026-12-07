import{_ as Ue,d as Fe,c as We}from"./DzjHJH0C.js";import{p as Ye}from"./BwvVeVQi.js";import{q as qe,r as we,b as Je,f as Qe,F as v,G as _,u as A,ae as P,$ as b,ab as ve,al as re,am as V,a0 as L,a3 as ne,af as Ze,ag as Ke,aa as _e,l as be,n as Xe,ah as ke}from"./BnNqdHKS.js";import{_ as et}from"./DlAUqK2U.js";function le(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var D=le();function Ce(e){D=e}var I={exec:()=>null};function g(e,t=""){let r=typeof e=="string"?e:e.source,s={replace:(n,a)=>{let i=typeof a=="string"?a:a.source;return i=i.replace(y.caret,"$1"),r=r.replace(n,i),s},getRegex:()=>new RegExp(r,t)};return s}var tt=(()=>{try{return!!new RegExp("(?<=1)(?<!1)")}catch{return!1}})(),y={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}#`),htmlBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}<(?:[a-z].*>|!--)`,"i"),blockquoteBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}>`)},rt=/^(?:[ \t]*(?:\n|$))+/,nt=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,st=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,G=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,it=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,ce=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,De=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,Me=g(De).replace(/bull/g,ce).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),at=g(De).replace(/bull/g,ce).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),ue=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,ot=/^[^\n]+/,de=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,lt=g(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",de).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),ct=g(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,ce).getRegex(),X="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",pe=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,ut=g("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",pe).replace("tag",X).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Le=g(ue).replace("hr",G).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",X).getRegex(),dt=g(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Le).getRegex(),fe={blockquote:dt,code:nt,def:lt,fences:st,heading:it,hr:G,html:ut,lheading:Me,list:ct,newline:rt,paragraph:Le,table:I,text:ot},ye=g("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",G).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",X).getRegex(),pt={...fe,lheading:at,table:ye,paragraph:g(ue).replace("hr",G).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",ye).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",X).getRegex()},ft={...fe,html:g(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",pe).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:I,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:g(ue).replace("hr",G).replace("heading",` *#{1,6} *[^
]`).replace("lheading",Me).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},ht=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,gt=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Ne=/^( {2,}|\\)\n(?!\s*$)/,mt=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,N=/[\p{P}\p{S}]/u,ee=/[\s\p{P}\p{S}]/u,he=/[^\s\p{P}\p{S}]/u,wt=g(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,ee).getRegex(),je=/(?!~)[\p{P}\p{S}]/u,vt=/(?!~)[\s\p{P}\p{S}]/u,_t=/(?:[^\s\p{P}\p{S}]|~)/u,bt=g(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",tt?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),$e=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,kt=g($e,"u").replace(/punct/g,N).getRegex(),yt=g($e,"u").replace(/punct/g,je).getRegex(),Ve="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",xt=g(Ve,"gu").replace(/notPunctSpace/g,he).replace(/punctSpace/g,ee).replace(/punct/g,N).getRegex(),Et=g(Ve,"gu").replace(/notPunctSpace/g,_t).replace(/punctSpace/g,vt).replace(/punct/g,je).getRegex(),St=g("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,he).replace(/punctSpace/g,ee).replace(/punct/g,N).getRegex(),At=g(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,N).getRegex(),Pt="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Tt=g(Pt,"gu").replace(/notPunctSpace/g,he).replace(/punctSpace/g,ee).replace(/punct/g,N).getRegex(),It=g(/\\(punct)/,"gu").replace(/punct/g,N).getRegex(),Rt=g(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Ot=g(pe).replace("(?:-->|$)","-->").getRegex(),Ct=g("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Ot).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),J=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,Dt=g(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace("label",J).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),He=g(/^!?\[(label)\]\[(ref)\]/).replace("label",J).replace("ref",de).getRegex(),ze=g(/^!?\[(ref)\](?:\[\])?/).replace("ref",de).getRegex(),Mt=g("reflink|nolink(?!\\()","g").replace("reflink",He).replace("nolink",ze).getRegex(),xe=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,ge={_backpedal:I,anyPunctuation:It,autolink:Rt,blockSkip:bt,br:Ne,code:gt,del:I,delLDelim:I,delRDelim:I,emStrongLDelim:kt,emStrongRDelimAst:xt,emStrongRDelimUnd:St,escape:ht,link:Dt,nolink:ze,punctuation:wt,reflink:He,reflinkSearch:Mt,tag:Ct,text:mt,url:I},Lt={...ge,link:g(/^!?\[(label)\]\((.*?)\)/).replace("label",J).getRegex(),reflink:g(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",J).getRegex()},se={...ge,emStrongRDelimAst:Et,emStrongLDelim:yt,delLDelim:At,delRDelim:Tt,url:g(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol",xe).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:g(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol",xe).getRegex()},Nt={...se,br:g(Ne).replace("{2,}","*").getRegex(),text:g(se.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},F={normal:fe,gfm:pt,pedantic:ft},H={normal:ge,gfm:se,breaks:Nt,pedantic:Lt},jt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Ee=e=>jt[e];function S(e,t){if(t){if(y.escapeTest.test(e))return e.replace(y.escapeReplace,Ee)}else if(y.escapeTestNoEncode.test(e))return e.replace(y.escapeReplaceNoEncode,Ee);return e}function Se(e){try{e=encodeURI(e).replace(y.percentDecode,"%")}catch{return null}return e}function Ae(e,t){let r=e.replace(y.findPipe,(a,i,l)=>{let o=!1,u=i;for(;--u>=0&&l[u]==="\\";)o=!o;return o?"|":" |"}),s=r.split(y.splitPipe),n=0;if(s[0].trim()||s.shift(),s.length>0&&!s.at(-1)?.trim()&&s.pop(),t)if(s.length>t)s.splice(t);else for(;s.length<t;)s.push("");for(;n<s.length;n++)s[n]=s[n].trim().replace(y.slashPipe,"|");return s}function z(e,t,r){let s=e.length;if(s===0)return"";let n=0;for(;n<s&&e.charAt(s-n-1)===t;)n++;return e.slice(0,s-n)}function $t(e,t){if(e.indexOf(t[1])===-1)return-1;let r=0;for(let s=0;s<e.length;s++)if(e[s]==="\\")s++;else if(e[s]===t[0])r++;else if(e[s]===t[1]&&(r--,r<0))return s;return r>0?-2:-1}function Vt(e,t=0){let r=t,s="";for(let n of e)if(n==="	"){let a=4-r%4;s+=" ".repeat(a),r+=a}else s+=n,r++;return s}function Pe(e,t,r,s,n){let a=t.href,i=t.title||null,l=e[1].replace(n.other.outputLinkReplace,"$1");s.state.inLink=!0;let o={type:e[0].charAt(0)==="!"?"image":"link",raw:r,href:a,title:i,text:l,tokens:s.inlineTokens(l)};return s.state.inLink=!1,o}function Ht(e,t,r){let s=e.match(r.other.indentCodeCompensation);if(s===null)return t;let n=s[1];return t.split(`
`).map(a=>{let i=a.match(r.other.beginningSpace);if(i===null)return a;let[l]=i;return l.length>=n.length?a.slice(n.length):a}).join(`
`)}var Q=class{options;rules;lexer;constructor(e){this.options=e||D}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:"space",raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let r=t[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:t[0],codeBlockStyle:"indented",text:this.options.pedantic?r:z(r,`
`)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let r=t[0],s=Ht(r,t[3]||"",this.rules);return{type:"code",raw:r,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):t[2],text:s}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let r=t[2].trim();if(this.rules.other.endingHash.test(r)){let s=z(r,"#");(this.options.pedantic||!s||this.rules.other.endingSpaceChar.test(s))&&(r=s.trim())}return{type:"heading",raw:t[0],depth:t[1].length,text:r,tokens:this.lexer.inline(r)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:"hr",raw:z(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let r=z(t[0],`
`).split(`
`),s="",n="",a=[];for(;r.length>0;){let i=!1,l=[],o;for(o=0;o<r.length;o++)if(this.rules.other.blockquoteStart.test(r[o]))l.push(r[o]),i=!0;else if(!i)l.push(r[o]);else break;r=r.slice(o);let u=l.join(`
`),c=u.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");s=s?`${s}
${u}`:u,n=n?`${n}
${c}`:c;let d=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,a,!0),this.lexer.state.top=d,r.length===0)break;let p=a.at(-1);if(p?.type==="code")break;if(p?.type==="blockquote"){let h=p,f=h.raw+`
`+r.join(`
`),w=this.blockquote(f);a[a.length-1]=w,s=s.substring(0,s.length-h.raw.length)+w.raw,n=n.substring(0,n.length-h.text.length)+w.text;break}else if(p?.type==="list"){let h=p,f=h.raw+`
`+r.join(`
`),w=this.list(f);a[a.length-1]=w,s=s.substring(0,s.length-p.raw.length)+w.raw,n=n.substring(0,n.length-h.raw.length)+w.raw,r=f.substring(a.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:s,tokens:a,text:n}}}list(e){let t=this.rules.block.list.exec(e);if(t){let r=t[1].trim(),s=r.length>1,n={type:"list",raw:"",ordered:s,start:s?+r.slice(0,-1):"",loose:!1,items:[]};r=s?`\\d{1,9}\\${r.slice(-1)}`:`\\${r}`,this.options.pedantic&&(r=s?r:"[*+-]");let a=this.rules.other.listItemRegex(r),i=!1;for(;e;){let o=!1,u="",c="";if(!(t=a.exec(e))||this.rules.block.hr.test(e))break;u=t[0],e=e.substring(u.length);let d=Vt(t[2].split(`
`,1)[0],t[1].length),p=e.split(`
`,1)[0],h=!d.trim(),f=0;if(this.options.pedantic?(f=2,c=d.trimStart()):h?f=t[1].length+1:(f=d.search(this.rules.other.nonSpaceChar),f=f>4?1:f,c=d.slice(f),f+=t[1].length),h&&this.rules.other.blankLine.test(p)&&(u+=p+`
`,e=e.substring(p.length+1),o=!0),!o){let w=this.rules.other.nextBulletRegex(f),M=this.rules.other.hrRegex(f),T=this.rules.other.fencesBeginRegex(f),k=this.rules.other.headingBeginRegex(f),j=this.rules.other.htmlBeginRegex(f),U=this.rules.other.blockquoteBeginRegex(f);for(;e;){let te=e.split(`
`,1)[0],$;if(p=te,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,"  "),$=p):$=p.replace(this.rules.other.tabCharGlobal,"    "),T.test(p)||k.test(p)||j.test(p)||U.test(p)||w.test(p)||M.test(p))break;if($.search(this.rules.other.nonSpaceChar)>=f||!p.trim())c+=`
`+$.slice(f);else{if(h||d.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||T.test(d)||k.test(d)||M.test(d))break;c+=`
`+p}h=!p.trim(),u+=te+`
`,e=e.substring(te.length+1),d=$.slice(f)}}n.loose||(i?n.loose=!0:this.rules.other.doubleBlankLine.test(u)&&(i=!0)),n.items.push({type:"list_item",raw:u,task:!!this.options.gfm&&this.rules.other.listIsTask.test(c),loose:!1,text:c,tokens:[]}),n.raw+=u}let l=n.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;n.raw=n.raw.trimEnd();for(let o of n.items){if(this.lexer.state.top=!1,o.tokens=this.lexer.blockTokens(o.text,[]),o.task){if(o.text=o.text.replace(this.rules.other.listReplaceTask,""),o.tokens[0]?.type==="text"||o.tokens[0]?.type==="paragraph"){o.tokens[0].raw=o.tokens[0].raw.replace(this.rules.other.listReplaceTask,""),o.tokens[0].text=o.tokens[0].text.replace(this.rules.other.listReplaceTask,"");for(let c=this.lexer.inlineQueue.length-1;c>=0;c--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[c].src)){this.lexer.inlineQueue[c].src=this.lexer.inlineQueue[c].src.replace(this.rules.other.listReplaceTask,"");break}}let u=this.rules.other.listTaskCheckbox.exec(o.raw);if(u){let c={type:"checkbox",raw:u[0]+" ",checked:u[0]!=="[ ]"};o.checked=c.checked,n.loose?o.tokens[0]&&["paragraph","text"].includes(o.tokens[0].type)&&"tokens"in o.tokens[0]&&o.tokens[0].tokens?(o.tokens[0].raw=c.raw+o.tokens[0].raw,o.tokens[0].text=c.raw+o.tokens[0].text,o.tokens[0].tokens.unshift(c)):o.tokens.unshift({type:"paragraph",raw:c.raw,text:c.raw,tokens:[c]}):o.tokens.unshift(c)}}if(!n.loose){let u=o.tokens.filter(d=>d.type==="space"),c=u.length>0&&u.some(d=>this.rules.other.anyLine.test(d.raw));n.loose=c}}if(n.loose)for(let o of n.items){o.loose=!0;for(let u of o.tokens)u.type==="text"&&(u.type="paragraph")}return n}}html(e){let t=this.rules.block.html.exec(e);if(t)return{type:"html",block:!0,raw:t[0],pre:t[1]==="pre"||t[1]==="script"||t[1]==="style",text:t[0]}}def(e){let t=this.rules.block.def.exec(e);if(t){let r=t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),s=t[2]?t[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",n=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):t[3];return{type:"def",tag:r,raw:t[0],href:s,title:n}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let r=Ae(t[1]),s=t[2].replace(this.rules.other.tableAlignChars,"").split("|"),n=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],a={type:"table",raw:t[0],header:[],align:[],rows:[]};if(r.length===s.length){for(let i of s)this.rules.other.tableAlignRight.test(i)?a.align.push("right"):this.rules.other.tableAlignCenter.test(i)?a.align.push("center"):this.rules.other.tableAlignLeft.test(i)?a.align.push("left"):a.align.push(null);for(let i=0;i<r.length;i++)a.header.push({text:r[i],tokens:this.lexer.inline(r[i]),header:!0,align:a.align[i]});for(let i of n)a.rows.push(Ae(i,a.header.length).map((l,o)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:a.align[o]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let r=t[1].trim();return{type:"heading",raw:t[0],depth:t[2].charAt(0)==="="?1:2,text:r,tokens:this.lexer.inline(r)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let r=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:"paragraph",raw:t[0],text:r,tokens:this.lexer.inline(r)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:"text",raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:"escape",raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){let t=this.rules.inline.link.exec(e);if(t){let r=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let a=z(r.slice(0,-1),"\\");if((r.length-a.length)%2===0)return}else{let a=$t(t[2],"()");if(a===-2)return;if(a>-1){let i=(t[0].indexOf("!")===0?5:4)+t[1].length+a;t[2]=t[2].substring(0,a),t[0]=t[0].substring(0,i).trim(),t[3]=""}}let s=t[2],n="";if(this.options.pedantic){let a=this.rules.other.pedanticHrefTitle.exec(s);a&&(s=a[1],n=a[3])}else n=t[3]?t[3].slice(1,-1):"";return s=s.trim(),this.rules.other.startAngleBracket.test(s)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?s=s.slice(1):s=s.slice(1,-1)),Pe(t,{href:s&&s.replace(this.rules.inline.anyPunctuation,"$1"),title:n&&n.replace(this.rules.inline.anyPunctuation,"$1")},t[0],this.lexer,this.rules)}}reflink(e,t){let r;if((r=this.rules.inline.reflink.exec(e))||(r=this.rules.inline.nolink.exec(e))){let s=(r[2]||r[1]).replace(this.rules.other.multipleSpaceGlobal," "),n=t[s.toLowerCase()];if(!n){let a=r[0].charAt(0);return{type:"text",raw:a,text:a}}return Pe(r,n,r[0],this.lexer,this.rules)}}emStrong(e,t,r=""){let s=this.rules.inline.emStrongLDelim.exec(e);if(!(!s||!s[1]&&!s[2]&&!s[3]&&!s[4]||s[4]&&r.match(this.rules.other.unicodeAlphaNumeric))&&(!(s[1]||s[3])||!r||this.rules.inline.punctuation.exec(r))){let n=[...s[0]].length-1,a,i,l=n,o=0,u=s[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(u.lastIndex=0,t=t.slice(-1*e.length+n);(s=u.exec(t))!==null;){if(a=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!a)continue;if(i=[...a].length,s[3]||s[4]){l+=i;continue}else if((s[5]||s[6])&&n%3&&!((n+i)%3)){o+=i;continue}if(l-=i,l>0)continue;i=Math.min(i,i+l+o);let c=[...s[0]][0].length,d=e.slice(0,n+s.index+c+i);if(Math.min(n,i)%2){let h=d.slice(1,-1);return{type:"em",raw:d,text:h,tokens:this.lexer.inlineTokens(h)}}let p=d.slice(2,-2);return{type:"strong",raw:d,text:p,tokens:this.lexer.inlineTokens(p)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let r=t[2].replace(this.rules.other.newLineCharGlobal," "),s=this.rules.other.nonSpaceChar.test(r),n=this.rules.other.startingSpaceChar.test(r)&&this.rules.other.endingSpaceChar.test(r);return s&&n&&(r=r.substring(1,r.length-1)),{type:"codespan",raw:t[0],text:r}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:"br",raw:t[0]}}del(e,t,r=""){let s=this.rules.inline.delLDelim.exec(e);if(s&&(!s[1]||!r||this.rules.inline.punctuation.exec(r))){let n=[...s[0]].length-1,a,i,l=n,o=this.rules.inline.delRDelim;for(o.lastIndex=0,t=t.slice(-1*e.length+n);(s=o.exec(t))!==null;){if(a=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!a||(i=[...a].length,i!==n))continue;if(s[3]||s[4]){l+=i;continue}if(l-=i,l>0)continue;i=Math.min(i,i+l);let u=[...s[0]][0].length,c=e.slice(0,n+s.index+u+i),d=c.slice(n,-n);return{type:"del",raw:c,text:d,tokens:this.lexer.inlineTokens(d)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let r,s;return t[2]==="@"?(r=t[1],s="mailto:"+r):(r=t[1],s=r),{type:"link",raw:t[0],text:r,href:s,tokens:[{type:"text",raw:r,text:r}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let r,s;if(t[2]==="@")r=t[0],s="mailto:"+r;else{let n;do n=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??"";while(n!==t[0]);r=t[0],t[1]==="www."?s="http://"+t[0]:s=t[0]}return{type:"link",raw:t[0],text:r,href:s,tokens:[{type:"text",raw:r,text:r}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let r=this.lexer.state.inRawBlock;return{type:"text",raw:t[0],text:t[0],escaped:r}}}},x=class ie{tokens;options;state;inlineQueue;tokenizer;constructor(t){this.tokens=[],this.tokens.links=Object.create(null),this.options=t||D,this.options.tokenizer=this.options.tokenizer||new Q,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let r={other:y,block:F.normal,inline:H.normal};this.options.pedantic?(r.block=F.pedantic,r.inline=H.pedantic):this.options.gfm&&(r.block=F.gfm,this.options.breaks?r.inline=H.breaks:r.inline=H.gfm),this.tokenizer.rules=r}static get rules(){return{block:F,inline:H}}static lex(t,r){return new ie(r).lex(t)}static lexInline(t,r){return new ie(r).inlineTokens(t)}lex(t){t=t.replace(y.carriageReturn,`
`),this.blockTokens(t,this.tokens);for(let r=0;r<this.inlineQueue.length;r++){let s=this.inlineQueue[r];this.inlineTokens(s.src,s.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(t,r=[],s=!1){for(this.tokenizer.lexer=this,this.options.pedantic&&(t=t.replace(y.tabCharGlobal,"    ").replace(y.spaceLine,""));t;){let n;if(this.options.extensions?.block?.some(i=>(n=i.call({lexer:this},t,r))?(t=t.substring(n.raw.length),r.push(n),!0):!1))continue;if(n=this.tokenizer.space(t)){t=t.substring(n.raw.length);let i=r.at(-1);n.raw.length===1&&i!==void 0?i.raw+=`
`:r.push(n);continue}if(n=this.tokenizer.code(t)){t=t.substring(n.raw.length);let i=r.at(-1);i?.type==="paragraph"||i?.type==="text"?(i.raw+=(i.raw.endsWith(`
`)?"":`
`)+n.raw,i.text+=`
`+n.text,this.inlineQueue.at(-1).src=i.text):r.push(n);continue}if(n=this.tokenizer.fences(t)){t=t.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.heading(t)){t=t.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.hr(t)){t=t.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.blockquote(t)){t=t.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.list(t)){t=t.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.html(t)){t=t.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.def(t)){t=t.substring(n.raw.length);let i=r.at(-1);i?.type==="paragraph"||i?.type==="text"?(i.raw+=(i.raw.endsWith(`
`)?"":`
`)+n.raw,i.text+=`
`+n.raw,this.inlineQueue.at(-1).src=i.text):this.tokens.links[n.tag]||(this.tokens.links[n.tag]={href:n.href,title:n.title},r.push(n));continue}if(n=this.tokenizer.table(t)){t=t.substring(n.raw.length),r.push(n);continue}if(n=this.tokenizer.lheading(t)){t=t.substring(n.raw.length),r.push(n);continue}let a=t;if(this.options.extensions?.startBlock){let i=1/0,l=t.slice(1),o;this.options.extensions.startBlock.forEach(u=>{o=u.call({lexer:this},l),typeof o=="number"&&o>=0&&(i=Math.min(i,o))}),i<1/0&&i>=0&&(a=t.substring(0,i+1))}if(this.state.top&&(n=this.tokenizer.paragraph(a))){let i=r.at(-1);s&&i?.type==="paragraph"?(i.raw+=(i.raw.endsWith(`
`)?"":`
`)+n.raw,i.text+=`
`+n.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text):r.push(n),s=a.length!==t.length,t=t.substring(n.raw.length);continue}if(n=this.tokenizer.text(t)){t=t.substring(n.raw.length);let i=r.at(-1);i?.type==="text"?(i.raw+=(i.raw.endsWith(`
`)?"":`
`)+n.raw,i.text+=`
`+n.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text):r.push(n);continue}if(t){let i="Infinite loop on byte: "+t.charCodeAt(0);if(this.options.silent){console.error(i);break}else throw new Error(i)}}return this.state.top=!0,r}inline(t,r=[]){return this.inlineQueue.push({src:t,tokens:r}),r}inlineTokens(t,r=[]){this.tokenizer.lexer=this;let s=t,n=null;if(this.tokens.links){let o=Object.keys(this.tokens.links);if(o.length>0)for(;(n=this.tokenizer.rules.inline.reflinkSearch.exec(s))!==null;)o.includes(n[0].slice(n[0].lastIndexOf("[")+1,-1))&&(s=s.slice(0,n.index)+"["+"a".repeat(n[0].length-2)+"]"+s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(n=this.tokenizer.rules.inline.anyPunctuation.exec(s))!==null;)s=s.slice(0,n.index)+"++"+s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);let a;for(;(n=this.tokenizer.rules.inline.blockSkip.exec(s))!==null;)a=n[2]?n[2].length:0,s=s.slice(0,n.index+a)+"["+"a".repeat(n[0].length-a-2)+"]"+s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);s=this.options.hooks?.emStrongMask?.call({lexer:this},s)??s;let i=!1,l="";for(;t;){i||(l=""),i=!1;let o;if(this.options.extensions?.inline?.some(c=>(o=c.call({lexer:this},t,r))?(t=t.substring(o.raw.length),r.push(o),!0):!1))continue;if(o=this.tokenizer.escape(t)){t=t.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.tag(t)){t=t.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.link(t)){t=t.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.reflink(t,this.tokens.links)){t=t.substring(o.raw.length);let c=r.at(-1);o.type==="text"&&c?.type==="text"?(c.raw+=o.raw,c.text+=o.text):r.push(o);continue}if(o=this.tokenizer.emStrong(t,s,l)){t=t.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.codespan(t)){t=t.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.br(t)){t=t.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.del(t,s,l)){t=t.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.autolink(t)){t=t.substring(o.raw.length),r.push(o);continue}if(!this.state.inLink&&(o=this.tokenizer.url(t))){t=t.substring(o.raw.length),r.push(o);continue}let u=t;if(this.options.extensions?.startInline){let c=1/0,d=t.slice(1),p;this.options.extensions.startInline.forEach(h=>{p=h.call({lexer:this},d),typeof p=="number"&&p>=0&&(c=Math.min(c,p))}),c<1/0&&c>=0&&(u=t.substring(0,c+1))}if(o=this.tokenizer.inlineText(u)){t=t.substring(o.raw.length),o.raw.slice(-1)!=="_"&&(l=o.raw.slice(-1)),i=!0;let c=r.at(-1);c?.type==="text"?(c.raw+=o.raw,c.text+=o.text):r.push(o);continue}if(t){let c="Infinite loop on byte: "+t.charCodeAt(0);if(this.options.silent){console.error(c);break}else throw new Error(c)}}return r}},Z=class{options;parser;constructor(e){this.options=e||D}space(e){return""}code({text:e,lang:t,escaped:r}){let s=(t||"").match(y.notSpaceStart)?.[0],n=e.replace(y.endingNewline,"")+`
`;return s?'<pre><code class="language-'+S(s)+'">'+(r?n:S(n,!0))+`</code></pre>
`:"<pre><code>"+(r?n:S(n,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return""}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,r=e.start,s="";for(let i=0;i<e.items.length;i++){let l=e.items[i];s+=this.listitem(l)}let n=t?"ol":"ul",a=t&&r!==1?' start="'+r+'"':"";return"<"+n+a+`>
`+s+"</"+n+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return"<input "+(e?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t="",r="";for(let n=0;n<e.header.length;n++)r+=this.tablecell(e.header[n]);t+=this.tablerow({text:r});let s="";for(let n=0;n<e.rows.length;n++){let a=e.rows[n];r="";for(let i=0;i<a.length;i++)r+=this.tablecell(a[i]);s+=this.tablerow({text:r})}return s&&(s=`<tbody>${s}</tbody>`),`<table>
<thead>
`+t+`</thead>
`+s+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),r=e.header?"th":"td";return(e.align?`<${r} align="${e.align}">`:`<${r}>`)+t+`</${r}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${S(e,!0)}</code>`}br(e){return"<br>"}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,tokens:r}){let s=this.parser.parseInline(r),n=Se(e);if(n===null)return s;e=n;let a='<a href="'+e+'"';return t&&(a+=' title="'+S(t)+'"'),a+=">"+s+"</a>",a}image({href:e,title:t,text:r,tokens:s}){s&&(r=this.parser.parseInline(s,this.parser.textRenderer));let n=Se(e);if(n===null)return S(r);e=n;let a=`<img src="${e}" alt="${S(r)}"`;return t&&(a+=` title="${S(t)}"`),a+=">",a}text(e){return"tokens"in e&&e.tokens?this.parser.parseInline(e.tokens):"escaped"in e&&e.escaped?e.text:S(e.text)}},me=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return""+e}image({text:e}){return""+e}br(){return""}checkbox({raw:e}){return e}},E=class ae{options;renderer;textRenderer;constructor(t){this.options=t||D,this.options.renderer=this.options.renderer||new Z,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new me}static parse(t,r){return new ae(r).parse(t)}static parseInline(t,r){return new ae(r).parseInline(t)}parse(t){this.renderer.parser=this;let r="";for(let s=0;s<t.length;s++){let n=t[s];if(this.options.extensions?.renderers?.[n.type]){let i=n,l=this.options.extensions.renderers[i.type].call({parser:this},i);if(l!==!1||!["space","hr","heading","code","table","blockquote","list","html","def","paragraph","text"].includes(i.type)){r+=l||"";continue}}let a=n;switch(a.type){case"space":{r+=this.renderer.space(a);break}case"hr":{r+=this.renderer.hr(a);break}case"heading":{r+=this.renderer.heading(a);break}case"code":{r+=this.renderer.code(a);break}case"table":{r+=this.renderer.table(a);break}case"blockquote":{r+=this.renderer.blockquote(a);break}case"list":{r+=this.renderer.list(a);break}case"checkbox":{r+=this.renderer.checkbox(a);break}case"html":{r+=this.renderer.html(a);break}case"def":{r+=this.renderer.def(a);break}case"paragraph":{r+=this.renderer.paragraph(a);break}case"text":{r+=this.renderer.text(a);break}default:{let i='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(i),"";throw new Error(i)}}}return r}parseInline(t,r=this.renderer){this.renderer.parser=this;let s="";for(let n=0;n<t.length;n++){let a=t[n];if(this.options.extensions?.renderers?.[a.type]){let l=this.options.extensions.renderers[a.type].call({parser:this},a);if(l!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(a.type)){s+=l||"";continue}}let i=a;switch(i.type){case"escape":{s+=r.text(i);break}case"html":{s+=r.html(i);break}case"link":{s+=r.link(i);break}case"image":{s+=r.image(i);break}case"checkbox":{s+=r.checkbox(i);break}case"strong":{s+=r.strong(i);break}case"em":{s+=r.em(i);break}case"codespan":{s+=r.codespan(i);break}case"br":{s+=r.br(i);break}case"del":{s+=r.del(i);break}case"text":{s+=r.text(i);break}default:{let l='Token with "'+i.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return s}},B=class{options;block;constructor(e){this.options=e||D}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?x.lex:x.lexInline}provideParser(e=this.block){return e?E.parse:E.parseInline}},zt=class{defaults=le();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=E;Renderer=Z;TextRenderer=me;Lexer=x;Tokenizer=Q;Hooks=B;constructor(...e){this.use(...e)}walkTokens(e,t){let r=[];for(let s of e)switch(r=r.concat(t.call(this,s)),s.type){case"table":{let n=s;for(let a of n.header)r=r.concat(this.walkTokens(a.tokens,t));for(let a of n.rows)for(let i of a)r=r.concat(this.walkTokens(i.tokens,t));break}case"list":{let n=s;r=r.concat(this.walkTokens(n.items,t));break}default:{let n=s;this.defaults.extensions?.childTokens?.[n.type]?this.defaults.extensions.childTokens[n.type].forEach(a=>{let i=n[a].flat(1/0);r=r.concat(this.walkTokens(i,t))}):n.tokens&&(r=r.concat(this.walkTokens(n.tokens,t)))}}return r}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(r=>{let s={...r};if(s.async=this.defaults.async||s.async||!1,r.extensions&&(r.extensions.forEach(n=>{if(!n.name)throw new Error("extension name required");if("renderer"in n){let a=t.renderers[n.name];a?t.renderers[n.name]=function(...i){let l=n.renderer.apply(this,i);return l===!1&&(l=a.apply(this,i)),l}:t.renderers[n.name]=n.renderer}if("tokenizer"in n){if(!n.level||n.level!=="block"&&n.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let a=t[n.level];a?a.unshift(n.tokenizer):t[n.level]=[n.tokenizer],n.start&&(n.level==="block"?t.startBlock?t.startBlock.push(n.start):t.startBlock=[n.start]:n.level==="inline"&&(t.startInline?t.startInline.push(n.start):t.startInline=[n.start]))}"childTokens"in n&&n.childTokens&&(t.childTokens[n.name]=n.childTokens)}),s.extensions=t),r.renderer){let n=this.defaults.renderer||new Z(this.defaults);for(let a in r.renderer){if(!(a in n))throw new Error(`renderer '${a}' does not exist`);if(["options","parser"].includes(a))continue;let i=a,l=r.renderer[i],o=n[i];n[i]=(...u)=>{let c=l.apply(n,u);return c===!1&&(c=o.apply(n,u)),c||""}}s.renderer=n}if(r.tokenizer){let n=this.defaults.tokenizer||new Q(this.defaults);for(let a in r.tokenizer){if(!(a in n))throw new Error(`tokenizer '${a}' does not exist`);if(["options","rules","lexer"].includes(a))continue;let i=a,l=r.tokenizer[i],o=n[i];n[i]=(...u)=>{let c=l.apply(n,u);return c===!1&&(c=o.apply(n,u)),c}}s.tokenizer=n}if(r.hooks){let n=this.defaults.hooks||new B;for(let a in r.hooks){if(!(a in n))throw new Error(`hook '${a}' does not exist`);if(["options","block"].includes(a))continue;let i=a,l=r.hooks[i],o=n[i];B.passThroughHooks.has(a)?n[i]=u=>{if(this.defaults.async&&B.passThroughHooksRespectAsync.has(a))return(async()=>{let d=await l.call(n,u);return o.call(n,d)})();let c=l.call(n,u);return o.call(n,c)}:n[i]=(...u)=>{if(this.defaults.async)return(async()=>{let d=await l.apply(n,u);return d===!1&&(d=await o.apply(n,u)),d})();let c=l.apply(n,u);return c===!1&&(c=o.apply(n,u)),c}}s.hooks=n}if(r.walkTokens){let n=this.defaults.walkTokens,a=r.walkTokens;s.walkTokens=function(i){let l=[];return l.push(a.call(this,i)),n&&(l=l.concat(n.call(this,i))),l}}this.defaults={...this.defaults,...s}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return x.lex(e,t??this.defaults)}parser(e,t){return E.parse(e,t??this.defaults)}parseMarkdown(e){return(t,r)=>{let s={...r},n={...this.defaults,...s},a=this.onError(!!n.silent,!!n.async);if(this.defaults.async===!0&&s.async===!1)return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof t>"u"||t===null)return a(new Error("marked(): input parameter is undefined or null"));if(typeof t!="string")return a(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(t)+", string expected"));if(n.hooks&&(n.hooks.options=n,n.hooks.block=e),n.async)return(async()=>{let i=n.hooks?await n.hooks.preprocess(t):t,l=await(n.hooks?await n.hooks.provideLexer(e):e?x.lex:x.lexInline)(i,n),o=n.hooks?await n.hooks.processAllTokens(l):l;n.walkTokens&&await Promise.all(this.walkTokens(o,n.walkTokens));let u=await(n.hooks?await n.hooks.provideParser(e):e?E.parse:E.parseInline)(o,n);return n.hooks?await n.hooks.postprocess(u):u})().catch(a);try{n.hooks&&(t=n.hooks.preprocess(t));let i=(n.hooks?n.hooks.provideLexer(e):e?x.lex:x.lexInline)(t,n);n.hooks&&(i=n.hooks.processAllTokens(i)),n.walkTokens&&this.walkTokens(i,n.walkTokens);let l=(n.hooks?n.hooks.provideParser(e):e?E.parse:E.parseInline)(i,n);return n.hooks&&(l=n.hooks.postprocess(l)),l}catch(i){return a(i)}}}onError(e,t){return r=>{if(r.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let s="<p>An error occurred:</p><pre>"+S(r.message+"",!0)+"</pre>";return t?Promise.resolve(s):s}if(t)return Promise.reject(r);throw r}}},O=new zt;function m(e,t){return O.parse(e,t)}m.options=m.setOptions=function(e){return O.setOptions(e),m.defaults=O.defaults,Ce(m.defaults),m};m.getDefaults=le;m.defaults=D;m.use=function(...e){return O.use(...e),m.defaults=O.defaults,Ce(m.defaults),m};m.walkTokens=function(e,t){return O.walkTokens(e,t)};m.parseInline=O.parseInline;m.Parser=E;m.parser=E.parse;m.Renderer=Z;m.TextRenderer=me;m.Lexer=x;m.lexer=x.lex;m.Tokenizer=Q;m.Hooks=B;m.parse=m;m.options;m.setOptions;m.use;m.walkTokens;m.parseInline;E.parse;x.lex;m.setOptions({breaks:!0,gfm:!0});function C(e){return!e||typeof e!="string"?!1:["html>","<head>","<body"].some(t=>e.includes(t))}function Bt(e){if(!e)return!1;if(typeof e=="string")return/class="[^"]*TH-render[^"]*"/i.test(e)?!0:C(e);if(e.classList&&e.classList.contains("TH-render"))return!0;if(e.tagName==="PRE"){const t=e.textContent||e.innerText||"";return C(t)}return!1}function Gt(e){if(!e)return!1;if(Bt(e)||/<div[^>]*class="[^"]*TH-render[^"]*"[^>]*>/i.test(e))return!0;const t=e.match(/<pre[^>]*>([\s\S]*?)<\/pre>/gi);if(t)for(const r of t){const s=r.replace(/<\/?pre[^>]*>/gi,"");if(C(s))return!0}return!1}function Ut(e){if(!e)return!1;const t=e.match(/<pre[^>]*>([\s\S]*?)<\/pre>/gi);return t?t.some(r=>{const s=r.replace(/<\/?pre[^>]*>/gi,"");return C(s)}):!1}function Ft(e){if(!e)return[];const t=[],r=/<pre[^>]*>([\s\S]*?)<\/pre>/gi;let s;for(;(s=r.exec(e))!==null;){const n=s[1];C(n)&&t.push({full:s[0],html:n.replace(/<\/?code[^>]*>/gi,"").trim()})}return t}function Wt(e){if(!e)return[];const t=[],r=/<div[^>]*class="[^"]*TH-render[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;let s;for(;(s=r.exec(e))!==null;)t.push({full:s[0],html:s[1].trim()});return t}function Yt(e){return e?/<[a-z][\s\S]*>/i.test(e):!1}function Te(e){return!e||typeof e!="string"?!1:[/^#{1,6}\s+/m,/\*\*[^*]+\*\*/,/\*[^*]+\*/,/^\s*[-*+]\s+/m,/^\s*\d+\.\s+/m,/\[.+\]\(.+\)/,/!\[.*\]\(.+\)/,/^>\s+/m,/`[^`]+`/,/^\|.+\|$/m].some(r=>r.test(e))}function qt(e){return e?/<(script|iframe|audio|video|object|embed|form|input|button)[^>]*>/i.test(e):!1}function Jt(e){if(!e)return null;const t=e.match(/```html\s*\n?([\s\S]*?)```/i);if(t&&t[1]){let r=t[1].trim();const s=r.match(/<\/html>/i);return s&&s.index!==void 0&&(r=r.slice(0,s.index+7)),r}return null}function Qt(e){if(!e)return null;const t=e.match(/(<!DOCTYPE[\s\S]*?<\/html>|<html[\s\S]*?<\/html>)/i);return t&&t[1]?t[1]:null}function Ie(e){if(!e)return"";const t=e.match(/```html\s*\n?/i);if(t)return e.slice(0,t.index).replace(/```\w*\s*/g,"").replace(/<\/?maintext>/gi,"").trim();const r=e.match(/(<!DOCTYPE|<html)/i);return r&&r.index>0?e.slice(0,r.index).replace(/```\w*\s*/g,"").replace(/<\/?maintext>/gi,"").trim():e.replace(/```\w*\s*/g,"").trim()}function Zt(e){return e&&e.replace(/\[\[CHOICE_START\]\][\s\S]*?\[\[CHOICE_END\]\]/g,"").replace(/\[\[CHOICE_START\]\][\s\S]*$/g,"").trim()}function Kt(e){return e&&((e.match(/```/g)||[]).length%2!==0?e.replace(/^```\w*\s*\n?/gm,"").replace(/\n?```\s*$/gm,"").replace(/```\w*\n/g,"").replace(/\n```/g,""):e)}function Xt(e){return e&&e.replace(/<\/?maintext>/gi,"").replace(/<\/?option[^>]*>/gi,"").replace(/<\/?tickbubble[^>]*>/gi,"").replace(/<\/?VariableInsert>/gi,"").replace(/<\/?speak[^>]*>/gi,"").replace(/<\/?think[^>]*>/gi,"").replace(/<\/?narrate[^>]*>/gi,"").replace(/<\/?ooc[^>]*>/gi,"").replace(/\^\^\^([\s\S]*?)\^\^\^/g,"$1").replace(/\[\[\[hidden\]\]\][\s\S]*?\[\[\[\/hidden\]\]\]/gi,"").replace(/\{\{hidden\}\}[\s\S]*?\{\{\/hidden\}\}/gi,"")}function Re(e){if(!e)return{};const t={},n=e.split(`
`).map(l=>{let o=!1,u="",c=-1;for(let d=0;d<l.length;d++){const p=l[d],h=l[d-1];if(!o&&(p==='"'||p==="'"))o=!0,u=p;else if(o&&p===u&&h!=="\\")o=!1;else if(!o&&p==="/"&&l[d+1]==="/"){c=d;break}}return c>=0?l.slice(0,c):l}).join(`
`),a=/_\.set\s*\(\s*(['"`])([^'"`]+)\1\s*,\s*([^,\n;)]+)(?:\s*,\s*([^;\n)]+))?\s*\)/g;let i;for(;(i=a.exec(n))!==null;){const l=i[2].trim();let o=(i[4]||i[3]).trim(),u;try{u=JSON.parse(o)}catch{u=o.replace(/^['"`]|['"`]$/g,"")}const c=l.split(".");let d=t;for(let p=0;p<c.length-1;p++)d[c[p]]||(d[c[p]]={}),d=d[c[p]];d[c[c.length-1]]=u}return Object.keys(t).length>0&&console.log("[parseSetCommands] parsed variables:",JSON.stringify(t)),t}function oe(e,t){for(const r of Object.keys(t))t[r]&&typeof t[r]=="object"&&!Array.isArray(t[r])?(e[r]||(e[r]={}),oe(e[r],t[r])):e[r]=t[r];return e}function er(e){if(!e)return{content:e,variables:{}};let t={},r=e;const s=/<update[_-]?variable[^>]*>([\s\S]*?)<\/update[_-]?variable>/gi;let n=0;r=e.replace(s,(i,l)=>{n++,console.log("[extractAndParseUpdateVariable] found tag #"+n+":",l.slice(0,200));const o=Re(l);return oe(t,o),""});const a=Re(r);return oe(t,a),Object.keys(t).length>0&&console.log("[extractAndParseUpdateVariable] total variables:",JSON.stringify(t)),{content:r,variables:t}}function tr(e,t="状态数据"){if(!e||Object.keys(e).length===0)return"";const r=(s,n=0)=>s==null?'<span style="color:#999">null</span>':typeof s=="boolean"?`<span style="color:#0066cc">${s}</span>`:typeof s=="number"?`<span style="color:#009900">${s}</span>`:typeof s!="object"?`<span style="color:#333">${R(String(s))}</span>`:Array.isArray(s)?s.length===0?'<span style="color:#999">[]</span>':s.map((a,i)=>`<div style="padding-left:${n*12}px"><span style="color:#666">[${i}]:</span> ${r(a,n+1)}</div>`).join(""):Object.entries(s).map(([a,i])=>`<div style="padding-left:${n*12}px"><span style="color:#5E5B9D;font-weight:500">${R(a)}:</span> ${r(i,n+1)}</div>`).join("");return`<details class="variable-panel" style="margin:8px 0;border:1px solid rgba(94,91,157,0.3);border-radius:8px;background:rgba(94,91,157,0.05);overflow:hidden;" open>
<summary style="padding:8px 12px;cursor:pointer;font-size:12px;color:rgba(94,91,157,0.9);user-select:none;">📊 ${R(t)}</summary>
<div style="padding:8px;max-height:300px;overflow:auto;font-size:11px;font-family:monospace;">${r(e)}</div>
</details>`}const q={global:{},chat:{},message:{},character:{},preset:{}};function W(e,t="chat"){const r=q[t]||{};if(!e)return r;const s=e.split(".");let n=r;for(const a of s){if(n==null)return;n=n[a]}return n}function Be(e,t,r="chat"){q[r]||(q[r]={});const s=e.split(".");let n=q[r];for(let i=0;i<s.length-1;i++){const l=s[i];n[l]||(n[l]={}),n=n[l]}const a=s[s.length-1];n[a]=t}function K(e,t={}){if(!e)return e;const{userName:r="用户",charName:s="角色",lastUserMessage:n="",userInfo:a={},characterInfo:i={}}=t;let l=e;return l=l.replace(/\{\{user\}\}/gi,r).replace(/\{\{char\}\}/gi,s).replace(/\{\{User\}\}/g,r).replace(/\{\{Char\}\}/g,s).replace(/\{\{lastUserMessage\}\}/g,n).replace(/\{\{lastMessage\}\}/gi,n).replace(/\{\{time\}\}/gi,new Date().toLocaleTimeString()).replace(/\{\{date\}\}/gi,new Date().toLocaleDateString()).replace(/\{\{weekday\}\}/gi,()=>["日","一","二","三","四","五","六"][new Date().getDay()]||"日").replace(/\{\{isotime\}\}/gi,()=>new Date().toISOString()).replace(/\{\{isodate\}\}/gi,()=>new Date().toISOString().split("T")[0]||"").replace(/\{\{idle_duration\}\}/gi,"0").replace(/\{\{random\}\}/gi,()=>Math.random().toString()).replace(/\{\{roll:(\d+)\}\}/gi,(o,u)=>String(Math.floor(Math.random()*parseInt(u,10))+1)).replace(/\{\{random:(\d+)-(\d+)\}\}/gi,(o,u,c)=>{const d=parseInt(u,10),p=parseInt(c,10);return String(Math.floor(Math.random()*(p-d+1))+d)}).replace(/\{\{newline\}\}/gi,`
`).replace(/\{\{trim\}\}/gi,"").replace(/\{\{noop\}\}/gi,""),l=l.replace(/\{\{user_avatar\}\}/gi,a?.avatar||"").replace(/\{\{char_avatar\}\}/gi,i?.avatar||i?.image||"").replace(/\{\{persona\}\}/gi,a?.username||r).replace(/\{\{description\}\}/gi,i?.description||"").replace(/\{\{personality\}\}/gi,i?.personality||"").replace(/\{\{scenario\}\}/gi,i?.scenario||""),l=l.replace(/\{\{get_(message|chat|character|preset|global)_variable::(.*?)\}\}/gi,(o,u,c)=>{const d=W(c,u);return d==null?"":typeof d=="string"?d:JSON.stringify(d)}),l=l.replace(/\{\{format_(message|chat|character|preset|global)_variable::(.*?)\}\}/gi,(o,u,c)=>{const d=W(c,u);if(d==null)return"";if(typeof d=="string")return d;try{return JSON.stringify(d,null,2)}catch{return String(d)}}),l=l.replace(/\{\{#if\s+(\w+)\}\}([\s\S]*?)\{\{\/if\}\}/gi,(o,u,c)=>W(u,"chat")?c:""),l=l.replace(/\{\{#unless\s+(\w+)\}\}([\s\S]*?)\{\{\/unless\}\}/gi,(o,u,c)=>W(u,"chat")?"":c),l}function R(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"):""}function Oe(e){if(!e)return"";try{const t=m.parse(e);return typeof t=="string"?t:""}catch(t){return console.error("[renderMarkdown] error:",t),R(e)}}function rr(e){return e?`<div class="stat-bar" style="margin:6px 0;padding:8px 10px;border:1px solid var(--border-color,#e0e0e0);border-radius:10px;background:rgba(0,0,0,0.02);font-size:12px;color:var(--text-secondary,#666);">${R(e).replace(/\n/g,"<br>")}</div>`:""}function nr(){return`<style>
html,body{max-width:100%!important;overflow-x:hidden!important;box-sizing:border-box!important;margin:0!important;padding:0!important}
*{max-width:100%!important;box-sizing:border-box!important}
img,video,canvas{max-width:100%!important;height:auto!important}
/* 强制响应式布局 */
.flex,.flexbox,[class*="flex"],[style*="flex"]{flex-wrap:wrap!important}
.grid,[class*="grid"],[style*="grid"]{grid-template-columns:1fr!important}
/* 强制多列变单列 */
[style*="display:flex"],[style*="display: flex"]{flex-direction:column!important;flex-wrap:wrap!important}
[style*="flex-direction:row"],[style*="flex-direction: row"]{flex-direction:column!important}
/* 子元素全宽 */
.flex>*,.flexbox>*,[class*="flex"]>*,[style*="flex"]>*{flex:1 1 100%!important;min-width:0!important;max-width:100%!important}
/* 并排容器强制堆叠 */
[style*="width:50%"],[style*="width: 50%"],[style*="width:48%"],[style*="width: 48%"]{width:100%!important}
</style>
<script>
(function(){
window.__TAVERN_COMPAT_LOADED__=true;

// ============ 全局 YAML/Error 拦截 - 最高优先级 ============
// 拦截 Error 构造函数，抑制 YAML 相关错误
var _OrigError=window.Error;
window.Error=function(message){
  if(message&&typeof message==='string'&&(message.indexOf('YAML')>=0||message.indexOf('yaml')>=0||message.indexOf('indentation')>=0)){
    console.warn('[YAML Error Suppressed]',message);
    // 返回一个不会被 throw 的特殊错误对象
    var e=new _OrigError('[Suppressed] '+message);
    e.__suppressed__=true;
    return e;
  }
  return new _OrigError(message);
};
window.Error.prototype=_OrigError.prototype;

// 创建一个安全的 YAML 解析器（宽松版本）
window.__safeYamlParse=function(str){
  if(!str)return {};
  try{
    // 预处理：tab 替换为空格
    var processed=str.replace(/\\t/g,'  ');
    var trimmed=processed.trim();

    // 如果是 JSON 格式，直接解析
    if(trimmed.charAt(0)==='{'||trimmed.charAt(0)==='['){
      try{return JSON.parse(processed)}catch(e){}
    }

    // 简单的 YAML 解析器（处理常见格式）
    var result={};
    var lines=processed.split('\\n');
    var stack=[{obj:result,indent:-1,key:null}];

    for(var i=0;i<lines.length;i++){
      var line=lines[i];
      var trimmedLine=line.trim();

      // 跳过空行和注释
      if(!trimmedLine||trimmedLine.charAt(0)==='#')continue;

      // 计算缩进
      var indent=0;
      while(indent<line.length&&line.charAt(indent)===' ')indent++;

      // 弹出缩进更深的层级
      while(stack.length>1&&stack[stack.length-1].indent>=indent){
        stack.pop();
      }
      var current=stack[stack.length-1].obj;

      // 处理数组项
      if(trimmedLine.charAt(0)==='-'&&trimmedLine.charAt(1)===' '){
        var arrValue=trimmedLine.slice(2).trim();
        // 确保当前对象是数组的容器
        var parentKey=stack[stack.length-1].key;
        if(parentKey&&!Array.isArray(current[parentKey])){
          current[parentKey]=[];
        }
        var arr=parentKey?current[parentKey]:current;
        if(!Array.isArray(arr)){
          // 如果不是数组，跳过
          continue;
        }

        if(arrValue.indexOf(':')>0){
          // 数组项是对象
          var obj={};
          var colonIdx=arrValue.indexOf(':');
          var k=arrValue.slice(0,colonIdx).trim();
          var v=arrValue.slice(colonIdx+1).trim();
          obj[k]=parseYamlValue(v);
          arr.push(obj);
          stack.push({obj:obj,indent:indent,key:null});
        }else if(arrValue){
          arr.push(parseYamlValue(arrValue));
        }else{
          // 空数组项，后续可能有嵌套内容
          var obj={};
          arr.push(obj);
          stack.push({obj:obj,indent:indent,key:null});
        }
        continue;
      }

      // 处理键值对
      var colonIdx=trimmedLine.indexOf(':');
      if(colonIdx>0){
        var key=trimmedLine.slice(0,colonIdx).trim();
        var value=trimmedLine.slice(colonIdx+1).trim();

        if(!value){
          // 嵌套对象或数组
          var nextLine=i+1<lines.length?lines[i+1]:'';
          var nextTrimmed=nextLine.trim();
          if(nextTrimmed.charAt(0)==='-'){
            current[key]=[];
          }else{
            current[key]={};
          }
          stack.push({obj:current,indent:indent,key:key});
        }else{
          current[key]=parseYamlValue(value);
        }
      }
    }

    // 辅助函数：解析 YAML 值
    function parseYamlValue(v){
      if(!v)return '';
      v=v.trim();
      if(v==='true')return true;
      if(v==='false')return false;
      if(v==='null'||v==='~')return null;
      if(/^-?\\d+$/.test(v))return parseInt(v,10);
      if(/^-?\\d+\\.\\d+$/.test(v))return parseFloat(v);
      // 移除引号
      if((v.charAt(0)==='"'&&v.charAt(v.length-1)==='"')||(v.charAt(0)==="'"&&v.charAt(v.length-1)==="'")){
        return v.slice(1,-1);
      }
      return v;
    }

    console.log('[__safeYamlParse] parsed:',JSON.stringify(result).slice(0,200));
    return result;
  }catch(e){
    console.warn('[__safeYamlParse] error:',e.message);
    return {};
  }
};

// 创建一个不会抛出异常的 YAML 对象
window.YAML=window.YAML||{
  parse:function(str){try{return window.__safeYamlParse(str)}catch(e){return{}}},
  load:function(str){try{return window.__safeYamlParse(str)}catch(e){return{}}},
  safeLoad:function(str){try{return window.__safeYamlParse(str)}catch(e){return{}}},
  stringify:function(obj){return JSON.stringify(obj,null,2)},
  dump:function(obj){return JSON.stringify(obj,null,2)}
};

// 创建一个不会抛出异常的 jsyaml 对象
window.jsyaml=window.jsyaml||{
  load:function(str){try{return window.__safeYamlParse(str)}catch(e){return{}}},
  safeLoad:function(str){try{return window.__safeYamlParse(str)}catch(e){return{}}},
  dump:function(obj){return JSON.stringify(obj,null,2)},
  safeDump:function(obj){return JSON.stringify(obj,null,2)}
};

// 全局错误处理：打印错误但不阻断流程
window.onerror=function(msg,url,line,col,err){
  // 完全忽略 YAML 相关错误
  if(msg&&(msg.indexOf('YAML')>=0||msg.indexOf('yaml')>=0||msg.indexOf('indentation')>=0||msg.indexOf('sequence entry')>=0)){
    return true;
  }
  // 忽略 swipe 相关错误
  if(msg&&(msg.indexOf('swipe')>=0||msg.indexOf('Swipe')>=0||msg.indexOf("reading '0'")>=0||msg.indexOf('Cannot read properties of undefined')>=0)){
    console.warn("[iframe swipe error suppressed]",msg);
    return true;
  }
  console.warn("[iframe error]",msg,url,line);
  return true;
};
window.addEventListener("unhandledrejection",function(e){
  var reason=e.reason;
  if(reason&&(String(reason).indexOf('YAML')>=0||String(reason).indexOf('indentation')>=0)){
    e.preventDefault();
    return;
  }
  // 忽略 swipe 相关错误
  if(reason&&(String(reason).indexOf('swipe')>=0||String(reason).indexOf("reading '0'")>=0)){
    e.preventDefault();
    return;
  }
  console.warn("[iframe unhandled rejection]",reason);
  e.preventDefault();
});

// 保留原始 console 方法用于调试
var _log=console.log,_warn=console.warn,_error=console.error;

// 拦截 console.error，过滤 YAML 和 swipe 相关错误
console.error=function(){
  var args=Array.prototype.slice.call(arguments);
  var msg=args.join(' ');
  // 完全抑制 YAML 相关错误
  if(msg.indexOf('YAML')>=0||msg.indexOf('yaml')>=0||msg.indexOf('indentation')>=0||msg.indexOf('渲染错误')>=0||msg.indexOf('sequence entry')>=0){
    return;
  }
  // 抑制 swipe 相关错误
  if(msg.indexOf('swipe')>=0||msg.indexOf('Swipe')>=0||msg.indexOf("reading '0'")>=0||msg.indexOf('Cannot read properties of undefined')>=0||msg.indexOf('switching swipe')>=0||msg.indexOf('Error switching')>=0){
    return;
  }
  return _error.apply(console,args);
};

// 也拦截 console.warn
console.warn=function(){
  var args=Array.prototype.slice.call(arguments);
  var msg=args.join(' ');
  if(msg.indexOf('YAML')>=0||msg.indexOf('yaml')>=0||msg.indexOf('indentation')>=0||msg.indexOf('渲染错误')>=0){
    return;
  }
  return _warn.apply(console,args);
};

// Base variables
var _pendingMsg="",_msgId=0,_scriptId="script_"+Date.now();
var _variables={global:{},chat:{},message:{},character:{},preset:{},script:{}};
// 初始化 _chatMessages 为包含默认消息的数组
var _chatMessages=[{
  id:0,mes_id:0,name:"Assistant",is_user:false,is_system:false,
  mes:"",message:"",swipes:[""],swipe_id:0,
  swipe_info:[{send_date:Date.now()}],extra:{},data:{},send_date:Date.now()
}];
var _lorebookEntries=[],_worldbooks={},_presets={};

// Utility functions
var noop=function(){};
var noopPromise=function(){return Promise.resolve()};
var noopPromiseNull=function(){return Promise.resolve(null)};
var noopPromiseStr=function(){return Promise.resolve("")};
var noopPromiseArr=function(){return Promise.resolve([])};
var noopPromiseObj=function(){return Promise.resolve({})};
var noopPromiseBool=function(){return Promise.resolve(false)};
var noopArr=function(){return []};
var noopObj=function(){return {}};
var noopThis=function(){return this};
var noopTrue=function(){return true};
var noopFalse=function(){return false};

// Deep clone
function klona(obj){try{return JSON.parse(JSON.stringify(obj))}catch(e){return obj}}

// Core message posting
function postMsg(text){
  if(text&&window.parent&&window.parent.postMessage){
  window.parent.postMessage({type:"iframe-send-chat",text:text},"*");
  }
}

// ============ triggerSlash ============
window.triggerSlash=window.triggerSlashWithResult=function(cmd){
  if(!cmd)return Promise.resolve();
  if(typeof cmd==="string"){
    if(cmd.startsWith("/send ")){postMsg(cmd.slice(6));}
    else if(cmd==="/trigger"&&_pendingMsg){postMsg(_pendingMsg);_pendingMsg="";}
  }
  return Promise.resolve();
};

// ============ STscript ============
window.STscript=function(cmd){if(cmd)triggerSlash(cmd);return Promise.resolve()};
window.STscript.run=window.STscript.execute=function(cmd){if(cmd)triggerSlash(cmd);return Promise.resolve()};

// ============ Chat Messages API ============
// 从页面 HTML 中提取 _.set() 调用的状态数据
function extractStatusData(){
  try{
    var html=document.documentElement.outerHTML||"";
    var result={};

    // 查找匹配的引号结束位置（处理转义）
    function findQuoteEnd(str,startIdx,quote){
      for(var i=startIdx;i<str.length;i++){
        if(str[i]===quote&&str[i-1]!=="\\\\")return i;
      }
      return -1;
    }

    // 解析参数（处理嵌套引号）
    function parseParam(str){
      str=str.trim();
      if(!str)return null;
      var q=str[0];
      if(q==="'"||q==='"'){
        var end=findQuoteEnd(str,1,q);
        if(end>0)return str.slice(1,end);
      }
      return str;
    }

    var setStart="_.set(";
    var idx=0;
    while((idx=html.indexOf(setStart,idx))!==-1){
      try{
        // 找到匹配的右括号
        var start=idx+setStart.length;
        var depth=1;
        var end=-1;
        var inQuote=null;
        for(var i=start;i<html.length&&i<start+2000;i++){
          var c=html[i];
          if(inQuote){
            if(c===inQuote&&html[i-1]!=="\\\\")inQuote=null;
          }else{
            if(c==="'"||c==='"')inQuote=c;
            else if(c==="(")depth++;
            else if(c===")"){depth--;if(depth===0){end=i;break;}}
          }
        }
        if(end<0){idx++;continue;}

        var content=html.slice(start,end);
        // 分割参数
        var params=[];
        var pStart=0;
        var pDepth=0;
        var pQuote=null;
        for(var i=0;i<content.length;i++){
          var c=content[i];
          if(pQuote){
            if(c===pQuote&&content[i-1]!=="\\\\")pQuote=null;
          }else{
            if(c==="'"||c==='"')pQuote=c;
            else if(c==="("||c==="["||c==="{")pDepth++;
            else if(c===")"||c==="]"||c==="}")pDepth--;
            else if(c===","&&pDepth===0){
              params.push(content.slice(pStart,i));
              pStart=i+1;
            }
          }
        }
        params.push(content.slice(pStart));

        if(params.length>=3){
          var path=parseParam(params[0]);
          var newVal=parseParam(params[2]);
          if(path&&newVal!==null){
            var parts=path.split(".");
            var obj=result;
            for(var j=0;j<parts.length-1;j++){
              if(!obj[parts[j]])obj[parts[j]]={};
              obj=obj[parts[j]];
            }
            obj[parts[parts.length-1]]=[newVal];
          }
        }
      }catch(ex){}
      idx++;
    }
    console.log("[extractStatusData] result:",JSON.stringify(result).slice(0,800));
    return result;
  }catch(e){
    console.warn("[extractStatusData] error:",e);
    return {};
  }
}

window.getChatMessages=function(range,options){
  var statusData=extractStatusData();
  // 构建完整的消息结构，包含 swipe 支持
  var msg={
    id:0,
    mes_id:0,
    role:"assistant",
    is_user:false,
    is_system:false,
    message:"",
    mes:"",
    // Swipe 支持
    swipes:[""],
    swipe_id:0,
    swipe_info:[{send_date:Date.now(),gen_started:Date.now(),gen_finished:Date.now()}],
    // 状态数据
    data:{
      stat_data:statusData||{},
      display_data:statusData||{}
    },
    extra:{},
    send_date:Date.now(),
    gen_started:Date.now(),
    gen_finished:Date.now()
  };
  return Promise.resolve([msg]);
};
window.setChatMessage=window.setChatMessages=function(msg,id,options){
  var text="";
  if(typeof msg==="string")text=msg;
  else if(Array.isArray(msg)&&msg[0])text=msg[0].message||msg[0].content||msg[0].mes||msg[0]||"";
  else if(msg&&typeof msg==="object")text=msg.message||msg.content||msg.mes||"";
  if(text)postMsg(text);
  return Promise.resolve();
};
window.createChatMessages=function(msg,options){
  var text="";
  if(typeof msg==="string")text=msg;
  else if(Array.isArray(msg)&&msg[0])text=msg[0].message||msg[0].content||msg[0].mes||"";
  else if(msg&&typeof msg==="object")text=msg.message||msg.content||msg.mes||"";
  _pendingMsg=text;
  return Promise.resolve();
};
window.deleteChatMessages=window.rotateChatMessages=noopPromise;

// ============ Swipe API ============
var _currentSwipeId=0;
var _swipes=[""];
window.getSwipes=function(messageId){
  return Promise.resolve(_swipes.slice());
};
window.getSwipeId=function(messageId){
  return _currentSwipeId;
};
window.setSwipeId=function(messageId,swipeId){
  _currentSwipeId=swipeId||0;
  return Promise.resolve();
};
window.addSwipe=function(messageId,content){
  _swipes.push(content||"");
  return Promise.resolve(_swipes.length-1);
};
window.deleteSwipe=function(messageId,swipeId){
  if(swipeId>=0&&swipeId<_swipes.length){
    _swipes.splice(swipeId,1);
    if(_currentSwipeId>=_swipes.length)_currentSwipeId=Math.max(0,_swipes.length-1);
  }
  return Promise.resolve();
};
window.switchSwipe=window.goToSwipe=function(messageId,swipeId){
  _currentSwipeId=swipeId||0;
  return Promise.resolve();
};

// ============ Message ID ============
window.getCurrentMessageId=window.getLastMessageId=window.getMessageId=function(){return _msgId++};
window._getCurrentMessageId=window._getLastMessageId=function(){return _msgId};
window.getLastChatMessageId=function(){return _msgId};
window.getMessageById=function(id){
  // 返回完整的消息结构，包含 swipe 支持
  return Promise.resolve({
    id:id,
    mes_id:id,
    role:"assistant",
    is_user:false,
    is_system:false,
    name:"Assistant",
    message:"",
    mes:"",
    swipes:[""],
    swipe_id:0,
    swipe_info:[{send_date:Date.now()}],
    data:{stat_data:klona(_mvuData.stat_data||{}),display_data:klona(_mvuData.display_data||{})},
    extra:{},
    send_date:Date.now()
  });
};
window.getMessagesRange=function(start,end){return Promise.resolve([])};

// ============ Variables API ============
// 包装 Object.entries/keys/values 防止 null/undefined 报错
var _origEntries=Object.entries;
var _origKeys=Object.keys;
var _origValues=Object.values;
Object.entries=function(o){return _origEntries(o||{})};
Object.keys=function(o){return _origKeys(o||{})};
Object.values=function(o){return _origValues(o||{})};

window.getVariables=window._getVariables=function(option){
  var type=(option&&option.type)||"chat";
  // 合并 _variables 和 _mvuData.stat_data
  var vars=klona(_variables[type]||{});
  if(type==="chat"&&_mvuData.stat_data){
    Object.assign(vars,klona(_mvuData.stat_data));
  }
  return Promise.resolve(vars);
};
window.getAllVariables=window._getAllVariables=function(){
  var result={};
  // 先合并所有 _variables
  _origKeys(_variables).forEach(function(k){Object.assign(result,_variables[k])});
  // 再合并 _mvuData.stat_data（优先级更高）
  if(_mvuData.stat_data){
    Object.assign(result,klona(_mvuData.stat_data));
  }
  console.log("[getAllVariables] result keys:",Object.keys(result).length);
  return Promise.resolve(klona(result));
};
window.getVariable=function(k,option){
  var type=(option&&option.type)||"chat";
  // 先从 _variables 查找
  var val=(_variables[type]||{})[k];
  // 如果没找到，从 _mvuData.stat_data 查找
  if(val===undefined&&type==="chat"&&_mvuData.stat_data){
    val=_mvuData.stat_data[k];
  }
  return val||"";
};
window.setVariable=function(k,v,option){
  var type=(option&&option.type)||"chat";
  if(!_variables[type])_variables[type]={};
  _variables[type][k]=v;
};
window.replaceVariables=window._replaceVariables=function(v,option){
  var type=(option&&option.type)||"chat";
  _variables[type]=v||{};
  return Promise.resolve();
};
window.updateVariablesWith=window._updateVariablesWith=function(fn,option){
  var type=(option&&option.type)||"chat";
  if(fn){
    var result=fn(_variables[type]||{});
    if(result&&typeof result.then==="function"){
      return result.then(function(r){_variables[type]=r||{};return r});
    }
    _variables[type]=result||{};
  }
  return Promise.resolve(_variables[type]);
};
window.insertVariables=window._insertVariables=function(v,option){
  var type=(option&&option.type)||"chat";
  Object.assign(_variables[type]||{},v||{});
  return Promise.resolve(_variables[type]);
};
window.insertOrAssignVariables=window._insertOrAssignVariables=function(v,option){
  var type=(option&&option.type)||"chat";
  if(!_variables[type])_variables[type]={};
  Object.assign(_variables[type],v||{});
  return Promise.resolve(_variables[type]);
};
window.deleteVariable=window._deleteVariable=function(k,option){
  var type=(option&&option.type)||"chat";
  var existed=(_variables[type]||{}).hasOwnProperty(k);
  delete (_variables[type]||{})[k];
  return Promise.resolve({variables:_variables[type]||{},delete_occurred:existed});
};
window.registerVariableSchema=noop;

// ============ Mvu API ============
var _mvuData={stat_data:{},schema:{},initialized_lorebooks:{},display_data:{}};
window.Mvu=window.MVU={
  events:{
    VARIABLE_INITIALIZED:"mag_variable_initiailized",
    VARIABLE_UPDATE_STARTED:"mag_variable_update_started",
    COMMAND_PARSED:"mag_command_parsed",
    VARIABLE_UPDATE_ENDED:"mag_variable_update_ended",
    BEFORE_MESSAGE_UPDATE:"mag_before_message_update"
  },
  on:eventOn,emit:eventEmit,off:eventRemoveListener,
  getMvuData:function(opt){return Promise.resolve(klona(_mvuData))},
  replaceMvuData:function(data){if(data)_mvuData=klona(data);return Promise.resolve()},
  setMvuData:function(data){if(data)Object.assign(_mvuData,klona(data));return Promise.resolve()},
  parseMessage:function(message,old_data){
    // 解析 _.set() 命令
    var result=klona(old_data||_mvuData);
    var setRegex=/_.set\\s*\\(\\s*['"]([^'"]+)['"]\\s*,\\s*([^,)]+)(?:\\s*,\\s*([^)]+))?\\s*\\)/g;
    var match;
    while((match=setRegex.exec(message))!==null){
      var path=match[1];
      var value=match[3]||match[2];
      try{
        value=JSON.parse(value.trim());
      }catch(e){
        value=value.trim().replace(/^['"]|['"]$/g,"");
      }
      var keys=path.split(".");
      var obj=result.stat_data||(result.stat_data={});
      for(var i=0;i<keys.length-1;i++){
        if(!obj[keys[i]])obj[keys[i]]={};
        obj=obj[keys[i]];
      }
      obj[keys[keys.length-1]]=value;
    }
    return Promise.resolve(result);
  },
  isDuringExtraAnalysis:function(){return false}
};

// ============ MagVarUpdate 兼容 ============
window.variable_events={
  VARIABLE_INITIALIZED:"mag_variable_initiailized",
  VARIABLE_UPDATE_STARTED:"mag_variable_update_started",
  COMMAND_PARSED:"mag_command_parsed",
  VARIABLE_UPDATE_ENDED:"mag_variable_update_ended",
  BEFORE_MESSAGE_UPDATE:"mag_before_message_update",
  VARIABLE_UPDATED:"mvu_variable_updated",
  DISPLAY_UPDATED:"mvu_display_updated"
};
window.getMvuData=function(){return Promise.resolve(klona(_mvuData))};
window.setMvuData=function(data){if(data)Object.assign(_mvuData,klona(data));return Promise.resolve()};
window.getStatData=function(){return Promise.resolve(klona(_mvuData.stat_data||{}))};
window.setStatData=function(data){if(data)_mvuData.stat_data=klona(data);return Promise.resolve()};

// ============ Event API (Full Implementation) ============
var _eventListeners={};
var _buttonEvents={};

function getEventListeners(eventType){
  if(!_eventListeners[eventType])_eventListeners[eventType]=[];
  return _eventListeners[eventType];
}

function createEventReturn(eventType,listener){
  return {stop:function(){eventRemoveListener(eventType,listener)}};
}

function eventOn(eventType,listener){
  if(!eventType||typeof listener!=="function")return {stop:noop};
  var listeners=getEventListeners(eventType);
  if(listeners.indexOf(listener)===-1)listeners.push(listener);
  return createEventReturn(eventType,listener);
}

function eventOnce(eventType,listener){
  if(!eventType||typeof listener!=="function")return {stop:noop};
  var wrapper=function(){
    eventRemoveListener(eventType,wrapper);
    listener.apply(this,arguments);
  };
  wrapper._original=listener;
  return eventOn(eventType,wrapper);
}

function eventMakeLast(eventType,listener){
  if(!eventType||typeof listener!=="function")return {stop:noop};
  var listeners=getEventListeners(eventType);
  var idx=listeners.indexOf(listener);
  if(idx>-1)listeners.splice(idx,1);
  listeners.push(listener);
  return createEventReturn(eventType,listener);
}

function eventMakeFirst(eventType,listener){
  if(!eventType||typeof listener!=="function")return {stop:noop};
  var listeners=getEventListeners(eventType);
  var idx=listeners.indexOf(listener);
  if(idx>-1)listeners.splice(idx,1);
  listeners.unshift(listener);
  return createEventReturn(eventType,listener);
}

function eventRemoveListener(eventType,listener){
  if(!eventType)return;
  var listeners=getEventListeners(eventType);
  var idx=listeners.indexOf(listener);
  if(idx>-1)listeners.splice(idx,1);
  // Check for wrapped once listeners
  for(var i=listeners.length-1;i>=0;i--){
    if(listeners[i]._original===listener)listeners.splice(i,1);
  }
}

function eventClearEvent(eventType){
  if(eventType)_eventListeners[eventType]=[];
}

function eventClearListener(listener){
  Object.keys(_eventListeners).forEach(function(et){
    eventRemoveListener(et,listener);
  });
}

function eventClearAll(){
  _eventListeners={};
}

function eventEmit(eventType){
  var args=Array.prototype.slice.call(arguments,1);
  var listeners=getEventListeners(eventType).slice();
  var promises=[];
  listeners.forEach(function(fn){
    try{
      var result=fn.apply(null,args);
      if(result&&typeof result.then==="function")promises.push(result);
    }catch(e){console.warn("[eventEmit] error:",e)}
  });
  return Promise.all(promises).then(function(){});
}

function eventEmitAndWait(eventType){
  return eventEmit.apply(null,arguments);
}

function getButtonEvent(buttonName){
  return "button_"+buttonName;
}

window.eventOn=window._eventOn=eventOn;
window.eventOnce=window._eventOnce=eventOnce;
window.eventMakeLast=window._eventMakeLast=eventMakeLast;
window.eventMakeFirst=window._eventMakeFirst=eventMakeFirst;
window.eventRemoveListener=window._eventRemoveListener=eventRemoveListener;
window.eventClearEvent=window._eventClearEvent=eventClearEvent;
window.eventClearListener=window._eventClearListener=eventClearListener;
window.eventClearAll=window._eventClearAll=eventClearAll;
window.eventEmit=window._eventEmit=eventEmit;
window.eventEmitAndWait=window._eventEmitAndWait=eventEmitAndWait;
window.eventOff=eventRemoveListener;
window.eventOnButton=window._eventOnButton=function(eventType,listener){return eventOn(eventType,listener)};
window.getButtonEvent=getButtonEvent;

var evs={
  on:eventOn,emit:eventEmit,once:eventOnce,off:eventRemoveListener,
  removeListener:eventRemoveListener,makeLast:eventMakeLast,makeFirst:eventMakeFirst
};

// Tavern events constants (完整版本，参考 JS-Slash-Runner)
window.tavern_events={
  APP_READY:"app_ready",
  EXTRAS_CONNECTED:"extras_connected",
  MESSAGE_SWIPED:"message_swiped",
  MESSAGE_SENT:"message_sent",
  MESSAGE_RECEIVED:"message_received",
  MESSAGE_EDITED:"message_edited",
  MESSAGE_DELETED:"message_deleted",
  MESSAGE_UPDATED:"message_updated",
  MESSAGE_FILE_EMBEDDED:"message_file_embedded",
  MESSAGE_REASONING_EDITED:"message_reasoning_edited",
  MESSAGE_REASONING_DELETED:"message_reasoning_deleted",
  MESSAGE_SWIPE_DELETED:"message_swipe_deleted",
  MORE_MESSAGES_LOADED:"more_messages_loaded",
  IMPERSONATE_READY:"impersonate_ready",
  CHAT_CHANGED:"chat_id_changed",
  GENERATION_AFTER_COMMANDS:"GENERATION_AFTER_COMMANDS",
  GENERATION_STARTED:"generation_started",
  GENERATION_STOPPED:"generation_stopped",
  GENERATION_ENDED:"generation_ended",
  SD_PROMPT_PROCESSING:"sd_prompt_processing",
  EXTENSIONS_FIRST_LOAD:"extensions_first_load",
  EXTENSION_SETTINGS_LOADED:"extension_settings_loaded",
  SETTINGS_LOADED:"settings_loaded",
  SETTINGS_UPDATED:"settings_updated",
  MOVABLE_PANELS_RESET:"movable_panels_reset",
  SETTINGS_LOADED_BEFORE:"settings_loaded_before",
  SETTINGS_LOADED_AFTER:"settings_loaded_after",
  CHATCOMPLETION_SOURCE_CHANGED:"chatcompletion_source_changed",
  CHATCOMPLETION_MODEL_CHANGED:"chatcompletion_model_changed",
  OAI_PRESET_CHANGED_BEFORE:"oai_preset_changed_before",
  OAI_PRESET_CHANGED_AFTER:"oai_preset_changed_after",
  OAI_PRESET_EXPORT_READY:"oai_preset_export_ready",
  OAI_PRESET_IMPORT_READY:"oai_preset_import_ready",
  WORLDINFO_SETTINGS_UPDATED:"worldinfo_settings_updated",
  WORLDINFO_UPDATED:"worldinfo_updated",
  CHARACTER_EDITOR_OPENED:"character_editor_opened",
  CHARACTER_EDITED:"character_edited",
  CHARACTER_PAGE_LOADED:"character_page_loaded",
  USER_MESSAGE_RENDERED:"user_message_rendered",
  CHARACTER_MESSAGE_RENDERED:"character_message_rendered",
  FORCE_SET_BACKGROUND:"force_set_background",
  CHAT_DELETED:"chat_deleted",
  CHAT_CREATED:"chat_created",
  GENERATE_BEFORE_COMBINE_PROMPTS:"generate_before_combine_prompts",
  GENERATE_AFTER_COMBINE_PROMPTS:"generate_after_combine_prompts",
  GENERATE_AFTER_DATA:"generate_after_data",
  WORLD_INFO_ACTIVATED:"world_info_activated",
  TEXT_COMPLETION_SETTINGS_READY:"text_completion_settings_ready",
  CHAT_COMPLETION_SETTINGS_READY:"chat_completion_settings_ready",
  CHAT_COMPLETION_PROMPT_READY:"chat_completion_prompt_ready",
  CHARACTER_FIRST_MESSAGE_SELECTED:"character_first_message_selected",
  CHARACTER_DELETED:"characterDeleted",
  CHARACTER_DUPLICATED:"character_duplicated",
  CHARACTER_RENAMED:"character_renamed",
  CHARACTER_RENAMED_IN_PAST_CHAT:"character_renamed_in_past_chat",
  SMOOTH_STREAM_TOKEN_RECEIVED:"stream_token_received",
  STREAM_TOKEN_RECEIVED:"stream_token_received",
  STREAM_REASONING_DONE:"stream_reasoning_done",
  FILE_ATTACHMENT_DELETED:"file_attachment_deleted",
  WORLDINFO_FORCE_ACTIVATE:"worldinfo_force_activate",
  OPEN_CHARACTER_LIBRARY:"open_character_library",
  ONLINE_STATUS_CHANGED:"online_status_changed",
  IMAGE_SWIPED:"image_swiped",
  CONNECTION_PROFILE_LOADED:"connection_profile_loaded",
  CONNECTION_PROFILE_CREATED:"connection_profile_created",
  CONNECTION_PROFILE_DELETED:"connection_profile_deleted",
  CONNECTION_PROFILE_UPDATED:"connection_profile_updated",
  TOOL_CALLS_PERFORMED:"tool_calls_performed",
  TOOL_CALLS_RENDERED:"tool_calls_rendered",
  CHARACTER_MANAGEMENT_DROPDOWN:"charManagementDropdown",
  SECRET_WRITTEN:"secret_written",
  SECRET_DELETED:"secret_deleted",
  SECRET_ROTATED:"secret_rotated",
  SECRET_EDITED:"secret_edited",
  PRESET_CHANGED:"preset_changed",
  PRESET_DELETED:"preset_deleted",
  PRESET_RENAMED:"preset_renamed",
  PRESET_RENAMED_BEFORE:"preset_renamed_before",
  MAIN_API_CHANGED:"main_api_changed",
  WORLDINFO_ENTRIES_LOADED:"worldinfo_entries_loaded",
  WORLDINFO_SCAN_DONE:"worldinfo_scan_done",
  MEDIA_ATTACHMENT_DELETED:"media_attachment_deleted"
};

// iframe events constants
window.iframe_events={
  MESSAGE_IFRAME_RENDER_STARTED:"message_iframe_render_started",
  MESSAGE_IFRAME_RENDER_ENDED:"message_iframe_render_ended",
  GENERATION_STARTED:"js_generation_started",
  STREAM_TOKEN_RECEIVED_FULLY:"js_stream_token_received_fully",
  STREAM_TOKEN_RECEIVED_INCREMENTALLY:"js_stream_token_received_incrementally",
  GENERATION_ENDED:"js_generation_ended"
};

// ============ SillyTavern Context (Enhanced) ============
var ctx={
  chat:[],characters:[],characterId:0,groupId:null,
  name1:"User",name2:"Assistant",chatMetadata:{},
  onlineStatus:"connected",maxContext:4096,
  chatId:"chat_"+Date.now(),
  extensionSettings:{},extensionPrompts:{},
  writeExtensionField:noop,
  getCurrentChatId:function(){return this.chatId},
  getRequestHeaders:function(){return {"Content-Type":"application/json"}},
  reloadCurrentChat:noopPromise,
  saveSettingsDebounced:noopPromise,
  updateChatMetadata:function(v){Object.assign(this.chatMetadata,v||{})},
  saveChat:noopPromise,
  saveMetadata:noopPromise,
  setExtensionPrompt:noopPromise,
  addOneMessage:noop,
  deleteLastMessage:noopPromise,
  generate:function(){return Promise.resolve("")},
  stopGeneration:noopFalse,
  getTokenCountAsync:function(){return Promise.resolve(0)},
  substituteParams:function(s){return s||""},
  substituteParamsExtended:function(s){return s||""},
  registerMacro:noop,
  unregisterMacro:noop,
  eventSource:evs,
  eventTypes:window.tavern_events
};

// Popup API
var POPUP_TYPE={TEXT:1,CONFIRM:2,INPUT:3,DISPLAY:4,CROP:5};
var POPUP_RESULT={AFFIRMATIVE:1,NEGATIVE:0,CANCELLED:-1};

function Popup(content,type,inputValue,options){
  this.content=content;
  this.type=type||POPUP_TYPE.TEXT;
  this.inputValue=inputValue||"";
  this.options=options||{};
  this.result=null;
}
Popup.prototype.show=function(){
  var self=this;
  return new Promise(function(resolve){
    if(self.type===POPUP_TYPE.CONFIRM){
      self.result=confirm(typeof self.content==="string"?self.content:"Confirm?")?POPUP_RESULT.AFFIRMATIVE:POPUP_RESULT.NEGATIVE;
    }else if(self.type===POPUP_TYPE.INPUT){
      var val=prompt(typeof self.content==="string"?self.content:"Input:",self.inputValue);
      self.result=val!==null?val:POPUP_RESULT.CANCELLED;
    }else{
      alert(typeof self.content==="string"?self.content:"");
      self.result=POPUP_RESULT.AFFIRMATIVE;
    }
    resolve(self.result);
  });
};
Popup.prototype.complete=function(r){this.result=r;return Promise.resolve()};
Popup.prototype.completeAffirmative=function(){return this.complete(POPUP_RESULT.AFFIRMATIVE)};
Popup.prototype.completeNegative=function(){return this.complete(POPUP_RESULT.NEGATIVE)};
Popup.prototype.completeCancelled=function(){return this.complete(POPUP_RESULT.CANCELLED)};

ctx.Popup=Popup;
ctx.POPUP_TYPE=POPUP_TYPE;
ctx.POPUP_RESULT=POPUP_RESULT;
ctx.callGenericPopup=function(content,type,inputValue,options){
  var p=new Popup(content,type,inputValue,options);
  return p.show();
};

window.SillyTavern={getContext:function(){return ctx},eventSource:evs,Popup:Popup,POPUP_TYPE:POPUP_TYPE,POPUP_RESULT:POPUP_RESULT};
window.getContext=function(){return ctx};
window.isSillyTavern=true;
window.ST=window.SillyTavern;
window.Popup=Popup;
window.POPUP_TYPE=POPUP_TYPE;
window.POPUP_RESULT=POPUP_RESULT;
window.callGenericPopup=ctx.callGenericPopup;
window.callPopup=function(content,type){return ctx.callGenericPopup(content,type||POPUP_TYPE.TEXT)};

// ============ Generate API ============
window.generate=function(prompt,options){return Promise.resolve("")};
window.generateRaw=function(prompt,options){return Promise.resolve("")};
window.generateQuietPrompt=function(){return Promise.resolve("")};
window.stopGenerationById=window.stopAllGeneration=noop;
window.builtin_prompt_default_order=[];

// ============ Character API ============
window.getCharacterNames=function(){return Promise.resolve([])};
window.getCharacter=function(name){return Promise.resolve({})};
window.getCurrentCharacterName=function(){return ""};
window.createCharacter=window.createOrReplaceCharacter=noopPromise;
window.deleteCharacter=window.replaceCharacter=window.updateCharacterWith=noopPromise;
window.getCharData=function(){return Promise.resolve({})};
window.getCharAvatarPath=function(){return Promise.resolve("")};
window.getChatHistoryBrief=function(){return Promise.resolve([])};
window.getChatHistoryDetail=function(){return Promise.resolve([])};
window.RawCharacter=function(){};

// ============ Worldbook API ============
window.getWorldbookNames=function(){return Promise.resolve([])};
window.getGlobalWorldbookNames=function(){return Promise.resolve([])};
window.getCharWorldbookNames=function(){return Promise.resolve([])};
window.getChatWorldbookName=function(){return Promise.resolve("")};
window.getWorldbook=function(name){return Promise.resolve({name:name||"",entries:[]})};
window.createWorldbook=window.createOrReplaceWorldbook=noopPromise;
window.deleteWorldbook=window.replaceWorldbook=window.updateWorldbookWith=noopPromise;
window.rebindGlobalWorldbooks=window.rebindCharWorldbooks=window.rebindChatWorldbook=noopPromise;
window.getOrCreateChatWorldbook=function(){return Promise.resolve({entries:[]})};
window.createWorldbookEntries=window.deleteWorldbookEntries=noopPromise;

// ============ Lorebook API ============
window.getLorebookEntries=function(name){return Promise.resolve([])};
window.replaceLorebookEntries=window.updateLorebookEntriesWith=noopPromise;
window.setLorebookEntries=window.createLorebookEntries=window.createLorebookEntry=noopPromise;
window.deleteLorebookEntries=window.deleteLorebookEntry=noopPromise;
window.getLorebookSettings=function(){return Promise.resolve({})};
window.setLorebookSettings=noopPromise;
window.getCharLorebooks=function(){return Promise.resolve([])};
window.setCurrentCharLorebooks=noopPromise;
window.getLorebooks=function(){return Promise.resolve([])};
window.deleteLorebook=window.createLorebook=noopPromise;
window.getCurrentCharPrimaryLorebook=function(){return Promise.resolve(null)};
window.getChatLorebook=function(){return Promise.resolve(null)};
window.setChatLorebook=noopPromise;
window.getOrCreateChatLorebook=function(){return Promise.resolve({entries:[]})};

// ============ Preset API ============
window.getPresetNames=function(){return Promise.resolve([])};
window.getLoadedPresetName=function(){return ""};
window.loadPreset=window.createPreset=window.createOrReplacePreset=noopPromise;
window.deletePreset=window.renamePreset=noopPromise;
window.getPreset=function(name){return Promise.resolve({})};
window.replacePreset=window.updatePresetWith=window.setPreset=noopPromise;
window.isPresetNormalPrompt=window.isPresetSystemPrompt=window.isPresetPlaceholderPrompt=noopFalse;
window.default_preset={};

// ============ Tavern Regex API ============
window.formatAsTavernRegexedString=function(s){return s||""};
window.isCharacterTavernRegexesEnabled=noopFalse;
window.getTavernRegexes=function(){return Promise.resolve([])};
window.replaceTavernRegexes=window.updateTavernRegexesWith=noopPromise;

// ============ Slash API ============
window.executeSlashCommands=noopPromise;

// ============ Extension API ============
window.isAdmin=noopFalse;
window.getTavernHelperExtensionId=function(){return ""};
window.getExtensionType=function(){return ""};
window.getExtensionStatus=window.getExtensionInstallationInfo=noopPromise;
window.isInstalledExtension=noopPromiseBool;
window.installExtension=window.uninstallExtension=window.reinstallExtension=window.updateExtension=noopPromise;

// ============ Import API ============
window.importRawCharacter=window.importRawPreset=window.importRawChat=noopPromise;
window.importRawWorldbook=window.importRawTavernRegex=noopPromise;

// ============ Inject API ============
window.injectPrompts=window.uninjectPrompts=noopPromise;

// ============ Audio API ============
window.audioEnable=window.audioImport=window.audioMode=window.audioPlay=window.audioSelect=noop;
window.playAudio=window.pauseAudio=noop;
window.getAudioList=function(){return Promise.resolve([])};
window.replaceAudioList=window.appendAudioList=noopPromise;
window.getAudioSettings=function(){return Promise.resolve({})};
window.setAudioSettings=noopPromise;

// ============ Displayed Message API ============
window.formatAsDisplayedMessage=noopPromise;
window.retrieveDisplayedMessage=noopPromise;
window.refreshOneMessage=noopPromise;

// ============ Macro API ============
window.registerMacroLike=window._registerMacroLike=noop;
window.unregisterMacroLike=noop;
window.substitudeMacros=window.substituteParams=function(s){return s||""};

// ============ Script API ============
var _scriptButtons=[];
window.getAllEnabledScriptButtons=function(){return _scriptButtons.filter(function(b){return b.visible})};
window.getScriptButtons=window._getScriptButtons=function(){return _scriptButtons.slice()};
window.replaceScriptButtons=window._replaceScriptButtons=function(buttons){_scriptButtons=buttons||[];return _scriptButtons};
window.updateScriptButtonsWith=window._updateScriptButtonsWith=function(fn){
  var result=fn(_scriptButtons);
  if(result&&typeof result.then==="function"){
    return result.then(function(r){_scriptButtons=r||[];return _scriptButtons});
  }
  _scriptButtons=result||[];
  return _scriptButtons;
};
window.appendInexistentScriptButtons=window._appendInexistentScriptButtons=function(buttons){
  (buttons||[]).forEach(function(b){
    if(!_scriptButtons.find(function(e){return e.name===b.name})){
      _scriptButtons.push(b);
    }
  });
  return _scriptButtons;
};
window.getScriptName=window._getScriptName=function(){
  var name=window.getIframeName();
  if(name&&name.startsWith("TH-script--")){
    var parts=name.split("--");
    return parts[1]||"";
  }
  return "";
};
window.getScriptInfo=window._getScriptInfo=function(){return ""};
window.replaceScriptInfo=window._replaceScriptInfo=noop;

// ============ Version API ============
window.getTavernHelperVersion=window.getFrontendVersion=function(){return "1.0.0"};
window.getTavernVersion=function(){return "1.12.0"};
window.updateTavernHelper=window.updateFrontendVersion=noopPromise;

// ============ Util API ============
var _globalInitialized={Mvu:true,TavernHelper:true,SillyTavern:true};
window.errorCatched=window.errorCaught=window._errorCatched=function(fn){return typeof fn==="function"?fn:noop};
window.waitGlobalInitialized=window._waitGlobalInitialized=function(name){
  return new Promise(function(resolve){
    if(!name||_globalInitialized[name]){resolve();return}
    var attempts=0;
    var check=function(){
      if(window[name]||_globalInitialized[name]){_globalInitialized[name]=true;resolve();return}
      if(++attempts>100){resolve();return}
      setTimeout(check,50);
    };
    check();
  });
};
window.initializeGlobal=window._initializeGlobal=function(name){_globalInitialized[name]=true;return Promise.resolve()};
window.reloadIframe=window._reloadIframe=function(){try{window.location.reload()}catch(e){}};
window.getIframeName=window._getIframeName=function(){
  var id=window.frameElement&&window.frameElement.id||window.name||window.__TH_IFRAME_ID;
  return id||("TH-iframe-"+Date.now());
};
window.getCurrentMessageId=window._getCurrentMessageId=function(){
  var name=window.getIframeName();
  var match=name&&name.match(/--(d+)--/);
  return match?parseInt(match[1],10):_msgId;
};
window.getScriptId=window._getScriptId=function(){
  var name=window.getIframeName();
  if(name&&name.startsWith("TH-script--")){
    var parts=name.split("--");
    return parts[2]||_scriptId;
  }
  return _scriptId;
};
window.getScriptName=window._getScriptName=function(){
  var name=window.getIframeName();
  if(name&&name.startsWith("TH-script--")){
    var parts=name.split("--");
    return parts[1]||"";
  }
  return "";
};
window.builtin=function(){return {}};

// ============ Misc API ============
window.toastr={success:noop,error:noop,warning:noop,info:noop,clear:noop,remove:noop};
window.saveSettingsDebounced=noop;
window.getRequestHeaders=function(){return {"Content-Type":"application/json"}};
window.sendMessage=window.sendSystemMessage=window.sendNarratorMessage=noop;

// ============ Global vars ============
// 创建一个安全的对象包装器，确保任何属性访问都不会返回 undefined
function createSafeObject(obj){
  if(!obj||typeof obj!=='object')return obj;
  return new Proxy(obj,{
    get:function(target,prop){
      var val=target[prop];
      // 如果属性不存在，返回安全的默认值
      if(val===undefined||val===null){
        // 根据属性名返回合适的默认值
        if(prop==='swipes'||prop==='swipe_info')return [""];
        if(prop==='swipe_id'||prop==='id'||prop==='mes_id')return 0;
        if(prop==='length')return target.length||0;
        if(prop==='data'||prop==='extra')return createSafeObject({swipes:[""],swipe_id:0});
        if(typeof prop==='string'&&!isNaN(parseInt(prop,10)))return "";
        return createSafeObject({});
      }
      // 如果是数组，确保可以安全访问
      if(Array.isArray(val)){
        return new Proxy(val,{
          get:function(arr,idx){
            if(idx==='length')return arr.length;
            if(!isNaN(parseInt(idx,10))){
              var i=parseInt(idx,10);
              return arr[i]!==undefined?arr[i]:"";
            }
            return arr[idx];
          }
        });
      }
      // 如果是对象，递归包装
      if(typeof val==='object'&&val!==null){
        return createSafeObject(val);
      }
      return val;
    }
  });
}

// 创建默认消息模板
function createDefaultMessage(id){
  var msg={
    id:id||0,
    mes_id:id||0,
    name:"Assistant",
    is_user:false,
    is_system:false,
    mes:"",
    message:"",
    // Swipe 相关
    swipes:[""],
    swipe_id:0,
    swipe_info:[{send_date:Date.now(),gen_started:Date.now(),gen_finished:Date.now(),extra:{}}],
    // 额外数据
    extra:{
      api:"openai",
      model:"gpt-4",
      swipes:[""],
      swipe_id:0
    },
    data:{
      stat_data:klona(_mvuData.stat_data||{}),
      display_data:klona(_mvuData.display_data||{}),
      swipes:[""],
      swipe_id:0
    },
    send_date:Date.now(),
    gen_started:Date.now(),
    gen_finished:Date.now(),
    // 更多可能被访问的属性
    force_avatar:null,
    original_avatar:null,
    is_name:true,
    is_hidden:false
  };
  return createSafeObject(msg);
}

// 使用 Proxy 包装 chat 数组，确保访问任何索引都返回有效的消息对象
var _chatArray=[createDefaultMessage(0)];
window.chat=new Proxy(_chatArray,{
  get:function(target,prop){
    // 如果是数字索引
    if(!isNaN(parseInt(prop,10))){
      var idx=parseInt(prop,10);
      // 如果索引不存在，返回默认消息对象
      if(idx<0||idx>=target.length){
        return createDefaultMessage(idx);
      }
      // 确保消息对象有 swipes 数组
      var msg=target[idx];
      if(!msg.swipes)msg.swipes=[""];
      if(typeof msg.swipe_id!=="number")msg.swipe_id=0;
      return msg;
    }
    // 其他属性正常返回
    return target[prop];
  },
  set:function(target,prop,value){
    target[prop]=value;
    return true;
  }
});
window.chat_metadata={};
window.characters=[];
window.this_chid=0;
window.name1="User";
window.name2="Assistant";
window.extension_settings={variables:{global:{}}};
window.getApiUrl=function(){return ""};

// ============ 更多全局变量（角色卡脚本可能直接访问）============
window.active_character=0;
window.selected_group=null;
window.is_group_generating=false;
window.is_send_press=false;
window.is_gen_pressed=false;
window.count_view_mes=1; // 至少有一条消息
window.generation_started=null;
window.swipes=true; // 启用 swipes 功能
window.swipe_right=noop;
window.swipe_left=noop;

// 当前选中的消息 ID（用于 swipe）
window.editable_mes_id=0;

// 获取当前消息的 swipes（同步版本）
window.getCurrentSwipes=function(){
  var mesId=window.count_view_mes>0?window.count_view_mes-1:0;
  var msg=window.chat[mesId];
  return msg&&msg.swipes?msg.swipes:[""];
};

// 获取当前 swipe ID（同步版本）
window.getCurrentSwipeId=function(){
  var mesId=window.count_view_mes>0?window.count_view_mes-1:0;
  var msg=window.chat[mesId];
  return msg&&typeof msg.swipe_id==="number"?msg.swipe_id:0;
};

// 获取最后一条消息（同步版本，角色卡脚本常用）
window.getLastMessage=function(){
  var mesId=window.chat.length>0?window.chat.length-1:0;
  return window.chat[mesId];
};

// 获取指定索引的消息（同步版本）
window.getMessage=function(mesId){
  return window.chat[mesId]||window.chat[0];
};

// 获取消息的 swipes（同步版本）
window.getSwipesSync=function(mesId){
  var msg=window.chat[mesId];
  if(!msg)return [""];
  if(!msg.swipes)msg.swipes=[""];
  return msg.swipes;
};

// 切换 swipe（同步版本）
window.switchSwipeSync=function(mesId,swipeId){
  var msg=window.chat[mesId];
  if(msg){
    if(!msg.swipes)msg.swipes=[""];
    msg.swipe_id=Math.min(Math.max(0,swipeId||0),msg.swipes.length-1);
    if(msg.swipes[msg.swipe_id]!==undefined){
      msg.mes=msg.swipes[msg.swipe_id];
      msg.message=msg.swipes[msg.swipe_id];
    }
  }
  return msg;
};

// SAM_data 兼容（某些角色卡脚本需要）
window.SAM_data={static:{},dynamic:{},config:{}};
window.modules=window.online_status="";
window.power_user={};
window.oai_settings={};
window.nai_settings={};
window.system_message_types={NARRATOR:"narrator"};
window.event_types={MESSAGE_SENT:"message_sent",MESSAGE_RECEIVED:"message_received",USER_MESSAGE_RENDERED:"user_message_rendered",CHARACTER_MESSAGE_RENDERED:"character_message_rendered"};
window.eventSource=evs;
window.messageFormatting=function(m){return m};
window.substituteParamsExtended=function(s){return s||""};
window.addOneMessage=noop;
window.reloadCurrentChat=noopPromise;
window.saveChatConditional=noopPromise;
window.showSwipeButtons=noop;

// ============ 更多 Swipe 相关全局函数 ============
// 获取消息的 swipe（确保返回有效数组）
window.getMessageSwipes=function(mesId){
  var msg=window.chat[mesId];
  if(msg&&msg.swipes)return msg.swipes;
  return [""];
};
// 获取当前 swipe ID
window.getMessageSwipeId=function(mesId){
  var msg=window.chat[mesId];
  return msg&&typeof msg.swipe_id==="number"?msg.swipe_id:0;
};
// 切换到指定 swipe
window.switchToSwipe=function(mesId,swipeId){
  var msg=window.chat[mesId];
  if(msg){
    msg.swipe_id=swipeId||0;
    if(msg.swipes&&msg.swipes[msg.swipe_id]){
      msg.mes=msg.swipes[msg.swipe_id];
      msg.message=msg.swipes[msg.swipe_id];
    }
  }
  return Promise.resolve();
};
// 生成新的 swipe
window.generateSwipe=function(mesId){
  return Promise.resolve("");
};
// 删除 swipe
window.deleteSwipeAt=function(mesId,swipeId){
  var msg=window.chat[mesId];
  if(msg&&msg.swipes&&swipeId>=0&&swipeId<msg.swipes.length){
    msg.swipes.splice(swipeId,1);
    if(msg.swipe_id>=msg.swipes.length){
      msg.swipe_id=Math.max(0,msg.swipes.length-1);
    }
  }
  return Promise.resolve();
};

// ============ TavernHelper object ============
window.TavernHelper={
  _th_impl:{_init:noop,_log:noop,_clearLog:noop,writeExtensionField:noop},
  _bind:{
    _eventOn:eventOn,_eventOnButton:eventOn,_eventMakeLast:eventMakeLast,
    _eventMakeFirst:eventMakeFirst,_eventOnce:eventOnce,_eventEmit:eventEmit,
    _eventEmitAndWait:eventEmitAndWait,_eventRemoveListener:eventRemoveListener,
    _eventClearEvent:eventClearEvent,_eventClearListener:eventClearListener,_eventClearAll:eventClearAll,
    _initializeGlobal:window._initializeGlobal,_waitGlobalInitialized:window._waitGlobalInitialized,
    _registerMacroLike:window._registerMacroLike,
    _getButtonEvent:getButtonEvent,_getScriptButtons:window._getScriptButtons,
    _replaceScriptButtons:window._replaceScriptButtons,_updateScriptButtonsWith:window._updateScriptButtonsWith,
    _appendInexistentScriptButtons:window._appendInexistentScriptButtons,_getScriptName:window._getScriptName,
    _getScriptInfo:window._getScriptInfo,_replaceScriptInfo:window._replaceScriptInfo,
    _getVariables:window._getVariables,_getAllVariables:window._getAllVariables,
    _replaceVariables:window._replaceVariables,_updateVariablesWith:window._updateVariablesWith,
    _insertOrAssignVariables:window._insertOrAssignVariables,_insertVariables:window._insertVariables,
    _deleteVariable:window._deleteVariable,
    _reloadIframe:window._reloadIframe,_errorCatched:window._errorCatched,
    _getIframeName:window._getIframeName,_getScriptId:window._getScriptId,_getCurrentMessageId:window._getCurrentMessageId
  },
  // Event methods
  eventOn:eventOn,eventOnce:eventOnce,eventEmit:eventEmit,eventEmitAndWait:eventEmitAndWait,
  eventMakeLast:eventMakeLast,eventMakeFirst:eventMakeFirst,eventRemoveListener:eventRemoveListener,
  eventClearEvent:eventClearEvent,eventClearListener:eventClearListener,eventClearAll:eventClearAll,
  getButtonEvent:getButtonEvent,
  // Slash commands
  triggerSlash:window.triggerSlash,triggerSlashWithResult:window.triggerSlash,
  // Chat messages
  getChatMessages:window.getChatMessages,setChatMessages:window.setChatMessages,setChatMessage:window.setChatMessage,
  createChatMessages:window.createChatMessages,deleteChatMessages:window.deleteChatMessages,rotateChatMessages:window.rotateChatMessages,
  // Variables
  getVariables:window.getVariables,getAllVariables:window.getAllVariables,replaceVariables:window.replaceVariables,
  updateVariablesWith:window.updateVariablesWith,insertVariables:window.insertVariables,
  insertOrAssignVariables:window.insertOrAssignVariables,deleteVariable:window.deleteVariable,
  registerVariableSchema:window.registerVariableSchema,
  // Generate
  generate:window.generate,generateRaw:window.generateRaw,stopGenerationById:window.stopGenerationById,stopAllGeneration:window.stopAllGeneration,
  builtin_prompt_default_order:window.builtin_prompt_default_order,
  // Utils
  waitGlobalInitialized:window.waitGlobalInitialized,initializeGlobal:window.initializeGlobal,
  errorCatched:window.errorCatched,getLastMessageId:window.getLastMessageId,getMessageId:window.getMessageId,
  substitudeMacros:window.substitudeMacros,
  // Constants
  tavern_events:window.tavern_events,iframe_events:window.iframe_events,builtin:window.builtin,
  // Lorebook/Worldbook
  getLorebookEntries:window.getLorebookEntries,getWorldbook:window.getWorldbook,getWorldbookNames:window.getWorldbookNames,
  // Character
  getCharacterNames:window.getCharacterNames,getCurrentCharacterName:window.getCurrentCharacterName,
  getCharacter:window.getCharacter,createCharacter:window.createCharacter,
  // Display
  formatAsDisplayedMessage:window.formatAsDisplayedMessage,retrieveDisplayedMessage:window.retrieveDisplayedMessage,
  refreshOneMessage:window.refreshOneMessage,
  // Audio
  audioEnable:window.audioEnable,playAudio:window.playAudio,pauseAudio:window.pauseAudio,
  getAudioList:window.getAudioList,getAudioSettings:window.getAudioSettings,
  // Version
  getTavernHelperVersion:window.getTavernHelperVersion,getFrontendVersion:window.getFrontendVersion,
  getTavernVersion:window.getTavernVersion,
  // Popup
  Popup:Popup,POPUP_TYPE:POPUP_TYPE,POPUP_RESULT:POPUP_RESULT,callGenericPopup:ctx.callGenericPopup
};

// ============ EjsTemplate 兼容 ============
window.EjsTemplate={
  evalTemplate:function(code,context,options){return Promise.resolve(code||"")},
  prepareContext:function(additional,last_message_id){return Promise.resolve(additional||{})},
  getSyntaxErrorInfo:function(code,output_line_count){return Promise.resolve("")},
  allVariables:function(end_message_id){
    var result={};
    Object.keys(_variables).forEach(function(k){Object.assign(result,_variables[k])});
    return result;
  },
  getFeatures:function(){return {enabled:false}},
  setFeatures:noop,
  resetFeatures:noop
};

// ============ YAML 兼容 ============
// 简单的 YAML 解析器，处理常见的 YAML 格式
window.YAML={
  parse:function(str){
    if(!str)return {};
    try{
      // 预处理：将 tab 替换为 2 个空格（YAML 不允许 tab 缩进）
      var processed=str.replace(/	/g,'  ');

      // 尝试 JSON 解析（如果是 JSON 格式）
      if(processed.trim().startsWith('{')||processed.trim().startsWith('[')){
        return JSON.parse(processed);
      }

      // 简单的 YAML 解析（支持基本格式）
      var result={};
      var lines=processed.split('\\n');
      var stack=[{obj:result,indent:-1}];
      var currentArray=null;

      for(var i=0;i<lines.length;i++){
        var line=lines[i];
        var trimmed=line.trim();
        if(!trimmed||trimmed.startsWith('#'))continue;

        // 计算缩进
        var indent=0;
        while(indent<line.length&&line[indent]===' ')indent++;

        // 处理数组项
        if(trimmed.startsWith('- ')){
          var value=trimmed.slice(2).trim();
          // 找到当前层级的父对象
          while(stack.length>1&&stack[stack.length-1].indent>=indent){
            stack.pop();
          }
          var parent=stack[stack.length-1].obj;
          if(Array.isArray(parent)){
            if(value.includes(': ')){
              var obj={};
              var kv=value.split(': ');
              obj[kv[0].trim()]=parseYamlValue(kv.slice(1).join(': ').trim());
              parent.push(obj);
              stack.push({obj:obj,indent:indent});
            }else{
              parent.push(parseYamlValue(value));
            }
          }
          continue;
        }

        // 处理键值对
        var colonIdx=trimmed.indexOf(': ');
        if(colonIdx===-1)colonIdx=trimmed.indexOf(':');
        if(colonIdx>0){
          var key=trimmed.slice(0,colonIdx).trim();
          var value=trimmed.slice(colonIdx+1).trim();

          // 弹出缩进更深或相等的层级
          while(stack.length>1&&stack[stack.length-1].indent>=indent){
            stack.pop();
          }
          var parent=stack[stack.length-1].obj;

          if(!value||value===''||value===':'||trimmed.endsWith(':')){
            // 嵌套对象或数组
            var nextLine=lines[i+1];
            if(nextLine&&nextLine.trim().startsWith('- ')){
              parent[key]=[];
              stack.push({obj:parent[key],indent:indent});
            }else{
              parent[key]={};
              stack.push({obj:parent[key],indent:indent});
            }
          }else{
            parent[key]=parseYamlValue(value);
          }
        }
      }

      return result;
    }catch(e){
      console.warn('[YAML.parse] error:',e.message);
      return {};
    }
  },
  stringify:function(obj){return JSON.stringify(obj,null,2)}
};

function parseYamlValue(v){
  if(!v)return '';
  v=v.trim();
  if(v==='true')return true;
  if(v==='false')return false;
  if(v==='null'||v==='~')return null;
  if(/^-?\\d+$/.test(v))return parseInt(v,10);
  if(/^-?\\d+\\.\\d+$/.test(v))return parseFloat(v);
  // 移除引号
  if((v.startsWith('"')&&v.endsWith('"'))||(v.startsWith("'")&&v.endsWith("'"))){
    return v.slice(1,-1);
  }
  return v;
}

// ============ jsyaml 代理已在文件开头通过 Object.defineProperty 实现 ============
// 这里不再需要额外的代理代码

// ============ showdown 兼容 ============
window.showdown={
  Converter:function(){
    this.makeHtml=function(text){return text||""};
    this.setOption=noop;
  }
};

// ============ zod (z) 兼容 ============
window.z={
  string:function(){return this},
  number:function(){return this},
  boolean:function(){return this},
  object:function(schema){return this},
  array:function(schema){return this},
  optional:function(){return this},
  nullable:function(){return this},
  default:function(v){return this},
  parse:function(v){return v},
  safeParse:function(v){return {success:true,data:v}},
  toJSONSchema:function(){return {}}
};

// HTMLMediaElement play compatibility
var _origPlay=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){return _origPlay.apply(this,arguments).catch(function(){})};

// ============ 自动提取并执行 _.set() 命令 ============
// 在页面加载完成后，从所有 <script> 标签中提取 _.set() 命令并执行
// 这样即使 YAML 解析失败，也能从 HTML 脚本中获取状态数据
function autoExtractAndExecuteSetCommands(){
  try{
    var scripts=document.querySelectorAll("script");
    var setRegex=/_\\.set\\s*\\(\\s*(['"\`])([^'"\`]+)\\1\\s*,\\s*([^,)]+)(?:\\s*,\\s*([^)]+))?\\s*\\)/g;
    var count=0;
    for(var i=0;i<scripts.length;i++){
      var text=scripts[i].textContent||"";
      var match;
      while((match=setRegex.exec(text))!==null){
        var path=match[2];
        var valueStr=(match[4]||match[3]).trim();
        var value;
        try{
          // 尝试 JSON 解析
          value=JSON.parse(valueStr);
        }catch(e){
          // 去掉引号作为字符串
          value=valueStr.replace(/^['"\`]|['"\`]$/g,"");
        }
        // 调用 _.set 来设置值
        if(window._&&window._.set){
          window._.set(path,value);
          count++;
        }
      }
    }
    if(count>0){
      console.log("[autoExtractAndExecuteSetCommands] executed",count,"_.set commands");
    }
  }catch(e){
    console.warn("[autoExtractAndExecuteSetCommands] error:",e);
  }
}

// 触发 DOMContentLoaded 和 load 事件，确保脚本不会卡住
if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",function(){
    // 先执行自动提取，再触发事件
    autoExtractAndExecuteSetCommands();
    window.dispatchEvent(new Event("DOMContentLoaded"));
  });
}else{
  setTimeout(function(){
    // 先执行自动提取
    autoExtractAndExecuteSetCommands();
    try{window.dispatchEvent(new Event("DOMContentLoaded"))}catch(e){}
    try{window.dispatchEvent(new Event("load"))}catch(e){}
  },0);
}

// Lodash compatibility (if not loaded)
if(typeof window._==="undefined"){
  window._={
    get:function(o,p,d){try{var k=Array.isArray(p)?p:p.split(".");for(var i=0;i<k.length;i++){o=o[k[i]];if(o===undefined)return d}return o}catch(e){return d}},
    set:function(o,p,v){
      // 如果第一个参数是字符串（路径），则设置到 _mvuData.stat_data 和 _variables.chat
      if(typeof o==="string"){
        var path=o;
        var newVal=v!==undefined?v:p;
        var k=path.split(".");
        // 设置到 _mvuData.stat_data
        var target=_mvuData.stat_data;
        for(var i=0;i<k.length-1;i++){
          if(!target[k[i]])target[k[i]]={};
          target=target[k[i]];
        }
        target[k[k.length-1]]=newVal;
        // 同步到 display_data
        if(!_mvuData.display_data)_mvuData.display_data={};
        var dt=_mvuData.display_data;
        for(var j=0;j<k.length-1;j++){
          if(!dt[k[j]])dt[k[j]]={};
          dt=dt[k[j]];
        }
        dt[k[k.length-1]]=newVal;
        // 同步到 _variables.chat（关键！让 getAllVariables 能获取到数据）
        if(!_variables.chat)_variables.chat={};
        var vc=_variables.chat;
        for(var m=0;m<k.length-1;m++){
          if(!vc[k[m]])vc[k[m]]={};
          vc=vc[k[m]];
        }
        vc[k[k.length-1]]=newVal;
        console.log("[_.set] path:",path,"value:",newVal);
        return _mvuData;
      }
      // 正常的对象属性设置
      var k=Array.isArray(p)?p:p.split(".");
      for(var i=0;i<k.length-1;i++){if(!o[k[i]])o[k[i]]={};o=o[k[i]]}
      o[k[k.length-1]]=v;
      return o;
    },
    has:function(o,p){return this.get(o,p)!==undefined},
    unset:function(o,p){var k=Array.isArray(p)?p:p.split(".");for(var i=0;i<k.length-1;i++){o=o[k[i]];if(!o)return false}delete o[k[k.length-1]];return true},
    merge:function(){var r={};for(var i=0;i<arguments.length;i++){Object.assign(r,arguments[i])}return r},
    mergeWith:function(o,s,c){Object.keys(s||{}).forEach(function(k){o[k]=c?c(o[k],s[k],k):s[k]});return o},
    clamp:function(n,l,u){return Math.min(Math.max(n,l),u)},
    range:function(s,e){var r=[];if(e===undefined){e=s;s=0}for(var i=s;i<e;i++)r.push(i);return r},
    times:function(n,f){var r=[];for(var i=0;i<n;i++)r.push(f(i));return r},
    constant:function(v){return function(){return v}},
    sortBy:function(a,k){return a.slice().sort(function(x,y){var xv=typeof k==="function"?k(x):x[k];var yv=typeof k==="function"?k(y):y[k];return xv>yv?1:-1})},
    groupBy:function(a,k){var r={};a.forEach(function(i){var g=typeof k==="function"?k(i):i[k];if(!r[g])r[g]=[];r[g].push(i)});return r},
    pullAt:function(a,i){i.sort(function(x,y){return y-x}).forEach(function(idx){a.splice(idx,1)})},
    inRange:function(n,s,e){if(e===undefined){e=s;s=0}return n>=s&&n<e},
    isArray:Array.isArray,
    isPlainObject:function(o){return o&&typeof o==="object"&&!Array.isArray(o)},
    isString:function(v){return typeof v==="string"},
    isNumber:function(v){return typeof v==="number"},
    isFunction:function(v){return typeof v==="function"},
    isNil:function(v){return v===null||v===undefined},
    isEmpty:function(v){if(v==null)return true;if(Array.isArray(v)||typeof v==="string")return v.length===0;return Object.keys(v).length===0},
    filter:function(a,f){return a.filter(f)},
    map:function(a,f){return a.map(f)},
    find:function(a,f){return a.find(f)},
    findIndex:function(a,f){return a.findIndex(f)},
    forEach:function(a,f){a.forEach(f)},
    reduce:function(a,f,init){return a.reduce(f,init)},
    every:function(a,f){return a.every(f)},
    some:function(a,f){return a.some(f)},
    includes:function(a,v){return a.includes(v)},
    max:function(a){return Math.max.apply(null,a)},
    min:function(a){return Math.min.apply(null,a)},
    sum:function(a){return a.reduce(function(s,v){return s+v},0)},
    first:function(a){return a[0]},
    last:function(a){return a[a.length-1]},
    head:function(a){return a[0]},
    tail:function(a){return a.slice(1)},
    take:function(a,n){return a.slice(0,n||1)},
    drop:function(a,n){return a.slice(n||1)},
    flatten:function(a){return a.flat()},
    flattenDeep:function(a){return a.flat(Infinity)},
    uniq:function(a){return Array.from(new Set(a))},
    compact:function(a){return a.filter(Boolean)},
    reverse:function(a){return a.slice().reverse()},
    concat:function(){return Array.prototype.concat.apply([],arguments)},
    chunk:function(a,s){var r=[];for(var i=0;i<a.length;i+=s)r.push(a.slice(i,i+s));return r},
    pick:function(o,keys){var r={};keys.forEach(function(k){if(o&&o[k]!==undefined)r[k]=o[k]});return r},
    omit:function(o,keys){var r=Object.assign({},o);keys.forEach(function(k){delete r[k]});return r},
    keys:function(o){return Object.keys(o||{})},
    values:function(o){return Object.values(o||{})},
    entries:function(o){return Object.entries(o||{})},
    fromPairs:function(a){var r={};a.forEach(function(p){r[p[0]]=p[1]});return r},
    toPairs:function(o){return Object.entries(o||{})},
    assign:Object.assign,
    defaults:function(o){for(var i=1;i<arguments.length;i++){var s=arguments[i];Object.keys(s||{}).forEach(function(k){if(o[k]===undefined)o[k]=s[k]})}return o},
    clone:function(v){return JSON.parse(JSON.stringify(v))},
    cloneDeep:function(v){return JSON.parse(JSON.stringify(v))},
    debounce:function(f,w){var t;return function(){var a=arguments;clearTimeout(t);t=setTimeout(function(){f.apply(null,a)},w)}},
    throttle:function(f,w){var t=0;return function(){var n=Date.now();if(n-t>=w){t=n;f.apply(null,arguments)}}},
    noop:function(){},
    identity:function(v){return v},
    update:function(o,p,f){var v=this.get(o,p);this.set(o,p,f(v));return o}
  };
}
})();
<\/script>
<script src="https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.global.prod.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/lodash@4.17.21/lodash.min.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/toastr@2.1.4/build/toastr.min.js"><\/script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/toastr@2.1.4/build/toastr.min.css">
<script>
// Ensure $ is set after jQuery loads
if(typeof jQuery!=="undefined"&&typeof window.$==="undefined"){window.$=jQuery}
// Ensure toastr is available
if(typeof toastr==="undefined"){
  window.toastr={success:function(){},error:function(){},warning:function(){},info:function(){},clear:function(){},remove:function(){}};
}
// YAML stub (if scripts need it)
if(typeof window.YAML==="undefined"){
  window.YAML={parse:function(s){try{return JSON.parse(s)}catch(e){return s}},stringify:function(o){return JSON.stringify(o)}};
}
// showdown stub (if scripts need it)
if(typeof window.showdown==="undefined"){
  window.showdown={Converter:function(){this.makeHtml=function(s){return s||""}}};
}
// EjsTemplate stub
if(typeof window.EjsTemplate==="undefined"){
  window.EjsTemplate={render:function(t,d){return t||""}};
}
// Zod stub (z)
if(typeof window.z==="undefined"){
  window.z={object:function(){return this},string:function(){return this},number:function(){return this},boolean:function(){return this},array:function(){return this},optional:function(){return this},parse:function(v){return v}};
}
<\/script>`}function sr(e,t={}){if(!e||typeof e!="string")return e;const{userName:r="用户",charName:s="角色",userInfo:n={},characterInfo:a={},lastUserMessage:i=""}=t;let l=e;return l=l.replace(/\{\{user\}\}/gi,r).replace(/\{\{char\}\}/gi,s).replace(/\{\{User\}\}/g,r).replace(/\{\{Char\}\}/g,s).replace(/\{\{lastUserMessage\}\}/gi,i).replace(/\{\{lastMessage\}\}/gi,i).replace(/\{\{time\}\}/gi,new Date().toLocaleTimeString()).replace(/\{\{date\}\}/gi,new Date().toLocaleDateString()).replace(/\{\{weekday\}\}/gi,()=>["日","一","二","三","四","五","六"][new Date().getDay()]||"日").replace(/\{\{isotime\}\}/gi,()=>new Date().toISOString()).replace(/\{\{isodate\}\}/gi,()=>new Date().toISOString().split("T")[0]||"").replace(/\{\{idle_duration\}\}/gi,"0").replace(/\{\{random\}\}/gi,()=>Math.random().toString()).replace(/\{\{roll:(\d+)\}\}/gi,(o,u)=>String(Math.floor(Math.random()*parseInt(u,10))+1)).replace(/\{\{random:(\d+)-(\d+)\}\}/gi,(o,u,c)=>{const d=parseInt(u,10),p=parseInt(c,10);return String(Math.floor(Math.random()*(p-d+1))+d)}).replace(/\{\{newline\}\}/gi,`
`).replace(/\{\{trim\}\}/gi,"").replace(/\{\{noop\}\}/gi,""),l=l.replace(/\{\{user_avatar\}\}/gi,n?.avatar||"").replace(/\{\{char_avatar\}\}/gi,a?.avatar||a?.image||"").replace(/\{\{persona\}\}/gi,n?.username||r).replace(/\{\{description\}\}/gi,a?.description||"").replace(/\{\{personality\}\}/gi,a?.personality||"").replace(/\{\{scenario\}\}/gi,a?.scenario||"").replace(/\{\{char_name\}\}/gi,a?.name||s).replace(/\{\{user_name\}\}/gi,n?.username||r),l=l.replace(/\{\{getvar::([^}]+)\}\}/gi,()=>""),l}function ir(e){if(!e)return e;const t=/min-height\s*:\s*[^;{}]*\d+(?:\.\d+)?vh/gi.test(e),r=/style\s*=\s*(["'])[\s\S]*?min-height\s*:\s*[^;]*?\d+(?:\.\d+)?vh[\s\S]*?\1/gi.test(e),s=/(\.style\.minHeight\s*=\s*(["']))([\s\S]*?vh)(\2)/gi.test(e)||/(setProperty\s*\(\s*(["'])min-height\2\s*,\s*(["']))([\s\S]*?vh)(\3\s*\))/gi.test(e);if(!t&&!r&&!s)return e;const n="var(--TH-viewport-height, 100vh)",a=i=>i.replace(/(\d+(?:\.\d+)?)vh\b/gi,(l,o)=>{const u=parseFloat(o);return isFinite(u)?u===100?n:`calc(${n} * ${u/100})`:l});return e=e.replace(/(min-height\s*:\s*)([^;{}]*?\d+(?:\.\d+)?vh)(?=\s*[;}])/gi,(i,l,o)=>`${l}${a(o)}`),e=e.replace(/(style\s*=\s*(["']))([^"']*?)(\2)/gi,(i,l,o,u,c)=>{if(!/min-height\s*:\s*[^;]*vh/i.test(u))return i;const d=u.replace(/(min-height\s*:\s*)([^;]*?\d+(?:\.\d+)?vh)/gi,(p,h,f)=>`${h}${a(f)}`);return`${l}${d}${c}`}),e=e.replace(/(\.style\.minHeight\s*=\s*(["']))([\s\S]*?)(\2)/gi,(i,l,o,u,c)=>/\b\d+(?:\.\d+)?vh\b/i.test(u)?`${l}${a(u)}${c}`:i),e=e.replace(/(setProperty\s*\(\s*(["'])min-height\2\s*,\s*(["']))([\s\S]*?)(\3\s*\))/gi,(i,l,o,u,c,d)=>/\b\d+(?:\.\d+)?vh\b/i.test(c)?`${l}${a(c)}${d}`:i),e}function ar(e){return e?.avatar||"/static/images/default-avatar.png"}function or(e){return e?.avatar||e?.image||"/static/images/default-char.png"}function lr(){return`<script>
(function(){
  var style = document.documentElement.style;

  function updateViewportHeight() {
    var vh = window.innerHeight;
    style.setProperty('--TH-viewport-height', vh + 'px');
    style.setProperty('--viewport-height', vh + 'px');
  }

  updateViewportHeight();
  window.addEventListener('resize', updateViewportHeight);

  // 监听父窗口消息
  window.addEventListener('message', function(e) {
    if (e.data && (e.data.type === 'TH_UPDATE_VIEWPORT_HEIGHT' || e.data.type === 'update-viewport-height')) {
      updateViewportHeight();
    }
  });
})();
<\/script>`}function cr(){return`<script>
(function(){
  var scheduled = false;
  var lastHeight = 0;

  function measureAndPost() {
    scheduled = false;
    try {
      var body = document.body;
      var html = document.documentElement;
      if (!body || !html) return;

      var height = Math.max(
        body.scrollHeight || 0,
        body.offsetHeight || 0,
        html.scrollHeight || 0,
        html.offsetHeight || 0
      );

      if (!Number.isFinite(height) || height <= 0) return;
      if (height === lastHeight) return;
      lastHeight = height;

      // 直接设置 frameElement 高度
      if (window.frameElement) {
        window.frameElement.style.height = height + 'px';
      }

      // 同时通知父窗口
      window.parent.postMessage({
        type: 'iframe-height',
        height: height
      }, '*');
    } catch(e) {}
  }

  function postHeight() {
    if (scheduled) return;
    scheduled = true;
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(measureAndPost);
    } else {
      setTimeout(measureAndPost, 16);
    }
  }

  // 监听内容变化
  function observeChanges() {
    var body = document.body;
    if (!body) return;

    // ResizeObserver
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(postHeight).observe(body);
      new ResizeObserver(postHeight).observe(document.documentElement);
    }

    // MutationObserver
    new MutationObserver(postHeight).observe(body, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true
    });
  }

  // 初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      postHeight();
      observeChanges();
    });
  } else {
    postHeight();
    observeChanges();
  }

  // 图片/媒体加载后重新计算
  document.addEventListener('load', postHeight, true);

  // 窗口大小变化
  window.addEventListener('resize', postHeight);

  // 定时检查（兜底）
  setInterval(postHeight, 500);
})();
<\/script>`}function ur(){return`
<!-- 第三方库（同步加载） -->
<script src="https://cdn.jsdelivr.net/npm/vue@3.4.21/dist/vue.global.prod.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/lodash@4.17.21/lodash.min.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/toastr@2.1.4/build/toastr.min.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/js-yaml@4.1.0/dist/js-yaml.min.js"><\/script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/toastr@2.1.4/build/toastr.min.css">
<script>
// 确保 $ 和 toastr 可用
if(typeof jQuery!=="undefined"&&typeof window.$==="undefined"){window.$=jQuery}
if(typeof toastr==="undefined"){
  window.toastr={success:function(){},error:function(){},warning:function(){},info:function(){},clear:function(){},remove:function(){}};
}

// ============ 强制包装 js-yaml，确保不抛出异常 ============
(function(){
  // 如果 jsyaml 存在且未被包装，立即包装它
  if(typeof jsyaml!=='undefined'&&!jsyaml.__forceWrapped__){
    var _orig=jsyaml.load;
    var _origSafe=jsyaml.safeLoad;
    jsyaml.__forceWrapped__=true;

    jsyaml.load=function(str,opts){
      try{
        var processed=str?String(str).replace(/\\t/g,'  '):'';
        return _orig.call(jsyaml,processed,opts)||{};
      }catch(e){
        console.warn('[jsyaml.load] fallback to __safeYamlParse:',e.message);
        // 回退到宽松解析器
        if(typeof window.__safeYamlParse==='function'){
          return window.__safeYamlParse(str)||{};
        }
        return {};
      }
    };

    if(_origSafe){
      jsyaml.safeLoad=function(str,opts){
        try{
          var processed=str?String(str).replace(/\\t/g,'  '):'';
          return _origSafe.call(jsyaml,processed,opts)||{};
        }catch(e){
          console.warn('[jsyaml.safeLoad] fallback to __safeYamlParse:',e.message);
          // 回退到宽松解析器
          if(typeof window.__safeYamlParse==='function'){
            return window.__safeYamlParse(str)||{};
          }
          return {};
        }
      };
    }
    console.log('[jsyaml] force wrapped with fallback');
  }

  // 确保 YAML 对象可用且不抛出异常
  window.YAML={
    parse:function(str,opts){
      try{
        if(typeof jsyaml!=='undefined'&&jsyaml.load){
          return jsyaml.load(str,opts)||{};
        }
        // 回退到宽松解析器
        if(typeof window.__safeYamlParse==='function'){
          return window.__safeYamlParse(str)||{};
        }
        if(str&&(str.trim().charAt(0)==='{'||str.trim().charAt(0)==='[')){
          return JSON.parse(str);
        }
        return {};
      }catch(e){
        console.warn('[YAML.parse] error:',e.message);
        // 最后尝试宽松解析器
        if(typeof window.__safeYamlParse==='function'){
          return window.__safeYamlParse(str)||{};
        }
        return {};
      }
    },
    stringify:function(obj,opts){
      try{
        if(typeof jsyaml!=='undefined'&&jsyaml.dump){
          return jsyaml.dump(obj,opts);
        }
        return JSON.stringify(obj,null,2);
      }catch(e){
        return JSON.stringify(obj,null,2);
      }
    },
    load:function(str,opts){return this.parse(str,opts)},
    dump:function(obj,opts){return this.stringify(obj,opts)},
    safeLoad:function(str,opts){return this.parse(str,opts)}
  };
  console.log('[YAML] ready with fallback');
})();
<\/script>
`}function Y(e,t={}){const{userInfo:r={},characterInfo:s={},useBlobUrl:n=!1,baseUrl:a="",messageId:i="",includeThirdParty:l=!0,userName:o="",charName:u="",lastUserMessage:c=""}=t;let d=(e||"").replace(/\t/g,"  ");const p=sr(d,{userName:o||r?.username||"用户",charName:u||s?.name||"角色",userInfo:r,characterInfo:s,lastUserMessage:c}),h=ir(p),f=nr(),w=lr(),M=cr(),T=l?ur():"",k=ar(r),j=or(s),U=i?`TH-message--${i}`:`TH-iframe-${Date.now()}`;return`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
${n&&a?`<base href="${a}"/>`:""}
<style>
/* 基础重置 - 与 JS-Slash-Runner 保持一致 */
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0 !important;
  padding: 0 !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  max-width: 100% !important;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-size: 14px;
  line-height: 1.6;
  color: #333;
  background: transparent;
}

/* 媒体元素响应式 */
img, video, canvas, svg {
  max-width: 100% !important;
  height: auto !important;
}

/* 头像背景类 */
.user_avatar, .user-avatar {
  background-image: url('${k}');
  background-size: cover;
  background-position: center;
}
.char_avatar, .char-avatar {
  background-image: url('${j}');
  background-size: cover;
  background-position: center;
}

/* 响应式布局强制 */
.flex, .flexbox, [class*="flex"], [style*="flex"] { flex-wrap: wrap !important; }
.grid, [class*="grid"], [style*="grid"] { grid-template-columns: 1fr !important; }
[style*="display:flex"], [style*="display: flex"] { flex-direction: column !important; flex-wrap: wrap !important; }
[style*="flex-direction:row"], [style*="flex-direction: row"] { flex-direction: column !important; }
.flex>*, .flexbox>*, [class*="flex"]>*, [style*="flex"]>* { flex: 1 1 100% !important; min-width: 0 !important; max-width: 100% !important; }
[style*="width:50%"], [style*="width: 50%"], [style*="width:48%"], [style*="width: 48%"] { width: 100% !important; }

/* 滚动条美化 */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.2); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.3); }

/* 链接样式 */
a { color: #5E5B9D; text-decoration: none; }
a:hover { text-decoration: underline; }

/* 代码块样式 */
pre, code {
  font-family: 'SF Mono', Monaco, 'Cascadia Code', Consolas, monospace;
  font-size: 13px;
}
pre {
  background: rgba(0,0,0,0.03);
  padding: 12px;
  border-radius: 8px;
  overflow-x: auto;
  white-space: pre-wrap;
  word-wrap: break-word;
}
code {
  background: rgba(0,0,0,0.05);
  padding: 2px 6px;
  border-radius: 4px;
}
pre code {
  background: none;
  padding: 0;
}

/* 表格样式 */
table {
  border-collapse: collapse;
  width: 100%;
  margin: 8px 0;
}
th, td {
  border: 1px solid rgba(0,0,0,0.1);
  padding: 8px 12px;
  text-align: left;
}
th {
  background: rgba(0,0,0,0.03);
  font-weight: 600;
}

/* 按钮基础样式 */
button {
  cursor: pointer;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 14px;
  transition: all 0.2s ease;
}
button:hover {
  opacity: 0.9;
}
button:active {
  transform: scale(0.98);
}
</style>
${f}
${T}
${w}
${M}
<script>
// 设置 iframe 名称供脚本使用
window.__TH_IFRAME_ID = '${U}';
window.name = '${U}';
<\/script>
</head>
<body>
${h}
</body>
</html>`}m.setOptions({breaks:!0,gfm:!0});const dr={userName:"用户",charName:"角色",lastUserMessage:"",userInfo:{},characterInfo:{},messageId:""};function pr(e){if(!e||typeof e!="string")return{type:"empty"};const t=e.trim();if(/<div[^>]*class="[^"]*TH-render[^"]*"[^>]*>/i.test(e)){const n=Wt(e);if(n.length>0){const a=n[0];return n.length===1&&e.trim()===a.full.trim()?{type:"fullHtmlDoc",html:a.html}:{type:"nestedFrontend",html:e,frontends:n}}}const r=Jt(e);if(r&&C(r)){const n=Ie(e);return{type:n?"mixed":"fullHtmlDoc",text:n,html:r}}const s=Qt(e);if(s){const n=Ie(e);return{type:n?"mixed":"fullHtmlDoc",text:n,html:s}}if(C(t))return{type:"fullHtmlDoc",html:t};if(Ut(e)){const n=Ft(e);if(n.length>0)return{type:"nestedFrontend",html:e,frontends:n}}return qt(e)?{type:"dangerousHtml",html:e}:Gt(e)?{type:"dangerousHtml",html:e}:Yt(e)&&!Te(e)?{type:"htmlFragment",html:e}:Te(e)?{type:"markdown",content:e}:{type:"text",content:e}}function fr(e){if(!e)return e;const t=[];let r=e.replace(/```([^`]*)```/gs,(s,n)=>{const a=(n||"").trim();if(a.startsWith("html")||/<[^>]+>/.test(a))return s;const i=t.length;return t.push(a),`__STATBAR_${i}__`});return r=r.replace(/__STATBAR_(\d+)__/g,(s,n)=>{const a=t[parseInt(n,10)];return rr(a||"")}),r}function Ge(e,t){for(const[r,s]of Object.entries(t)){const n=e?`${e}.${r}`:r;typeof s=="object"&&s!==null&&!Array.isArray(s)?Ge(n,s):Be(n,s,"chat")}}function hr(e,t={}){if(!e)return{content:"",variables:{},variableHtml:""};let r=e;const{content:s,variables:n}=er(r);if(r=s,Object.keys(n).length>0)for(const[i,l]of Object.entries(n))typeof l=="object"&&l!==null?Ge(i,l):Be(i,l,"chat");r=Kt(r),r=Xt(r),r=K(r,t),r=fr(r);const a=Object.keys(n).length>0?tr(n):"";return{content:r,variables:n,variableHtml:a}}function gr(e,t={}){if(!e)return e;let r=e;return r=K(r,t),r=r.replace(/\r\n/g,`
`).replace(/\n/g,"<br>"),r}function mr(e,t={}){const r={...dr,...t},{role:s,content:n,id:a}=e||{},i=a||r.messageId||`msg_${Date.now()}`;if(!n)return{kind:"text",html:"",text:"",messageId:i,variables:{}};let l=Zt(n),o={},u="";if(s!=="user"){const p=hr(l,r);l=p.content,o=p.variables,u=p.variableHtml}const c=pr(l),d={userInfo:r.userInfo,characterInfo:r.characterInfo,messageId:i,userName:r.userName,charName:r.charName,lastUserMessage:r.lastUserMessage};switch(c.type){case"empty":return{kind:"text",html:"",text:"",messageId:i,variables:o,variableHtml:u};case"fullHtmlDoc":return{kind:"iframe",html:Y(c.html||"",d),messageId:i,variables:o,variableHtml:u};case"mixed":return{kind:"mixed",text:c.text||"",textHtml:Oe(c.text||"")||R(c.text||"").replace(/\n/g,"<br>"),html:Y(c.html||"",d),messageId:i,variables:o,variableHtml:u};case"dangerousHtml":return{kind:"iframe",html:Y(c.html||"",d),messageId:i,variables:o,variableHtml:u};case"nestedFrontend":return{kind:"nestedIframe",html:c.html||"",frontends:(c.frontends||[]).map((f,w)=>({full:f.full,iframe:Y(f.html,{...d,messageId:`${i}--${w}`})})),messageId:i,variables:o,variableHtml:u};case"htmlFragment":return{kind:"html",html:gr(c.html||"",r)+u,messageId:i,variables:o};case"markdown":const p=K(c.content||"",r);return{kind:"markdown",html:Oe(p)+u,messageId:i,variables:o};default:const h=K(c.content||"",r);return{kind:"html",html:R(h).replace(/\n/g,"<br>")+u,messageId:i,variables:o}}}const wr={key:0,class:"flex-1 min-h-[500px] max-h-[700px] rounded-2xl bg-gray-100 dark:bg-gray-800 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-700 transition-all hover:border-gray-400 dark:hover:border-gray-600"},vr={class:"flex-1 min-h-[500px] max-h-[700px] rounded-[2rem] border-[6px] border-gray-800 dark:border-gray-900 bg-gray-800 shadow-2xl overflow-hidden flex flex-col"},_r={key:0,class:"absolute inset-0 bg-gradient-to-b from-cyan-100 to-cyan-50 dark:from-gray-700 dark:to-gray-800"},br={class:"relative z-10 flex items-center justify-center px-4 py-3 bg-black/40 backdrop-blur-sm shrink-0"},kr={class:"text-center"},yr={class:"font-medium text-white text-sm drop-shadow-md"},xr={class:"flex-1 min-h-0 relative z-10 p-3 overflow-y-auto space-y-3"},Er={key:0,class:"flex items-center justify-center h-full"},Sr={key:1,class:"w-8 h-8 rounded-full mr-2 shrink-0 bg-gray-300 flex items-center justify-center self-start"},Ar={key:1,class:"iframe-wrap flex-1"},Pr=["srcdoc"],Tr={key:2,class:"flex-1"},Ir=["innerHTML"],Rr={class:"iframe-wrap"},Or=["srcdoc"],Cr={key:0},Dr=["innerHTML"],Mr={key:2,class:"flex justify-start"},Lr={key:1,class:"w-8 h-8 rounded-full mr-2 shrink-0 bg-gray-300 flex items-center justify-center self-start"},Nr={class:"bg-white/80 backdrop-blur rounded-lg p-3 text-sm text-gray-700 leading-relaxed max-w-[75%]"},jr={key:3,class:"flex items-center justify-center h-full"},$r={class:"relative z-10 p-3 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm shrink-0"},Vr={class:"flex items-center gap-2"},Hr={class:"w-9 h-9 rounded-full bg-cyan-500 flex items-center justify-center text-white shadow-md"},zr=qe({__name:"PhonePreview",props:{name:{default:"未命名角色"},backgroundImage:{default:""},avatarImage:{default:""},greetings:{default:()=>[]},chatHistory:{default:()=>[]},loading:{type:Boolean,default:!1},showToggle:{type:Boolean,default:!1}},emits:["preview"],setup(e,{expose:t,emit:r}){const s=h=>Ye.sanitize(h||""),n=r,a=e,i=we(!a.showToggle),l=be(()=>a.avatarImage||a.backgroundImage),o=be(()=>!a.chatHistory||a.chatHistory.length===0?[]:a.chatHistory.map(h=>{const f=mr({role:h.role,content:h.content});return f.kind==="iframe"||f.kind==="mixed"?{role:h.role,raw:h.content,kind:f.kind,html:f.html,text:s(f.text||"")}:{role:h.role,raw:h.content,kind:f.kind,html:s(f.html),text:s(f.text||"")}})),u=we(null),c=h=>{if(!h.data||h.data.type!=="iframe-height")return;const f=Number(h.data.height);!Number.isFinite(f)||f<=0||u.value?.querySelectorAll("iframe.iframe").forEach(w=>{w.contentWindow===h.source&&(w.style.height=Math.min(Math.max(f,400),4e3)+"px")})};Je(()=>window.addEventListener("message",c)),Qe(()=>window.removeEventListener("message",c));const d=()=>{i.value=!0,n("preview")},p=()=>{i.value=!1,Xe(()=>{console.log("nextTick后 showPreview:",i.value)})};return t({showPreview:i,handlePreview:d,closePreview:p}),(h,f)=>{const w=Ue,M=Fe,T=We;return v(),_("div",{ref_key:"rootRef",ref:u,class:"shrink-0 flex flex-col h-full max-h-full overflow-hidden"},[e.showToggle&&!A(i)?(v(),_("div",wr,[P(w,{name:"i-lucide-eye",class:"w-12 h-12 text-gray-400 mb-4"}),f[0]||(f[0]=b("span",{class:"text-gray-500 dark:text-gray-400 mb-5 text-sm"},"点击预览聊天效果",-1)),P(M,{size:"sm",loading:e.loading,onClick:d},{leading:ve(()=>[P(w,{name:"i-lucide-eye",class:"w-4 h-4"})]),default:ve(()=>[re(" "+V(e.loading?"加载中...":"预览"),1)]),_:1},8,["loading"])])):L("",!0),!e.showToggle||A(i)?(v(),_(ne,{key:1},[b("div",vr,[b("div",{class:"flex-1 min-h-0 flex flex-col relative",style:Ze({backgroundImage:e.backgroundImage?`url(${e.backgroundImage})`:void 0,backgroundSize:"cover",backgroundPosition:"center"})},[e.backgroundImage?L("",!0):(v(),_("div",_r)),b("div",br,[b("div",kr,[b("div",yr,V(e.name||"未命名角色"),1),f[1]||(f[1]=b("div",{class:"text-xs text-cyan-300 flex items-center justify-center gap-1 mt-0.5"},[b("span",{class:"w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"}),re(" 24小时在线 ")],-1))])]),b("div",xr,[e.loading?(v(),_("div",Er,[P(w,{name:"i-lucide-loader-2",class:"animate-spin text-white text-2xl"})])):A(o).length>0?(v(!0),_(ne,{key:1},Ke(A(o),(k,j)=>(v(),_("div",{key:j,class:ke(["flex",k.role==="user"?"justify-end":"justify-start"])},[k.role!=="user"?(v(),_(ne,{key:0},[A(l)?(v(),_e(T,{key:0,src:A(l),alt:"",class:"w-8 h-8 rounded-full mr-2 shrink-0 object-cover self-start",loading:"lazy"},null,8,["src"])):(v(),_("div",Sr,[P(w,{name:"i-lucide-user",class:"w-4 h-4 text-gray-500"})]))],64)):L("",!0),k.kind==="iframe"?(v(),_("div",Ar,[b("iframe",{class:"iframe",srcdoc:k.html,sandbox:"allow-scripts allow-modals allow-forms",allow:"autoplay",referrerpolicy:"no-referrer"},null,8,Pr)])):k.kind==="mixed"?(v(),_("div",Tr,[k.text?(v(),_("div",{key:0,class:"bg-white/80 backdrop-blur rounded-lg p-2 text-sm text-gray-700 mb-2 message-content",innerHTML:k.text},null,8,Ir)):L("",!0),b("div",Rr,[b("iframe",{class:"iframe",srcdoc:k.html,sandbox:"allow-scripts allow-modals allow-forms",allow:"autoplay",referrerpolicy:"no-referrer"},null,8,Or)])])):(v(),_("div",{key:3,class:ke(["flex-1 max-w-[75%] rounded-lg p-2 text-sm",k.role==="user"?"bg-cyan-500 text-white":"bg-white/80 backdrop-blur text-gray-700"])},[k.kind==="text"?(v(),_("span",Cr,V(k.raw),1)):(v(),_("div",{key:1,class:"message-content",innerHTML:k.html},null,8,Dr))],2))],2))),128)):e.greetings&&e.greetings[0]?(v(),_("div",Mr,[A(l)?(v(),_e(T,{key:0,src:A(l),alt:"",class:"w-8 h-8 rounded-full mr-2 shrink-0 object-cover self-start",loading:"lazy"},null,8,["src"])):(v(),_("div",Lr,[P(w,{name:"i-lucide-user",class:"w-4 h-4 text-gray-500"})])),b("div",Nr,V(e.greetings[0].slice(0,200))+V(e.greetings[0].length>200?"...":""),1)])):(v(),_("div",jr,[...f[2]||(f[2]=[b("span",{class:"text-white/60 text-sm"},"暂无聊天记录",-1)])]))]),b("div",$r,[b("div",Vr,[f[3]||(f[3]=b("div",{class:"flex-1 bg-white dark:bg-gray-800 rounded-full px-4 py-2 text-sm text-gray-400"}," 说点什么... ",-1)),b("div",Hr,[P(w,{name:"i-lucide-send",class:"w-4 h-4"})])])])],4)]),e.showToggle?(v(),_("button",{key:0,class:"w-full mt-3 py-2 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors flex items-center justify-center gap-1.5",onClick:p},[P(w,{name:"i-lucide-eye-off",class:"w-3.5 h-3.5"}),f[4]||(f[4]=re(" 关闭预览 ",-1))])):L("",!0)],64)):L("",!0)],512)}}}),Wr=Object.assign(et(zr,[["__scopeId","data-v-d0e5a18e"]]),{__name:"AmusementPhonePreview"});export{Wr as _};
