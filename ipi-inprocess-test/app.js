/* In-Process Inspection, version 2, made with the Eighteen67 App Studio 010127.0526. The app, its scripts and the web app settings. */
(function (id, names, make) { [TPL, TPLA].forEach(function (e) { e.ready(id, names, make); }); })("s1dptye91qml", ["@appConfig","@tabLooks","@tabMath","@recNumbers","@recNoLook","@zzThemeCodeMarker","@thmTheme","@tr","@thmSemPick","@thmColor","@thmHex","@thmFixColor","@thmStyle","@thmRadius","@thmTint","@thmLum","@thmBgOf","@thmInk","@thmBtnS","@thmBtn","@thmExtra","@thmEmpty","@thmSem","@thmSemIcon","@thmMark","@thmLayout","@thmFont","@thmMonth","@thmDate","@thmTime","@thmNum","@thmReq","@thmFlag","@thmLangFlagKey","@thmNote","@thmUnitFac","@thmUnitSym","@thmUnitAlt","@thmConv","@thmUnit","@thmIcon","@thmIcBuiltin","@atPageBar","@atActionButton","@atButtons","@atSegmented","@atLangFlags","@atPassFail","@atNumber","@atMillimeters","@atChip","@atNote","@atNotePlain","@atNotePrint","@atInitials","@atBarcode","@atDateTime","*changed_Characteristicschecked,Measured","*changed_Characteristicschecked,LowerLimit","*changed_Characteristicschecked,UpperLimit","*button_UPDATERESULTS","*LOAD"], function ($R) {"use strict";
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
  // The layout is built into this file (k_dakarsunset); to switch layouts, pick another theme in the builder.
  let tV = "";
  if (tK == "layout") {
    tV = "k_dakarsunset";
  } else if (tK == "primary") {
    tV = "#B93E1C";
  } else if (tK == "secondary") {
    tV = "#F2A33A";
  } else if (tK == "style") {
    tV = "gradient";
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
  } else if (xK == "chev") {
    xP = '<polyline points="9 18 15 12 9 6"/>';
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
function atPageBar(arg1 = "", arg2 = "") {$t(); //#!render:Page Header - Slim Bar with Icon
  let label = tr(arg1);
  let settings = arg2;
  let ex = thmExtra(settings);
  let pc = thmColor("p");
  let ic = "";
  if (ex?.icon != null) {
    ic = thmIcon(ex.icon, pc, "20", "none");
  }
  let html = '<div style="display:flex;align-items:center;gap:10px;width:96%;margin:3px auto;padding:11px 12px;box-sizing:border-box;background:#FFFFFF;border:1px solid #E1E5EA;border-left:6px solid ' + str(pc) + ";border-radius:" + str(thmRadius("card")) + ';">';
  html = html + str(ic) + '<span style="flex:1;font-size:16px;font-weight:700;color:#1E2328;">' + str(label) + "</span>" + str(thmIcon("chev", "#8D99A6", "20", "none")) + "</div>";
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
  css = "background:linear-gradient(90deg,var(--kp),var(--kpg));color:var(--kpi);border-radius:18px;font-family:var(--kfd);";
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
"@atPageBar":[atPageBar,atPageBar],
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
var APP = {"form":{"formid":"IPI_INPROCESS","formname":"In-Process Inspection","formversion":"1.0","color":"#B93E1C","textcolor":"#FFFFFF","icon":"","initialization":"","previewdata":"","headingtemplate":"","listingtemplate":"","printingtemplate":"","metadata":"","settings":"{\"usecustomcode\":\"Y\",\"generation\":2}","initialstatusID":"","statusrolegroupID":"","cmds":[{},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"App header","text":"\u003cdiv class=\"tbk tbkx4xln8\" style=\"text-align:left;border-radius:8px;padding:18px 22px;box-shadow:0 2px 8px rgba(0,0,0,0.18);background:linear-gradient(115deg, #B93E1C 62%, #F2A33A 62%);\">\u003cdiv style=\"display:flex;align-items:center;justify-content:flex-start\">\u003cspan style=\"display:block;flex:0 0 auto;width:30px;min-width:30px;line-height:0;margin-right:17px\">\u003csvg style=\"display:block\" width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\u003cpath d=\"M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z\"/>\u003cpath d=\"M17 18h1\"/>\u003cpath d=\"M12 18h1\"/>\u003cpath d=\"M7 18h1\"/>\u003c/svg>\u003c/span>\u003cdiv style=\"flex:0 1 auto;min-width:0\">\u003cdiv style=\"font-family:'Trebuchet MS','Segoe UI',Roboto,Arial,sans-serif;font-size:27px;font-weight:800;letter-spacing:0.5px;line-height:1.2;overflow-wrap:anywhere;color:#FFFFFF\">{*if #UserLanguage==\"es\"}Inspeccion en proceso{*else}In-Process Inspection{*endif}\u003c/div>\u003cdiv style=\"font-family:'Trebuchet MS','Segoe UI',Roboto,Arial,sans-serif;font-size:15px;line-height:1.4;margin-top:3px;overflow-wrap:anywhere;color:#FFFFFF;opacity:0.9\">{*if #UserLanguage==\"es\"}Revisiones de medidas y visuales a intervalos fijos en una linea.{*else}Dimensions and visual checks at set intervals on a line.{*endif}\u003c/div>\u003c/div>\u003c/div>\u003c/div>"},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"UserLanguage","text":"{*if #UserLanguage==\"es\"}Idioma{*else}Language{*endif}","type":"buttonlist","settings":{"renderfunction":"@atLangFlags","extra":"{\"columns\":2,\"showCode\":0}"},"list":[{"text":"English","value":"en"},{"text":"Espanol","value":"es"}]},{"cmd":"sectionEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Configuracion{*else}Setup{*endif}","variant":"plain","settings":{"renderfunction":"@atPageBar","extra":"{\"icon\":\"play\"}"},"_pr":{"k":"ring"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"InspectionID","text":"{*if #UserLanguage==\"es\"}ID de inspeccion{*else}Inspection ID{*endif}","type":"text","settings":{"renderfunction":"@recNoLook"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CheckedAt","text":"{*if #UserLanguage==\"es\"}Revisado el{*else}Checked at{*endif}","type":"datetime","settings":{"renderfunction":"@atDateTime"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Shift","text":"{*if #UserLanguage==\"es\"}Turno{*else}Shift{*endif}","type":"buttonlist","list":[{"text":"1st","value":"1st"},{"text":"2nd","value":"2nd"},{"text":"3rd","value":"3rd"}],"settings":{"renderfunction":"@atButtons"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Inspector","text":"{*if #UserLanguage==\"es\"}Inspector{*else}Inspector{*endif}","type":"text","settings":{"renderfunction":"@atInitials"},"help":"Who filled it in"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Line","text":"{*if #UserLanguage==\"es\"}Linea{*else}Line{*endif}","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PartNumber","text":"{*if #UserLanguage==\"es\"}Numero de parte{*else}Part number{*endif}","type":"scanner","settings":{"renderfunction":"@atBarcode"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Lot","text":"{*if #UserLanguage==\"es\"}Lote{*else}Lot{*endif}","type":"scanner","settings":{"renderfunction":"@atBarcode"},"required":"Y"},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Mediciones{*else}Measurements{*endif}","variant":"plain","settings":{"renderfunction":"@atPageBar","extra":"{\"icon\":\"ruler\"}"},"_pr":{"k":"ring"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"{*if #UserLanguage==\"es\"}Muestras{*else}Samples{*endif}"},{"cmd":"dataGroupStart","arrayname":"Samples","text":"{*if #UserLanguage==\"es\"}Muestras{*else}Samples{*endif}","newmsg":"Add sample","deletemsg":"Delete sample"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Sample","text":"{*if #UserLanguage==\"es\"}Muestra{*else}Sample{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Length","text":"{*if #UserLanguage==\"es\"}Largo{*else}Length{*endif}","type":"number","settings":{"renderfunction":"@atMillimeters"},"help":"Good range: 99.5 to 100.5"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Width","text":"{*if #UserLanguage==\"es\"}Ancho{*else}Width{*endif}","type":"number","settings":{"renderfunction":"@atMillimeters"},"help":"Good range: 49.8 to 50.2"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Visual","text":"{*if #UserLanguage==\"es\"}Visual{*else}Visual{*endif}","type":"buttonlist","list":[{"text":"Good","value":"Good"},{"text":"Fair","value":"Fair"},{"text":"Poor","value":"Poor"}],"settings":{"renderfunction":"@atButtons"}},{"cmd":"dataGroupEnd"},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"{*if #UserLanguage==\"es\"}Caracteristicas revisadas{*else}Characteristics checked{*endif}"},{"cmd":"dataGroupStart","arrayname":"Characteristicschecked","text":"{*if #UserLanguage==\"es\"}Caracteristicas revisadas{*else}Characteristics checked{*endif}","newmsg":"Add characteristic","deletemsg":"Delete characteristic"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Characteristic","text":"{*if #UserLanguage==\"es\"}Caracteristica{*else}Characteristic{*endif}","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"LowerLimit","text":"{*if #UserLanguage==\"es\"}Limite inferior{*else}Lower limit{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"UpperLimit","text":"{*if #UserLanguage==\"es\"}Limite superior{*else}Upper limit{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Measured","text":"{*if #UserLanguage==\"es\"}Medido{*else}Measured{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"InLimits","text":"{*if #UserLanguage==\"es\"}Dentro de limites{*else}In limits{*endif}","type":"buttonlist","list":[{"text":"In","value":"In"},{"text":"Out","value":"Out"}],"settings":{"renderfunction":"@atSegmented"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"GaugeID","text":"{*if #UserLanguage==\"es\"}ID del calibrador{*else}Gauge ID{*endif}","type":"text","settings":{"renderfunction":"@atChip"}},{"cmd":"dataGroupEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Resultado{*else}Result{*endif}","variant":"plain","settings":{"renderfunction":"@atPageBar","extra":"{\"icon\":\"target\"}"},"_pr":{"k":"ring"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Disposition","text":"{*if #UserLanguage==\"es\"}Disposicion{*else}Disposition{*endif}","type":"buttonlist","list":[{"text":"Accept","value":"Accept"},{"text":"Hold","value":"Hold"},{"text":"Reject","value":"Reject"}],"settings":{"renderfunction":"@atPassFail"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Notes","text":"{*if #UserLanguage==\"es\"}Notas{*else}Notes{*endif}","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CorrectiveAction","text":"{*if #UserLanguage==\"es\"}Accion correctiva{*else}Corrective action{*endif}","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CharacteristicsOutOfLimits","text":"{*if #UserLanguage==\"es\"}Caracteristicas fuera de limites{*else}Characteristics out of limits{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"span":-1}},"cmd":"button","name":"UPDATERESULTS","variant":"plain","text":"{*if #UserLanguage==\"es\"}Actualizar resultados{*else}Update results{*endif}","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"refresh\"}"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PiecesChecked","text":"{*if #UserLanguage==\"es\"}Piezas revisadas{*else}Pieces checked{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PiecesRejected","text":"{*if #UserLanguage==\"es\"}Piezas rechazadas{*else}Pieces rejected{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TextField","text":"{*if #UserLanguage==\"es\"}Notas{*else}Notes{*endif}","type":"text","settings":{"renderfunction":"@atNote","multiline":true,"extra":"{\"font\":\"typewriter\",\"color\":\"#EAF2FB\"}"},"_sp":{"f":"face"},"variant":"mediumtitle"},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Firmar{*else}Sign Off{*endif}","variant":"plain","settings":{"renderfunction":"@atPageBar","extra":"{\"icon\":\"pen\"}"},"_pr":{"k":"ring"}},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"IConfirmTheInformationInThis","text":"{*if #UserLanguage==\"es\"}Confirmo que la informacion de esta inspeccion en proceso es correcta.{*else}I confirm the information in this in-process inspection is correct.{*endif}","type":"buttonlist","list":[{"text":"I confirm","value":"I confirm"}],"settings":{"renderfunction":"@atButtons"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Signature","text":"{*if #UserLanguage==\"es\"}Firma{*else}Signature{*endif}","type":"signature","required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"changeStatus","variant":"plain","text":"{*if #UserLanguage==\"es\"}Enviar{*else}Submit{*endif}","target":"submitted","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"send\"}"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"}]},"tpl":"//js:s1dptye91qml","cfg":{"id":"ipi-inprocess-test","name":"In-Process Inspection","short":"Test In-Proc","version":2,"color":"#B93E1C","textcolor":"#FFFFFF","lang":"en","title":"","logo":"","askUser":true,"anon":false,"home":true,"bar":"inside","act":{"m":"#B93E1C","i":"#FFFFFF","l":"#B93E1C"},"backend":{"kind":"device"},"builder":"010127.0526","nums":{"store":{"kind":"none"},"list":[{"f":"InspectionID","k":"InspectionIDFor","counter":"IPI_INPROCESS","prefix":"IPI-","digits":4,"start":1001,"yearly":false,"tz":"America/Chicago","when":"open","block":5}]},"stage":"test","timers":{"f":{},"auto":{"form":1,"gap":300,"k":{"tm":"FormTime_tm","w":"FormTimeWorked","t":"FormTimeTotal","s":"FormTimeStart","g":"StageTimes"}}},"prog":{"k":"","n":"all","total":"top","tap":1,"warn":1,"flow":1,"skip":{"UserLanguage":1},"bad":{"Visual":["Poor"],"Disposition":["Reject"]}},"cards":{"t":["Lot"],"s":["PartNumber","Line"],"d":["Inspector","Shift"],"tag":{"f":"Disposition","c":{"Accept":"green","Hold":"amber","Reject":"red"}},"flt":["Inspector","Disposition","Shift","*day"],"find":1,"so":1,"age":1,"prog":1},"face":"clock","msg":{"app":"ipi-inprocess","url":"https://phone.test.invalid","key":"sb_publishable_only_on_this_phone","test":1,"fast":1},"scan":{"zx":{"js":"zxing.js","wasm":"zxing.bin"}},"sp":{"r":"data:image/webp;base64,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","a":"data:image/webp;base64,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","e":"data:image/webp;base64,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","o":"data:image/webp;base64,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"},"skin":{"m":"light","x":{"big":0,"tap":0,"calm":0,"flat":0},"css":"/* Font: Righteous. Copyright (c) 2011 by Brian J. Bonislawsky DBA Astigmatic (AOETI). SIL Open Font License 1.1, openfontlicense.org */@font-face{font-family:'Righteous';font-weight:400;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2')}html.ks{--kbg:#FDF3EA;--kb2:#FDF3EA;--ksf:#FFFDFB;--ks2:#FEF6EE;--ks3:#E8E1DA;--kln:#DBD8D4;--kfl:#8D8781;--kink:#2A2118;--kmut:#726C65;--kp:#B93E1C;--kpi:#FFFFFF;--kse:#F2A33A;--ksei:#111111;--kpt:#B93E1C;--kst:#9D5E0A;--khb:#B93E1C;--khi:#FFFFFF;--kgd:#F5B560;--ksp:#F5B560;--kpl:#CE7860;--kpk:#6F2511;--kpg:#782812;--knb:#822B14;--kok:#157A3C;--kbad:#C8201F;--kwarn:#9E5E00;--ksd:#2A2118;--ta-m:#B93E1C!important;--ta-mi:#FFFFFF!important;--ta-ml:#B93E1C!important;--kfd:'Righteous',Futura,'Century Gothic',Avenir,'Segoe UI',Roboto,sans-serif;--kfb:'Trebuchet MS','Segoe UI',Roboto,Arial,sans-serif;--kr:14px;background:#FDF3EA none!important;color:#2A2118;color-scheme:light}html.ks.kd{--kbg:#1B0F0B;--kb2:#1B0F0B;--ksf:#2E1B14;--ks2:#3C251D;--ks3:#4D3026;--kln:#5F4F49;--kfl:#847670;--kink:#FBF3F0;--kmut:#B5AAA5;--kp:#B93E1C;--kpi:#FFFFFF;--kse:#F2A33A;--ksei:#111111;--kpt:#E57556;--kst:#F2A33A;--khb:#B93E1C;--khi:#FFFFFF;--kgd:#F5B560;--ksp:#F5B560;--kpl:#CE7860;--kpk:#6F2511;--kpg:#782812;--knb:#822B14;--kok:#1EAE56;--kbad:#E96F6F;--kwarn:#DB8200;--ksd:#000000;--ta-m:#B93E1C!important;--ta-mi:#FFFFFF!important;--ta-ml:#E57556!important;background:#1B0F0B none!important;color:#FBF3F0;color-scheme:dark}html.ks body,html.ks.ks .tabapp{background:transparent;color:var(--kink)}html.ks .ta-slim::before{background:var(--kbg)}html.ks.ta-wmon{background-image:none!important}html.ks.ta-wmon .ta-zsvg{background:var(--ksf)}html.ks :is(.ta-body,.ph-body,.ta-box,.ta-bar,.ph-bar){font-family:var(--kfb)}html.ks :is(.ta-bar .t,.ph-bar .t,.ta-name,.ta-box h3,.hd:not(.h-instructions):not(.h-plain):not(.h-warning)){font-family:var(--kfd)}html.ks{font-synthesis:none}html.ks :is(.inp,.ta-in,.ta-di,.stepb,.tilebtn,.submit,.ta-rec,.ta-big,.dgbox,.sec,.ta-acts button,.ta-btns button,.blst .b){border-radius:14px}html.ks .ta-box{border-radius:18px}html.ks .hd:is(.h-group,.h-section,.h-sectionnospacer){border-top:0;border-bottom:0;color:var(--kpt);padding:0 0 5px;border-bottom:4px solid var(--kse);border-radius:0 0 40px 0}html.ks .blst .b.on{background:var(--kp);color:var(--kpi);border-color:var(--kpt)}html.ks .submit{background:var(--kp);color:var(--kpi)}html.ks .ta-link{color:var(--kpt)}html.ks .lab .rq{color:var(--kbad)}html.ks .ta-net{background:var(--knb);color:var(--kpi)}html.ks :is(button,a,.inp,.bl,.tilebtn,[tabindex]):focus-visible{outline:3px solid var(--kst);outline-offset:2px}html.ks .cell.ro .inp{background:var(--ks2);color:var(--kmut)}html.ks .inp.ph{color:var(--kmut)}","hc":[1],"hd":"background:radial-gradient(circle at 100% 100%,var(--ksp) 0,var(--ksp) 40px,transparent 41px) 100% 100%/54px 54px no-repeat,linear-gradient(180deg,var(--kp),var(--kpg));border-radius:18px;padding-right:58px;color:var(--khi);","hi":"var(--khi)","ha":"var(--kgd)","ht":"font-family:var(--kfd);font-weight:600","hz":0,"P":{"l":{"d":false,"r":4.5,"bg":"#FDF3EA","sf":"#FFFDFB","s2":"#FEF6EE","s3":"#E8E1DA","ink":"#2A2118","b2":"#FDF3EA","mut":"#726C65","ln":"#DBD8D4","fl":"#8D8781","p":"#B93E1C","pi":"#FFFFFF","s":"#F2A33A","si":"#111111","pt":"#B93E1C","st":"#9D5E0A","hb":"#B93E1C","hi":"#FFFFFF","ok":"#157A3C","bad":"#C8201F","warn":"#9E5E00","pl":"#CE7860","pk":"#6F2511","pg":"#782812","gd":"#F5B560","sp":"#F5B560","nb":"#822B14","sd":"#2A2118","bar":"#B93E1C","k":"k_dakarsunsetl#B93E1C#F2A33A","v":{"--kbg":"#FDF3EA","--kb2":"#FDF3EA","--ksf":"#FFFDFB","--ks2":"#FEF6EE","--ks3":"#E8E1DA","--kln":"#DBD8D4","--kfl":"#8D8781","--kink":"#2A2118","--kmut":"#726C65","--kp":"#B93E1C","--kpi":"#FFFFFF","--kse":"#F2A33A","--ksei":"#111111","--kpt":"#B93E1C","--kst":"#9D5E0A","--khb":"#B93E1C","--khi":"#FFFFFF","--kgd":"#F5B560","--ksp":"#F5B560","--kpl":"#CE7860","--kpk":"#6F2511","--kpg":"#782812","--knb":"#822B14","--kok":"#157A3C","--kbad":"#C8201F","--kwarn":"#9E5E00","--ksd":"#2A2118"}},"d":{"d":true,"r":4.5,"bg":"#1B0F0B","sf":"#2E1B14","s2":"#3C251D","s3":"#4D3026","ink":"#FBF3F0","b2":"#1B0F0B","mut":"#B5AAA5","ln":"#5F4F49","fl":"#847670","p":"#B93E1C","pi":"#FFFFFF","s":"#F2A33A","si":"#111111","pt":"#E57556","st":"#F2A33A","hb":"#B93E1C","hi":"#FFFFFF","ok":"#1EAE56","bad":"#E96F6F","warn":"#DB8200","pl":"#CE7860","pk":"#6F2511","pg":"#782812","gd":"#F5B560","sp":"#F5B560","nb":"#822B14","sd":"#000000","bar":"#B93E1C","k":"k_dakarsunsetd#B93E1C#F2A33A","v":{"--kbg":"#1B0F0B","--kb2":"#1B0F0B","--ksf":"#2E1B14","--ks2":"#3C251D","--ks3":"#4D3026","--kln":"#5F4F49","--kfl":"#847670","--kink":"#FBF3F0","--kmut":"#B5AAA5","--kp":"#B93E1C","--kpi":"#FFFFFF","--kse":"#F2A33A","--ksei":"#111111","--kpt":"#E57556","--kst":"#F2A33A","--khb":"#B93E1C","--khi":"#FFFFFF","--kgd":"#F5B560","--ksp":"#F5B560","--kpl":"#CE7860","--kpk":"#6F2511","--kpg":"#782812","--knb":"#822B14","--kok":"#1EAE56","--kbad":"#E96F6F","--kwarn":"#DB8200","--ksd":"#000000"}}}},"trial":{"id":"ipi-inprocess-test","name":"In-Process Inspection","later":["Real record numbers. Test numbers start with TEST.","Office messages on other people's phones, and their alerts on a locked phone. The test shows a message only in the browser it was written in."],"msg":{"groups":[]}}}};
TABSKIN.set(APP.cfg.skin);
TABRT.boot(APP, document.getElementById("app"));
