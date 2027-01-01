/* In-Process Inspection, version 1, made with the Eighteen67 App Studio 010127.0526. The app, its scripts and the web app settings. */
(function (id, names, make) { [TPL, TPLA].forEach(function (e) { e.ready(id, names, make); }); })("sxhksyi1uyb", ["@appConfig","@tabLooks","@tabMath","@recNumbers","@recNoLook","@zzThemeCodeMarker","@thmTheme","@tr","@thmSemPick","@thmColor","@thmHex","@thmFixColor","@thmStyle","@thmRadius","@thmTint","@thmLum","@thmBgOf","@thmInk","@thmBtnS","@thmBtn","@thmExtra","@thmEmpty","@thmSem","@thmSemIcon","@thmMark","@thmLayout","@thmFont","@thmMonth","@thmDate","@thmTime","@thmNum","@thmReq","@thmFlag","@thmLangFlagKey","@thmNote","@thmUnitFac","@thmUnitSym","@thmUnitAlt","@thmConv","@thmUnit","@thmIcon","@thmIcBuiltin","@atPageTile","@atActionButton","@atButtons","@atSegmented","@atLangFlags","@atPassFail","@atNumber","@atMillimeters","@atChip","@atNote","@atNotePlain","@atNotePrint","@atInitials","@atBarcode","@atDateTime","*changed_Characteristicschecked,Measured","*changed_Characteristicschecked,LowerLimit","*changed_Characteristicschecked,UpperLimit","*button_UPDATERESULTS","*LOAD"], function ($R) {"use strict";
var form=$R.form,shared=$R.shared,record=$R.record,user=$R.user,app=$R.app,str=$R.str,num=$R.num,add=$R.add,at=$R.at,must=$R.must,row=$R.row,cannotRun=$R.cannotRun,isDefined=$R.isDefined,on=$R.on,console=$R.console,split=$R.split,replace=$R.replace,arrayIndexOf=$R.arrayIndexOf,arrayJoin=$R.arrayJoin,indexOf=$R.indexOf,substr=$R.substr,pick=$R.pick,formatNumber=$R.formatNumber,isNumber=$R.isNumber,round=$R.round,random=$R.random,formatDate=$R.formatDate,friendlyDate=$R.friendlyDate,dateMs=$R.dateMs,dateDifference=$R.dateDifference,distance=$R.distance,formatText=$R.formatText,encodeURIComponent=$R.encodeURIComponent,showMessage=$R.showMessage,showConfirm=$R.showConfirm,showChoice=$R.showChoice,wait=$R.wait,httpRequest=$R.httpRequest,httpGet=$R.httpGet,serverRequest=$R.serverRequest,startGps=$R.startGps,stopGps=$R.stopGps,getPosition=$R.getPosition,getAddress=$R.getAddress,imageData=$R.imageData,sendEmail=$R.sendEmail,printForm=$R.printForm,openLink=$R.openLink,goTo=$R.goTo,$swap=$R.$swap,$K=$R.$K,$t=$R.$t,$arg=$R.$arg,$mf=$R.$mf,$mv=$R.$mv,$st=$R.$st,$e=$R.$e,$ea=$R.$ea,Math=$R.Math,JSON=$R.JSON,Object=$R.Object,parseInt=$R.parseInt,parseFloat=$R.parseFloat,isNaN=$R.isNaN,isFinite=$R.isFinite,decodeURIComponent=$R.decodeURIComponent,encodeURI=$R.encodeURI,decodeURI=$R.decodeURI,Date=$R.Date,Number=$R.Number,String=$R.String,Boolean=$R.Boolean,Array=$R.Array,Map=$R.Map,Set=$R.Set,RegExp=$R.RegExp,Error=$R.Error,Promise=$R.Promise,Intl=$R.Intl;
return (function(){
function appConfig(name = "") {$t(); // App settings from the Eighteen67 App Studio. Use @appConfig("proxyurl") etc.
  let val = "";
  if (name == "aiservice") {
    val = "anthropic";
  } else if (name == "aimodel") {
    val = "claude-sonnet-5-5";
  } else if (name == "aiurl") {
    val = "https://api.anthropic.com/v1/messages";
  } else if (name == "aikey") {
    val = "PASTE_YOUR_AI_KEY_HERE";
  } else if (name == "proxyurl") {
    val = "https://phone.test.invalid/helper";
  }
  return val;
;return "";}
function tabLooks() {$t();
  // Styled block looks, so the Eighteen67 App Studio can change a block later (comments only; nothing runs)
  // tbkx4xln8 {"id":"duotone","o":{"title":"In-Process Inspection","sub":"Dimensions and visual checks at set intervals on a line.","word":"Quality control","icon":"factory","font":"clean","size":"l","align":"left","corner":"rounded","shadow":true,"ipos":"left","iscale":"100","icol":"auto"},"v":{"split":"62","slant":"115"}}
  return "";
;return "";}
function tabMath() {$t();
  let mR;
  // Works out the results of this app, in order. Rows are read as #Group[row].Field (made by the Eighteen67 App Studio)
  if (Array.isArray(form.Characteristicschecked)) {
    for (let mI = 0, mIEnd = form.Characteristicschecked.length; mI < mIEnd; mI++) {$t();
      // In limits
      mR = "";
      let mK = 0;
      let mV1 = form.Characteristicschecked[$K(mI)].Measured;
      let mV2 = form.Characteristicschecked[$K(mI)].LowerLimit;
      if (isNumber(mV2)) {
        mV2 = mV2 * 1;
        mK = 1;
      } else {
        mV2 = -999999999;
      }
      let mV3 = form.Characteristicschecked[$K(mI)].UpperLimit;
      if (isNumber(mV3)) {
        mV3 = mV3 * 1;
        mK = 1;
      } else {
        mV3 = 999999999;
      }
      if (mK > 0 && isNumber(mV1)) {
        if ((((mV1 * 1) < (mV2 * 1)) || ((mV1 * 1) > (mV3 * 1)))) {
          mR = "Out";
        } else {
          mR = "In";
        }
      }
      row("Characteristicschecked", mI).InLimits = mR;
    }
  }
  // Characteristics out of limits
  let mN = 0;
  let mS = 0;
  let mLo = "";
  let mHi = "";
  let mPv = "";
  let mOk = 1;
  let mU = 0;
  let mD = 0;
  if (Array.isArray(form.Characteristicschecked)) {
    for (let mI = 0, mIEnd = form.Characteristicschecked.length; mI < mIEnd; mI++) {$t();
      let mT = 1;
      let mY = str(form.Characteristicschecked[$K(mI)].InLimits);
      if (mY != "Out") {
        mT = 0;
      }
      let mX = form.Characteristicschecked[$K(mI)].InLimits;
      if (mT == 1 && str(mX) != "" && str(mX) != "undefined") {
        mN = mN + 1;
      }
    }
  }
  mR = "";
  if (mOk == 1 && Array.isArray(form.Characteristicschecked)) {
    mR = mN;
  }
  form.CharacteristicsOutOfLimits = mR;
  return "";
;return "";}
function recNumbers(arg1 = "") {$t();
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"InspectionID","k":"InspectionIDFor","c":"","p":"IPI-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
  let rnWhy = str(arg1);
  let rnWeb = 1;
  if (rnWeb == 0) {
    let rnId = str(record.forminstanceid);
    let rnSaved = str(record.timestamp);
    if (rnId == "null" || rnId == "undefined") {
      rnId = "";
    }
    if (rnSaved == "null" || rnSaved == "undefined") {
      rnSaved = "";
    }
    let rnMiss = 0;
    let rnSay = "";
    let rnNow = str(form.InspectionID);
    let rnPart = split(str(form.InspectionIDFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.InspectionID = "";
        form.InspectionIDFor = "hidden";
      }
    } else if (rnKey == "hidden") {
      rnNew = 2;
    } else if (rnKey == "") {
      if (rnSaved == "") {
        rnNew = 2;
        rnOld = rnNow;
      }
    } else if (rnId == "" && rnKey != "new") {
      if (rnSaved == "") {
        rnNew = 2;
      }
    } else if (rnKey != rnId && rnKey != "new") {
      rnNew = 2;
    } else if (rnNow == "") {
      rnNew = 1;
      if (rnKey == "new" && rnId != "") {
        form.InspectionIDFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.InspectionIDFor = rnId;
    }
    if (rnNew == 2) {
      form.InspectionID = "";
      if (rnId == "") {
        form.InspectionIDFor = "new";
      } else {
        form.InspectionIDFor = rnId;
      }
      if (rnOld != "") {
        form.InspectionIDFor = str(form.InspectionIDFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.InspectionID = "TEST-0001";
      } else {
        form.InspectionID = "TEST-" + substr(random() + "0000", 2, 4);
      }
      if (rnOld != "" && rnId != "builder-preview") {
        rnSay = rnSay + "|" + rnOld;
      }
    }
    if (rnSay != "") {
      let rnT = "Record number";
      if (form.UserLanguage == "es") {
        rnT = "Numero de registro";
      }
      let rnM = "This record had a number typed in: ";
      if (form.UserLanguage == "es") {
        rnM = "Este registro tenia un numero escrito: ";
      }
      let rnM2 = ". It now gets its own from the counter, so no two records can share one.";
      if (form.UserLanguage == "es") {
        rnM2 = ". Ahora recibe el suyo del contador, para que no se repita ninguno.";
      }
      showMessage(rnT, rnM + arrayJoin(split(substr(rnSay, 1, 200), "|"), ", ") + rnM2, "OK");
    }
  }
  return "";
;return "";}
async function recNumbers$a(arg1 = "") {$t();
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"InspectionID","k":"InspectionIDFor","c":"","p":"IPI-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
  let rnWhy = str(arg1);
  let rnWeb = 1;
  if (rnWeb == 0) {
    let rnId = str(record.forminstanceid);
    let rnSaved = str(record.timestamp);
    if (rnId == "null" || rnId == "undefined") {
      rnId = "";
    }
    if (rnSaved == "null" || rnSaved == "undefined") {
      rnSaved = "";
    }
    let rnMiss = 0;
    let rnSay = "";
    let rnNow = str(form.InspectionID);
    let rnPart = split(str(form.InspectionIDFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.InspectionID = "";
        form.InspectionIDFor = "hidden";
      }
    } else if (rnKey == "hidden") {
      rnNew = 2;
    } else if (rnKey == "") {
      if (rnSaved == "") {
        rnNew = 2;
        rnOld = rnNow;
      }
    } else if (rnId == "" && rnKey != "new") {
      if (rnSaved == "") {
        rnNew = 2;
      }
    } else if (rnKey != rnId && rnKey != "new") {
      rnNew = 2;
    } else if (rnNow == "") {
      rnNew = 1;
      if (rnKey == "new" && rnId != "") {
        form.InspectionIDFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.InspectionIDFor = rnId;
    }
    if (rnNew == 2) {
      form.InspectionID = "";
      if (rnId == "") {
        form.InspectionIDFor = "new";
      } else {
        form.InspectionIDFor = rnId;
      }
      if (rnOld != "") {
        form.InspectionIDFor = str(form.InspectionIDFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.InspectionID = "TEST-0001";
      } else {
        form.InspectionID = "TEST-" + substr(random() + "0000", 2, 4);
      }
      if (rnOld != "" && rnId != "builder-preview") {
        rnSay = rnSay + "|" + rnOld;
      }
    }
    if (rnSay != "") {
      let rnT = "Record number";
      if (form.UserLanguage == "es") {
        rnT = "Numero de registro";
      }
      let rnM = "This record had a number typed in: ";
      if (form.UserLanguage == "es") {
        rnM = "Este registro tenia un numero escrito: ";
      }
      let rnM2 = ". It now gets its own from the counter, so no two records can share one.";
      if (form.UserLanguage == "es") {
        rnM2 = ". Ahora recibe el suyo del contador, para que no se repita ninguno.";
      }
      await showMessage(rnT, rnM + arrayJoin(split(substr(rnSay, 1, 200), "|"), ", ") + rnM2, "OK");
    }
  }
  return "";
;return "";}
function recNoLook(arg1 = "") {$t(); //#!render:Record Number
  // Record number, written by the builder: the number, or that it is pending
  let nlV = str(arg1);
  let nlK = str(form.InspectionIDFor);
  let nlC = "font-weight:700;";
  let nlN = "";
  let nlX = arrayJoin(split(arrayJoin(split(nlV, "&"), "&amp;"), "<"), "&lt;");
  if (nlV == "") {
    nlC = "font-style:italic;color:#6B7280;";
    if (nlK == "") {
      nlX = "No number";
      if (form.UserLanguage == "es") {
        nlX = "Sin numero";
      }
    } else {
      nlX = "Number pending";
      if (form.UserLanguage == "es") {
        nlX = "Numero pendiente";
      }
    }
  } else if (substr(nlV, 0, 4) == "TEST") {
    nlN = "Test number";
    if (form.UserLanguage == "es") {
      nlN = "Numero de prueba";
    }
  }
  let nlH = '<div style="font-size:16px;line-height:1.4;overflow-wrap:anywhere;' + nlC + '">' + nlX + "</div>";
  if (nlN != "") {
    nlH = nlH + '<div style="font-size:12px;color:#6B7280;">' + nlN + "</div>";
  }
  let result = { type: "html", html: nlH };
  return result;
;return "";}
function zzThemeCodeMarker() {$t();
  //======================================================================
  //======================================================================
  //
  //                       ADD THEME CODE HERE
  //
  //   Everything above this marker is the app's own code.
  //   Everything below it was built by the App Style Builder.
  //   To change the theme later, replace only what is below this marker.
  //
  //======================================================================
  //======================================================================
  return "";
;return "";}
function thmTheme(tK = "") {$t();
  // DESIGN-TIME THEME - every themed render function reads these values. Colors: p = primary, s = secondary or a #hex.
  // The layout is built into this file (k_indigoresist); to switch layouts, pick another theme in the builder.
  let tV = "";
  if (tK == "layout") {
    tV = "k_indigoresist";
  } else if (tK == "primary") {
    tV = "#263A7A";
  } else if (tK == "secondary") {
    tV = "#8FA3D9";
  } else if (tK == "style") {
    tV = "duo";
  } else if (tK == "date") {
    tV = "US";
  } else if (tK == "time") {
    tV = "12";
  } else if (tK == "pass") {
    tV = "#157A3C";
  } else if (tK == "fail") {
    tV = "#C8201F";
  } else if (tK == "na") {
    tV = "#8D99A6";
  } else if (tK == "logopos") {
    tV = "left";
  } else if (tK == "logosize") {
    tV = "M";
  } else if (tK == "logotitle") {
    tV = "yes";
  } else if (tK == "logoback") {
    tV = "no";
  } else if (tK == "mode") {
    tV = "light";
  }
  return tV;
;return "";}
function tr(arg1 = "") {$t();
  let trR;
  let trT = str(arg1);
  let trP = split(trT, "|");
  let trI = 0;
  if (form.UserLanguage == "es") {
    trI = 1;
  } else if (form.UserLanguage == "zh") {
    trI = 2;
  } else if (form.UserLanguage == "fr") {
    trI = 3;
  } else if (form.UserLanguage == "ar") {
    trI = 4;
  }
  let trO = trP[0];
  if (trP.length > trI) {
    if (trP[$K(trI)] != "") {
      trO = trP[$K(trI)];
    }
  }
  if (indexOf(trT, "{*if") > -1) {
    let trL = str(form.UserLanguage);
    if (trL == "") {
      trL = "en";
    }
    let trK = '{*if #UserLanguage=="' + trL + '"}';
    let trA = indexOf(trT, trK);
    if (trA < 0) {
      trK = '{*elseif #UserLanguage=="' + trL + '"}';
      trA = indexOf(trT, trK);
    }
    if (trA > -1) {
      trR = substr(trT, trA + trK.length, trT.length - trA - trK.length);
    } else if (indexOf(trT, "{*else}") > -1) {
      trR = substr(trT, indexOf(trT, "{*else}") + 7, trT.length - indexOf(trT, "{*else}") - 7);
    } else {
      trK = '{*if #UserLanguage=="en"}';
      trA = indexOf(trT, trK);
      trR = trT;
      if (trA > -1) {
        trR = substr(trT, trA + trK.length, trT.length - trA - trK.length);
      }
    }
    let trB = indexOf(trR, "{*");
    if (trB > -1) {
      trR = substr(trR, 0, trB);
    }
    trO = trR;
  }
  let trM = str(form.LblTrMap);
  if (trM != "") {
    let trK2 = "~~" + str(trO) + "==";
    let trA2 = indexOf(trM, trK2);
    if (trA2 > -1) {
      let trR2 = substr(trM, trA2 + trK2.length, trM.length - trA2 - trK2.length);
      let trB2 = indexOf(trR2, "~~");
      if (trB2 > 0) {
        trO = substr(trR2, 0, trB2);
      }
    }
  }
  return trO;
;return "";}
function thmSemPick(spR = "") {$t();
  let spV = "";
  let spC = "";
  let spD = "p";
  if (spR == "good") {
    spV = thmTheme("pass");
    spC = "";
  } else if (spR == "bad") {
    spV = thmTheme("fail");
    spC = "";
    spD = "s";
  } else {
    spV = thmTheme("na");
    spC = "";
    spD = "#8D99A6";
  }
  if (spV == "custom") {
    spV = "";
    if (spC != "") {
      spV = thmFixColor(spC);
    }
  }
  if (spV != "p" && spV != "s" && indexOf(spV, "#") != 0) {
    spV = spD;
  }
  return spV;
;return "";}
function thmColor(arg1 = "") {$t();
  let tcV;
  let tcW = str(arg1);
  let tcC = "#0B558E";
  if (tcW == "good" || tcW == "bad" || tcW == "na") {
    tcW = thmSemPick(tcW);
  }
  if (indexOf(tcW, "#") == 0) {
    tcC = tcW;
  } else if (tcW == "p" || tcW == "info") {
    tcV = thmTheme("primary");
    if (indexOf(tcV, "ustom") > -1) {
      tcV = "";
    }
    if (tcV != "") {
      tcC = thmFixColor(tcV);
    }
  } else if (tcW == "s") {
    tcC = "#F28C28";
    tcV = thmTheme("secondary");
    if (indexOf(tcV, "ustom") > -1) {
      tcV = "";
    }
    if (tcV != "") {
      tcC = thmFixColor(tcV);
    }
  } else if (tcW == "ink") {
    tcC = "#1E2328";
  } else if (tcW == "muted") {
    tcC = "#6B7480";
  } else if (tcW == "line") {
    tcC = "#E1E5EA";
  } else if (tcW == "good") {
    tcC = "#198038";
  } else if (tcW == "warn") {
    tcC = "#E8A000";
  } else if (tcW == "bad") {
    tcC = "#DA1E28";
  } else if (tcW == "na") {
    tcC = "#8D99A6";
  } else if (tcW == "gold") {
    tcC = "#F5B301";
  }
  return tcC;
;return "";}
function thmHex(arg1 = "") {$t();
  let hxV = str(arg1);
  let hxO = hxV;
  if (indexOf(hxV, "#") > 0) {
    let hxP = split(hxV, "#");
    hxO = "#" + str(at(hxP, hxP.length - 1));
  }
  return hxO;
;return "";}
function thmFixColor(arg1 = "") {$t();
  let zdthmFixColor = 0;
  let zrthmFixColor = "";
  let fcV = thmHex(arg1);
  if (indexOf(fcV, "#") == 0) {
    zrthmFixColor = fcV;
    zdthmFixColor = 1;
  }
  if (zdthmFixColor == 0) {
    let fcN = 0;
    let fcOk = 1;
    for (let fcI = 0; fcI <= 7; fcI++) {$t();
      let fcC = substr(fcV, fcI, 1);
      if (fcC != "") {
        fcN = fcN + 1;
        if (indexOf("0123456789abcdefABCDEF", fcC) < 0) {
          fcOk = 0;
        }
      }
    }
    if (fcOk == 1 && (fcN == 6 || fcN == 3)) {
      zrthmFixColor = "#" + str(fcV);
      zdthmFixColor = 1;
    }
    if (zdthmFixColor == 0) {
      zrthmFixColor = fcV;
      zdthmFixColor = 1;
    }
  }
  return zrthmFixColor;
;return "";}
function thmStyle() {$t();
  let tsS = thmTheme("style");
  if (tsS == "") {
    tsS = "rounded";
  }
  return tsS;
;return "";}
function thmRadius(arg1 = "") {$t();
  let zdthmRadius = 0;
  let zrthmRadius = "";
  let rdK = arg1;
  let rdS = thmStyle("x");
  let rdB = "10px";
  let rdC = "14px";
  let rdM = "6px";
  if (rdS == "pill") {
    rdB = "999px";
    rdC = "22px";
    rdM = "50%";
  } else if (rdS == "sharp" || rdS == "minimal") {
    rdB = "0px";
    rdC = "0px";
    rdM = "0px";
  } else if (rdS == "outline") {
    rdB = "8px";
    rdC = "10px";
  } else if (rdS == "soft" || rdS == "neo") {
    rdB = "14px";
    rdC = "16px";
  } else if (rdS == "gradient") {
    rdB = "12px";
    rdC = "14px";
  } else if (rdS == "glass") {
    rdB = "16px";
    rdC = "18px";
  } else if (rdS == "retro") {
    rdB = "4px";
    rdC = "4px";
    rdM = "2px";
  } else if (rdS == "elevated") {
    rdB = "12px";
    rdC = "16px";
  } else if (rdS == "tactile" || rdS == "night") {
    rdB = "12px";
    rdC = "14px";
  } else if (rdS == "duo" || rdS == "blueprint") {
    rdB = "8px";
    rdC = "10px";
    rdM = "4px";
  }
  if (rdK == "card") {
    zrthmRadius = rdC;
    zdthmRadius = 1;
  } else if (rdK == "small") {
    zrthmRadius = rdM;
    zdthmRadius = 1;
  }
  if (zdthmRadius == 0) {
    zrthmRadius = rdB;
    zdthmRadius = 1;
  }
  return zrthmRadius;
;return "";}
function thmTint(tnC = "", tnA = "") {$t();
  return "linear-gradient(rgba(255,255,255," + str(tnA) + "),rgba(255,255,255," + str(tnA) + "))," + str(tnC);
;return "";}
function thmLum(arg1 = "") {$t();
  //#!helper: how light a #RRGGBB color is, 0 (black) to 1 (white)
  let lmH = str(arg1);
  let lmD = "0123456789ABCDEF0123456789abcdef";
  let lmL = 1;
  if (lmH.length >= 7) {
    if (substr(lmH, 0, 1) == "#") {
      lmL = 0;
      for (let lmK = 0; lmK <= 2; lmK++) {$t();
        let lmP = 1 + lmK * 2;
        let lmA = indexOf(lmD, substr(lmH, lmP, 1));
        let lmB = indexOf(lmD, substr(lmH, lmP + 1, 1));
        if (lmA > 15) {
          lmA = lmA - 16;
        }
        if (lmB > 15) {
          lmB = lmB - 16;
        }
        if (lmA < 0) {
          lmA = 0;
        }
        if (lmB < 0) {
          lmB = 0;
        }
        let lmV = (lmA * 16 + lmB) / 255;
        lmV = lmV * lmV;
        if (lmK == 0) {
          lmL = lmL + 0.2126 * lmV;
        }
        if (lmK == 1) {
          lmL = lmL + 0.7152 * lmV;
        }
        if (lmK == 2) {
          lmL = lmL + 0.0722 * lmV;
        }
      }
    }
  }
  return lmL;
;return "";}
function thmBgOf(arg1 = "") {$t();
  //#!helper: the first #RRGGBB in a style's background, or white
  let bgS = str(arg1);
  let bgR = "#FFFFFF";
  let bgI = indexOf(bgS, "background");
  if (bgI >= 0) {
    let bgT = substr(bgS, bgI, 600);
    let bgE = indexOf(bgT, ";");
    if (bgE > 0) {
      bgT = substr(bgT, 0, bgE);
    }
    let bgJ = indexOf(bgT, "#");
    if (bgJ >= 0) {
      bgR = substr(bgT, bgJ, 7);
    }
  }
  return bgR;
;return "";}
function thmInk(arg1 = "", arg2 = "", arg3 = "") {$t();
  //#!helper: an icon color that stands out on the button: the wanted color when it contrasts with that state's background, else the button's own text color
  let ikSt = str(arg1);
  let ikC = str(arg2);
  let ikP = str(arg3);
  let ikOut = "currentColor";
  if (ikP != "") {
    let ikA = thmLum(ikP);
    let ikB = thmLum(thmBgOf(thmBtn("", ikSt, ikC, "")));
    let ikX = (add(ikA, 0.05)) / (add(ikB, 0.05));
    if (ikB > ikA) {
      ikX = (add(ikB, 0.05)) / (add(ikA, 0.05));
    }
    if (ikX >= 3) {
      ikOut = ikP;
    }
  }
  return ikOut;
;return "";}
function thmBtnS(bsT = "", bsSt = "", bsC = "", bsX = "", bsS = "") {$t();
  let bsS2 = thmColor("s");
  let bsTint = thmTint(bsC, "0.86");
  let bsBase = "box-sizing:border-box;padding:10px 8px;margin:4px;text-align:center;font-weight:700;font-size:15px;line-height:1.25;" + str(thmFont("x"));
  let bsR = "10px";
  let bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:2px solid " + str(bsC) + ";box-shadow:0 3px 8px rgba(0,0,0,0.22);";
  let bsOff = "background:#FFFFFF;color:" + str(bsC) + ";border:2px solid " + str(bsC) + ";";
  let bsDim = "background:#F5F6F8;color:#A3A9B1;border:2px solid #E2E5E9;";
  if (bsS == "pill") {
    bsR = "999px";
  } else if (bsS == "sharp") {
    bsR = "0px";
    bsBase = bsBase + "text-transform:uppercase;letter-spacing:0.06em;font-size:13px;";
  } else if (bsS == "outline") {
    bsR = "8px";
    bsOn = "background:" + str(bsTint) + ";color:" + str(bsC) + ";border:3px solid " + str(bsC) + ";padding:9px 7px;";
    bsOff = "background:#FFFFFF;color:#4A5059;border:1px solid #C9CED5;padding:11px 9px;";
    bsDim = "background:#FFFFFF;color:#B4B9C0;border:1px dashed #D5D9DE;padding:11px 9px;";
  } else if (bsS == "soft") {
    bsR = "14px";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:2px solid transparent;box-shadow:0 2px 6px rgba(0,0,0,0.15);";
    bsOff = "background:" + str(bsTint) + ";color:" + str(bsC) + ";border:2px solid transparent;";
    bsDim = "background:#F1F2F4;color:#A9AEB5;border:2px solid transparent;";
  } else if (bsS == "gradient") {
    bsR = "12px";
    bsOn = "background:linear-gradient(135deg," + str(bsC) + "," + str(bsS2) + ");color:#FFFFFF;border:2px solid transparent;box-shadow:0 6px 14px rgba(0,0,0,0.25);";
  } else if (bsS == "glass") {
    bsR = "16px";
    bsOn = "background:linear-gradient(135deg,rgba(255,255,255,0.45),rgba(255,255,255,0.02))," + str(bsC) + ";color:#FFFFFF;border:1px solid rgba(255,255,255,0.7);box-shadow:inset 0 1px 0 rgba(255,255,255,0.6),0 8px 18px rgba(0,0,0,0.22);padding:11px 9px;";
    bsOff = "background:" + str(thmTint(bsC, "0.80")) + ";color:" + str(bsC) + ";border:1px solid rgba(255,255,255,0.9);box-shadow:0 4px 12px rgba(0,0,0,0.08);padding:11px 9px;";
    bsDim = "background:#F0F2F5;color:#A9AEB5;border:1px solid #E6E8EB;padding:11px 9px;";
  } else if (bsS == "neo") {
    bsR = "14px";
    bsBase = bsBase + "margin:7px;";
    bsOn = "background:#EEF1F5;color:" + str(bsC) + ";border:2px solid transparent;box-shadow:inset 4px 4px 8px #C9CED6,inset -4px -4px 8px #FFFFFF;";
    bsOff = "background:#EEF1F5;color:#5B6470;border:2px solid transparent;box-shadow:5px 5px 10px #C9CED6,-5px -5px 10px #FFFFFF;";
    bsDim = "background:#EEF1F5;color:#B3B9C2;border:2px solid transparent;box-shadow:3px 3px 6px #D5D9DF,-3px -3px 6px #FFFFFF;";
  } else if (bsS == "retro") {
    bsR = "4px";
    bsBase = bsBase + "text-transform:uppercase;letter-spacing:0.04em;margin:4px 8px 8px 4px;";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:3px solid #111111;box-shadow:4px 4px 0 #111111;";
    bsOff = "background:#FFFFFF;color:#111111;border:3px solid #111111;box-shadow:4px 4px 0 #111111;";
    bsDim = "background:#F3F3F3;color:#9A9A9A;border:3px solid #9A9A9A;box-shadow:4px 4px 0 #CFCFCF;";
  } else if (bsS == "elevated") {
    bsR = "12px";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:2px solid transparent;box-shadow:0 8px 18px rgba(0,0,0,0.28),0 2px 4px rgba(0,0,0,0.18);";
    bsOff = "background:#FFFFFF;color:" + str(bsC) + ";border:2px solid transparent;box-shadow:0 3px 8px rgba(0,0,0,0.14);";
    bsDim = "background:#FFFFFF;color:#A9AEB5;border:2px solid transparent;box-shadow:0 1px 3px rgba(0,0,0,0.08);";
  } else if (bsS == "tactile") {
    bsR = "12px";
    bsBase = bsBase + "margin:4px 4px 10px 4px;";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:2px solid " + str(bsC) + ";box-shadow:0 1px 0 rgba(0,0,0,0.45),inset 0 3px 6px rgba(0,0,0,0.25);transform:translateY(4px);";
    bsOff = "background:#FFFFFF;color:" + str(bsC) + ";border:2px solid " + str(bsC) + ";box-shadow:0 5px 0 " + str(bsC) + ";";
    bsDim = "background:#F5F6F8;color:#A3A9B1;border:2px solid #D5D9DE;box-shadow:0 5px 0 #D5D9DE;";
  } else if (bsS == "duo") {
    bsR = "8px";
    bsOn = "background:linear-gradient(135deg," + str(bsC) + " 0%," + str(bsC) + " 62%," + str(bsS2) + " 62%," + str(bsS2) + " 100%);color:#FFFFFF;border:2px solid " + str(bsC) + ";";
    bsOff = "background:#FFFFFF;color:" + str(bsC) + ";border:2px solid " + str(bsC) + ";border-bottom:5px solid " + str(bsS2) + ";padding:10px 8px 7px 8px;";
    bsDim = "background:#F5F6F8;color:#A3A9B1;border:2px solid #E2E5E9;border-bottom:5px solid #E2E5E9;padding:10px 8px 7px 8px;";
  } else if (bsS == "night") {
    bsR = "12px";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:1px solid " + str(bsC) + ";box-shadow:0 0 0 1px " + str(bsC) + ",0 0 16px " + str(bsC) + ";padding:11px 9px;";
    bsOff = "background:#1E242C;color:#D5DBE3;border:1px solid #36404C;padding:11px 9px;";
    bsDim = "background:#161B21;color:#5B6470;border:1px solid #262D36;padding:11px 9px;";
  } else if (bsS == "blueprint") {
    bsR = "6px";
    bsBase = bsBase + "font-family:Consolas,Menlo,monospace;letter-spacing:0.03em;";
    bsOn = "background:" + str(bsC) + ";background-image:linear-gradient(rgba(255,255,255,0.14) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.14) 1px,transparent 1px);background-size:10px 10px;color:#FFFFFF;border:2px dashed rgba(255,255,255,0.75);box-shadow:0 0 0 2px " + str(bsC) + ";";
    bsOff = "background:#FFFFFF;color:" + str(bsC) + ";border:2px dashed " + str(bsC) + ";";
    bsDim = "background:#FFFFFF;color:#B4B9C0;border:2px dashed #D5D9DE;";
  } else if (bsS == "skeuo") {
    bsR = "10px";
    bsOn = "background:linear-gradient(180deg,rgba(255,255,255,0.42) 0,rgba(255,255,255,0.08) 50%,rgba(0,0,0,0.12) 100%)," + str(bsC) + ";color:#FFFFFF;border:1px solid rgba(0,0,0,0.45);box-shadow:inset 0 1px 0 rgba(255,255,255,0.6),inset 0 -2px 3px rgba(0,0,0,0.2),0 2px 3px rgba(0,0,0,0.35);text-shadow:0 -1px 0 rgba(0,0,0,0.4);";
    bsOff = "background:linear-gradient(180deg,#FFFFFF 0,#EEF0F3 50%,#DADEE3 100%);color:" + str(bsC) + ";border:1px solid #A9B0B9;box-shadow:inset 0 1px 0 #FFFFFF,0 1px 2px rgba(0,0,0,0.25);text-shadow:0 1px 0 #FFFFFF;";
    bsDim = "background:linear-gradient(180deg,#F7F8FA,#E9ECEF);color:#A9AEB5;border:1px solid #D0D4D9;";
  } else if (bsS == "aqua") {
    bsR = "999px";
    bsOn = "background:linear-gradient(180deg,rgba(255,255,255,0.85) 0,rgba(255,255,255,0.35) 45%,rgba(255,255,255,0) 52%,rgba(255,255,255,0.25) 100%)," + str(bsC) + ";color:#FFFFFF;border:1px solid rgba(0,0,0,0.35);box-shadow:inset 0 -3px 6px rgba(255,255,255,0.35),0 3px 6px rgba(0,0,0,0.3);text-shadow:0 1px 1px rgba(0,0,0,0.35);";
    bsOff = "background:linear-gradient(180deg,#FFFFFF 0,#F4F6F8 45%,#E3E7EC 52%,#F1F3F6 100%);color:" + str(bsC) + ";border:1px solid #A9B0B9;box-shadow:0 2px 4px rgba(0,0,0,0.15);";
    bsDim = "background:#F2F4F6;color:#A9AEB5;border:1px solid #D5D9DE;";
  } else if (bsS == "desktop") {
    bsR = "0px";
    bsBase = bsBase + "font-family:Tahoma,Verdana,Geneva,sans-serif;font-weight:400;";
    bsOn = "background:#C0C0C0;color:" + str(bsC) + ";font-weight:700;border:2px solid;border-color:#404040 #FFFFFF #FFFFFF #404040;box-shadow:inset 1px 1px 0 #808080;outline:1px dotted #000000;outline-offset:-6px;";
    bsOff = "background:#C0C0C0;color:#000000;border:2px solid;border-color:#FFFFFF #404040 #404040 #FFFFFF;box-shadow:inset -1px -1px 0 #808080;";
    bsDim = "background:#C0C0C0;color:#808080;border:2px solid;border-color:#FFFFFF #404040 #404040 #FFFFFF;text-shadow:1px 1px 0 #FFFFFF;";
  } else if (bsS == "material") {
    bsR = "20px";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:0;box-shadow:0 1px 2px rgba(0,0,0,0.3),0 1px 3px 1px rgba(0,0,0,0.15);padding:12px 10px;";
    bsOff = "background:" + str(thmTint(bsC, "0.86")) + ";color:" + str(bsC) + ";border:0;padding:12px 10px;";
    bsDim = "background:#ECEEF1;color:#A3A9B1;border:0;padding:12px 10px;";
  } else if (bsS == "fluent") {
    bsR = "6px";
    bsBase = bsBase + "font-family:Segoe UI Variable,Segoe UI,Roboto,Arial,sans-serif;font-weight:600;";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:1px solid rgba(255,255,255,0.1);border-bottom:1px solid rgba(0,0,0,0.4);";
    bsOff = "background:rgba(255,255,255,0.75);color:#1B1B1B;border:1px solid rgba(0,0,0,0.08);border-bottom:1px solid rgba(0,0,0,0.25);box-shadow:0 1px 2px rgba(0,0,0,0.06);";
    bsDim = "background:rgba(249,249,249,0.4);color:#A0A0A0;border:1px solid rgba(0,0,0,0.06);";
  } else if (bsS == "phone") {
    bsR = "12px";
    bsBase = bsBase + "font-family:-apple-system,SF Pro Text,Helvetica Neue,Arial,sans-serif;font-weight:600;font-size:16px;";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:0;padding:12px 10px;";
    bsOff = "background:#F2F2F7;color:" + str(bsC) + ";border:0;padding:12px 10px;";
    bsDim = "background:#F2F2F7;color:#C7C7CC;border:0;padding:12px 10px;";
  } else if (bsS == "clay") {
    bsR = "22px";
    bsBase = bsBase + "margin:6px;";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:0;box-shadow:inset -5px -5px 10px rgba(0,0,0,0.22),inset 5px 5px 10px rgba(255,255,255,0.35),0 10px 18px rgba(0,0,0,0.18);padding:12px 10px;";
    bsOff = "background:" + str(thmTint(bsC, "0.84")) + ";color:" + str(bsC) + ";border:0;box-shadow:inset -4px -4px 8px rgba(0,0,0,0.08),inset 4px 4px 8px rgba(255,255,255,0.85),0 8px 14px rgba(0,0,0,0.1);padding:12px 10px;";
    bsDim = "background:#F1F2F4;color:#B3B9C2;border:0;box-shadow:inset 3px 3px 6px rgba(255,255,255,0.8);padding:12px 10px;";
  } else if (bsS == "brutal") {
    bsR = "0px";
    bsBase = bsBase + "font-weight:800;margin:4px 9px 9px 4px;";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:3px solid #000000;box-shadow:2px 2px 0 #000000;transform:translate(4px,4px);";
    bsOff = "background:" + str(thmTint(bsS2, "0.55")) + ";color:#000000;border:3px solid #000000;box-shadow:6px 6px 0 #000000;";
    bsDim = "background:#EDEDED;color:#8A8A8A;border:3px solid #8A8A8A;box-shadow:6px 6px 0 #BDBDBD;";
  } else if (bsS == "terminal") {
    bsR = "2px";
    bsBase = bsBase + "font-family:Consolas,Menlo,Courier New,monospace;font-weight:700;letter-spacing:0.04em;";
    bsOn = "background:#33FF66;color:#0B0F0B;border:1px solid #33FF66;box-shadow:0 0 12px rgba(51,255,102,0.6);";
    bsOff = "background:#0B0F0B;color:#33FF66;border:1px solid rgba(51,255,102,0.6);text-shadow:0 0 4px rgba(51,255,102,0.6);";
    bsDim = "background:#0B0F0B;color:#3A4A3A;border:1px dashed #2A332A;";
  } else if (bsS == "holo") {
    bsR = "14px";
    bsOn = "background:linear-gradient(120deg,#FF9AA2 0,#FFDAC1 20%,#E2F0CB 40%,#B5EAD7 60%,#C7CEEA 80%,#F6B8FF 100%);color:#2B2140;border:1px solid rgba(255,255,255,0.9);box-shadow:inset 0 1px 0 rgba(255,255,255,0.9),0 6px 16px rgba(120,90,200,0.35);";
    bsOff = "background:linear-gradient(120deg,rgba(255,154,162,0.18),rgba(181,234,215,0.18),rgba(199,206,234,0.25));color:" + str(bsC) + ";border:1px solid rgba(160,140,220,0.55);";
    bsDim = "background:#F6F4FA;color:#B3ADC2;border:1px solid #E6E1F0;";
  } else if (bsS == "beos") {
    bsR = "3px";
    bsBase = bsBase + "font-family:Verdana,Geneva,sans-serif;font-weight:700;";
    bsOn = "background:linear-gradient(180deg,#FFE36E,#FFCB00);color:#000000;border:1px solid #6B6B6B;border-top:4px solid " + str(bsC) + ";box-shadow:inset 1px 1px 0 #FFF6C2,inset -1px -1px 0 #B38F00,1px 1px 0 #6B6B6B;";
    bsOff = "background:linear-gradient(180deg,#F2F2F2,#D6D6D6);color:#000000;border:1px solid #6B6B6B;box-shadow:inset 1px 1px 0 #FFFFFF,inset -1px -1px 0 #9A9A9A,1px 1px 0 #6B6B6B;";
    bsDim = "background:#E4E4E4;color:#9A9A9A;border:1px solid #B5B5B5;";
  } else if (bsS == "linux") {
    bsR = "6px";
    bsBase = bsBase + "font-family:Ubuntu,Cantarell,DejaVu Sans,Noto Sans,sans-serif;";
    bsOn = "background:" + str(bsC) + ";color:#FFFFFF;border:1px solid rgba(0,0,0,0.25);box-shadow:inset 0 1px 0 rgba(255,255,255,0.2);";
    bsOff = "background:linear-gradient(180deg,#FAFAFA,#EDEDED);color:#2E3436;border:1px solid #CDC7C2;border-bottom:1px solid #BFB8B1;box-shadow:inset 0 1px 0 #FFFFFF;";
    bsDim = "background:#F6F5F4;color:#A8A8A8;border:1px solid #E0DDDA;";
  } else if (bsS == "command") {
    bsR = "10px";
    bsBase = bsBase + "font-family:Arial Black,Arial,sans-serif;font-weight:900;margin:4px 4px 8px 4px;";
    bsOn = "background:linear-gradient(180deg,#FF5A4E,#C62828 55%,#9E1B1B);color:#FFFFFF;border:2px solid #5A0D0D;box-shadow:inset 0 2px 0 rgba(255,255,255,0.45),0 1px 0 #3A0808;transform:translateY(3px);text-shadow:0 1px 1px rgba(0,0,0,0.5);";
    bsOff = "background:linear-gradient(180deg,#4A4A4A,#262626 55%,#141414);color:#FFFFFF;border:2px solid #050505;box-shadow:inset 0 2px 0 rgba(255,255,255,0.18),0 4px 0 #050505;";
    bsDim = "background:#2E2E2E;color:#6E6E6E;border:2px solid #1A1A1A;box-shadow:0 4px 0 #111111;";
  } else if (bsS == "merlin") {
    bsR = "16px";
    bsOn = "background:radial-gradient(circle at 50% 45%,#FFE0E0 0,#FF3B3B 35%,#C40000 100%);color:#FFFFFF;border:2px solid #5A0000;box-shadow:0 0 14px rgba(255,40,40,0.8),inset 0 -3px 0 rgba(0,0,0,0.25);text-shadow:0 1px 2px rgba(0,0,0,0.5);";
    bsOff = "background:radial-gradient(circle at 50% 40%,#5A1010,#2A0606);color:#FFB3B3;border:2px solid #120202;box-shadow:inset 0 2px 4px rgba(0,0,0,0.6),0 2px 0 #7A1A1A;";
    bsDim = "background:#2A0606;color:#6E3A3A;border:2px solid #120202;";
  } else if (bsS == "newton") {
    bsR = "10px";
    bsBase = bsBase + "font-family:Geneva,Verdana,sans-serif;";
    bsOn = "background:#1E2418;color:#C9D3B8;border:2px solid #1E2418;";
    bsOff = "background:#C9D3B8;color:#1E2418;border:2px solid #1E2418;box-shadow:inset 0 0 0 1px #DCE4CF;";
    bsDim = "background:#C9D3B8;color:#8A9578;border:2px dotted #6E7A5E;";
  } else if (bsS == "psion") {
    bsR = "5px";
    bsBase = bsBase + "font-family:Arial,Helvetica,sans-serif;";
    bsOn = "background:linear-gradient(180deg,#5FA8A0,#2F6F69);color:#FFFFFF;border:1px solid #1F4A46;box-shadow:inset 0 1px 0 rgba(255,255,255,0.35),0 2px 4px rgba(0,0,0,0.3);";
    bsOff = "background:linear-gradient(180deg,#E9EEF0,#C7D0D4);color:#2F4A55;border:1px solid #8A9AA2;box-shadow:inset 0 1px 0 #FFFFFF;";
    bsDim = "background:#E3E8EA;color:#9AA7AD;border:1px solid #C3CCD0;";
  } else if (bsS == "decorange") {
    bsR = "2px";
    bsBase = bsBase + "font-family:Consolas,Menlo,Courier New,monospace;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;";
    bsOn = "background:#FFB000;color:#140C00;border:1px solid #FFB000;box-shadow:0 0 12px rgba(255,176,0,0.6);";
    bsOff = "background:#140C00;color:#FFB000;border:1px solid rgba(255,176,0,0.55);text-shadow:0 0 5px rgba(255,176,0,0.7);";
    bsDim = "background:#140C00;color:#5A3E00;border:1px dashed #3A2800;";
  } else if (bsS == "vaxgreen") {
    bsR = "0px";
    bsBase = bsBase + "font-family:Consolas,Menlo,Courier New,monospace;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;";
    bsOn = "background:#00E676;color:#001A0A;border:2px solid #00E676;box-shadow:0 0 10px rgba(0,230,118,0.55);";
    bsOff = "background-color:#001A0A;background-image:repeating-linear-gradient(180deg,rgba(0,230,118,0.07) 0,rgba(0,230,118,0.07) 1px,transparent 1px,transparent 3px);color:#00E676;border:2px solid #00E676;text-shadow:0 0 6px rgba(0,230,118,0.8);";
    bsDim = "background:#001A0A;color:#0A5A2E;border:2px solid #0A3A1E;";
  } else if (bsS == "alpha5") {
    bsR = "4px";
    bsBase = bsBase + "font-family:Tahoma,Verdana,Arial,sans-serif;";
    bsOn = "background:linear-gradient(180deg,#6FA8E8 0,#3A7BD5 50%,#2563B8 51%,#1E5AA8 100%);color:#FFFFFF;border:1px solid #174A8C;box-shadow:inset 0 1px 0 rgba(255,255,255,0.45);text-shadow:0 -1px 0 rgba(0,0,0,0.3);";
    bsOff = "background:linear-gradient(180deg,#FFFFFF 0,#EEF3F9 50%,#DDE7F3 51%,#E8EFF8 100%);color:#1E5AA8;border:1px solid #9DB6D6;box-shadow:inset 0 1px 0 #FFFFFF;";
    bsDim = "background:#F1F4F8;color:#A6B4C6;border:1px solid #D2DCE8;";
  } else if (bsS == "pocketpc") {
    bsR = "2px";
    bsBase = bsBase + "font-family:Tahoma,Verdana,sans-serif;font-weight:700;font-size:14px;";
    bsOn = "background:#0A246A;color:#FFFFFF;border:1px solid #000000;box-shadow:inset 1px 1px 0 #3A5AAA;";
    bsOff = "background:linear-gradient(180deg,#FFFFFF,#D4D0C8);color:#000000;border:1px solid #404040;box-shadow:inset 1px 1px 0 #FFFFFF,inset -1px -1px 0 #808080;";
    bsDim = "background:#D4D0C8;color:#808080;border:1px solid #808080;";
  } else if (bsS == "mobblue") {
    bsR = "8px";
    bsBase = bsBase + "font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:16px;padding:13px 10px;";
    bsOn = "background:linear-gradient(180deg,#7FA9DE 0,#4F86C6 50%,#3A73B8 51%,#2B5E9E 100%);color:#FFFFFF;border:1px solid #1F4778;box-shadow:inset 0 1px 0 rgba(255,255,255,0.45),0 1px 2px rgba(0,0,0,0.3);text-shadow:0 -1px 0 rgba(0,0,0,0.35);";
    bsOff = "background:linear-gradient(180deg,#FFFFFF 0,#F1F4F8 50%,#E4E9F0 51%,#EEF2F6 100%);color:#2B5E9E;border:1px solid #A8B8CC;box-shadow:inset 0 1px 0 #FFFFFF,0 1px 1px rgba(0,0,0,0.12);";
    bsDim = "background:#F2F4F7;color:#A8B2BF;border:1px solid #D3DAE3;";
  } else if (bsS == "grolive") {
    bsR = "5px";
    bsBase = bsBase + "font-family:Verdana,Geneva,sans-serif;";
    bsOn = "background:linear-gradient(180deg,#A3B26E 0,#7E8F45 55%,#66742F 100%);color:#FFFFFF;border:1px solid #4A5422;box-shadow:inset 0 1px 0 rgba(255,255,255,0.4);text-shadow:0 -1px 0 rgba(0,0,0,0.3);";
    bsOff = "background:linear-gradient(180deg,#FBFBF3 0,#ECEFD9 100%);color:#4A5422;border:1px solid #B3BC8C;box-shadow:inset 0 1px 0 #FFFFFF;";
    bsDim = "background:#F3F4EA;color:#AEB396;border:1px solid #D7DBC2;";
  } else if (bsS == "glassblue") {
    bsR = "6px";
    bsBase = bsBase + "font-family:Segoe UI,Tahoma,Arial,sans-serif;";
    bsOn = "background:linear-gradient(180deg,rgba(255,255,255,0.75) 0,rgba(255,255,255,0.2) 48%,rgba(255,255,255,0) 50%),linear-gradient(180deg,#5AA9F0,#1C6DC4);color:#FFFFFF;border:1px solid #0F4F95;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.35),0 2px 6px rgba(28,109,196,0.4);text-shadow:0 1px 1px rgba(0,0,0,0.35);";
    bsOff = "background:linear-gradient(180deg,rgba(255,255,255,0.95) 0,rgba(255,255,255,0.5) 48%,rgba(255,255,255,0.2) 50%),linear-gradient(180deg,#DCEBFA,#B9D5F2);color:#0F4F95;border:1px solid #8DB4DE;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.6);";
    bsDim = "background:#EEF4FA;color:#9FB5CC;border:1px solid #D2E0EE;";
  } else if (bsS == "nantucket") {
    bsR = "4px";
    bsBase = bsBase + "font-family:Georgia,Times New Roman,serif;letter-spacing:0.03em;";
    bsOn = "background:#1F3A5F;color:#F7F1E3;border:2px solid #1F3A5F;box-shadow:inset 0 0 0 2px #F7F1E3,inset 0 0 0 3px #1F3A5F;";
    bsOff = "background:#F7F1E3;color:#1F3A5F;border:2px solid #1F3A5F;border-bottom:4px solid #B22234;";
    bsDim = "background:#F3EFE6;color:#A8A08F;border:2px solid #D8D0BF;";
  } else if (bsS == "airport") {
    bsR = "3px";
    bsBase = bsBase + "font-family:Frutiger,Segoe UI,Helvetica,Arial,sans-serif;font-weight:700;letter-spacing:0.02em;";
    bsOn = "background:#FFCC00;color:#1A1A1A;border:2px solid #1A1A1A;";
    bsOff = "background:#2B2B2B;color:#FFCC00;border:2px solid #2B2B2B;";
    bsDim = "background:#4A4A4A;color:#8C8C8C;border:2px solid #4A4A4A;";
  } else if (bsS == "androiddark") {
    bsR = "2px";
    bsBase = bsBase + "font-family:Roboto,Droid Sans,Arial,sans-serif;text-transform:uppercase;letter-spacing:0.04em;font-size:14px;";
    bsOn = "background:#2D2D2D;color:#33B5E5;border:0;border-bottom:3px solid #33B5E5;box-shadow:0 0 0 1px #3A3A3A;";
    bsOff = "background:#2D2D2D;color:#E0E0E0;border:0;border-bottom:3px solid #2D2D2D;box-shadow:0 0 0 1px #3A3A3A;";
    bsDim = "background:#262626;color:#6E6E6E;border:0;border-bottom:3px solid #262626;";
  } else if (bsS == "ios7") {
    bsR = "7px";
    bsBase = bsBase + "font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-weight:400;font-size:16px;";
    bsOn = "background:#007AFF;color:#FFFFFF;border:1px solid #007AFF;";
    bsOff = "background:#FFFFFF;color:#007AFF;border:1px solid #007AFF;";
    bsDim = "background:#FFFFFF;color:#C7C7CC;border:1px solid #C7C7CC;";
  } else if (bsS == "minimal") {
    bsR = "0px";
    bsOn = "background:transparent;color:" + str(bsC) + ";border:0;border-bottom:3px solid " + str(bsC) + ";";
    bsOff = "background:transparent;color:#5B6470;border:0;border-bottom:3px solid #E3E6EA;";
    bsDim = "background:transparent;color:#B3B9C2;border:0;border-bottom:3px solid #F0F1F3;";
  }
  let bsCss = bsOff;
  if (bsSt == "on") {
    bsCss = bsOn;
  } else if (bsSt == "dim") {
    bsCss = bsDim;
  }
  if (bsSt == "dim") {
    //dimmed choices stay readable: a darker or lighter gray, by the background
    if (thmLum(thmBgOf(bsCss)) < 0.2) {
      bsCss = bsCss + "color:#B8C0CA;";
    } else {
      bsCss = bsCss + "color:#4B5563;";
    }
  }
  return '<div style="' + bsBase + "border-radius:" + bsR + ";" + bsCss + str(bsX) + '">' + str(bsT) + "</div>";
;return "";}
function thmBtn(arg1 = "", arg2 = "", arg3 = "", arg4 = "") {$t();
  return thmBtnS(arg1, arg2, arg3, arg4, thmStyle("x"));
;return "";}
function thmExtra(exS = "") {$t();
  let exO = { none: "1" };
  if (exS?.qSettings?.extra != null) {
    let exE = exS.qSettings.extra;
    if (exE != "") {
      exO = JSON.parse(pick(exE, exE, "{}"));
    }
  }
  return exO;
;return "";}
function thmEmpty(emT = "") {$t();
  if (emT == "") {
    emT = "--";
  }
  return { type: "html", html: '<span style="color:#A3A9B1;font-size:15px;">' + str(emT) + "</span>" };
;return "";}
function thmSem(arg1 = "") {$t();
  let smV = str(arg1);
  let smK = "";
  if (arrayIndexOf(["ACC", "Acc", "ACCEPT", "Acceptable", "ACCEPTABLE", "Pass", "PASS", "Yes", "YES", "OK", "Ok", "Accept", "Accepted", "In Spec", "IN SPEC", "Good", "Excellent", "Match", "Approved", "Complete", "Completed", "Ready", "Ready to Load", "Release", "RELEASE", "Released", "Conforming", "Go", "Done", "Closed"], smV) >= 0) {
    smK = "good";
  } else if (arrayIndexOf(["REJ", "Rej", "REJECT", "REJECTED", "Unacceptable", "UNACCEPTABLE", "Fail", "FAIL", "No", "NO", "NOK", "Not OK", "NOT OK", "Not Ok", "Not ok", "Reject", "Rejected", "Out of Spec", "OUT OF SPEC", "Bad", "Poor", "Mismatch", "Short", "Stop", "Failed", "Blocked", "Overdue", "Cancelled", "Nonconforming", "Scrap", "SCRAP", "Scrapped"], smV) >= 0) {
    smK = "bad";
  } else if (arrayIndexOf(["Hold", "HOLD", "On Hold", "Warn", "Warning", "Caution", "Fair", "Review", "Pending", "In Progress", "Open", "Over", "Watch", "Rework"], smV) >= 0) {
    smK = "warn";
  } else if (arrayIndexOf(["N/A", "NA", "n/a", "None", "Skip", "Not Checked"], smV) >= 0) {
    smK = "na";
  }
  return smK;
;return "";}
function thmSemIcon(siK = "") {$t();
  let siI = "info";
  if (siK == "good") {
    siI = "check";
  } else if (siK == "bad") {
    siI = "x";
  } else if (siK == "warn") {
    siI = "warn";
  } else if (siK == "na") {
    siI = "minus";
  }
  return siI;
;return "";}
function thmMark(mkS = "", arg2 = "") {$t();
  // What an answer means, as set in the builder: good, warn (fair), bad or na (neutral). Empty when nothing is set. Args: settings, the answer's saved value
  let mkV = replace(replace(str(arg2), "|", "/"), "=", "/");
  let mkO = "";
  if (mkS?.qSettings?.extra != null) {
    let mkX = thmExtra(mkS);
    if (mkX?.marks != null) {
      mkO = "na";
      let mkP = split("|" + str(mkX.marks) + "|", "|" + mkV + "=");
      if (mkP.length > 1) {
        let mkW = split(mkP[1], "|");
        if (mkW[0] == "good" || mkW[0] == "bad") {
          mkO = mkW[0];
        } else if (mkW[0] == "fair") {
          mkO = "warn";
        }
      }
    }
  }
  return mkO;
;return "";}
function thmLayout() {$t();
  let tlK = thmTheme("layout");
  if (tlK == "") {
    tlK = "classic";
  }
  return tlK;
;return "";}
function thmFont() {$t();
  let zdthmFont = 0;
  let zrthmFont = "";
  let tfK = thmLayout("x");
  zrthmFont = "font-family:'Trebuchet MS','Segoe UI',Roboto,Arial,sans-serif;";
  zdthmFont = 1;
  if (zdthmFont == 0) {
    zrthmFont = "";
    zdthmFont = 1;
  }
  return zrthmFont;
;return "";}
function thmMonth(arg1 = "", arg2 = "", arg3 = "") {$t();
  let mnA;
  let zdthmMonth = 0;
  let zrthmMonth = "";
  let mnM = add(arg1, 0);
  let mnL = arg2;
  let mnF = arg3;
  if (mnL == "zh") {
    zrthmMonth = str(mnM) + "&#26376;";
    zdthmMonth = 1;
  }
  if (zdthmMonth == 0) {
    if (mnL == "fr") {
      mnA = split("janvier,f&#233;vrier,mars,avril,mai,juin,juillet,ao&#251;t,septembre,octobre,novembre,d&#233;cembre", ",");
      if (mnF == "short") {
        mnA = split("janv.,f&#233;vr.,mars,avr.,mai,juin,juil.,ao&#251;t,sept.,oct.,nov.,d&#233;c.", ",");
      }
    } else if (mnL == "es") {
      mnA = split("enero,febrero,marzo,abril,mayo,junio,julio,agosto,septiembre,octubre,noviembre,diciembre", ",");
      if (mnF == "short") {
        mnA = split("ene,feb,mar,abr,may,jun,jul,ago,sep,oct,nov,dic", ",");
      }
    } else {
      mnA = split("January,February,March,April,May,June,July,August,September,October,November,December", ",");
      if (mnF == "short") {
        mnA = split("Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec", ",");
      }
    }
    if (mnM < 1 || mnM > 12) {
      zrthmMonth = "";
      zdthmMonth = 1;
    }
    if (zdthmMonth == 0) {
      zrthmMonth = at(mnA, mnM - 1);
      zdthmMonth = 1;
    }
  }
  return zrthmMonth;
;return "";}
function thmDate(dtD = "", arg2 = "") {$t();
  let dtC = str(arg2);
  if (dtC == "") {
    dtC = thmTheme("date");
  }
  if (dtC == "") {
    dtC = "US";
  }
  let dtO = formatDate(dtD, "MM/dd/yyyy");
  if (dtC == "USS") {
    dtO = formatDate(dtD, "MM/dd/yy");
  } else if (dtC == "EU") {
    dtO = formatDate(dtD, "dd/MM/yyyy");
  } else if (dtC == "ISO") {
    dtO = formatDate(dtD, "yyyy-MM-dd");
  } else if (dtC == "DOT") {
    dtO = formatDate(dtD, "dd.MM.yyyy");
  } else if (dtC == "LONG") {
    let dtM = add(formatDate(dtD, "MM"), 0);
    let dtDD = add(formatDate(dtD, "dd"), 0);
    let dtY = formatDate(dtD, "yyyy");
    if (form.UserLanguage == "es") {
      dtO = str(dtDD) + " de " + str(thmMonth(dtM, "es", "long")) + " de " + dtY;
    } else if (form.UserLanguage == "fr") {
      dtO = str(dtDD) + " " + str(thmMonth(dtM, "fr", "long")) + " " + dtY;
    } else if (form.UserLanguage == "zh") {
      dtO = dtY + "&#24180;" + str(dtM) + "&#26376;" + str(dtDD) + "&#26085;";
    } else {
      dtO = str(thmMonth(dtM, "en", "long")) + " " + str(dtDD) + ", " + dtY;
    }
  }
  return dtO;
;return "";}
function thmTime(tmD = "", arg2 = "") {$t();
  let tmC = str(arg2);
  if (tmC == "") {
    tmC = thmTheme("time");
  }
  let tmO = formatDate(tmD, "h:mm AM");
  if (tmC == "24") {
    let tmH = add(formatDate(tmD, "hh"), 0);
    let tmP = formatDate(tmD, "AM");
    if (tmP == "PM" && tmH < 12) {
      tmH = add(tmH, 12);
    } else if (tmP == "AM" && tmH == 12) {
      tmH = 0;
    }
    tmO = str(tmH) + ":" + formatDate(tmD, "mm");
    if (tmH < 10) {
      tmO = "0" + tmO;
    }
  }
  return tmO;
;return "";}
function thmNum(arg1 = "", arg2 = "") {$t();
  let nmV = add(arg1, 0);
  let nmD = add(arg2, 0);
  let nmP = "#,##0.##";
  if (nmD == 0) {
    nmV = round(nmV);
    nmP = "#,##0.#";
  } else if (nmD == 1) {
    nmP = "#,##0.0";
  } else if (nmD == 2) {
    nmP = "#,##0.00";
  } else if (nmD == 3) {
    nmP = "#,##0.000";
  } else if (nmD >= 4) {
    nmP = "#,##0.0000";
  }
  return formatNumber(nmV, nmP);
;return "";}
function thmReq(rqS = "", arg2 = "") {$t();
  let rqV = str(arg2);
  let rqO = "";
  if (rqV == "") {
    if (rqS?.qSettings?.extra != null) {
      let rqX = thmExtra(rqS);
      if (rqX?.required != null) {
        if (rqX.required == "Y") {
          rqO = "background:#FFF3E0;border-left:5px solid #E07B00;border-radius:6px;padding:2px 4px;";
        }
      }
    }
  }
  return rqO;
;return "";}
function thmFlag(arg1 = "") {$t();
  let zdthmFlag = 0;
  let zrthmFlag = "";
  let tgK = str(arg1);
  if (tgK == "br") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="20" fill="#009C3B"/><polygon points="15,2.5 27.5,10 15,17.5 2.5,10" fill="#FFDF00"/><circle cx="15" cy="10" r="4.2" fill="#002776"/>';
    zdthmFlag = 1;
  } else if (tgK == "ca") {
    zrthmFlag = '<rect x="0" y="0" width="7.5" height="20" fill="#D52B1E"/><rect x="7.5" y="0" width="15" height="20" fill="#FFFFFF"/><rect x="22.5" y="0" width="7.5" height="20" fill="#D52B1E"/><polygon points="15,4 16.4,7.4 18.6,6.6 17.8,10 20,10 16.6,13.4 16,15 14,15 13.4,13.4 10,10 12.2,10 11.4,6.6 13.6,7.4" fill="#D52B1E"/>';
    zdthmFlag = 1;
  } else if (tgK == "cn") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="20" fill="#DE2910"/><polygon points="6.0,2.0 6.9,4.7 9.8,4.8 7.5,6.5 8.4,9.2 6.0,7.6 3.6,9.2 4.5,6.5 2.2,4.8 5.1,4.7" fill="#FFDE00"/><polygon points="12.0,1.5 12.3,2.2 13.0,2.3 12.4,2.7 12.6,3.5 12.0,3.0 11.4,3.5 11.6,2.7 11.0,2.3 11.7,2.2" fill="#FFDE00"/><polygon points="14.0,3.9 14.3,4.6 15.0,4.7 14.4,5.1 14.6,5.9 14.0,5.4 13.4,5.9 13.6,5.1 13.0,4.7 13.7,4.6" fill="#FFDE00"/><polygon points="14.0,7.1 14.3,7.8 15.0,7.9 14.4,8.3 14.6,9.1 14.0,8.6 13.4,9.1 13.6,8.3 13.0,7.9 13.7,7.8" fill="#FFDE00"/><polygon points="12.0,9.5 12.3,10.2 13.0,10.3 12.4,10.7 12.6,11.5 12.0,11.0 11.4,11.5 11.6,10.7 11.0,10.3 11.7,10.2" fill="#FFDE00"/>';
    zdthmFlag = 1;
  } else if (tgK == "de") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="6.66667" fill="#000000"/><rect x="0" y="6.66667" width="30" height="6.66667" fill="#DD0000"/><rect x="0" y="13.3333" width="30" height="6.66667" fill="#FFCE00"/>';
    zdthmFlag = 1;
  } else if (tgK == "es") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="5" fill="#AA151B"/><rect x="0" y="5" width="30" height="10" fill="#F1BF00"/><rect x="0" y="15" width="30" height="5" fill="#AA151B"/>';
    zdthmFlag = 1;
  } else if (tgK == "fr") {
    zrthmFlag = '<rect x="0" y="0" width="10" height="20" fill="#002395"/><rect x="10" y="0" width="10" height="20" fill="#FFFFFF"/><rect x="20" y="0" width="10" height="20" fill="#ED2939"/>';
    zdthmFlag = 1;
  } else if (tgK == "gb") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="20" fill="#012169"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" stroke-width="4"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" stroke-width="1.4"/><rect x="12" y="0" width="6" height="20" fill="#FFFFFF"/><rect x="0" y="7" width="30" height="6" fill="#FFFFFF"/><rect x="13.2" y="0" width="3.6" height="20" fill="#C8102E"/><rect x="0" y="8.2" width="30" height="3.6" fill="#C8102E"/>';
    zdthmFlag = 1;
  } else if (tgK == "ht") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="10" fill="#00209F"/><rect x="0" y="10" width="30" height="10" fill="#D21034"/>';
    zdthmFlag = 1;
  } else if (tgK == "in") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="6.66667" fill="#FF9933"/><rect x="0" y="6.66667" width="30" height="6.66667" fill="#FFFFFF"/><rect x="0" y="13.3333" width="30" height="6.66667" fill="#138808"/><circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width="0.8"/>';
    zdthmFlag = 1;
  } else if (tgK == "it") {
    zrthmFlag = '<rect x="0" y="0" width="10" height="20" fill="#009246"/><rect x="10" y="0" width="10" height="20" fill="#FFFFFF"/><rect x="20" y="0" width="10" height="20" fill="#CE2B37"/>';
    zdthmFlag = 1;
  } else if (tgK == "jp") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="20" fill="#FFFFFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>';
    zdthmFlag = 1;
  } else if (tgK == "kr") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="20" fill="#FFFFFF"/><circle cx="15" cy="10" r="5" fill="#003478"/><path d="M10,10 A5,5 0 0 1 20,10 A2.5,2.5 0 0 1 15,10 A2.5,2.5 0 0 0 10,10 z" fill="#C60C30"/><rect x="3" y="4" width="4" height="1.1" fill="#000000" transform="rotate(-34 5 4)"/><rect x="23" y="4" width="4" height="1.1" fill="#000000" transform="rotate(34 25 4)"/><rect x="3" y="15" width="4" height="1.1" fill="#000000" transform="rotate(34 5 15)"/><rect x="23" y="15" width="4" height="1.1" fill="#000000" transform="rotate(-34 25 15)"/>';
    zdthmFlag = 1;
  } else if (tgK == "mx") {
    zrthmFlag = '<rect x="0" y="0" width="10" height="20" fill="#006847"/><rect x="10" y="0" width="10" height="20" fill="#FFFFFF"/><rect x="20" y="0" width="10" height="20" fill="#CE1126"/><circle cx="15" cy="10" r="2.6" fill="#8C5A2B"/>';
    zdthmFlag = 1;
  } else if (tgK == "nl") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="6.66667" fill="#AE1C28"/><rect x="0" y="6.66667" width="30" height="6.66667" fill="#FFFFFF"/><rect x="0" y="13.3333" width="30" height="6.66667" fill="#21468B"/>';
    zdthmFlag = 1;
  } else if (tgK == "ph") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="10" fill="#0038A8"/><rect x="0" y="10" width="30" height="10" fill="#CE1126"/><polygon points="0,0 17,10 0,20" fill="#FFFFFF"/><circle cx="5.6" cy="10" r="2" fill="#FCD116"/>';
    zdthmFlag = 1;
  } else if (tgK == "pl") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="10" fill="#FFFFFF"/><rect x="0" y="10" width="30" height="10" fill="#DC143C"/>';
    zdthmFlag = 1;
  } else if (tgK == "pt") {
    zrthmFlag = '<rect x="0" y="0" width="12" height="20" fill="#006600"/><rect x="12" y="0" width="18" height="20" fill="#FF0000"/><circle cx="12" cy="10" r="3.6" fill="#FFCC00"/>';
    zdthmFlag = 1;
  } else if (tgK == "ru") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="6.66667" fill="#FFFFFF"/><rect x="0" y="6.66667" width="30" height="6.66667" fill="#0039A6"/><rect x="0" y="13.3333" width="30" height="6.66667" fill="#D52B1E"/>';
    zdthmFlag = 1;
  } else if (tgK == "sa") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="20" fill="#006C35"/><rect x="7" y="12.5" width="16" height="1.2" fill="#FFFFFF"/><rect x="8" y="6" width="14" height="1.4" fill="#FFFFFF"/><rect x="8" y="8.6" width="14" height="1.4" fill="#FFFFFF"/>';
    zdthmFlag = 1;
  } else if (tgK == "so") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="20" fill="#4189DD"/><polygon points="15.0,5.1 16.3,8.8 20.2,8.9 17.1,11.3 18.2,15.0 15.0,12.8 11.8,15.0 12.9,11.3 9.8,8.9 13.7,8.8" fill="#FFFFFF"/>';
    zdthmFlag = 1;
  } else if (tgK == "ua") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="10" fill="#0057B7"/><rect x="0" y="10" width="30" height="10" fill="#FFD700"/>';
    zdthmFlag = 1;
  } else if (tgK == "us") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="1.53846" fill="#B22234"/><rect x="0" y="1.53846" width="30" height="1.53846" fill="#FFFFFF"/><rect x="0" y="3.07692" width="30" height="1.53846" fill="#B22234"/><rect x="0" y="4.61538" width="30" height="1.53846" fill="#FFFFFF"/><rect x="0" y="6.15385" width="30" height="1.53846" fill="#B22234"/><rect x="0" y="7.69231" width="30" height="1.53846" fill="#FFFFFF"/><rect x="0" y="9.23077" width="30" height="1.53846" fill="#B22234"/><rect x="0" y="10.7692" width="30" height="1.53846" fill="#FFFFFF"/><rect x="0" y="12.3077" width="30" height="1.53846" fill="#B22234"/><rect x="0" y="13.8462" width="30" height="1.53846" fill="#FFFFFF"/><rect x="0" y="15.3846" width="30" height="1.53846" fill="#B22234"/><rect x="0" y="16.9231" width="30" height="1.53846" fill="#FFFFFF"/><rect x="0" y="18.4615" width="30" height="1.53846" fill="#B22234"/><rect x="0" y="0" width="13" height="10.7692" fill="#3C3B6E"/><circle cx="1.6" cy="1.4" r="0.55" fill="#FFFFFF"/><circle cx="3.8" cy="1.4" r="0.55" fill="#FFFFFF"/><circle cx="6.0" cy="1.4" r="0.55" fill="#FFFFFF"/><circle cx="8.2" cy="1.4" r="0.55" fill="#FFFFFF"/><circle cx="10.4" cy="1.4" r="0.55" fill="#FFFFFF"/><circle cx="1.6" cy="3.5" r="0.55" fill="#FFFFFF"/><circle cx="3.8" cy="3.5" r="0.55" fill="#FFFFFF"/><circle cx="6.0" cy="3.5" r="0.55" fill="#FFFFFF"/><circle cx="8.2" cy="3.5" r="0.55" fill="#FFFFFF"/><circle cx="10.4" cy="3.5" r="0.55" fill="#FFFFFF"/><circle cx="1.6" cy="5.6" r="0.55" fill="#FFFFFF"/><circle cx="3.8" cy="5.6" r="0.55" fill="#FFFFFF"/><circle cx="6.0" cy="5.6" r="0.55" fill="#FFFFFF"/><circle cx="8.2" cy="5.6" r="0.55" fill="#FFFFFF"/><circle cx="10.4" cy="5.6" r="0.55" fill="#FFFFFF"/><circle cx="1.6" cy="7.7" r="0.55" fill="#FFFFFF"/><circle cx="3.8" cy="7.7" r="0.55" fill="#FFFFFF"/><circle cx="6.0" cy="7.7" r="0.55" fill="#FFFFFF"/><circle cx="8.2" cy="7.7" r="0.55" fill="#FFFFFF"/><circle cx="10.4" cy="7.7" r="0.55" fill="#FFFFFF"/><circle cx="1.6" cy="9.8" r="0.55" fill="#FFFFFF"/><circle cx="3.8" cy="9.8" r="0.55" fill="#FFFFFF"/><circle cx="6.0" cy="9.8" r="0.55" fill="#FFFFFF"/><circle cx="8.2" cy="9.8" r="0.55" fill="#FFFFFF"/><circle cx="10.4" cy="9.8" r="0.55" fill="#FFFFFF"/>';
    zdthmFlag = 1;
  } else if (tgK == "vn") {
    zrthmFlag = '<rect x="0" y="0" width="30" height="20" fill="#DA251D"/><polygon points="15.0,4.4 16.4,8.5 20.7,8.5 17.3,11.1 18.5,15.3 15.0,12.8 11.5,15.3 12.7,11.1 9.3,8.5 13.6,8.5" fill="#FFFF00"/>';
    zdthmFlag = 1;
  }
  if (zdthmFlag == 0) {
    zrthmFlag = "";
    zdthmFlag = 1;
  }
  return zrthmFlag;
