// Acorde semantic tokens. Red text is reserved for actual errors.
export const acordeTokens={
 light:{canvas:"#F7F7F7",surface:"#FFFFFF",raised:"#EFEFEF",text:"#161616",muted:"#575757",line:"#E3E3E3",control:"#767676",error:"#A52E2D",signal:"#EFEFEF",signalEdge:"#E35F4D",focus:"#1559A6",action:"#F47C68",actionInk:"#161616",selection:"#D35B48",success:"#236848",shadow:"rgba(0,0,0,.08)",overlay:"rgba(0,0,0,.48)",disabledText:"#575757"},
 dark:{canvas:"#111111",surface:"#202020",raised:"#2B2B2B",text:"#F5F5F5",muted:"#BDBDBD",line:"#484848",control:"#797979",error:"#F3A0AE",signal:"#292929",signalEdge:"#E35F4D",focus:"#9CCBFF",action:"#FF8E79",actionInk:"#111111",selection:"#FF8E79",success:"#8BD2A7",shadow:"rgba(0,0,0,.32)",overlay:"rgba(0,0,0,.64)",disabledText:"#BDBDBD"},
 space:{micro:4,related:8,inline:12,field:16,group:24,section:32,large:48,scene:64,editorial:96},
 radius:{none:0,control:12,surface:20},size:{icon:20,iconSmall:16,iconLarge:24,port:6,control:48,compactTarget:44,field:48,divider:1,focus:2,focusOffset:3,route:1.5,routeActive:2},
 type:{caption:[12,16,400],label:[14,20,500],support:[14,20,400],body:[16,24,400],action:[16,24,500],component:[20,28,600],screen:[32,36,600],section:[40,44,600],metric:[48,52,600],display:[64,68,600],mono:[14,20,400]},
 layout:{phoneMin:320,phone:768,split:880,desktop:1200,wide:1920,ultra:3840,taskMax:1120,editorialMax:1600,gutter:[16,24,32],editorialGutter:[16,32,64],section:[32,48,64],editorialSection:[48,64,96],inset:[16,24],measure:65},
 motion:{instant:0,press:120,feedback:180,disclosure:240,overlay:240,ease:"cubic-bezier(.2,0,0,1)",reduced:0},layer:{base:0,sticky:10,dropdown:20,dialog:40,toast:50},
 depth:{flat:"none",raisedLight:"0 8px 24px -16px rgba(0,0,0,.22)",raisedDark:"0 8px 24px -16px rgba(0,0,0,.55)",conflict:"0 8px 32px -22px rgba(227,95,77,.34)",glassBlur:16,glassAlpha:.84,disabledOpacity:1},
 data:{barGap:8,chartMin:160,axis:12,grid:1,series:["#161616","#767676","#BDBDBD"],maxVisibleSeries:3,number:"tabular-nums"}
} as const
export function themeTokens(theme:"light"|"dark"){const t=acordeTokens[theme];return {...t,accent:t.action,selection:t.selection,signalEdge:t.action,brand:"#E35F4D"}}
export function referenceVars(theme:"light"|"dark"){const t=acordeTokens[theme];return Object.fromEntries(Object.entries({...t,ink:t.text,primary:t.action,"on-primary":t.actionInk,"signal-bg":t.signal,signal:t.text,accent:t.selection,"signal-edge":t.action,"error-bg":theme==="light"?"#F9E4E0":t.signal,subtle:t.muted}).map(([k,v])=>["--"+k,v]))}
