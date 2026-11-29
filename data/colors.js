// Data kode warna dari katalog PORTOFOLIO_WARNA (update Sept 2026). Mudah diedit pemilik.
window.BYLAW_COLORS = [
 {id:"merah",name:"Merah",pages:[8],codes:"PLA 03,PLA 01,MF030,LR04,BP094,C048,C011,CY055,MW05,MW04,LR05,W025,CY053,W030,BP-84"},
 {id:"pink",name:"Pink / Nude Pink",pages:[10],codes:"URJ14,C202,C002,C026,MF106,C027,C035,X015,URJ10,BP125,GV086,X043,C029,CY-17,CY-21,CY-16"},
 {id:"cream",name:"Cream / Nude Cream",pages:[12],codes:"RF171,MF047,MF029,X037,BP092,URJ19,URJ07,C018,RL51,RL59,CY15,M016"},
 {id:"coklat",name:"Coklat",pages:[14],codes:"BG12,C168,C030,C175,URJ022,URJ021,MF031,C017,C165,BP140,C051,C014,CY-50"},
 {id:"hijau",name:"Hijau",pages:[16],codes:"C064,C041,C075,C065,C055,BP130,C091,CY031,CY024,X17"},
 {id:"kuning",name:"Kuning",pages:[17],codes:"MF071,C045,A02,CY038,C014,C096,C056,M02,A36,CY-07,X01,CY-38"},
 {id:"biru",name:"Biru",pages:[19],codes:"GV055,GV057,GL402,C073,A06,BP134,MF085,X069,BP137,A45,MC24,C072,CY028,CY024,CY023"},
 {id:"ungu",name:"Ungu",pages:[20],note:"Khusus Cat Eye",codes:"C089,C085,X019"},
 {id:"hitam",name:"Hitam / Abu-abu",pages:[22],note:"Khusus Cat Eye",codes:"BP76,C003,C094,C002,RL46,X074,X073,CY-10,CY-11"},
 {id:"glitter",name:"Glitter",pages:[24],codes:"RLES,C036,MF064,X03,X06,X05,C032,MF092,APS03"},
 {id:"cateye",name:"Cat Eye",pages:[26,27,28],codes:"GB01,OP04,CS02,F02,TS05,TS23,RL14,X03,F03,OP05,F13,BP03,OP25,OP26,OP18,DG08,OP14,CS07,BP-HIJAU,F09,LS01,BP094,BP125,OP13,X01,X04,X06,CS08,BP-BIRU,X09,BP134,TS14,OP9,RL53,CS05,AW03,TS10,F16,JSM-X,JSM-B,RL10,XP01,CS-04"},
 {id:"as",name:"AS",pages:[31],codes:"0193,0306,0660,0686,0407,0661,0443,0508,0672,0409,0426,0916,0400,0701,0786,0056,0019,0229,0185"},
 {id:"macaroon",name:"Macaroon",pages:[29],codes:""}
].map(c=>({...c,codes:c.codes?c.codes.split(","):[]}));