;return "";}
function thmLangFlagKey(arg1 = "") {$t();
  let zdthmLangFlagKey = 0;
  let zrthmLangFlagKey = "";
  let tlg = str(arg1);
  if (tlg == "ar") {
    zrthmLangFlagKey = "sa";
    zdthmLangFlagKey = 1;
  } else if (tlg == "de") {
    zrthmLangFlagKey = "de";
    zdthmLangFlagKey = 1;
  } else if (tlg == "en") {
    zrthmLangFlagKey = "us";
    zdthmLangFlagKey = 1;
  } else if (tlg == "es") {
    zrthmLangFlagKey = "mx";
    zdthmLangFlagKey = 1;
  } else if (tlg == "fr") {
    zrthmLangFlagKey = "fr";
    zdthmLangFlagKey = 1;
  } else if (tlg == "hi") {
    zrthmLangFlagKey = "in";
    zdthmLangFlagKey = 1;
  } else if (tlg == "ht") {
    zrthmLangFlagKey = "ht";
    zdthmLangFlagKey = 1;
  } else if (tlg == "it") {
    zrthmLangFlagKey = "it";
    zdthmLangFlagKey = 1;
  } else if (tlg == "ja") {
    zrthmLangFlagKey = "jp";
    zdthmLangFlagKey = 1;
  } else if (tlg == "ko") {
    zrthmLangFlagKey = "kr";
    zdthmLangFlagKey = 1;
  } else if (tlg == "nl") {
    zrthmLangFlagKey = "nl";
    zdthmLangFlagKey = 1;
  } else if (tlg == "pl") {
    zrthmLangFlagKey = "pl";
    zdthmLangFlagKey = 1;
  } else if (tlg == "pt") {
    zrthmLangFlagKey = "br";
    zdthmLangFlagKey = 1;
  } else if (tlg == "ru") {
    zrthmLangFlagKey = "ru";
    zdthmLangFlagKey = 1;
  } else if (tlg == "so") {
    zrthmLangFlagKey = "so";
    zdthmLangFlagKey = 1;
  } else if (tlg == "tl") {
    zrthmLangFlagKey = "ph";
    zdthmLangFlagKey = 1;
  } else if (tlg == "uk") {
    zrthmLangFlagKey = "ua";
    zdthmLangFlagKey = 1;
  } else if (tlg == "vi") {
    zrthmLangFlagKey = "vn";
    zdthmLangFlagKey = 1;
  } else if (tlg == "zh") {
    zrthmLangFlagKey = "cn";
    zdthmLangFlagKey = 1;
  }
  if (zdthmLangFlagKey == 0) {
    zrthmLangFlagKey = tlg;
    zdthmLangFlagKey = 1;
  }
  return zrthmLangFlagKey;
;return "";}
function thmNote(arg1 = "", arg2 = "", arg3 = "", arg4 = "") {$t();
  let v = str(arg1);
  let ex = thmExtra(arg2);
  let fn = str(arg3);
  let tl = str(arg4);
  let bg = "#FFF4B8";
  if (ex?.color != null) {
    let nc = str(ex.color);
    bg = nc;
    if (nc == "yellow") {
      bg = "#FFF4B8";
    } else if (nc == "pink") {
      bg = "#FFD6E0";
    } else if (nc == "blue") {
      bg = "#D6ECFF";
    } else if (nc == "green") {
      bg = "#D9F5D0";
    } else if (nc == "orange") {
      bg = "#FFE0B8";
    } else if (nc == "purple") {
      bg = "#E8DCFF";
    } else if (nc == "gray") {
      bg = "#ECEEF1";
    } else if (nc == "white") {
      bg = "#FFFFFF";
    } else if (nc == "theme") {
      bg = thmTint(thmColor("p"), "0.88");
    }
  }
  if (ex?.font != null) {
    fn = str(ex.font);
  }
  let ff = "Segoe Print,Bradley Hand,Comic Sans MS,cursive";
  let fz = 15;
  if (fn == "print") {
    ff = "Chalkboard SE,Marker Felt,Comic Sans MS,Comic Neue,casual,sans-serif";
    fz = 16;
  } else if (fn == "plain") {
    ff = "-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif";
  } else if (fn == "marker") {
    ff = "Marker Felt,Permanent Marker,Impact,Arial Black,sans-serif";
    fz = 17;
  } else if (fn == "typewriter") {
    ff = "American Typewriter,Courier New,Courier,monospace";
  } else if (fn == "serif") {
    ff = "Georgia,Cambria,Times New Roman,serif";
    fz = 16;
  }
  if (ex?.size != null) {
    let sz = str(ex.size);
    if (sz == "small") {
      fz = fz - 2;
    } else if (sz == "large") {
      fz = add(fz, 3);
    } else if (sz == "normal") {
      fz = fz;
    } else {
      fz = add(sz, 0);
    }
  }
  let tc = "#3B3520";
  if (ex?.textColor != null) {
    tc = ex.textColor;
  }
  if (ex?.tilt != null) {
    if (ex.tilt == "N" || ex.tilt == "n" || ex.tilt == "0") {
      tl = "0";
    }
  }
  let out = '<div style="display:block;box-sizing:border-box;width:97%;margin:4px auto 8px;padding:12px 14px;background:' + str(bg) + ";box-shadow:0 6px 12px rgba(0,0,0,0.15);transform:rotate(" + tl + "deg);border-radius:2px 2px 12px 2px;font-family:" + ff + ";font-size:" + str(fz) + "px;color:" + str(tc) + ';line-height:1.45;white-space:pre-wrap;overflow-wrap:break-word;">' + v + "</div>";
  return out;
;return "";}
function thmUnitFac(arg1 = "", arg2 = "") {$t();
  let zdthmUnitFac = 0;
  let zrthmUnitFac = "";
  let ufU = arg1;
  let ufW = arg2;
  let ufC = "";
  let ufF = 1;
  if (ufU == "mg") {
    ufC = "mass";
    ufF = 0.001;
  } else if (ufU == "g") {
    ufC = "mass";
  } else if (ufU == "kg") {
    ufC = "mass";
    ufF = 1000;
  } else if (ufU == "oz") {
    ufC = "mass";
    ufF = 28.3495;
  } else if (ufU == "lb") {
    ufC = "mass";
    ufF = 453.592;
  } else if (ufU == "mm") {
    ufC = "length";
  } else if (ufU == "cm") {
    ufC = "length";
    ufF = 10;
  } else if (ufU == "m") {
    ufC = "length";
    ufF = 1000;
  } else if (ufU == "in") {
    ufC = "length";
    ufF = 25.4;
  } else if (ufU == "ft") {
    ufC = "length";
    ufF = 304.8;
  } else if (ufU == "yd") {
    ufC = "length";
    ufF = 914.4;
  } else if (ufU == "ml") {
    ufC = "volume";
  } else if (ufU == "l") {
    ufC = "volume";
    ufF = 1000;
  } else if (ufU == "floz") {
    ufC = "volume";
    ufF = 29.5735;
  } else if (ufU == "gal") {
    ufC = "volume";
    ufF = 3785.41;
  } else if (ufU == "kpa") {
    ufC = "pressure";
  } else if (ufU == "bar") {
    ufC = "pressure";
    ufF = 100;
  } else if (ufU == "psi") {
    ufC = "pressure";
    ufF = 6.89476;
  } else if (ufU == "F" || ufU == "C") {
    ufC = "temp";
  } else if (ufU == "v") {
    ufC = "voltage";
  } else if (ufU == "mv") {
    ufC = "voltage";
    ufF = 0.001;
  } else if (ufU == "kv") {
    ufC = "voltage";
    ufF = 1000;
  } else if (ufU == "a") {
    ufC = "current";
  } else if (ufU == "ma") {
    ufC = "current";
    ufF = 0.001;
  } else if (ufU == "w") {
    ufC = "power";
  } else if (ufU == "kw") {
    ufC = "power";
    ufF = 1000;
  } else if (ufU == "hp") {
    ufC = "power";
    ufF = 745.7;
  } else if (ufU == "wh") {
    ufC = "energy";
    ufF = 0.001;
  } else if (ufU == "kwh") {
    ufC = "energy";
  } else if (ufU == "ohm") {
    ufC = "resistance";
  } else if (ufU == "kohm") {
    ufC = "resistance";
    ufF = 1000;
  } else if (ufU == "megohm") {
    ufC = "resistance";
    ufF = 1000000;
  } else if (ufU == "gohm") {
    ufC = "resistance";
    ufF = 1000000000;
  } else if (ufU == "pf") {
    ufC = "capacitance";
  } else if (ufU == "nf") {
    ufC = "capacitance";
    ufF = 1000;
  } else if (ufU == "uf") {
    ufC = "capacitance";
    ufF = 1000000;
  } else if (ufU == "hz") {
    ufC = "frequency";
  } else if (ufU == "khz") {
    ufC = "frequency";
    ufF = 1000;
  } else if (ufU == "mhz") {
    ufC = "frequency";
    ufF = 1000000;
  } else if (ufU == "ppb") {
    ufC = "concentration";
  } else if (ufU == "ppm") {
    ufC = "concentration";
    ufF = 1000;
  } else if (ufU == "mgl") {
    ufC = "concentration";
    ufF = 1000;
  } else if (ufU == "uscm") {
    ufC = "conductivity";
  } else if (ufU == "mscm") {
    ufC = "conductivity";
    ufF = 1000;
  } else if (ufU == "mmol") {
    ufC = "molarity";
  } else if (ufU == "mol") {
    ufC = "molarity";
    ufF = 1000;
  } else if (ufU == "ph") {
    ufC = "ph";
  } else if (ufU == "brix") {
    ufC = "brix";
  } else if (ufU == "ntu") {
    ufC = "turbidity";
  } else if (ufU == "cp") {
    ufC = "viscosity";
  } else if (ufU == "gml") {
    ufC = "density";
  }
  if (ufW == "cat") {
    zrthmUnitFac = ufC;
    zdthmUnitFac = 1;
  }
  if (zdthmUnitFac == 0) {
    zrthmUnitFac = ufF;
    zdthmUnitFac = 1;
  }
  return zrthmUnitFac;
;return "";}
function thmUnitSym(usU = "") {$t();
  let usS = usU;
  if (usU == "F") {
    usS = "&#176;F";
  } else if (usU == "C") {
    usS = "&#176;C";
  } else if (usU == "l") {
    usS = "L";
  } else if (usU == "ml") {
    usS = "mL";
  } else if (usU == "floz") {
    usS = "fl oz";
  } else if (usU == "kpa") {
    usS = "kPa";
  } else if (usU == "psi") {
    usS = "PSI";
  } else if (usU == "lb") {
    usS = "lbs";
  } else if (usU == "v") {
    usS = "V";
  } else if (usU == "mv") {
    usS = "mV";
  } else if (usU == "kv") {
    usS = "kV";
  } else if (usU == "a") {
    usS = "A";
  } else if (usU == "ma") {
    usS = "mA";
  } else if (usU == "w") {
    usS = "W";
  } else if (usU == "kw") {
    usS = "kW";
  } else if (usU == "wh") {
    usS = "Wh";
  } else if (usU == "kwh") {
    usS = "kWh";
  } else if (usU == "ohm") {
    usS = "&#937;";
  } else if (usU == "kohm") {
    usS = "k&#937;";
  } else if (usU == "megohm") {
    usS = "M&#937;";
  } else if (usU == "gohm") {
    usS = "G&#937;";
  } else if (usU == "pf") {
    usS = "pF";
  } else if (usU == "nf") {
    usS = "nF";
  } else if (usU == "uf") {
    usS = "&#181;F";
  } else if (usU == "hz") {
    usS = "Hz";
  } else if (usU == "khz") {
    usS = "kHz";
  } else if (usU == "mhz") {
    usS = "MHz";
  } else if (usU == "mgl") {
    usS = "mg/L";
  } else if (usU == "uscm") {
    usS = "&#181;S/cm";
  } else if (usU == "mscm") {
    usS = "mS/cm";
  } else if (usU == "mmol") {
    usS = "mM";
  } else if (usU == "mol") {
    usS = "M";
  } else if (usU == "ph") {
    usS = "pH";
  } else if (usU == "brix") {
    usS = "&#176;Bx";
  } else if (usU == "ntu") {
    usS = "NTU";
  } else if (usU == "cp") {
    usS = "cP";
  } else if (usU == "gml") {
    usS = "g/mL";
  }
  return usS;
;return "";}
function thmUnitAlt(uaU = "") {$t();
  let uaA = "";
  if (uaU == "F") {
    uaA = "C";
  } else if (uaU == "C") {
    uaA = "F";
  } else if (uaU == "g" || uaU == "mg") {
    uaA = "oz";
  } else if (uaU == "kg") {
    uaA = "lb";
  } else if (uaU == "lb") {
    uaA = "kg";
  } else if (uaU == "oz") {
    uaA = "g";
  } else if (uaU == "mm" || uaU == "cm") {
    uaA = "in";
  } else if (uaU == "m") {
    uaA = "ft";
  } else if (uaU == "in") {
    uaA = "mm";
  } else if (uaU == "ft" || uaU == "yd") {
    uaA = "m";
  } else if (uaU == "ml") {
    uaA = "floz";
  } else if (uaU == "l") {
    uaA = "gal";
  } else if (uaU == "floz") {
    uaA = "ml";
  } else if (uaU == "gal") {
    uaA = "l";
  } else if (uaU == "psi") {
    uaA = "bar";
  } else if (uaU == "bar" || uaU == "kpa") {
    uaA = "psi";
  } else if (uaU == "kv") {
    uaA = "v";
  } else if (uaU == "kw") {
    uaA = "hp";
  } else if (uaU == "hp") {
    uaA = "kw";
  } else if (uaU == "kohm") {
    uaA = "ohm";
  } else if (uaU == "gohm") {
    uaA = "megohm";
  } else if (uaU == "nf") {
    uaA = "pf";
  } else if (uaU == "uf") {
    uaA = "nf";
  } else if (uaU == "khz") {
    uaA = "hz";
  } else if (uaU == "mhz") {
    uaA = "khz";
  } else if (uaU == "ppm") {
    uaA = "mgl";
  } else if (uaU == "mgl") {
    uaA = "ppm";
  } else if (uaU == "mscm") {
    uaA = "uscm";
  } else if (uaU == "mol") {
    uaA = "mmol";
  }
  return uaA;
;return "";}
function thmConv(arg1 = "", arg2 = "", arg3 = "") {$t();
  let zdthmConv = 0;
  let zrthmConv = "";
  let cvV = add(arg1, 0);
  let cvA = arg2;
  let cvB = arg3;
  if (cvA == "F" && cvB == "C") {
    zrthmConv = (cvV - 32) * 5 / 9;
    zdthmConv = 1;
  } else if (cvA == "C" && cvB == "F") {
    zrthmConv = cvV * 9 / 5 + 32;
    zdthmConv = 1;
  }
  if (zdthmConv == 0) {
    zrthmConv = cvV * thmUnitFac(cvA, "fac") / thmUnitFac(cvB, "fac");
    zdthmConv = 1;
  }
  return zrthmConv;
;return "";}
function thmUnit(arg1 = "", arg2 = "", arg3 = "") {$t();
  let zdthmUnit = 0;
  let zrthmUnit = "";
  let unV = arg1;
  let unS = arg2;
  let unU = arg3;
  if ((str(unV)) == "") {
    zrthmUnit = thmEmpty("");
    zdthmUnit = 1;
  }
  if (zdthmUnit == 0) {
    let unX = thmExtra(unS);
    if (unX?.unit != null) {
      unU = unX.unit;
    }
    let unD = -1;
    if (unX?.decimals != null) {
      unD = add(unX.decimals, 0);
    }
    let unA = thmUnitAlt(unU);
    if (unX?.alt != null) {
      unA = unX.alt;
    }
    let unC = thmUnitFac(unU, "cat");
    let unI = "hash";
    if (unC == "temp") {
      unI = "thermo";
    } else if (unC == "mass") {
      unI = "weight";
    } else if (unC == "length") {
      unI = "ruler";
    } else if (unC == "volume") {
      unI = "beaker";
    } else if (unC == "pressure") {
      unI = "gauge";
    } else if (unC == "voltage") {
      unI = "bolt";
    } else if (unC == "current") {
      unI = "plug";
    } else if (unC == "power") {
      unI = "power";
    } else if (unC == "energy") {
      unI = "battery";
    } else if (unC == "resistance") {
      unI = "sliders";
    } else if (unC == "capacitance") {
      unI = "layers";
    } else if (unC == "frequency") {
      unI = "activity";
    } else if (unC == "concentration") {
      unI = "flask";
    } else if (unC == "conductivity") {
      unI = "activity";
    } else if (unC == "molarity") {
      unI = "tube";
    } else if (unC == "ph") {
      unI = "drop";
    } else if (unC == "brix") {
      unI = "drop";
    } else if (unC == "turbidity") {
      unI = "eye";
    } else if (unC == "viscosity") {
      unI = "drop";
    } else if (unC == "density") {
      unI = "scale";
    }
    let unP = thmColor("p");
    let unH = '<div style="display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;"><span style="display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:' + str(thmRadius("btn")) + ";background:" + str(thmTint(unP, "0.90")) + ';">' + str(thmIcon(unI, unP, "20", "none"));
    unH = unH + '<span style="font-size:20px;font-weight:800;color:' + str(unP) + ';">' + str(thmNum(unV, unD)) + '</span><span style="font-size:14px;font-weight:700;color:#6B7480;">' + str(thmUnitSym(unU)) + "</span></span>";
    if (unA != "" && unA != "none") {
      if (thmUnitFac(unA, "cat") == unC) {
        unH = unH + '<span style="font-size:13px;color:#6B7480;">= ' + str(thmNum(thmConv(unV, unU, unA), 1)) + " " + str(thmUnitSym(unA)) + "</span>";
      }
    }
    unH = unH + "</div>";
    zrthmUnit = { type: "html", html: unH };
    zdthmUnit = 1;
  }
  return zrthmUnit;
;return "";}
function thmIcon(icK = "", icC = "", icZ = "", icF = "") {$t();
  if (icF == "") {
    icF = "none";
  }
  let icP = "";
  if (icP == "") {
    icP = thmIcBuiltin(icK);
  }
  if (icP == "") {
    icP = '<circle cx="12" cy="12" r="9"/>';
  }
  return '<svg width="' + str(icZ) + '" height="' + str(icZ) + '" viewBox="0 0 24 24" fill="' + str(icF) + '" stroke="' + str(icC) + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;flex:0 0 auto;">' + str(icP) + "</svg>";
;return "";}
function thmIcBuiltin(xK = "") {$t();
  let xP = "";
  if (xK == "check") {
    xP = '<polyline points="20 6 9 17 4 12"/>';
  } else if (xK == "x") {
    xP = '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>';
  } else if (xK == "minus") {
    xP = '<line x1="5" y1="12" x2="19" y2="12"/>';
  } else if (xK == "warn") {
    xP = '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>';
  } else if (xK == "info") {
    xP = '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>';
  } else if (xK == "target") {
    xP = '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>';
  } else if (xK == "thermo") {
    xP = '<path d="M14 14.8V3.5a2.5 2.5 0 0 0-5 0v11.3a4.5 4.5 0 1 0 5 0z"/>';
  } else if (xK == "drop") {
    xP = '<path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.3 0z"/>';
  } else if (xK == "gauge") {
    xP = '<path d="M3 18a9 9 0 1 1 18 0"/><line x1="12" y1="18" x2="16.5" y2="10.5"/><circle cx="12" cy="18" r="1"/>';
  } else if (xK == "ruler") {
    xP = '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z"/><path d="M14.5 12.5l2-2"/><path d="M11.5 9.5l2-2"/><path d="M8.5 6.5l2-2"/><path d="M17.5 15.5l2-2"/>';
  } else if (xK == "scale") {
    xP = '<path d="M12 3v18"/><path d="M5 21h14"/><path d="M3 7h18"/><path d="M6 7l-3 7a3 3 0 0 0 6 0z"/><path d="M18 7l-3 7a3 3 0 0 0 6 0z"/>';
  } else if (xK == "weight") {
    xP = '<path d="M6.5 8a2 2 0 0 0-1.9 1.5L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.9-2.5l-2.5-9A2 2 0 0 0 17.5 8z"/><circle cx="12" cy="5" r="3"/>';
  } else if (xK == "clock") {
    xP = '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>';
  } else if (xK == "calendar") {
    xP = '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>';
  } else if (xK == "activity") {
    xP = '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>';
  } else if (xK == "beaker") {
    xP = '<path d="M4.5 3h15"/><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"/><path d="M6 14h12"/>';
  } else if (xK == "flask") {
    xP = '<path d="M9 2h6M10 2v6L4.5 18.5A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.8-2.5L14 8V2"/><line x1="7" y1="15" x2="17" y2="15"/>';
  } else if (xK == "tube") {
    xP = '<path d="M14.5 2v17.5a2.5 2.5 0 0 1-5 0V2"/><path d="M8.5 2h7"/><path d="M14.5 16h-5"/>';
  } else if (xK == "clipcheck") {
    xP = '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/>';
  } else if (xK == "pen") {
    xP = '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>';
  } else if (xK == "type") {
    xP = '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>';
  } else if (xK == "hash") {
    xP = '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>';
  } else if (xK == "send") {
    xP = '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>';
  } else if (xK == "phone") {
    xP = '<rect x="6" y="2" width="12" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/>';
  } else if (xK == "mic") {
    xP = '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>';
  } else if (xK == "camera") {
    xP = '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>';
  } else if (xK == "download") {
    xP = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>';
  } else if (xK == "refresh") {
    xP = '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>';
  } else if (xK == "play") {
    xP = '<polygon points="5 3 19 12 5 21 5 3"/>';
  } else if (xK == "ai") {
    xP = '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/><path d="M19 3v4"/><path d="M21 5h-4"/>';
  } else if (xK == "eye") {
    xP = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  } else if (xK == "sliders") {
    xP = '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>';
  } else if (xK == "layers") {
    xP = '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>';
  } else if (xK == "construction") {
    xP = '<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7"/><path d="M7 14v7"/><path d="M17 3v3"/><path d="M7 3v3"/><path d="M10 14 2.3 6.3"/><path d="m14 6 7.7 7.7"/><path d="m8 6 8 8"/>';
  } else if (xK == "scan") {
    xP = '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>';
  } else if (xK == "bolt") {
    xP = '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>';
  } else if (xK == "plug") {
    xP = '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>';
  } else if (xK == "power") {
    xP = '<path d="M18.4 6.6a9 9 0 1 1-12.7 0"/><line x1="12" y1="2" x2="12" y2="12"/>';
  } else if (xK == "battery") {
    xP = '<rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/><line x1="5" y1="10" x2="5" y2="14"/><line x1="9" y1="10" x2="9" y2="14"/>';
  } else if (xK == "mappin") {
    xP = '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>';
  } else if (xK == "cloud") {
    xP = '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>';
  } else if (xK == "mars") {
    xP = '<circle cx="12" cy="12" r="10"/><circle cx="8" cy="9" r="2"/><circle cx="15" cy="15" r="3"/><circle cx="16" cy="7" r="1"/>';
  } else if (xK == "cat") {
    xP = '<path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M11.25 16.25h1.5L12 17l-.75-.75Z"/>';
  } else if (xK == "pill") {
    xP = '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>';
  } else if (xK == "notebook") {
    xP = '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>';
  }
  return xP;
;return "";}
function atPageTile(arg1 = "", arg2 = "") {$t(); //#!render:Page Header - Tile with Icon (follows theme)
  let label = tr(arg1);
  let settings = arg2;
  let ex = thmExtra(settings);
  let pc = thmColor("p");
  let sc = thmColor("s");
  if (ex?.colors != null) {
    let tcP = split(str(ex.colors), ",");
    if (tcP.length > 0) {
      pc = thmColor(tcP[0]);
      sc = pc;
    }
    if (tcP.length > 1) {
      sc = thmColor(tcP[1]);
    }
  }
  let sty = thmStyle("x");
  let badgeIn = "";
  if (ex?.num != null) {
    badgeIn = ex.num;
  }
  if (ex?.icon != null) {
    badgeIn = thmIcon(ex.icon, "currentColor", "18", "none");
  }
  let wrap = "background-image:linear-gradient(120deg," + str(pc) + "," + str(sc) + ");color:#FFFFFF;border-radius:16px;box-shadow:0 5px 14px rgba(0,0,0,0.25);";
  let badge = "background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.45);border-radius:13px;";
  let tt = "";
  let arrowc = "inherit";
  if (sty == "pill") {
    wrap = "background-image:linear-gradient(120deg," + str(pc) + "," + str(sc) + ");color:#FFFFFF;border-radius:40px;box-shadow:0 5px 14px rgba(0,0,0,0.25);";
    badge = "background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.5);border-radius:50%;";
  } else if (sty == "sharp") {
    wrap = "background:" + str(pc) + ";color:#FFFFFF;border-left:10px solid " + str(sc) + ";border-radius:0;";
    badge = "background:rgba(255,255,255,0.15);border-radius:0;";
    tt = "text-transform:uppercase;letter-spacing:0.06em;font-size:15px;";
  } else if (sty == "outline") {
    wrap = "background:#FFFFFF;color:" + str(pc) + ";border:2px solid " + str(pc) + ";border-radius:12px;";
    badge = "background:" + str(pc) + ";color:#FFFFFF;border-radius:10px;";
  } else if (sty == "soft") {
    wrap = "background:" + str(thmTint(pc, "0.85")) + ";color:" + str(pc) + ";border-radius:18px;";
    badge = "background:#FFFFFF;border-radius:14px;box-shadow:0 2px 6px rgba(0,0,0,0.08);";
  } else if (sty == "gradient") {
    wrap = "background-image:radial-gradient(circle at 90% 10%,rgba(255,255,255,0.28),rgba(255,255,255,0) 40%),linear-gradient(135deg," + str(pc) + "," + str(sc) + ");color:#FFFFFF;border-radius:18px;box-shadow:0 10px 22px rgba(0,0,0,0.28);";
    badge = "background:rgba(255,255,255,0.22);border-radius:50%;";
  } else if (sty == "glass") {
    wrap = "background:linear-gradient(135deg,rgba(255,255,255,0.35),rgba(255,255,255,0.05)),linear-gradient(120deg," + str(pc) + "," + str(sc) + ");color:#FFFFFF;border:1px solid rgba(255,255,255,0.6);border-radius:20px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.6),0 8px 20px rgba(0,0,0,0.2);";
    badge = "background:rgba(255,255,255,0.25);border:1px solid rgba(255,255,255,0.7);border-radius:14px;";
  } else if (sty == "neo") {
    wrap = "background:#EEF1F5;color:" + str(pc) + ";border-radius:18px;box-shadow:6px 6px 12px #C9CED6,-6px -6px 12px #FFFFFF;";
    badge = "background:#EEF1F5;border-radius:14px;box-shadow:inset 3px 3px 6px #C9CED6,inset -3px -3px 6px #FFFFFF;";
  } else if (sty == "retro") {
    wrap = "background:#FFFFFF;color:#111111;border:3px solid #111111;border-radius:4px;box-shadow:6px 6px 0 " + str(pc) + ";";
    badge = "background:" + str(sc) + ";color:#111111;border:2px solid #111111;border-radius:2px;";
    tt = "text-transform:uppercase;letter-spacing:0.04em;";
  } else if (sty == "elevated") {
    wrap = "background:#FFFFFF;color:#1E2328;border-radius:16px;box-shadow:0 12px 26px rgba(0,0,0,0.16),0 2px 6px rgba(0,0,0,0.10);";
    badge = "background:linear-gradient(135deg," + str(pc) + "," + str(sc) + ");color:#FFFFFF;border-radius:12px;";
    arrowc = pc;
  } else if (sty == "tactile") {
    wrap = "background:" + str(pc) + ";color:#FFFFFF;border-radius:14px;box-shadow:0 5px 0 " + str(sc) + ";margin-bottom:8px;";
    badge = "background:rgba(255,255,255,0.18);border:2px solid rgba(255,255,255,0.55);border-radius:12px;";
  } else if (sty == "duo") {
    wrap = "background:linear-gradient(135deg," + str(pc) + " 0%," + str(pc) + " 72%," + str(sc) + " 72%," + str(sc) + " 100%);color:#FFFFFF;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,0.18);";
    badge = "background:#FFFFFF;color:" + str(pc) + ";border-radius:8px;";
  } else if (sty == "night") {
    wrap = "background:#161B21;color:#E7ECF2;border:1px solid #2B333D;border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,0.35);";
    badge = "background:" + str(pc) + ";color:#FFFFFF;border-radius:12px;box-shadow:0 0 14px " + str(pc) + ";";
    arrowc = sc;
  } else if (sty == "blueprint") {
    wrap = "background-color:" + str(pc) + ";background-image:linear-gradient(rgba(255,255,255,0.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.12) 1px,transparent 1px);background-size:14px 14px;color:#FFFFFF;border:2px dashed rgba(255,255,255,0.7);border-radius:8px;box-shadow:0 0 0 3px " + str(pc) + ";";
    badge = "border:1px dashed rgba(255,255,255,0.85);border-radius:6px;";
    tt = "font-family:Consolas,Menlo,monospace;letter-spacing:0.03em;";
  } else if (sty == "minimal") {
    wrap = "background:#FFFFFF;color:#1E2328;border-bottom:2px solid #E1E5EA;border-radius:0;";
    badge = "background:transparent;color:" + str(pc) + ";";
    arrowc = pc;
  }
  let lay = thmLayout("x");
  wrap = "background:repeating-linear-gradient(180deg,var(--kse) 0,var(--kse) 8px,var(--kp) 8px,var(--kp) 16px,var(--ksf) 16px,var(--ksf) 19px) 0 0/9px 100% no-repeat,var(--ksf);color:var(--kink);border:1px solid var(--kfl);border-radius:3px;padding-left:20px;";
  badge = "background:var(--kp);color:var(--kpi);border-radius:2px;";
  tt = "font-family:var(--kfd);";
  arrowc = "var(--kst)";
  wrap = wrap + str(thmFont("x"));
  let bIn = "line-height:28px;font-size:14px;";
  if (ex?.icon != null) {
    bIn = "line-height:0;font-size:0;";
    badgeIn = '<div style="position:relative;top:50%;margin-top:-9px;height:18px;line-height:0;font-size:0;">' + str(badgeIn) + "</div>";
  }
  let html = '<div style="display:block;width:97%;max-width:97%;margin:0 auto;padding:6px 10px;box-sizing:border-box;overflow:hidden;' + wrap + '">';
  html = html + '<div style="float:left;width:30px;height:30px;box-sizing:border-box;text-align:center;margin:0 10px 0 0;font-weight:800;' + bIn + badge + '">' + str(badgeIn) + "</div>";
  html = html + '<div style="float:right;height:30px;line-height:30px;font-size:18px;opacity:0.9;margin:0 0 0 8px;color:' + str(arrowc) + ";\"><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' style='display:inline-block;vertical-align:middle'><path d='M4 12h15M13 6l6 6-6 6'/></svg></div>";
  html = html + '<div style="display:block;min-height:30px;padding:5px 0;box-sizing:border-box;line-height:20px;white-space:normal;overflow-wrap:break-word;overflow:hidden;"><span style="font-size:16px;font-weight:700;' + tt + '">' + str(label) + "</span></div></div>";
  return { type: "html", html: html };
;return "";}
function atActionButton(arg1 = "", arg2 = "") {$t(); //#!render:Action - Themed Action Button
  let html;
  let lbEn = str(arg1);
  let lb = tr(lbEn);
  let settings = arg2;
  let up = lbEn;
  let ic = "play";
  if (indexOf(up, "voice") > -1 || indexOf(up, "Voice") > -1 || indexOf(up, " voz") > -1 || indexOf(up, " voix") > -1) {
    ic = "mic";
  } else if (indexOf(up, "AI") > -1 || indexOf(up, " IA") > -1) {
    ic = "ai";
  } else if (indexOf(up, "Pull") > -1 || indexOf(up, "Traer") > -1 || indexOf(up, "Charger") > -1 || indexOf(up, "Import") > -1) {
    ic = "download";
  } else if (indexOf(up, "Photo") > -1 || indexOf(up, "photo") > -1 || indexOf(up, "foto") > -1) {
    ic = "camera";
  } else if (indexOf(up, "Recalc") > -1 || indexOf(up, "Refresh") > -1) {
    ic = "refresh";
  } else if (indexOf(up, "Evaluat") > -1 || indexOf(up, "Check") > -1 || indexOf(up, "check") > -1) {
    ic = "clipcheck";
  } else if (indexOf(up, "Scan") > -1 || indexOf(up, "scan") > -1) {
    ic = "scan";
  } else if (indexOf(up, "Send") > -1 || indexOf(up, "Email") > -1 || indexOf(up, "Enviar") > -1 || indexOf(up, "Envoyer") > -1) {
    ic = "send";
  } else if (indexOf(up, "Weather") > -1) {
    ic = "cloud";
  } else if (indexOf(up, "GPS") > -1 || indexOf(up, "Location") > -1) {
    ic = "mappin";
  }
  let tone = "p";
  if (settings?.qSettings?.extra != null) {
    let ex = thmExtra(settings);
    if (ex?.icon != null) {
      ic = ex.icon;
    }
    if (ex?.tone != null) {
      tone = ex.tone;
    }
  }
  let c = thmColor(tone);
  let sc = thmColor("s");
  let lay = thmLayout("x");
  let base = "display:block;box-sizing:border-box;width:98%;text-align:center;padding:14px 16px;margin:6px auto;font-size:17px;font-weight:700;line-height:22px;white-space:normal;overflow-wrap:break-word;overflow:hidden;" + str(thmFont("x"));
  let css = "";
  let pre = "";
  let post = "";
  css = "background:var(--kp);color:var(--kpi);border:0;border-top:5px solid var(--ksp);border-bottom:5px solid var(--ksp);border-radius:3px;font-family:var(--kfd);";
  let icon = '<span style="display:inline-block;vertical-align:middle;margin:-3px 10px 0 0;">' + str(thmIcon(ic, "currentColor", "22", "none")) + "</span>";
  let face = icon + '<span style="vertical-align:middle;">' + pre + str(lb) + post + "</span>";
  if (css == "") {
    html = thmBtnS(face, "on", c, base, thmStyle("x"));
  } else {
    html = '<div style="' + base + css + '">' + face + "</div>";
  }
  return { type: "html", html: html };
;return "";}
function atButtons(arg1 = "", arg2 = "") {$t(); //#!render:Selection - Buttons (follows theme)
  let sel = split(arg1, ",");
  let settings = arg2;
  let ex = thmExtra(settings);
  let bldata = { type: "???",buttons: [] };
  let result = { type: "bldata",bldata: bldata };
  let pc = thmColor("p");
  let colors = [];
  if (ex?.colors != null) {
    colors = split(ex.colors, ",");
  }
  let cols = 0;
  if (ex?.columns != null) {
    cols = add(ex.columns, 0);
  }
  let dimOn = 1;
  if (ex?.dim != null) {
    dimOn = add(ex.dim, 0);
  }
  for (let i = 0; i < settings.qList.length; i++) {$t();
    let c = pc;
    if (colors.length > i) {
      c = thmColor(colors[$K(i)]);
    }
    let st = "off";
    if (arrayIndexOf(sel, settings.qList[$K(i)].value) >= 0) {
      st = "on";
    } else if (arg1 != "" && dimOn == 1) {
      st = "dim";
    }
    let button = { HTML: thmBtn(tr(settings.qList[$K(i)].text), st, c, "") };
    button.buttonstyle = "flex:1;";
    if (cols > 0 && (i + 1) % cols == 0) {
      button.after = '<div style="width:100%;border:none;height:0;margin:0"></div>';
    }
    bldata.buttons.push(button);
  }
  bldata.containerstyle = "display:flex;flex-flow:row wrap;" + str(thmReq(arg2, arg1));
  return result;
;return "";}
function atSegmented(arg1 = "", arg2 = "") {$t(); //#!render:Selection - Segmented Control
  let sel = split(arg1, ",");
  let settings = arg2;
  let ex = thmExtra(settings);
  let bldata = { type: "???",buttons: [] };
  let result = { type: "bldata",bldata: bldata };
  let pc = thmColor("p");
  let rr = thmRadius("btn");
  let cols = 0;
  if (ex?.columns != null) {
    if (ex.columns == "auto") {
      cols = -1;
    } else if (ex.columns != "") {
      cols = add(ex.columns, 0);
    }
  }
  for (let i = 0; i < settings.qList.length; i++) {$t();
    let css = "background:#FFFFFF;color:" + str(pc) + ";";
    if (arrayIndexOf(sel, settings.qList[$K(i)].value) >= 0) {
      css = "background:" + str(pc) + ";color:#FFFFFF;";
    }
    let html = '<div style="box-sizing:border-box;padding:10px 6px;text-align:center;font-weight:700;font-size:14px;' + css + '">' + str(tr(settings.qList[$K(i)].text)) + "</div>";
    let button = { HTML: html };
    if (cols == 0) {
      let sep = "";
      if (i > 0) {
        sep = "border-left:1px solid " + str(pc) + ";";
      }
      button.buttonstyle = "flex:1;margin:0;padding:0;border:0;border-radius:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;" + css + sep;
    } else {
      button.buttonstyle = "min-width:0;margin:0;padding:0;border:0;border-radius:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;outline:1px solid " + str(pc) + ";" + css;
    }
    bldata.buttons.push(button);
  }
  if (cols == 0) {
    bldata.containerstyle = "display:flex;flex-flow:row nowrap;align-items:stretch;padding:0;border:2px solid " + str(pc) + ";border-radius:" + str(rr) + ";overflow:hidden;margin:4px;" + str(thmReq(arg2, arg1));
  } else {
    let tracks = "repeat(" + str(cols) + ",minmax(0,1fr))";
    if (cols < 0) {
      tracks = "repeat(auto-fit,minmax(96px,1fr))";
    }
    bldata.containerstyle = "display:grid;grid-template-columns:" + tracks + ";gap:1px;padding:1px;background:#FFFFFF;border:1px solid " + str(pc) + ";border-radius:" + str(rr) + ";overflow:hidden;margin:4px;" + str(thmReq(arg2, arg1));
  }
  return result;
;return "";}
function atLangFlags(arg1 = "", arg2 = "") {$t(); //#!render:Selection - Language Picker with Flags
  let sel = split(arg1, ",");
  let settings = arg2;
  let ex = thmExtra(settings);
  let bldata = { type: "???",buttons: [] };
  let result = { type: "bldata",bldata: bldata };
  let pc = thmColor("p");
  let fl = [];
  if (ex?.flags != null) {
    fl = split(ex.flags, ",");
  }
  let cols = 2;
  if (ex?.columns != null) {
    cols = add(ex.columns, 0);
  }
  let shc = 1;
  if (ex?.showCode != null) {
    shc = add(ex.showCode, 0);
  }
  let nq = settings.qList.length;
  if (cols > nq) {
    cols = nq;
  }
  if (cols < 1) {
    cols = 1;
  }
  let wd = 100 / cols;
  for (let i = 0; i < settings.qList.length; i++) {$t();
    let lv = str(settings.qList[$K(i)].value);
    let fk = thmLangFlagKey(lv);
    if (fl.length > i) {
      if ((str(fl[$K(i)])) != "") {
        fk = fl[$K(i)];
      }
    }
    let fsvg = thmFlag(fk);
    let fimg = '<span style="display:inline-block;width:36px;height:24px;border-radius:4px;background:#E1E5EA;"></span>';
    if (fsvg != "") {
      fimg = '<svg width="36" height="24" viewBox="0 0 30 20" style="display:block;border-radius:3px;box-shadow:0 0 0 1.5px #FFFFFF,0 0 0 2.5px rgba(0,0,0,0.6);">' + str(fsvg) + "</svg>";
    }
    let isOn = 0;
    if (arrayIndexOf(sel, lv) >= 0) {
      isOn = 1;
    }
    let st = "off";
    if (isOn == 1) {
      st = "on";
    } else if (arg1 != "") {
      st = "dim";
    }
    let cd = "";
    if (shc == 1) {
      cd = '<div style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;opacity:0.75;">' + lv + "</div>";
    }
    let inner = fimg + '<div style="flex:1 1 auto;min-width:0;text-align:left;"><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + str(tr(settings.qList[$K(i)].text)) + "</div>" + cd + "</div>";
    let html = thmBtn(inner, st, pc, "display:flex;align-items:center;justify-content:flex-start;gap:10px;");
    let button = { HTML: html };
    button.buttonstyle = "flex:1 1 " + str(wd) + "%;max-width:" + str(wd) + "%;min-width:0;box-sizing:border-box;display:block;";
    bldata.buttons.push(button);
  }
  bldata.containerstyle = "display:flex;flex-flow:row wrap;width:100%;box-sizing:border-box;";
  return result;
;return "";}
function atPassFail(arg1 = "", arg2 = "") {$t(); //#!render:Rating - Pass Fail Hold NA (auto colors)
  let sel = split(arg1, ",");
  let settings = arg2;
  let bldata = { type: "???",buttons: [] };
  let result = { type: "bldata",bldata: bldata };
  let pc = thmColor("p");
  for (let i = 0, iEnd = settings.qList.length; i < iEnd; i++) {$t();
    let sk = thmMark(settings, settings.qList[$K(i)].value);
    if (sk == "") {
      sk = thmSem(settings.qList[$K(i)].value);
    }
    let c = pc;
    if (sk != "") {
      c = thmColor(sk);
    }
    if (sk == "" && settings.qList.length == 2 && i == 1) {
      c = thmColor("s");
    }
    let st = "off";
    if (arrayIndexOf(sel, settings.qList[$K(i)].value) >= 0) {
      st = "on";
    } else if (arg1 != "") {
      st = "dim";
    }
    let inner = "<span>" + str(tr(settings.qList[$K(i)].text)) + "</span>";
    if (sk != "" || settings.qList.length != 2) {
      inner = str(thmIcon(thmSemIcon(sk), thmInk(st, c, c), "18", "none")) + '<span style="margin-left:6px;">' + str(tr(settings.qList[$K(i)].text)) + "</span>";
    }
    let button = { HTML: thmBtn(inner, st, c, "display:flex;align-items:center;justify-content:center;") };
    button.buttonstyle = "flex:1;";
    bldata.buttons.push(button);
  }
  bldata.containerstyle = "display:flex;flex-flow:row wrap;" + str(thmReq(arg2, arg1));
  return result;
;return "";}
function atNumber(arg1 = "", arg2 = "") {$t(); //#!render:Number Format - Number with Unit
  let zdatNumber = 0;
  let zratNumber = "";
  let v = arg1;
  if ((str(v)) == "") {
    zratNumber = thmEmpty("");
    zdatNumber = 1;
  }
  if (zdatNumber == 0) {
    let ex = thmExtra(arg2);
    let pc = thmColor("p");
    let dec = -1;
    if (ex?.decimals != null) {
      dec = add(ex.decimals, 0);
    }
    let unit = "";
    if (ex?.unit != null) {
      unit = tr(ex.unit);
    }
    let pre = "";
    if (ex?.prefix != null) {
      pre = ex.prefix;
    }
    let txt = v;
    if (isNumber(v)) {
      txt = thmNum(v, dec);
    }
    let html = '<span style="display:inline-flex;align-items:baseline;gap:6px;padding:4px 12px;border-radius:' + str(thmRadius("btn")) + ";background:" + str(thmTint(pc, "0.90")) + ';">';
    html = html + '<span style="font-size:20px;font-weight:800;color:' + str(pc) + ';">' + str(pre) + str(txt) + '</span><span style="font-size:13px;color:#6B7480;">' + str(unit) + "</span></span>";
    zratNumber = { type: "html", html: html };
    zdatNumber = 1;
  }
  return zratNumber;
;return "";}
function atMillimeters(arg1 = "", arg2 = "") {$t(); //#!render:Units - Length Millimeters (shows in)
  return thmUnit(arg1, arg2, "mm");
;return "";}
function atChip(arg1 = "", arg2 = "") {$t(); //#!render:Text - Value Chip with Icon
  let zdatChip = 0;
  let zratChip = "";
  let v = str(arg1);
  if (indexOf(v, "{*if") > -1) {
    v = tr(v);
  }
  if ((str(v)) == "") {
    zratChip = thmEmpty("");
    zdatChip = 1;
  }
  if (zdatChip == 0) {
    let ex = thmExtra(arg2);
    let c = thmColor("p");
    if (ex?.color != null) {
      c = thmColor(ex.color);
    }
    let ic = "";
    if (ex?.icon != null) {
      ic = thmIcon(ex.icon, c, "16", "none");
    }
    let html = '<span style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:' + str(thmRadius("btn")) + ";background:" + str(thmTint(c, "0.88")) + ";color:" + str(c) + ';font-weight:700;font-size:15px;">' + str(ic) + str(v) + "</span>";
    zratChip = { type: "html", html: html };
    zdatChip = 1;
  }
  return zratChip;
;return "";}
function atNote(arg1 = "", arg2 = "") {$t(); //#!render:Text - Sticky Note
  let v = str(arg1);
  let out = thmEmpty("");
  if (v == "") {
    out = thmEmpty("");
  } else {
    out = { type: "html", html: thmNote(v, arg2, "script", "-0.5") };
  }
  return out;
;return "";}
function atNotePlain(arg1 = "", arg2 = "") {$t(); //#!render:Text - Sticky Note (plain text)
  let v = str(arg1);
  let out = thmEmpty("");
  if (v == "") {
    out = thmEmpty("");
  } else {
    out = { type: "html", html: thmNote(v, arg2, "plain", "-0.3") };
  }
  return out;
;return "";}
function atNotePrint(arg1 = "", arg2 = "") {$t(); //#!render:Text - Sticky Note (hand printed)
  let v = str(arg1);
  let out = thmEmpty("");
  if (v == "") {
    out = thmEmpty("");
  } else {
    out = { type: "html", html: thmNote(v, arg2, "print", "-0.5") };
  }
  return out;
;return "";}
function atInitials(arg1 = "") {$t(); //#!render:Text - Person Avatar with Initials
  let zdatInitials = 0;
  let zratInitials = "";
  let v = str(arg1);
  if ((v + "") == "") {
    zratInitials = thmEmpty("");
    zdatInitials = 1;
  }
  if (zdatInitials == 0) {
    let pc = thmColor("p");
    let sc = thmColor("s");
    let words = split(v, " ");
    let ini = substr(words[0], 0, 1);
    if (words.length > 1) {
      ini = ini + substr(at(words, words.length - 1), 0, 1);
    }
    let rr = "50%";
    if (thmStyle("x") == "sharp" || thmStyle("x") == "retro") {
      rr = "6px";
    }
    let html = '<div style="display:flex;align-items:center;gap:10px;"><div style="flex:0 0 auto;width:40px;height:40px;border-radius:' + rr + ";background:linear-gradient(135deg," + str(pc) + "," + str(sc) + ');color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;text-transform:uppercase;letter-spacing:0.03em;">' + ini + "</div>";
    html = html + '<span style="font-size:16px;font-weight:700;color:#1E2328;">' + v + "</span></div>";
    zratInitials = { type: "html", html: html };
    zdatInitials = 1;
  }
  return zratInitials;
;return "";}
function atBarcode(arg1 = "") {$t(); //#!render:Text - Barcode Look for Scan Fields
  let zdatBarcode = 0;
  let zratBarcode = "";
  let v = str(arg1);
  if ((v + "") == "") {
    zratBarcode = thmEmpty("");
    zdatBarcode = 1;
  }
  if (zdatBarcode == 0) {
    let tbl = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-./ ";
    let bars = '<rect x="0" y="0" width="2" height="44" fill="#111"/><rect x="4" y="0" width="2" height="44" fill="#111"/>';
    let x = 9;
    for (let i = 0; i <= 29; i++) {$t();
      let ch = substr(v, i, 1);
      if (ch != "") {
        let k = indexOf(tbl, ch);
        if (k < 0) {
          k = 11;
        }
        let w1 = (k % 3 + 1) * 1.6;
        let w2 = ((k + 2) % 3 + 1) * 1.6;
        let g1 = (k % 2 + 1) * 1.6;
        bars = bars + '<rect x="' + str(x) + '" y="0" width="' + str(w1) + '" height="44" fill="#111"/>';
        x = x + w1 + g1;
        bars = bars + '<rect x="' + str(x) + '" y="0" width="' + str(w2) + '" height="44" fill="#111"/>';
        x = x + w2 + 3;
      }
    }
    bars = bars + '<rect x="' + str(x) + '" y="0" width="2" height="44" fill="#111"/><rect x="' + str((x + 4)) + '" y="0" width="2" height="44" fill="#111"/>';
    let wtot = x + 6;
    let html = '<div style="display:inline-block;padding:8px 12px 6px 12px;background:#FFFFFF;border:1px solid #E1E5EA;border-radius:' + str(thmRadius("small")) + ';">';
    html = html + '<svg width="' + str(wtot) + '" height="44" viewBox="0 0 ' + str(wtot) + ' 44" style="max-width:100%;">' + bars + "</svg>";
    html = html + '<div style="text-align:center;font-family:Consolas,Menlo,monospace;font-size:13px;letter-spacing:3px;color:#1E2328;margin-top:2px;">' + v + "</div></div>";
    zratBarcode = { type: "html", html: html };
    zdatBarcode = 1;
  }
  return zratBarcode;
;return "";}
function atDateTime(arg1 = "") {$t(); //#!render:Date & Time - Date and Time
  let zdatDateTime = 0;
  let zratDateTime = "";
  let v = arg1;
  if ((str(v)) == "") {
    zratDateTime = thmEmpty("");
    zdatDateTime = 1;
  }
  if (zdatDateTime == 0) {
    let pc = thmColor("p");
    let html = '<span style="display:inline-flex;align-items:center;gap:8px;font-size:16px;font-weight:700;color:#1E2328;flex-wrap:wrap;">' + str(thmIcon("calendar", pc, "20", "none")) + str(thmDate(v, ""));
    html = html + '<span style="color:#C9CED5;">|</span>' + str(thmIcon("clock", pc, "20", "none")) + str(thmTime(v, "")) + "</span>";
    zratDateTime = { type: "html", html: html };
    zdatDateTime = 1;
  }
  return zratDateTime;
;return "";}
return {"@appConfig":[appConfig,appConfig],
"@tabLooks":[tabLooks,tabLooks],
"@tabMath":[tabMath,tabMath],
"@recNumbers":[recNumbers,recNumbers$a],
"@recNoLook":[recNoLook,recNoLook],
"@zzThemeCodeMarker":[zzThemeCodeMarker,zzThemeCodeMarker],
"@thmTheme":[thmTheme,thmTheme],
"@tr":[tr,tr],
"@thmSemPick":[thmSemPick,thmSemPick],
"@thmColor":[thmColor,thmColor],
"@thmHex":[thmHex,thmHex],
"@thmFixColor":[thmFixColor,thmFixColor],
"@thmStyle":[thmStyle,thmStyle],
"@thmRadius":[thmRadius,thmRadius],
"@thmTint":[thmTint,thmTint],
"@thmLum":[thmLum,thmLum],
"@thmBgOf":[thmBgOf,thmBgOf],
"@thmInk":[thmInk,thmInk],
"@thmBtnS":[thmBtnS,thmBtnS],
"@thmBtn":[thmBtn,thmBtn],
"@thmExtra":[thmExtra,thmExtra],
"@thmEmpty":[thmEmpty,thmEmpty],
"@thmSem":[thmSem,thmSem],
"@thmSemIcon":[thmSemIcon,thmSemIcon],
"@thmMark":[thmMark,thmMark],
"@thmLayout":[thmLayout,thmLayout],
"@thmFont":[thmFont,thmFont],
"@thmMonth":[thmMonth,thmMonth],
"@thmDate":[thmDate,thmDate],
"@thmTime":[thmTime,thmTime],
"@thmNum":[thmNum,thmNum],
"@thmReq":[thmReq,thmReq],
"@thmFlag":[thmFlag,thmFlag],
"@thmLangFlagKey":[thmLangFlagKey,thmLangFlagKey],
"@thmNote":[thmNote,thmNote],
"@thmUnitFac":[thmUnitFac,thmUnitFac],
"@thmUnitSym":[thmUnitSym,thmUnitSym],
"@thmUnitAlt":[thmUnitAlt,thmUnitAlt],
"@thmConv":[thmConv,thmConv],
"@thmUnit":[thmUnit,thmUnit],
"@thmIcon":[thmIcon,thmIcon],
"@thmIcBuiltin":[thmIcBuiltin,thmIcBuiltin],
"@atPageTile":[atPageTile,atPageTile],
"@atActionButton":[atActionButton,atActionButton],
"@atButtons":[atButtons,atButtons],
"@atSegmented":[atSegmented,atSegmented],
"@atLangFlags":[atLangFlags,atLangFlags],
"@atPassFail":[atPassFail,atPassFail],
"@atNumber":[atNumber,atNumber],
"@atMillimeters":[atMillimeters,atMillimeters],
"@atChip":[atChip,atChip],
"@atNote":[atNote,atNote],
"@atNotePlain":[atNotePlain,atNotePlain],
"@atNotePrint":[atNotePrint,atNotePrint],
"@atInitials":[atInitials,atInitials],
"@atBarcode":[atBarcode,atBarcode],
"@atDateTime":[atDateTime,atDateTime],
"*changed_Characteristicschecked,Measured":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";}],
"*changed_Characteristicschecked,LowerLimit":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";}],
"*changed_Characteristicschecked,UpperLimit":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";}],
"*button_UPDATERESULTS":[function () {$t();
  // Works the results out again, for after a row was deleted (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Works the results out again, for after a row was deleted (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";}],
"*LOAD":[function () {$t();
  recNumbers("open");
;return "";},
async function () {$t();
  await recNumbers$a("open");
;return "";}]};
})();});
var APP = {"form":{"formid":"IPI_INPROCESS","formname":"In-Process Inspection","formversion":"1.0","color":"#263A7A","textcolor":"#FFFFFF","icon":"","initialization":"","previewdata":"","headingtemplate":"","listingtemplate":"","printingtemplate":"","metadata":"","settings":"{\"usecustomcode\":\"Y\",\"generation\":2}","initialstatusID":"","statusrolegroupID":"","cmds":[{},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"App header","text":"\u003cdiv class=\"tbk tbkx4xln8\" style=\"text-align:left;border-radius:8px;padding:18px 22px;box-shadow:0 2px 8px rgba(0,0,0,0.18);background:linear-gradient(115deg, #263A7A 62%, #8FA3D9 62%);\">\u003cdiv style=\"display:flex;align-items:center;justify-content:flex-start\">\u003cspan style=\"display:block;flex:0 0 auto;width:30px;min-width:30px;line-height:0;margin-right:17px\">\u003csvg style=\"display:block\" width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\u003cpath d=\"M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z\"/>\u003cpath d=\"M17 18h1\"/>\u003cpath d=\"M12 18h1\"/>\u003cpath d=\"M7 18h1\"/>\u003c/svg>\u003c/span>\u003cdiv style=\"flex:0 1 auto;min-width:0\">\u003cdiv style=\"font-family:'Trebuchet MS','Segoe UI',Roboto,Arial,sans-serif;font-size:27px;font-weight:800;letter-spacing:0.5px;line-height:1.2;overflow-wrap:anywhere;color:#FFFFFF\">{*if #UserLanguage==\"es\"}Inspeccion en proceso{*else}In-Process Inspection{*endif}\u003c/div>\u003cdiv style=\"font-family:'Trebuchet MS','Segoe UI',Roboto,Arial,sans-serif;font-size:15px;line-height:1.4;margin-top:3px;overflow-wrap:anywhere;color:#FFFFFF;opacity:0.9\">{*if #UserLanguage==\"es\"}Revisiones de medidas y visuales a intervalos fijos en una linea.{*else}Dimensions and visual checks at set intervals on a line.{*endif}\u003c/div>\u003c/div>\u003c/div>\u003c/div>"},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"UserLanguage","text":"{*if #UserLanguage==\"es\"}Idioma{*else}Language{*endif}","type":"buttonlist","settings":{"renderfunction":"@atLangFlags","extra":"{\"columns\":2,\"showCode\":0}"},"list":[{"text":"English","value":"en"},{"text":"Espanol","value":"es"}]},{"cmd":"sectionEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Configuracion{*else}Setup{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"play\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"InspectionID","text":"{*if #UserLanguage==\"es\"}ID de inspeccion{*else}Inspection ID{*endif}","type":"text","settings":{"renderfunction":"@recNoLook"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CheckedAt","text":"{*if #UserLanguage==\"es\"}Revisado el{*else}Checked at{*endif}","type":"datetime","settings":{"renderfunction":"@atDateTime"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Shift","text":"{*if #UserLanguage==\"es\"}Turno{*else}Shift{*endif}","type":"buttonlist","list":[{"text":"1st","value":"1st"},{"text":"2nd","value":"2nd"},{"text":"3rd","value":"3rd"}],"settings":{"renderfunction":"@atButtons"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Inspector","text":"{*if #UserLanguage==\"es\"}Inspector{*else}Inspector{*endif}","type":"text","settings":{"renderfunction":"@atInitials"},"help":"Who filled it in"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Line","text":"{*if #UserLanguage==\"es\"}Linea{*else}Line{*endif}","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PartNumber","text":"{*if #UserLanguage==\"es\"}Numero de parte{*else}Part number{*endif}","type":"scanner","settings":{"renderfunction":"@atBarcode"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Lot","text":"{*if #UserLanguage==\"es\"}Lote{*else}Lot{*endif}","type":"scanner","settings":{"renderfunction":"@atBarcode"},"required":"Y"},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Mediciones{*else}Measurements{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"ruler\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"{*if #UserLanguage==\"es\"}Muestras{*else}Samples{*endif}"},{"cmd":"dataGroupStart","arrayname":"Samples","text":"{*if #UserLanguage==\"es\"}Muestras{*else}Samples{*endif}","newmsg":"Add sample","deletemsg":"Delete sample"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Sample","text":"{*if #UserLanguage==\"es\"}Muestra{*else}Sample{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Length","text":"{*if #UserLanguage==\"es\"}Largo{*else}Length{*endif}","type":"number","settings":{"renderfunction":"@atMillimeters"},"help":"Good range: 99.5 to 100.5"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Width","text":"{*if #UserLanguage==\"es\"}Ancho{*else}Width{*endif}","type":"number","settings":{"renderfunction":"@atMillimeters"},"help":"Good range: 49.8 to 50.2"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Visual","text":"{*if #UserLanguage==\"es\"}Visual{*else}Visual{*endif}","type":"buttonlist","list":[{"text":"Good","value":"Good"},{"text":"Fair","value":"Fair"},{"text":"Poor","value":"Poor"}],"settings":{"renderfunction":"@atButtons"}},{"cmd":"dataGroupEnd"},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"{*if #UserLanguage==\"es\"}Caracteristicas revisadas{*else}Characteristics checked{*endif}"},{"cmd":"dataGroupStart","arrayname":"Characteristicschecked","text":"{*if #UserLanguage==\"es\"}Caracteristicas revisadas{*else}Characteristics checked{*endif}","newmsg":"Add characteristic","deletemsg":"Delete characteristic"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Characteristic","text":"{*if #UserLanguage==\"es\"}Caracteristica{*else}Characteristic{*endif}","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"LowerLimit","text":"{*if #UserLanguage==\"es\"}Limite inferior{*else}Lower limit{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"UpperLimit","text":"{*if #UserLanguage==\"es\"}Limite superior{*else}Upper limit{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Measured","text":"{*if #UserLanguage==\"es\"}Medido{*else}Measured{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"InLimits","text":"{*if #UserLanguage==\"es\"}Dentro de limites{*else}In limits{*endif}","type":"buttonlist","list":[{"text":"In","value":"In"},{"text":"Out","value":"Out"}],"settings":{"renderfunction":"@atSegmented"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"GaugeID","text":"{*if #UserLanguage==\"es\"}ID del calibrador{*else}Gauge ID{*endif}","type":"text","settings":{"renderfunction":"@atChip"}},{"cmd":"dataGroupEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Resultado{*else}Result{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"target\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Disposition","text":"{*if #UserLanguage==\"es\"}Disposicion{*else}Disposition{*endif}","type":"buttonlist","list":[{"text":"Accept","value":"Accept"},{"text":"Hold","value":"Hold"},{"text":"Reject","value":"Reject"}],"settings":{"renderfunction":"@atPassFail"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Notes","text":"{*if #UserLanguage==\"es\"}Notas{*else}Notes{*endif}","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CorrectiveAction","text":"{*if #UserLanguage==\"es\"}Accion correctiva{*else}Corrective action{*endif}","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CharacteristicsOutOfLimits","text":"{*if #UserLanguage==\"es\"}Caracteristicas fuera de limites{*else}Characteristics out of limits{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"span":-1}},"cmd":"button","name":"UPDATERESULTS","variant":"plain","text":"{*if #UserLanguage==\"es\"}Actualizar resultados{*else}Update results{*endif}","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"refresh\"}"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PiecesChecked","text":"{*if #UserLanguage==\"es\"}Piezas revisadas{*else}Pieces checked{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PiecesRejected","text":"{*if #UserLanguage==\"es\"}Piezas rechazadas{*else}Pieces rejected{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TextField","text":"{*if #UserLanguage==\"es\"}Notas{*else}Notes{*endif}","type":"text","settings":{"renderfunction":"@atNote","multiline":true,"extra":"{\"font\":\"typewriter\",\"color\":\"#EAF2FB\"}"},"_sp":{"f":"face"},"variant":"mediumtitle"},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Firmar{*else}Sign Off{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"pen\"}"}},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"IConfirmTheInformationInThis","text":"{*if #UserLanguage==\"es\"}Confirmo que la informacion de esta inspeccion en proceso es correcta.{*else}I confirm the information in this in-process inspection is correct.{*endif}","type":"buttonlist","list":[{"text":"I confirm","value":"I confirm"}],"settings":{"renderfunction":"@atButtons"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Signature","text":"{*if #UserLanguage==\"es\"}Firma{*else}Signature{*endif}","type":"signature","required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"changeStatus","variant":"plain","text":"{*if #UserLanguage==\"es\"}Enviar{*else}Submit{*endif}","target":"submitted","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"send\"}"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"}]},"tpl":"//js:sxhksyi1uyb","cfg":{"id":"ipi-inprocess-test","name":"In-Process Inspection","short":"Test In-Proc","version":1,"color":"#263A7A","textcolor":"#FFFFFF","lang":"en","title":"","logo":"","askUser":true,"anon":false,"home":true,"bar":"inside","act":{"m":"#263A7A","i":"#FFFFFF","l":"#263A7A"},"backend":{"kind":"device"},"builder":"010127.0526","nums":{"store":{"kind":"none"},"list":[{"f":"InspectionID","k":"InspectionIDFor","counter":"IPI_INPROCESS","prefix":"IPI-","digits":4,"start":1001,"yearly":false,"tz":"America/Chicago","when":"open","block":5}]},"stage":"test","cards":{"t":["Lot"],"s":["PartNumber","Line"],"d":["Inspector","Shift"],"tag":{"f":"Disposition","c":{"Accept":"green","Hold":"amber","Reject":"red"}},"flt":["Inspector","Disposition","Shift","*day"],"find":1,"so":1,"age":1,"prog":1},"msg":{"app":"ipi-inprocess","url":"https://phone.test.invalid","key":"sb_publishable_only_on_this_phone","test":1,"fast":1},"scan":{"zx":{"js":"zxing.js","wasm":"zxing.bin"}},"sp":{"r":"data:image/webp;base64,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","a":"data:image/webp;base64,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","e":"data:image/webp;base64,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","o":"data:image/webp;base64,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"},"skin":{"m":"light","x":{"big":0,"tap":0,"calm":0,"flat":0},"css":"/* Font: Alfa Slab One. Copyright 2016 The Alfa Slab One Project Authors (http://www.jmsole.cl | info@jmsole.cl). SIL Open Font License 1.1, openfontlicense.org */@font-face{font-family:'Alfa Slab One';font-weight:400;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2')}html.ks{--kbg:#F2F4FB;--kb2:#E3E6F1;--ksf:#FDFDFE;--ks2:#F5F6FC;--ks3:#E0E1E7;--kln:#D6D7DA;--kfl:#7D7F88;--kink:#181C2A;--kmut:#61646D;--kp:#263A7A;--kpi:#FFFFFF;--kse:#8FA3D9;--ksei:#111111;--kpt:#263A7A;--kst:#3F60B9;--khb:#263A7A;--khi:#FFFFFF;--kgd:#8FA3D9;--ksp:#8FA3D9;--kpl:#6775A2;--kpk:#172349;--kpg:#19264F;--knb:#1B2955;--kok:#147138;--kbad:#C8201F;--kwarn:#935800;--ksd:#181C2A;--ta-m:#263A7A!important;--ta-mi:#FFFFFF!important;--ta-ml:#263A7A!important;--kfd:'Alfa Slab One',Georgia,'Times New Roman',serif;--kfb:'Trebuchet MS','Segoe UI',Roboto,Arial,sans-serif;--kr:3px;background:#F2F4FB url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='44' viewBox='0 0 32 44'%3E%3Cpath d='M16 2L30 22L16 42L2 22Z' fill='none' stroke='%23E3E6F1' stroke-width='1.8'/%3E%3Cpath d='M16 16L20 22L16 28L12 22Z' fill='%23E3E6F1'/%3E%3Cpath d='M0-4L3 0L0 4ZM32-4L29 0L32 4ZM0 40L3 44L0 48ZM32 40L29 44L32 48Z' fill='%23E3E6F1'/%3E%3C/svg%3E\")!important;color:#181C2A;color-scheme:light}html.ks.kd{--kbg:#0A0F22;--kb2:#171C31;--ksf:#121936;--ks2:#192346;--ks3:#222D57;--kln:#474D65;--kfl:#6F7589;--kink:#F0F3FB;--kmut:#A5A9B8;--kp:#3B59BC;--kpi:#FFFFFF;--kse:#8FA3D9;--ksei:#111111;--kpt:#788ED5;--kst:#8FA3D9;--khb:#3B59BC;--khi:#FFFFFF;--kgd:#A6B6E1;--ksp:#A6B6E1;--kpl:#768BD0;--kpk:#233571;--kpg:#263A7A;--knb:#293E84;--kok:#1CA651;--kbad:#E76766;--kwarn:#D17C00;--ksd:#000000;--ta-m:#3B59BC!important;--ta-mi:#FFFFFF!important;--ta-ml:#788ED5!important;background:#0A0F22 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='44' viewBox='0 0 32 44'%3E%3Cpath d='M16 2L30 22L16 42L2 22Z' fill='none' stroke='%23171C31' stroke-width='1.8'/%3E%3Cpath d='M16 16L20 22L16 28L12 22Z' fill='%23171C31'/%3E%3Cpath d='M0-4L3 0L0 4ZM32-4L29 0L32 4ZM0 40L3 44L0 48ZM32 40L29 44L32 48Z' fill='%23171C31'/%3E%3C/svg%3E\")!important;color:#F0F3FB;color-scheme:dark}html.ks body,html.ks.ks .tabapp{background:transparent;color:var(--kink)}html.ks .ta-slim::before{background:var(--kbg)}html.ks.ta-wmon{background-image:none!important}html.ks.ta-wmon .ta-zsvg{background:var(--ksf)}html.ks :is(.ta-body,.ph-body,.ta-box,.ta-bar,.ph-bar){font-family:var(--kfb)}html.ks :is(.ta-bar .t,.ph-bar .t,.ta-name,.ta-box h3,.hd:not(.h-instructions):not(.h-plain):not(.h-warning)){font-family:var(--kfd)}html.ks{font-synthesis:none}html.ks :is(.inp,.ta-in,.ta-di,.stepb,.tilebtn,.submit,.ta-rec,.ta-big,.dgbox,.sec,.ta-acts button,.ta-btns button,.blst .b){border-radius:3px}html.ks .ta-box{border-radius:7px}html.ks .hd:is(.h-group,.h-section,.h-sectionnospacer){border-top:0;border-bottom:0;padding:0 0 9px;color:var(--kpt);background:repeating-linear-gradient(90deg,var(--kp) 0,var(--kp) 10px,var(--kse) 10px,var(--kse) 20px,transparent 20px,transparent 24px) 0 100%/100% 6px no-repeat}html.ks .blst .b.on{background:var(--kp);color:var(--kpi);border-color:var(--kpt)}html.ks .submit{background:var(--kp);color:var(--kpi)}html.ks .ta-link{color:var(--kpt)}html.ks .lab .rq{color:var(--kbad)}html.ks .ta-net{background:var(--knb);color:var(--kpi)}html.ks :is(button,a,.inp,.bl,.tilebtn,[tabindex]):focus-visible{outline:3px solid var(--kst);outline-offset:2px}html.ks .cell.ro .inp{background:var(--ks2);color:var(--kmut)}html.ks .inp.ph{color:var(--kmut)}","hc":[1],"hd":"background:repeating-linear-gradient(90deg,var(--ksp) 0,var(--ksp) 12px,var(--kpk) 12px,var(--kpk) 24px,var(--khi) 24px,var(--khi) 28px,var(--kpk) 28px,var(--kpk) 40px) 0 0/100% 10px no-repeat,repeating-linear-gradient(90deg,var(--ksp) 0,var(--ksp) 12px,var(--kpk) 12px,var(--kpk) 24px,var(--khi) 24px,var(--khi) 28px,var(--kpk) 28px,var(--kpk) 40px) 0 100%/100% 10px no-repeat,var(--khb);border-radius:3px;padding-top:26px;padding-bottom:26px;color:var(--khi);","hi":"var(--khi)","ha":"var(--kgd)","ht":"font-family:var(--kfd);font-weight:700","hz":0,"P":{"l":{"d":false,"r":4.5,"bg":"#F2F4FB","sf":"#FDFDFE","s2":"#F5F6FC","s3":"#E0E1E7","ink":"#181C2A","b2":"#E3E6F1","mut":"#61646D","ln":"#D6D7DA","fl":"#7D7F88","p":"#263A7A","pi":"#FFFFFF","s":"#8FA3D9","si":"#111111","pt":"#263A7A","st":"#3F60B9","hb":"#263A7A","hi":"#FFFFFF","ok":"#147138","bad":"#C8201F","warn":"#935800","pl":"#6775A2","pk":"#172349","pg":"#19264F","gd":"#8FA3D9","sp":"#8FA3D9","nb":"#1B2955","sd":"#181C2A","bar":"#263A7A","k":"k_indigoresistl#263A7A#8FA3D9","v":{"--kbg":"#F2F4FB","--kb2":"#E3E6F1","--ksf":"#FDFDFE","--ks2":"#F5F6FC","--ks3":"#E0E1E7","--kln":"#D6D7DA","--kfl":"#7D7F88","--kink":"#181C2A","--kmut":"#61646D","--kp":"#263A7A","--kpi":"#FFFFFF","--kse":"#8FA3D9","--ksei":"#111111","--kpt":"#263A7A","--kst":"#3F60B9","--khb":"#263A7A","--khi":"#FFFFFF","--kgd":"#8FA3D9","--ksp":"#8FA3D9","--kpl":"#6775A2","--kpk":"#172349","--kpg":"#19264F","--knb":"#1B2955","--kok":"#147138","--kbad":"#C8201F","--kwarn":"#935800","--ksd":"#181C2A"}},"d":{"d":true,"r":4.5,"bg":"#0A0F22","sf":"#121936","s2":"#192346","s3":"#222D57","ink":"#F0F3FB","b2":"#171C31","mut":"#A5A9B8","ln":"#474D65","fl":"#6F7589","p":"#3B59BC","pi":"#FFFFFF","s":"#8FA3D9","si":"#111111","pt":"#788ED5","st":"#8FA3D9","hb":"#3B59BC","hi":"#FFFFFF","ok":"#1CA651","bad":"#E76766","warn":"#D17C00","pl":"#768BD0","pk":"#233571","pg":"#263A7A","gd":"#A6B6E1","sp":"#A6B6E1","nb":"#293E84","sd":"#000000","bar":"#3B59BC","k":"k_indigoresistd#263A7A#8FA3D9","v":{"--kbg":"#0A0F22","--kb2":"#171C31","--ksf":"#121936","--ks2":"#192346","--ks3":"#222D57","--kln":"#474D65","--kfl":"#6F7589","--kink":"#F0F3FB","--kmut":"#A5A9B8","--kp":"#3B59BC","--kpi":"#FFFFFF","--kse":"#8FA3D9","--ksei":"#111111","--kpt":"#788ED5","--kst":"#8FA3D9","--khb":"#3B59BC","--khi":"#FFFFFF","--kgd":"#A6B6E1","--ksp":"#A6B6E1","--kpl":"#768BD0","--kpk":"#233571","--kpg":"#263A7A","--knb":"#293E84","--kok":"#1CA651","--kbad":"#E76766","--kwarn":"#D17C00","--ksd":"#000000"}}}},"trial":{"id":"ipi-inprocess-test","name":"In-Process Inspection","later":["Real record numbers. Test numbers start with TEST.","Office messages on other people's phones, and their alerts on a locked phone. The test shows a message only in the browser it was written in."],"msg":{"groups":[]}}}};
TABSKIN.set(APP.cfg.skin);
TABRT.boot(APP, document.getElementById("app"));
