/* Battery Electrical Test Results, version 1, made with the Eighteen67 Apps 122826.1914. The form, its scripts and the web app settings. */
(function (id, names, make) { [TPL, TPLA].forEach(function (e) { e.ready(id, names, make); }); })("sjcel6c1wvn", ["@appConfig","@tabMath","@recNumbers","@recNoLook","@zzThemeCodeMarker","@thmTheme","@tr","@thmSemPick","@thmColor","@thmHex","@thmFixColor","@thmStyle","@thmRadius","@thmTint","@thmLum","@thmBgOf","@thmInk","@thmBtnS","@thmBtn","@thmExtra","@thmEmpty","@thmSem","@thmSemIcon","@thmMark","@thmLayout","@thmFont","@thmMonth","@thmDate","@thmTime","@thmNum","@thmReq","@thmFlag","@thmLangFlagKey","@thmNote","@thmUnitFac","@thmUnitSym","@thmUnitAlt","@thmConv","@thmUnit","@thmPlain","@thmIcon","@thmIcBuiltin","@atPageTile","@atActionButton","@atButtons","@atSegmented","@atLangFlags","@atPassFail","@atNumber","@atPercent","@atTempC","@atVolts","@atMilliamps","@atOhms","@atChip","@atNote","@atNotePlain","@atNotePrint","@atInitials","@atBarcode","@atDateTime","*changed_OpenCircuitVoltageV","*changed_OCVLowLimitV","*changed_OCVHighLimitV","*changed_ACIRAt1KHzMohm","*changed_ACIRLimitMohm","*changed_VoltageBeforePulseV","*changed_VoltageAtEndOfPulseV","*changed_CurrentDuringPulseA","*changed_CurrentBeforePulseA","*changed_DCIRLimitMohm","*changed_InsulationResistanceMohm","*changed_HighestWorkingVoltageV","*changed_Protectionfunctions,TripMeasured","*changed_Protectionfunctions,TripSetPoint","*LOAD"], function ($R) {"use strict";
var form=$R.form,shared=$R.shared,record=$R.record,user=$R.user,app=$R.app,str=$R.str,num=$R.num,add=$R.add,at=$R.at,must=$R.must,row=$R.row,cannotRun=$R.cannotRun,isDefined=$R.isDefined,on=$R.on,console=$R.console,split=$R.split,replace=$R.replace,arrayIndexOf=$R.arrayIndexOf,arrayJoin=$R.arrayJoin,indexOf=$R.indexOf,substr=$R.substr,pick=$R.pick,formatNumber=$R.formatNumber,isNumber=$R.isNumber,round=$R.round,random=$R.random,formatDate=$R.formatDate,friendlyDate=$R.friendlyDate,dateMs=$R.dateMs,dateDifference=$R.dateDifference,distance=$R.distance,formatText=$R.formatText,encodeURIComponent=$R.encodeURIComponent,showMessage=$R.showMessage,showConfirm=$R.showConfirm,showChoice=$R.showChoice,wait=$R.wait,httpRequest=$R.httpRequest,httpGet=$R.httpGet,serverRequest=$R.serverRequest,startGps=$R.startGps,stopGps=$R.stopGps,getPosition=$R.getPosition,getAddress=$R.getAddress,imageData=$R.imageData,sendEmail=$R.sendEmail,printForm=$R.printForm,openLink=$R.openLink,goTo=$R.goTo,$swap=$R.$swap,$K=$R.$K,$t=$R.$t,$arg=$R.$arg,$mf=$R.$mf,$mv=$R.$mv,$st=$R.$st,$e=$R.$e,$ea=$R.$ea,Math=$R.Math,JSON=$R.JSON,Object=$R.Object,parseInt=$R.parseInt,parseFloat=$R.parseFloat,isNaN=$R.isNaN,isFinite=$R.isFinite,decodeURIComponent=$R.decodeURIComponent,encodeURI=$R.encodeURI,decodeURI=$R.decodeURI,Date=$R.Date,Number=$R.Number,String=$R.String,Boolean=$R.Boolean,Array=$R.Array,Map=$R.Map,Set=$R.Set,RegExp=$R.RegExp,Error=$R.Error,Promise=$R.Promise,Intl=$R.Intl;
return (function(){
function appConfig(name = "") {$t(); // App settings from the Eighteen67 Apps. Use @appConfig("proxyurl") etc.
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
  } else if (name == "langlists") {
    val = "*";
  }
  return val;
;return "";}
function tabMath() {$t();
  // Works out the results of this form, in order. Rows are read as #Group[row].Field (made by the Eighteen67 Apps)
  // OCV result
  let mR = "";
  let mV1 = form.OpenCircuitVoltageV;
  let mV2 = form.OCVLowLimitV;
  let mV3 = form.OCVHighLimitV;
  if (isNumber(mV1) && isNumber(mV2) && isNumber(mV3)) {
    if ((((mV1 * 1) < (mV2 * 1)) || ((mV1 * 1) > (mV3 * 1)))) {
      mR = "Out";
    } else {
      mR = "In";
    }
  }
  form.OCVResult = mR;
  // ACIR result
  mR = "";
  let mV4 = form.ACIRAt1KHzMohm;
  let mV5 = form.ACIRLimitMohm;
  if (isNumber(mV4) && isNumber(mV5)) {
    if (((mV4 * 1) > (mV5 * 1))) {
      mR = "Over";
    } else {
      mR = "In";
    }
  }
  form.ACIRResult = mR;
  // DCIR mohm
  mR = "";
  let mV6 = form.VoltageBeforePulseV;
  let mV7 = form.VoltageAtEndOfPulseV;
  let mV8 = form.CurrentDuringPulseA;
  let mV9 = form.CurrentBeforePulseA;
  if (isNumber(mV9)) {
    mV9 = mV9 * 1;
  } else {
    mV9 = 0;
  }
  if (isNumber(mV6) && isNumber(mV7) && isNumber(mV8)) {
    if (((mV8 * 1) - (mV9 * 1)) != 0) {
      mR = round((((((mV6 * 1) - (mV7 * 1)) * 1000) / ((mV8 * 1) - (mV9 * 1)))) * 1000) / 1000;
    }
  }
  form.DCIRMohm = mR;
  // DCIR result
  mR = "";
  let mV10 = form.DCIRMohm;
  let mV11 = form.DCIRLimitMohm;
  if (isNumber(mV10) && isNumber(mV11)) {
    if (((mV10 * 1) > (mV11 * 1))) {
      mR = "Over";
    } else {
      mR = "In";
    }
  }
  form.DCIRResult = mR;
  // Insulation ohms per volt
  mR = "";
  let mV12 = form.InsulationResistanceMohm;
  let mV13 = form.HighestWorkingVoltageV;
  if (isNumber(mV12) && isNumber(mV13)) {
    if ((mV13 * 1) != 0) {
      mR = round(((((mV12 * 1) * 1000000) / (mV13 * 1))) * 1) / 1;
    }
  }
  form.InsulationOhmsPerVolt = mR;
  if (Array.isArray(form.Protectionfunctions)) {
    for (let mI = 0, mIEnd = form.Protectionfunctions.length; mI < mIEnd; mI++) {$t();
      // Trip difference
      mR = "";
      let mV14 = form.Protectionfunctions[$K(mI)].TripMeasured;
      let mV15 = form.Protectionfunctions[$K(mI)].TripSetPoint;
      if (isNumber(mV14) && isNumber(mV15)) {
        mR = round((((mV14 * 1) - (mV15 * 1))) * 1000) / 1000;
      }
      row("Protectionfunctions", mI).TripDifference = mR;
    }
  }
  return "";
;return "";}
function recNumbers(arg1 = "") {$t();
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"ResultNumber","k":"ResultNumberFor","c":"","p":"BETR-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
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
    let rnNow = str(form.ResultNumber);
    let rnPart = split(str(form.ResultNumberFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.ResultNumber = "";
        form.ResultNumberFor = "hidden";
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
        form.ResultNumberFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.ResultNumberFor = rnId;
    }
    if (rnNew == 2) {
      form.ResultNumber = "";
      if (rnId == "") {
        form.ResultNumberFor = "new";
      } else {
        form.ResultNumberFor = rnId;
      }
      if (rnOld != "") {
        form.ResultNumberFor = str(form.ResultNumberFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.ResultNumber = "TEST-0001";
      } else {
        form.ResultNumber = "TEST-" + substr(random() + "0000", 2, 4);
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
      let rnM = "This form had a number typed in: ";
      if (form.UserLanguage == "es") {
        rnM = "Este formulario tenia un numero escrito: ";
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
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"ResultNumber","k":"ResultNumberFor","c":"","p":"BETR-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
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
    let rnNow = str(form.ResultNumber);
    let rnPart = split(str(form.ResultNumberFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.ResultNumber = "";
        form.ResultNumberFor = "hidden";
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
        form.ResultNumberFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.ResultNumberFor = rnId;
    }
    if (rnNew == 2) {
      form.ResultNumber = "";
      if (rnId == "") {
        form.ResultNumberFor = "new";
      } else {
        form.ResultNumberFor = rnId;
      }
      if (rnOld != "") {
        form.ResultNumberFor = str(form.ResultNumberFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.ResultNumber = "TEST-0001";
      } else {
        form.ResultNumber = "TEST-" + substr(random() + "0000", 2, 4);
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
      let rnM = "This form had a number typed in: ";
      if (form.UserLanguage == "es") {
        rnM = "Este formulario tenia un numero escrito: ";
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
  let nlK = str(form.ResultNumberFor);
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
  // The layout is built into this file (k_highvoltage); to switch layouts, pick another theme in the builder.
  let tV = "";
  if (tK == "layout") {
    tV = "k_highvoltage";
  } else if (tK == "primary") {
    tV = "#1F1F23";
  } else if (tK == "secondary") {
    tV = "#FFD500";
  } else if (tK == "style") {
    tV = "sharp";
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
  zrthmFont = "font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;";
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
function thmPlain(plT = "", plC = "") {$t();
  if (plC == "") {
    plC = "#1E2328";
  }
  return { type: "html", html: '<span style="font-size:18px;font-weight:700;color:' + str(plC) + ';font-variant-numeric:tabular-nums;">' + str(plT) + "</span>" };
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
  } else if (xK == "tag") {
    xP = '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><line x1="7" y1="7" x2="7.01" y2="7"/>';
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
  } else if (xK == "plugzap") {
    xP = '<path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"/><path d="m2 22 3-3"/><path d="M7.5 13.5 10 11"/><path d="M10.5 16.5 13 14"/><path d="m18 3-4 4h6l-4 4"/>';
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
  } else if (xK == "scissors") {
    xP = '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>';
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
  wrap = "background:var(--ksf);color:var(--kink);border:2px solid var(--kfl);border-left:12px solid var(--kp);border-radius:3px;";
  badge = "background:var(--kse);color:var(--ksei);border-radius:3px;";
  tt = "font-family:var(--kfd);text-transform:uppercase;";
  arrowc = "var(--kpt)";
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
  css = "background:var(--kp);color:var(--kpi);border:3px solid var(--ksd);border-radius:3px;text-transform:uppercase;font-family:var(--kfd);";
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
function atPercent(arg1 = "", arg2 = "") {$t(); //#!render:Number Format - Percent
  let zdatPercent = 0;
  let zratPercent = "";
  let v = arg1;
  if ((str(v)) == "") {
    zratPercent = thmEmpty("");
    zdatPercent = 1;
  }
  if (zdatPercent == 0) {
    let ex = thmExtra(arg2);
    let dec = 1;
    if (ex?.decimals != null) {
      dec = add(ex.decimals, 0);
    }
    let n = add(v, 0);
    let wholeOn = 0;
    if (ex?.whole != null) {
      wholeOn = add(ex.whole, 0);
    }
    if (wholeOn != 1) {
      n = n * 100;
    }
    let c = "#1E2328";
    if (n < 0) {
      c = thmColor("bad");
    }
    zratPercent = thmPlain(str(thmNum(n, dec)) + "%", c);
    zdatPercent = 1;
  }
  return zratPercent;
;return "";}
function atTempC(arg1 = "", arg2 = "") {$t(); //#!render:Units - Temperature C (shows F)
  return thmUnit(arg1, arg2, "C");
;return "";}
function atVolts(arg1 = "", arg2 = "") {$t(); //#!render:Units - Electrical Volts
  return thmUnit(arg1, arg2, "v");
;return "";}
function atMilliamps(arg1 = "", arg2 = "") {$t(); //#!render:Units - Electrical Milliamps
  return thmUnit(arg1, arg2, "ma");
;return "";}
function atOhms(arg1 = "", arg2 = "") {$t(); //#!render:Units - Electrical Ohms
  return thmUnit(arg1, arg2, "ohm");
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
    let html = '<div style="display:flex;align-items:center;gap:10px;"><div style="width:40px;height:40px;border-radius:' + rr + ";background:linear-gradient(135deg," + str(pc) + "," + str(sc) + ');color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;text-transform:uppercase;letter-spacing:0.03em;">' + ini + "</div>";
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
"@thmPlain":[thmPlain,thmPlain],
"@thmIcon":[thmIcon,thmIcon],
"@thmIcBuiltin":[thmIcBuiltin,thmIcBuiltin],
"@atPageTile":[atPageTile,atPageTile],
"@atActionButton":[atActionButton,atActionButton],
"@atButtons":[atButtons,atButtons],
"@atSegmented":[atSegmented,atSegmented],
"@atLangFlags":[atLangFlags,atLangFlags],
"@atPassFail":[atPassFail,atPassFail],
"@atNumber":[atNumber,atNumber],
"@atPercent":[atPercent,atPercent],
"@atTempC":[atTempC,atTempC],
"@atVolts":[atVolts,atVolts],
"@atMilliamps":[atMilliamps,atMilliamps],
"@atOhms":[atOhms,atOhms],
"@atChip":[atChip,atChip],
"@atNote":[atNote,atNote],
"@atNotePlain":[atNotePlain,atNotePlain],
"@atNotePrint":[atNotePrint,atNotePrint],
"@atInitials":[atInitials,atInitials],
"@atBarcode":[atBarcode,atBarcode],
"@atDateTime":[atDateTime,atDateTime],
"*changed_OpenCircuitVoltageV":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_OCVLowLimitV":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_OCVHighLimitV":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_ACIRAt1KHzMohm":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_ACIRLimitMohm":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_VoltageBeforePulseV":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_VoltageAtEndOfPulseV":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_CurrentDuringPulseA":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_CurrentBeforePulseA":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_DCIRLimitMohm":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_InsulationResistanceMohm":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_HighestWorkingVoltageV":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_Protectionfunctions,TripMeasured":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*changed_Protectionfunctions,TripSetPoint":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 Apps)
  let mGo = tabMath();
;return "";}],
"*LOAD":[function () {$t();
  recNumbers("open");
;return "";},
async function () {$t();
  await recNumbers$a("open");
;return "";}]};
})();});
var APP = {"form":{"formid":"BETR_SX15_BATTERY_ELECTR","formname":"Battery Electrical Test Results","formversion":"1.0","color":"#1F1F23","textcolor":"#FFFFFF","icon":"","initialization":"","previewdata":"","headingtemplate":"","listingtemplate":"","printingtemplate":"","metadata":"","settings":"{\"usecustomcode\":\"Y\",\"generation\":2}","initialstatusID":"","statusrolegroupID":"","cmds":[{},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"App header","text":"\u003cdiv style=\"text-align:left;border-radius:8px;padding:12px 16px;background:linear-gradient(115deg, #1F1F23 62%, #FFD500 62%);\">\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:20px;font-weight:800;letter-spacing:0.5px;line-height:1.2;overflow-wrap:anywhere;color:#FFFFFF\">\u003cspan style=\"display:inline-block;vertical-align:middle;margin-right:8px;line-height:0\">\u003csvg style=\"display:block\" width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"rgb(180,83,9)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\u003crect x=\"1\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\">\u003c/rect>\u003cline x1=\"23\" y1=\"13\" x2=\"23\" y2=\"11\">\u003c/line>\u003cline x1=\"5\" y1=\"10\" x2=\"5\" y2=\"14\">\u003c/line>\u003cline x1=\"9\" y1=\"10\" x2=\"9\" y2=\"14\">\u003c/line>\u003c/svg>\u003c/span>{*if #UserLanguage==\"es\"}Resultados de prueba electrica de bateria{*else}Battery Electrical Test Results{*endif}\u003c/div>\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:13px;line-height:1.4;margin-top:3px;overflow-wrap:anywhere;color:#FFFFFF;margin-top:8px\">\u003cdiv style=\"margin-top:6px\">{*if #UserLanguage==\"es\"}Resultados de prueba electrica de una celda, modulo o paquete de bateria con OCV, ACIR, pulso DCIR, resistencia de aislamiento, fuga Hipot, cortes del BMS y grado.{*else}Electrical test results for a battery cell, module or pack with OCV, ACIR, DCIR pulse, insulation resistance, hipot leakage, BMS cut-offs and grade.{*endif}\u003c/div>\u003c/div>\u003c/div>"},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"UserLanguage","text":"{*if #UserLanguage==\"es\"}Idioma{*else}Language{*endif}","type":"buttonlist","settings":{"renderfunction":"@atLangFlags","extra":"{\"columns\":2,\"showCode\":0}"},"list":[{"text":"English","value":"en"},{"text":"Espanol","value":"es"}]},{"cmd":"sectionEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Unidad en prueba{*else}Unit Under Check{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"tag\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ResultNumber","text":"{*if #UserLanguage==\"es\"}Numero de resultado{*else}Result number{*endif}","type":"text","settings":{"renderfunction":"@recNoLook"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TestedOn","text":"{*if #UserLanguage==\"es\"}Probado el{*else}Tested on{*endif}","type":"datetime","settings":{"renderfunction":"@atDateTime"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TestTechnician","text":"{*if #UserLanguage==\"es\"}Tecnico de prueba{*else}Test technician{*endif}","type":"text","settings":{"renderfunction":"@atInitials"},"help":"Who filled it in"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"UnitSerialNumber","text":"{*if #UserLanguage==\"es\"}Numero de serie de la unidad{*else}Unit serial number{*endif}","type":"scanner","settings":{"renderfunction":"@atBarcode"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"UnitLevel","text":"{*if #UserLanguage==\"es\"}Nivel de la unidad{*else}Unit level{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Celda{*else}Cell{*endif}","value":"Cell"},{"text":"{*if #UserLanguage==\"es\"}Modulo{*else}Module{*endif}","value":"Module"},{"text":"{*if #UserLanguage==\"es\"}Paquete{*else}Pack{*endif}","value":"Pack"}],"settings":{"renderfunction":"@atButtons"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ModelAndConfiguration","text":"{*if #UserLanguage==\"es\"}Modelo y configuracion{*else}Model and configuration{*endif}","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TestStationID","text":"{*if #UserLanguage==\"es\"}ID de estacion de prueba{*else}Test station ID{*endif}","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ProgramAndVersion","text":"{*if #UserLanguage==\"es\"}Programa y version{*else}Program and version{*endif}","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"StateOfChargePercent","text":"{*if #UserLanguage==\"es\"}Porcentaje de carga{*else}State of charge percent{*endif}","type":"number","settings":{"renderfunction":"@atPercent","extra":"{\"whole\":1}"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"UnitTemperature","text":"{*if #UserLanguage==\"es\"}Temperatura de la unidad{*else}Unit temperature{*endif}","type":"number","settings":{"renderfunction":"@atTempC"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Voltaje y Resistencia{*else}Voltage and Resistance{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"bolt\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OpenCircuitVoltageV","text":"{*if #UserLanguage==\"es\"}Voltaje en circuito abierto V{*else}Open circuit voltage V{*endif}","type":"number","settings":{"renderfunction":"@atVolts"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OCVLowLimitV","text":"{*if #UserLanguage==\"es\"}Limite bajo OCV V{*else}OCV low limit V{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OCVHighLimitV","text":"{*if #UserLanguage==\"es\"}Limite alto OCV V{*else}OCV high limit V{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OCVResult","text":"{*if #UserLanguage==\"es\"}Resultado OCV{*else}OCV result{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Fuera{*else}Out{*endif}","value":"Out"},{"text":"{*if #UserLanguage==\"es\"}Dentro{*else}In{*endif}","value":"In"}],"settings":{"renderfunction":"@atSegmented"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ACIRAt1KHzMohm","text":"{*if #UserLanguage==\"es\"}ACIR a 1 kHz mohm{*else}ACIR at 1 kHz mohm{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ACIRLimitMohm","text":"{*if #UserLanguage==\"es\"}Limite ACIR mohm{*else}ACIR limit mohm{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ACIRResult","text":"{*if #UserLanguage==\"es\"}Resultado ACIR{*else}ACIR result{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Sobre{*else}Over{*endif}","value":"Over"},{"text":"{*if #UserLanguage==\"es\"}Dentro{*else}In{*endif}","value":"In"}],"settings":{"renderfunction":"@atSegmented"},"readonly":"Y"},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"{*if #UserLanguage==\"es\"}Pulso de resistencia DC{*else}DC resistance pulse{*endif}"},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"instructions","text":"{*if #UserLanguage==\"es\"}Ingrese la corriente de descarga como numero positivo. Lea los voltajes en los mismos momentos en cada prueba.{*else}Enter discharge current as a positive number. Read the voltages at the same points in time every run.{*endif}"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PulseLengthSeconds","text":"{*if #UserLanguage==\"es\"}Duracion del pulso segundos{*else}Pulse length seconds{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CurrentBeforePulseA","text":"{*if #UserLanguage==\"es\"}Corriente antes del pulso A{*else}Current before pulse A{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CurrentDuringPulseA","text":"{*if #UserLanguage==\"es\"}Corriente durante el pulso A{*else}Current during pulse A{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"VoltageBeforePulseV","text":"{*if #UserLanguage==\"es\"}Voltaje antes del pulso V{*else}Voltage before pulse V{*endif}","type":"number","settings":{"renderfunction":"@atVolts"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"VoltageAtEndOfPulseV","text":"{*if #UserLanguage==\"es\"}Voltaje al final del pulso V{*else}Voltage at end of pulse V{*endif}","type":"number","settings":{"renderfunction":"@atVolts"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"DCIRMohm","text":"{*if #UserLanguage==\"es\"}DCIR mohm{*else}DCIR mohm{*endif}","type":"number","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"DCIRLimitMohm","text":"{*if #UserLanguage==\"es\"}Limite DCIR mohm{*else}DCIR limit mohm{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"DCIRResult","text":"{*if #UserLanguage==\"es\"}Resultado DCIR{*else}DCIR result{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Sobre{*else}Over{*endif}","value":"Over"},{"text":"{*if #UserLanguage==\"es\"}Dentro{*else}In{*endif}","value":"In"}],"settings":{"renderfunction":"@atSegmented"},"readonly":"Y"},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Aislamiento y Hipot{*else}Insulation and Hipot{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"plugzap\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"InsulationCheckVoltageV","text":"{*if #UserLanguage==\"es\"}Voltaje de prueba de aislamiento V{*else}Insulation check voltage V{*endif}","type":"number","settings":{"renderfunction":"@atVolts"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"InsulationResistanceMohm","text":"{*if #UserLanguage==\"es\"}Resistencia de aislamiento Mohm{*else}Insulation resistance Mohm{*endif}","type":"number","settings":{"renderfunction":"@atOhms"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"HighestWorkingVoltageV","text":"{*if #UserLanguage==\"es\"}Voltaje maximo de trabajo V{*else}Highest working voltage V{*endif}","type":"number","settings":{"renderfunction":"@atVolts"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"InsulationOhmsPerVolt","text":"{*if #UserLanguage==\"es\"}Ohmios por voltio de aislamiento{*else}Insulation ohms per volt{*endif}","type":"number","settings":{"renderfunction":"@atVolts"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"LowestOhmsPerVoltAllowed","text":"{*if #UserLanguage==\"es\"}Minimo de ohmios por voltio permitido{*else}Lowest ohms per volt allowed{*endif}","type":"number","settings":{"renderfunction":"@atVolts"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"HipotVoltageV","text":"{*if #UserLanguage==\"es\"}Voltaje Hipot V{*else}Hipot voltage V{*endif}","type":"number","settings":{"renderfunction":"@atVolts"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"HipotSupply","text":"{*if #UserLanguage==\"es\"}Fuente Hipot{*else}Hipot supply{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}CA{*else}AC{*endif}","value":"AC"},{"text":"{*if #UserLanguage==\"es\"}CC{*else}DC{*endif}","value":"DC"}],"settings":{"renderfunction":"@atSegmented"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"HipotDwellSeconds","text":"{*if #UserLanguage==\"es\"}Tiempo de espera Hipot segundos{*else}Hipot dwell seconds{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"LeakageCurrentMA","text":"{*if #UserLanguage==\"es\"}Corriente de fuga mA{*else}Leakage current mA{*endif}","type":"number","settings":{"renderfunction":"@atMilliamps"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"LeakageLimitMA","text":"{*if #UserLanguage==\"es\"}Limite de fuga mA{*else}Leakage limit mA{*endif}","type":"number","settings":{"renderfunction":"@atMilliamps"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"HipotResult","text":"{*if #UserLanguage==\"es\"}Resultado Hipot{*else}Hipot result{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Aprobado{*else}Pass{*endif}","value":"Pass"},{"text":"{*if #UserLanguage==\"es\"}Falla{*else}Fail{*endif}","value":"Fail"},{"text":"{*if #UserLanguage==\"es\"}N/A{*else}N/A{*endif}","value":"N/A"}],"settings":{"renderfunction":"@atPassFail"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Cortes del BMS{*else}BMS Cut-Offs{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"scissors\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"{*if #UserLanguage==\"es\"}Funciones de proteccion{*else}Protection functions{*endif}"},{"cmd":"dataGroupStart","arrayname":"Protectionfunctions","text":"{*if #UserLanguage==\"es\"}Funciones de proteccion{*else}Protection functions{*endif}","newmsg":"Add function","deletemsg":"Delete function"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ProtectionFunction","text":"{*if #UserLanguage==\"es\"}Funcion de proteccion{*else}Protection function{*endif}","type":"list","list":[{"text":"{*if #UserLanguage==\"es\"}Sobrevoltaje de celda{*else}Cell over voltage{*endif}","value":"Cell over voltage"},{"text":"{*if #UserLanguage==\"es\"}Bajo voltaje de celda{*else}Cell under voltage{*endif}","value":"Cell under voltage"},{"text":"{*if #UserLanguage==\"es\"}Sobrecorriente de carga{*else}Charge over current{*endif}","value":"Charge over current"},{"text":"{*if #UserLanguage==\"es\"}Sobrecorriente de descarga{*else}Discharge over current{*endif}","value":"Discharge over current"},{"text":"{*if #UserLanguage==\"es\"}Cortocircuito{*else}Short circuit{*endif}","value":"Short circuit"},{"text":"{*if #UserLanguage==\"es\"}Sobretemperatura{*else}Over temperature{*endif}","value":"Over temperature"},{"text":"{*if #UserLanguage==\"es\"}Baja temperatura{*else}Under temperature{*endif}","value":"Under temperature"},{"text":"{*if #UserLanguage==\"es\"}Sobrevoltaje del paquete{*else}Pack over voltage{*endif}","value":"Pack over voltage"},{"text":"{*if #UserLanguage==\"es\"}Bajo voltaje del paquete{*else}Pack under voltage{*endif}","value":"Pack under voltage"}],"settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TripUnit","text":"{*if #UserLanguage==\"es\"}Unidad de disparo{*else}Trip unit{*endif}","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TripSetPoint","text":"{*if #UserLanguage==\"es\"}Valor de disparo fijado{*else}Trip set point{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TripMeasured","text":"{*if #UserLanguage==\"es\"}Disparo medido{*else}Trip measured{*endif}","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TripDifference","text":"{*if #UserLanguage==\"es\"}Diferencia de disparo{*else}Trip difference{*endif}","type":"number","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TripAndRecovery","text":"{*if #UserLanguage==\"es\"}Disparo y recuperacion{*else}Trip and recovery{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Aprobado{*else}Pass{*endif}","value":"Pass"},{"text":"{*if #UserLanguage==\"es\"}Falla{*else}Fail{*endif}","value":"Fail"}],"settings":{"renderfunction":"@atPassFail"}},{"cmd":"dataGroupEnd"},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"BalancingWorks","text":"{*if #UserLanguage==\"es\"}El balanceo funciona{*else}Balancing works{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Aprobado{*else}Pass{*endif}","value":"Pass"},{"text":"{*if #UserLanguage==\"es\"}Falla{*else}Fail{*endif}","value":"Fail"},{"text":"{*if #UserLanguage==\"es\"}N/A{*else}N/A{*endif}","value":"N/A"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"BusMessagesAndFaultCodesClea","text":"{*if #UserLanguage==\"es\"}Mensajes del bus y codigos de falla sin errores{*else}Bus messages and fault codes clear{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Aprobado{*else}Pass{*endif}","value":"Pass"},{"text":"{*if #UserLanguage==\"es\"}Falla{*else}Fail{*endif}","value":"Fail"},{"text":"{*if #UserLanguage==\"es\"}N/A{*else}N/A{*endif}","value":"N/A"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ContactorsOpenAndCloseOnComm","text":"{*if #UserLanguage==\"es\"}Los contactores abren y cierran al comando{*else}Contactors open and close on command{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Aprobado{*else}Pass{*endif}","value":"Pass"},{"text":"{*if #UserLanguage==\"es\"}Falla{*else}Fail{*endif}","value":"Fail"},{"text":"{*if #UserLanguage==\"es\"}N/A{*else}N/A{*endif}","value":"N/A"}],"settings":{"renderfunction":"@atPassFail"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Grado y Resultado{*else}Grade and Result{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"target\"}"}},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ElectricalResult","text":"{*if #UserLanguage==\"es\"}Resultado electrico{*else}Electrical result{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Aprobado{*else}Pass{*endif}","value":"Pass"},{"text":"{*if #UserLanguage==\"es\"}Repetir{*else}Run again{*endif}","value":"Run again"},{"text":"{*if #UserLanguage==\"es\"}Falla{*else}Fail{*endif}","value":"Fail"}],"settings":{"renderfunction":"@atPassFail"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Grade","text":"{*if #UserLanguage==\"es\"}Grado{*else}Grade{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}A{*else}A{*endif}","value":"A"},{"text":"{*if #UserLanguage==\"es\"}B{*else}B{*endif}","value":"B"},{"text":"{*if #UserLanguage==\"es\"}C{*else}C{*endif}","value":"C"},{"text":"{*if #UserLanguage==\"es\"}Rechazar{*else}Reject{*endif}","value":"Reject"}],"settings":{"renderfunction":"@atPassFail"}},{"cmd":"sectionEnd"},{"cmd":"if","test":"#ElectricalResult == \"Run again\" || #ElectricalResult == \"Fail\""},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"FailureReason","text":"{*if #UserLanguage==\"es\"}Motivo de falla{*else}Failure reason{*endif}","type":"list","list":[{"text":"{*if #UserLanguage==\"es\"}OCV fuera de rango{*else}OCV out{*endif}","value":"OCV out"},{"text":"{*if #UserLanguage==\"es\"}ACIR alto{*else}ACIR high{*endif}","value":"ACIR high"},{"text":"{*if #UserLanguage==\"es\"}DCIR alto{*else}DCIR high{*endif}","value":"DCIR high"},{"text":"{*if #UserLanguage==\"es\"}Aislamiento bajo{*else}Low insulation{*endif}","value":"Low insulation"},{"text":"{*if #UserLanguage==\"es\"}Ruptura Hipot{*else}Hipot breakdown{*endif}","value":"Hipot breakdown"},{"text":"{*if #UserLanguage==\"es\"}Punto de disparo BMS errado{*else}BMS trip point off{*endif}","value":"BMS trip point off"},{"text":"{*if #UserLanguage==\"es\"}Falla de comunicacion{*else}Communication fault{*endif}","value":"Communication fault"},{"text":"{*if #UserLanguage==\"es\"}Problema de contacto o fijacion{*else}Contact or fixture problem{*endif}","value":"Contact or fixture problem"}],"settings":{"renderfunction":"@atChip"}},{"cmd":"sectionEnd"},{"cmd":"endif"},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TimesRun","text":"{*if #UserLanguage==\"es\"}Veces probado{*else}Times run{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ResultsNotes","text":"{*if #UserLanguage==\"es\"}Notas de resultados{*else}Results notes{*endif}","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Firma de aprobacion{*else}Sign Off{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"pen\"}"}},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TheReadingsAboveCameFromTheS","text":"{*if #UserLanguage==\"es\"}Las lecturas de arriba vienen de la estacion y la unidad registradas y no se cambiaron.{*else}The readings above came from the station and unit recorded and were not altered.{*endif}","type":"buttonlist","list":[{"text":"{*if #UserLanguage==\"es\"}Confirmo{*else}I confirm{*endif}","value":"I confirm"}],"settings":{"renderfunction":"@atButtons"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Signature","text":"{*if #UserLanguage==\"es\"}Firma{*else}Signature{*endif}","type":"signature","required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"changeStatus","variant":"plain","text":"{*if #UserLanguage==\"es\"}Enviar{*else}Submit{*endif}","target":"submitted","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"send\"}"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"}]},"tpl":"//js:sjcel6c1wvn","cfg":{"id":"betr-sx15-battery-electr-test","name":"Battery Electrical Test Results","short":"Test Battery","version":1,"color":"#1F1F23","textcolor":"#FFFFFF","lang":"en","title":"","logo":"","askUser":true,"anon":false,"home":true,"bar":"inside","act":{"m":"#1F1F23","i":"#FFFFFF","l":"#1F1F23"},"backend":{"kind":"device"},"builder":"122826.1914","nums":{"store":{"kind":"none"},"list":[{"f":"ResultNumber","k":"ResultNumberFor","counter":"BETR_SX15_BATTERY_ELECTR","prefix":"BETR-","digits":4,"start":1001,"yearly":false,"tz":"America/Chicago","when":"open","block":5}]},"stage":"test","wm":{"lay":"rep","tilt":1,"img":"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='176' height='176' viewBox='0 0 176 176' stroke-linecap='round' stroke-linejoin='round'%3E%3Cg transform='translate%2814 14%29 scale%28.625%29'%3E%3Crect x='10' y='28' width='68' height='42' rx='7' fill='%23FFD54F' fill-opacity='.2' stroke='%23FFD54F' stroke-width='4'/%3E%3Crect x='80' y='40' width='8' height='18' rx='3' fill='%23FFD54F'/%3E%3Cpath d='M48 32L30 52H42L38 67L58 46H46Z' fill='%23FFD54F'/%3E%3C/g%3E%3Cg transform='translate%28102 102%29 scale%28.625%29'%3E%3Crect x='10' y='28' width='68' height='42' rx='7' fill='%23FFD54F' fill-opacity='.2' stroke='%23FFD54F' stroke-width='4'/%3E%3Crect x='80' y='40' width='8' height='18' rx='3' fill='%23FFD54F'/%3E%3Cpath d='M48 32L30 52H42L38 67L58 46H46Z' fill='%23FFD54F'/%3E%3C/g%3E%3C/svg%3E","h":176,"w":176,"op":0.902,"pop":0.94},"cards":{"t":["UnitSerialNumber"],"s":["TestStationID"],"d":["TestTechnician"],"flt":["TestTechnician","*day"],"find":1,"so":1,"age":1,"prog":1},"msg":{"app":"betr-sx15-battery-electr","url":"https://phone.test.invalid","key":"sb_publishable_only_on_this_phone","test":1,"fast":1},"skin":{"m":"light","x":{"big":0,"tap":0,"calm":0,"flat":0},"css":"/* Font: Oswald. Copyright 2016 The Oswald Project Authors (https://github.com/googlefonts/OswaldFont). SIL Open Font License 1.1, openfontlicense.org */@font-face{font-family:'Oswald';font-weight:700;font-display:swap;src:url(data:font/woff2;base64,d09GMgABAAAAADMYABAAAAAAcbgAADK3AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoFaG8EkHIYqBmA/U1RBVCoAhiQRCAr9YOQ4C4Q+AAE2AiQDiHgEIAWECgcgDAcbuGEVnJNPuR2gg1vKaTPhxnB7HEzwVo6iivSG7P/vCWyM2IE2ANW+SrigwGZFizRZqlWmdukcdR81USJMqEJboPvetpfSz2lM6GOwz2MvQswELbytDIO4qshlibt6ixy/wweXkTwOIx8P8Wp89UN/w0BmYBGACRseYs4RGvskl4fv5z7PfcnPbplAs0TwZWGqWHVWdaqIXW0VMOXn+bn9uffl3iocY4xHbTBg0EpFiZWJhYURhVGFDJsfYCZDNGcNLaIxIHEkQZKNCSGEuJGEAIEEa0gwTwOUtlQVa79H6ifQk54o7fW+PVGOHpy4lH/+//75zbXPywLM7GG/L0j2Ik4soUg+X23k2d08r7/4ddrb8smMxhKcwggECSGbtXaFMWv/G5zT7IDGXQhzYXvb2wLigDBJ/29bXWib6j5av1CupAtNQ7tmZrAOPuAffLA/5RHS4ABl/wOAgm0+imC0CWOw0JZCvXn2l2bIC20hLZ39xV0o+uDdYL9OZkNFnQMV7SQu8YDoOOf/u/b5XjJwzrs7JZBAxpGt6wnMn3wogTAfTGIztkSgdoXa9n916f/JJr1s9jnHOBUQLLkMU9dOmdv1iBK2Q0BOnIACAPCEe1Xq08vUz7oEoC5UNHlKmfIvSz7/ji0lGy1mI5eWFYLyCbtheWkIN+rfq6orHmGoumGQy2Y5rbrO9fb0YcmeGXgPAPHxCRXIikgidKGUAkluZApFpQgEfSEZ0q1PmVrfWdxTap+8ptVlzbBmmtbwPHWV/GqABrApFWy3HNevrvW7vGsoudtxMLW0oBbC/LVfanfv3Zv9QVaALhEub85Fxck94s2pAEkCRQpJxsjYuP+DpJJWxf0qcq0CFJaFrq83nciqTm2Fk/X9ve65CQXHqljRhymkkbfO//bT36fP8URLX9uQrhCKLEQsMvEOE9dMWdelr+dfe+8VnoVtH+CBGx80uVIBywbqA0dIUEJZ8LS0MKTORiCQUKhgHBpKoVAYrkXbiebFu/U95UeohUMiVTmtNlSHm6vzLTxYbK30Ney66+MkIoEIGomnFSlSPoWSgr7S/bIhjGAIrIkACVtQiPWH8D+AgNpcZcNTPy1uIFn7M9AFJEhA2Ua82xta86evCziv2THQf2gfT4EKhIzlab7Fn4FKVX3pNDtKhCaDcHN5zvggUkhELL5ECp7G/Vm4cqSPlwhk38BFZjCQpbRl2IfbmxhUDT6925ydRAWpnl40tlmnoPTtXxZXLLwaCggsVBwmgosBFBCkDkLC2a1cIcNBcQqIeBU5kq+TXmRfCyey4t7f/b4fT7SW5n2WcwO6e6Fk0yw35FI+g4/V78HdvVt3/a7iry3dBTtrp+y4HdEwqHRtW84d0ZVSsukzufx1rGk1K9sO67sea3Q/x69uVSuhWAqTv+frvJ//55VrNV5OE8Kjk7kz13K+gO5UqHd0bheYP98/O2czpK7WTs3Y4ic3b2bMpBkzI9M3HbNpgqfR2nGPbQzz56qRTiAe9B7zOI9htCiKiKTzLuBlfoaSHURP85nkrfx78SKNebAlT3MOZydyOHt7UknYIhRl+9DUg5f5GUp22P6fszFrsjyL8iBzQLY/EzIqQ9T10K9F0pKG+OKKJbooIol/LLjluphwDPqTaCKDcAMyNI//imuL/J3lo7Te3tzPuiF7P3evb/SlPtP1fXD8vt349tZe36t6aS/oWT2lx/WI5u1B3QU5B9r5iR59dsxQLJzwzK0+WE/DHTgLcTfcfeZ3RKNRl81H7sm9BKYOLrBMgiqq6oec7K1+u3cTFP7FcVwS9j6WHPDum2Hc+jfTIwKTZhjD6kwAy0nIaxEp/X1dsNEIszb7GIM5AoNOBrQNfsFCrNFzR15blnPzwAdG15brjXsGeuPyxyfrk+d5VN8ePcUbu+YE8IXjkrD3dDng3TdPIrDo+hiQUf2WKxCB6UjZBszDwFTjKBCBxdUmgJZioCYQHnjQlb17LtMKIVcNYCvET7eCDcHr+eGAVhSujUOLtlYCZ6nwkcXo3Y3YFS49V5MrNdTggw9OwelUAyDz/c9pRZ+jz9Gz6HP0OVURbGYTgZHqni2qA+7o3ARMdORoVQ3Zx6WascPKBvFypR2oRLXBEQzFDGM+DWgASsKoYBAzDXrq55AAE0+HggSHAO4fIE3+4CeJP5AAxsJ1R+HgWqeQoM7Yy5kre9223ivx3XCYSRGA6RG1cTnRgHsXe/NPEMvBbhYsbjR1IeQN+eeOf2V/ziU8vnh5x7odjxr53ejAAZyvHJMGDFXtFdzRi/xhGLZ5nIKPW7R7V5U8YMGB4GBl6cKTYVjod3O4+yYMCMN2WffLJnd4xiWIuWnAjf8M4Qm3576qOzR3NgDfC8rr6tOeeP5K1kkQQyvFksK2BlsDub6lNOL12XJC2PaOrugh4odvabOWbvMvFMPvMuDtGt81P8tfxD2FdbugqfM8UsCboFD5lbiYYwkwWnxVxO2suptyOaQWmjCPN9Spv7jgPY52BPYM8c5K56ni6/Naq3SVcyUvOCHxmydVxFuw+TXTfMWv3JP7Y/8DgXNAZbzuAvfu2LBI9wW6GzGiAPCGrUXL9ZWv42QLo1WSpn03Y8BI1bd3zxuGw4sdhO4bXbP5DMEHfeQ5XjUK831l6cBw3W/oAN7Sqs0+jEjBpoF1Txh+bcbOzCP+KIA5ln0gBLXQ/ZoZf0zQHoQrr5v6gsr+3cRaZUw5PrUj0KRmpdlMIQzeEdW9OwQ+T3daxG4KstghjPn1QFgmyWHhDmCRhkuza7Bf+02jGtbUiFFCklHH/StJdnyzjOQVTkXB3kpxlVW7EndytL9TDx/0T3YMcisz2ZeYLbP895UKzusxOLJ5UP5ngY3FuEQGkYAMDqeqK3c8i3DOIiUKkCxZuFRVIlTrJ88IC1VbrNZoq9SZbL31Zthoo5lOOG2WR6zmeeGlGphFfjxFSsqGTO+WcgoE5be1gGcO47wERyaI67w6bswQd8+WB88yr0UYQrgIFgmZECUj0bJETLpMrER0yqD00gil40RqGcqQKvSG9XFIldP3V8X6G0pgmOG0RhmDNdacXZ4LNZiv2AJlLVSpxXcq1FiOUXunyipriKz1dt9++1vOJpvZOeEkjVNO03vkMY0GVnJLRI6fYzNwvFNGzR6Dx8nFNohNdhPZTOiLszASJkV3MWC9AiUUOjiRX5YilLlcPt6JVKikUjVsUK030piGfRHpB2WNUN7Ix2p7utnfqBslzTUPMgnT+nZoC20Fq0Ct21qFQIQJam+9qm10tWHYYcQOjWR9DRSxSODwfcBU4Wv0eKQ29vBuYLiUefDefa+6e92bOH9E/a8XuNP16LpwrbmWY57Xa697H5EP9IqKOjH9/uXF5TQ+cNUA+k7yPclHkvcl70jeMhFWuI+ElHysjuSGZHfSeNJIUp87ry/JlLiUeH7OmcQDyVsaJmITk0kUgPid9/n/G1ZefQ5mO2Bj9tLM6cMd3Pykt17gro/qTl2DaSreTKrLeQ6U3LhTswilFS6NSYab2ks+1CncIuPPbTLBFttMssNeU7Gb7QLP812uF7jqmoVu1Is90qBGY71Mk6eWe/2+FhKzYj/ysNQFaem6FCqvwQgkCo3BEuAIiYhJFml5GC00Jq0jeamUmFSZNN7Zk4sowIGFF28+fPnxFyBQex0ECRYiVJjIMXqJmP0QmxMH8RIkjklbS15eqpU0/L0AZceMBQAQBIZAYXAEEoXGYKVxeAKRRKZQaXQZWa3atOta8lCXGNzyt/HJ5jmXMXnT+veIJteSIN9CQ0Wy+upedlGWU1sJL/m2hH8Xf6MF7i3lNgj0lmGklN19sdzPHP6y+9RZE80010LLTatPlLTRVjvtddAxnaGLrrqlO/QoPbfipnfpC/Qz/v0EYBJQP086sc1OAneYWNlnPWGJH88c9Ua3BMN9NEKzviXVgZIACgBBYAgUBkcgUWgMVhqHJxBJZAqVRq8zwizaqk27rk1+et+dXX5Rsn1Hb5fKrdFdyw3eHd9HTW6527puVJnUZqKFYy09BgEAQWAIFAZHIFFoDFYahycQSWQKlUaXkdWqTbuusUfbp+5HBmDQkOFxRDWqHLMyTpkgk6buNop5wPzsk6kPXdx8W20ROfRtQf2WntWwb4SqFjnaUAIV/Lm0PQDzAyDY4kkGq+isYjgwI1AsW8p7Y2JZbe24M+tXi2ubaqBQ3+F6djsujGDgy2FZetUarr/1l8AasoFupXKJv/lvL8LwHvQ6skE7ODi5uHl4+fgFBIWERUpMDgBBYAgUBkcgUWgMdr1FHYeJwGhnTMZyOOAJRBKZQqXRZWS1atOu6313ABZKC2l9hD7KGadOwGSmOTMwa858WWAuri+h58gVuHGtqAz6CjiG0yUx2GmEfpAgggmBRKExWAIcIRExSS1tW5Df+R2lcKTe+Zt+5w9WCRs4uHj4BIREyoiVk6ggVUlRq+78sN+5LVOWbDlyKebh5eMXEBQSFikxEwAIAkOgMDgCiUJjsHXcf4KelEq6Dgc8gUgiU6g0uoysVm3aL+9gdVG66T20PtjPGXAGDRkeR6SjvLGePi6agMk+pb+Qs4iy42m37CH7d9/Ozc3bclvnjpO7a6TeW77Z06JZOJkvfez4Z958VfREb9QtXPG9S3ovpEHJS/IVKFSkWIlSZcpVqFS1VO++WfK1a5ZYEKtMRWyQTlaKvqbazOd2bE6crl0eHOouNz7+P8A2YwzFe4OzgMh/fWpvZ7HP2v78UvgH3pPoffGO8RKD3HFnx4ut2DaTE5FYgaxlsAL3RqwBI3sOkgiOrEALYrYU9iiRQHCxbrwn+86aHpSmAEH91xM6Jnkm9aiaiZ30pS0A0bdK9yT737pmRz9U1k5/bLfMrnxhtzqvlCH5lcv8D0HZRgIJgRqJZAcB2dCKkE6v/u3sAelUGP53ND4D6HAXDjUC37vu5g7g0ZzXCASByIoiEPICqBdjMFiy8s7FSVF7q666la/IVeinZlvVqqRHYqETDxzeOsXIQEtBZCNspA2w/upgfaxHBHekdejsD0EJEsS/Ew+YBgchHUS4agdMgrZ/lNjmQIChuGGr7VDcBg0aTXgCiYtclAM6YYaOMqjdMRKicTjOpVEH6K/9sgVAnINzIlW+IS/MguNDOk0GM1jJMsxyhgJABoUCOYK0FROGAignCCdeEApIrhrTvgU3h9Ox08Owv3m/T0Quh4zxyZJ0yYI5I4DGcu1IuqFZ48dsgEBkiqkdMPSXsWH6r87QtHDYZnHzcBySnoYMFwo4AshlEZLJNJJyJlu151mjqetRIB3sQmAOPXYs41uJbtFjYAMw22e2/v3wADhF3PmN3PJ8Cir9avgHQIcAaXIgoCMCSuicoCkE0vCOv20DCfeRIaNR4HpjF2TXNsH+YZGZDJgpEoUl5iXIGNu1IZ/Kqb/bs+v7Qjd0Y0iCI5ze14r1bAzXDY95Fa/jDbwjb+T9+GA+tiD646hwVLcxUA/PW7A1duZT2fVXm/uYiAxE9TOvYekaOxpu8Upey+ubS/vyQWm7gV26jjLKOf8vusKvMJf891rfw8/9f8ZPJH2uXzlButTU3PQcEDAdWOX/MECcqPW1sbYDiJO1G8Tp2l8X6lI1VCOIt/Ue/nfeeWe9cMXHIOC1l+6467JvTrrhhKtOOe2PX3477xVERk5JjefAkRNXbszcebAIFylKtBixkiRLkSrdA9c8DMHt1DKUq1ClWh999dPfMCOMNMpoY8013wILLVZjhVorrbLWPW/d1wb1znnvsw++eOefVP61SVMAr9Jp8ddhR9IUhmYXs3XIZk8dsN9BFwhhBAkBESkFexrt2DFx5sJIxVMQL95CBPohWKI48RKkibBIkUxZShUoVqZSb5101tNQAw0yWEdjzDDOeLNM9dNMyy2x1DKrzbNGmDnESrQ3TajZ2ZW+aMQgFnFIiEgkQgLgFCJlo+Vi5GHlo+Qw6EWrC51ubHWn14ONrjqYzscEfibxN1mAKXxN1MjqkQZPPIagsk0KiPaANBZEDtAQaPoVoNgOst0ApLIh6zgaAAc5Yy/yj/U2L9F+ojVugqPJ5Z3WTAJeEQykP+k9hZOTCEDBreZ1QcA+rjEtINTDQep0z/FsrqiAmyB1YodVwp9caCH/aWnECfhaTvkAZd3WiYECnMCp9Ds+nmWY+LRiFmF/y9BsKz8MEYYxKxKvDcU/uKmj2PMX6qs5kWVk5nFLxV5iLwEQIGAskwdEtyEtKlHxXrjbFckbqkb+CZcKXUsS4uWa7kfDxSxwRqJnAqc+0BCEVyJY62+AmHo8Ps/Xa9dVyukEVPubIynz1fE6duc1nnKFkbGfyf01y7DRWrUzg3PbSaFl1CYm80ZIkDugROw4x1dUwMaBBWbixAR0smhICEdnibGRRo0enVIB3DoxfBuOs6cTh36BqZggwrFnUBkgyT6e8THq1Bj3jkKiVFM0kr0iqCir8MIKMl4b0cVaYDwLOlN3qds10MIpOEzpbIP6kYV9pUrRlOgpcbeOw1gFjUq0KPaq7a2+Y8VLFEvhi3MHtAPp9tcuQFhgEDCT8fCsbq1BXKlOjQ2LL1GkF3247NTi5JRj1c2HeEJe0RMordaoOqx307p5IKbmitKrodnk1qADvSlcId3+2nMix5+cDyJJkug+yJmUr4qL99P6HKNzZ16STp4PXuPrOIf7+7naIMWEL/EZjEnqmY7sctnQSI4gzs6y7ceWRUvhhqSIIDMtfeXt5pXdlM4xmmB6dQbhVZ2pdC1CB+tXe8gZaJ9U4IlEyhBk81lLOTU8jUlIk0xlBRvPBVflhCWR3DBMxavSuxkJH3V3PTF+nq5aTt82Az9oFcGlmrSTm5MhE0z1EzJEufSzhTKsRfJ+xpIdrim9Oz/sbsvLQuRbX0tfw/hoFo6bm0aA1FAvkex1N0IVjOV9WECdhLblEaHmss3ehL4LEO9+TCoLFH0l5Rm6EnadXbiMHH62aFKqveKspKm226gfz/JyarFsmOSET++J71FciZucrHEJsXTi+KAH1AHqVsfXIUF7V3XlKyQjWFRhurjjB+rz4K1IsOYBhtPd4M2kAebOmn7AFAvwkdbaxfm7yXCd7WeFyF59lnFFj0c94GWpLfCcRYhyrlW5dHNyniW7Y9S4caN+UKKTsGJZKFGMGTSk29wO4GU6VbpY2N9m7jvwHGM8zEC6g1RY9SaLzhk/2Wd77cyhYKCB8LRIaVL2r5WxoupOWcK3C9yyp5tX2amLJ4ecCfO32Y2bC5PV9W+Rc/qV0hnHjo41wtrTnhGufU0v7fuBrUEXmEWKruTrIkMbKznc474f8dmWlJmAJboSwxVp+fiI0yLc4XRDL2/i/vaI9oxgGl+6VGTp2CeZuZGMMwvi6OxFddTfcOY1yfsz/oKrN3VxtAqFlOTqceWd5U3B9Zkhc+PYYmgNN7kSJJfNlvOAiVmIz65FIfwM0rFv4MNnOsvlJUip4l3D8gph3QvZDgd/IbQTtzXYIjPxm+g4TRH68aH6RQYtenSzkvIKqbvdIoCjm0AHwW/m4pDj90KG48CENUAsP9++SBytEJ76FrsBDbtIfaciKe7aMRBE8dEwJKL/+qB4w+TA1daX6jJbU5DQMylaQ8tL1mmWgFcHDSVagcPbxSCmZK1mkvCIHpMpCRthRAJ8Ny7v2vmtTEb2/99CV70ZGAYL9u6J1hHrM9SxcIACCZ2BXvEMRF0NtqcGWQaYI9lIaEjM1UNw1SxygH8mNEhSSPZ06ObhNAaNJ9JMnbSSApxryYHYbn/THJwNapj/p68jr8JQ66i/Ef6xCCncxDiqev5aBH7GgRHjxukPEWPa3NRAvrY9sTT3zaTwypYKCWLOJAtMgzbskRbYv5xU4kNRNIM9F554IcAABX1KIIpFryiCpltPQzFf66i74PWUxRx49MjufDppxECrC/uB2ks5wnfQsDUJMOzHGJr/4xOM/h71/LcxFndTiLwo55W13jkPiCh6ln69cBhzOibBpORk30TjTn3MnoSDiFzePfra+fHs1sF4a5Q8HMTDX7XDtBmZ3kpgoTkOC0ybOWZ8+rlpYusB5KHjq/iYsxrjlKdA0tHRNLXcw1b0NQuE+0rfINibC4OqMc3jOpFlcUoxqjl4YxlBqlFfjQkIUYO3VzAmIuRizTdJpFIyKixyLD3IfpxSgSyjFkY1SabVaOiOKgPQZOfXEoURtXodfnbsabD0vNAB9o4t2WL/ixc0WiQIaFh9x8rYcAxx+RYsMmAdPfqW1HZvJcMviV7aXpKum7QOFg2n0d9Lcpcjr45bsRQ7O8iW4KurHUnxPvGrbssqtTXZwfM3S5MaYhnTsFIXrpfq+SFJkdyfsUSblIGVd0FIMolCOWis10fEStYUVFJLJTDpUFLxdq1uLQgTET4xd1YeQU2JNEmw7DGg1ddSz1dFNo5sDdMz43KdV1e3kBu412JqNOqpmFqByet7OiiMwPJnKEld7pu1N+agFQRzCyLp5doy52kkO8OIK4WFVEicszpKZCvRrXRqSfcHFnW2cDEfwbyHrCu4vfcwD4B5bY0qaKhhwvJKjF9/m0HLg4B0zhwv5Qb5LV4TPhzlku2UMRxWRKOqaRhiguuAp4ZwhP0fAHbU9TEutZt1R7v3XFGk34R8Q7cwG4ds3wjWrjAegnZAgwSSOtf+q5+PEGs9BXQnGRdN1S6IpDTb1XJBux7wHM0dCjUFBu2EXzHEsC7hh3UMJXAGH6eTJ/gk2cyHQsecPJv3G+XHxXhhMkn73fozDaxPs8Ox77jEjQoBSb+4zBN+2SVPSFKEmgWmXY6SlCrUQYGjQZAv/w8CkzVbSqHxOR3s2MNErbi1+irDb3Zf895mfP5k//oTJHMgyZylfW88vzMRak29w4bKo08HmFZ1KwG/fve7aYjDtYngg0xWsNd2MAUvDkhk/1BXU+Bl3tI72Mnhp3uPQQGfduT3Xz8A0p4NyGzSScaq/5YPXOd3y+xSndU7GWzfjYutvaN1ifjs/zS9MOSmHYVeTOuHzuEvDxMu03O9UAXI0mRD9dHLN0fGR364HFXfuy32njZSYCOQQm8I/HA9g+rScIkqve7TH3inRF5Qu1ZLqNDGSipekLCEb5UWD1Fo09+TCyI3yPmAkuGPqOgjriI3fSSi9Ne2SGhhrW7RiTXHSMR7O3BjhH2XdcRYPdazqNNSO1pkQAq9FBkUsHtqS+rYfQPCMGEzkVZ2sKix6G4+lQD4fYwaRuBlpPV/9wPxI1oNDUihjuijt/bH9v90bBRIoYbRu188Pna8DcCEuUEtdbwK4aWPRTT+2k0V9LBesKjCt+8hkk534oYJ971IIL77NCFgDH91dihN9eM7IqAHDOOGB6AHmsabQCX0AASeHSN4HIfwPQ+MqAp8TroJSKEHzDtNi8d7zz9+cFArW/ftiCtHh4Ny8DH0jG81sProzWAChq/H9zbnZeQt3Wz83NSURebRc/H1QMmoC8uZw1VMN3MwLKvzR2RZrn1V1XdfRF43TpzbjNmBjc4R8XNR7A5M+14wXNON7n9qPON6L81PZKm/XcOMuX9yMSYjJv+B6MUXY2Oxry+N7tvMY/AKrkbyBKTh+4EUQhjrRcw2c0NlU7hYZfC9KS3ELBbnHyAUVQA+9GCHzRFm8JucBlL9c/5cufarcLlgSSI6wqsE66dr3nnRzklN0unA8pw6lrr5pceuPnjnAqwM4t7IPwlACr3vGqao/B4e3Hqxr2vno4URfvvrvJLZDUWCGr4EoDIsrUJ+z4aaafRGeAuamJTLY2u2aqWrsiZjaLQjrLTRqTqYbeMMamOLH4ML5zIvslQSi6HXXc73NwjB1LkRUxcmDz8HijPq26S0AQ/7ignXu0gk/a8RZ7qf7YEGQlJwMY0CzXiLHcULaWoIjCVToGn2benqsPwNzsqJ5GxoXvOF4gvA1D6wePAl37p+/fj+9Ssnbe74o/dHsGCeee+S5U7snTqmyQxIHTc0T452tt40vzAKZtIYj5IUZBFk1HKryPslcO87MFiLO7P8ZFJi15amVp83aIUVFetJR0oGc46GMjrTU6y60xXYsWtoUi94IkPnsqrL2Xobbf1JZ0EqMgs2kXwqsdEbaqhUcVXI0kEFutRpsUk57erCS0pYX95dObCnKpAlJ9jCIpOhREQ6NtvnvrXjiZ0wxmV04zeG6afUyFn5mwk/of8l5tBy4Iyd2cCZVvDNTUYciqPWFLj8wi/fe5fyp4hojw23IZAxFAwZhcPFPS60nW8D36XJfUy2p3JFxvb4GHKZt5hpqag8pcLsSssU/Y7hfyilo7L+Gsm1ntJJWDZvCVhMU2hrfN+LSI4nGQXTA5lxKM68NO8WSg1d7TxWnY4W4NNRMQRIEgfVM8VNjktydo2dw8GEbyev7fUysTbaqWVucqu3h/yBh4U1UW/nmXP7qj6pLWuqLxW0IzY0Y4uNRmPRADoD05vqMBqSPC3g+zR5DYPthXdYLUOmcNMhj3zgi270HME9r+YLuZUnxL5W32SHS4K5RMvKFNYSgGGlrKuMzs8xq2i6bKVrtJGchhJgWcYu4wp4939lEKcuzbsv4euvLpIfhKFzJRwFDvb+n3sPyt/0UCl3Mw4+fi8rc/THu5DGVI1dLuaYO0rsWzV+NssnV7Jr/Ey1orp0KOQMX76EMghLn1pGJIl2pcPEupNlJGK8a/yV5wnfXHOWWI8EtwEBtEC4oyVSKR/FSm8s3Kd+Mzv9sS+fBf6quCoe73+2F1S46wLtA+jnhIM9HyXDgs6i9At1GpM3aZvvvw7rA5iramHwoxSYmyVuGuBDp5YH33poT+tu95IHJXoHBEMLEOCrzrD+0+CKKOTlXFNeCRnxFGP5zJI2EZm+vrZhIz59ugzJQWY8v3aza7O45I6GUlIER7u8pvNeIKulcark78gv8uaXPVi4nGsgbUcgutA/obsQJ/84ve/GESDks9O/7D47S/GDez2TbaEynYp/pAyro1hI2PL9rulbEziFmVdQK42+G8J6f4Oh3idZZywWd3WVyFzyI0xDy2/NIh3JT8Psh2WJ7PZjU7HNie+jdE7k7n+F6a27sgHvSRCHbilxedtcbsZ8c/MriIhA7jN1LR/Gpl9KD5hPfhFHrf1pX7iGlfrO/7+MwK3iPGHRpbYT1YDy5HePnTYoNWb+O144s8MUBy8T0tquRk5UZ2A0+HTUvgIgVMWDVwaoqUvKhbMbpcR/y0fAJ2mWFnW+pYvz2z34bDYMU/zskVWBQcTm6J2lbEPAmq2LsF2etWxEITz77oZt29vsbjyuzkEB/0pieP/eJx1LdLH8GPaf36n8tyi4uUOO3ri3vLTVr7D2hvpCEmHNn516CaW6QkrxqIWNWPB5klJbjDcIJOJ28dK53dntLgh3A53l2rLl9CCYTqNsGCu5Eb9f/Vl2RvS5FxdUC8JvNIVgvF85z+6h98wPKUHErdxF0zP0QyV2jn3co9zH1ZRpQMYI6UDi2co9oj1jvcStRee1p8tPA9WF3vyd2mzk0oGpzTMGq8g6uz3jhTKVA88HlPDpxqPDlc1nQvFhoFoVd4hdj6lTUXepcn9MQWyMhL5ry674hNS7S1EtrLauxldDq7F477FeUJxdCrWl/Y2MPzJfnlqSsxUNybpkK/GViTS1O+8wQS/MUFytLwBaVJwA/3BSBJncrVhKRqpJ3CzVXSsdK4Px3pO9QPWquE9M2uwvcMpgC6B46tNzM2R9sldBjVgsUQvodb/bSPtEyEeRmd92Q/s2JhS1VFWL9aVkHcs7map6OYYKZHRu3rInpwyFGQWrYoGFDGkF120NNqs1aLde59O1VgqvEZ41Ins5ZzQLLrG7/Z1CRfMACmZslHBD2m49K9JYYbEEK1gRfbeG29Yo0R/D2gzwEFKiwOEUEmQI7rOBqakNx1pfeCh2bmAtOrPNDGhDyzRH50EK5QqW8O5d+dQFuoHZ06xwdnb1tHLzqni254++8+02kCjJC8qpfWbShYScVOrhE+0woYkiKYyTkJPenwKjA8or2ZPkQj0jPTfjAtcoaGnia3XNXGHQoC8P7Hn0Ks4kMUG9jQqAuvrnyNf/OPMzJWa+msuNOsF/kppaWX6v+S7WzMVx8woSTULq/rO2uJ9bD8Fej+77hT1/atBPq0sl0HC1Et7BtFXTQXaGvUnDHLYW24s2B3S1thp2cZ0mMZlYyf2OjGlP0coND3oRP1oqCyMqT+mWgN4Vxdg6mFSjA59Z859oO+HgPlAuXrZObOlfvAobRdmNClqfKetisGjzZ2xvggqoWY31fK3OL2AGE9RAzfT+urko+EheghHqa1S4ooRhLwYWHiDgB9oKMNU7cMPI2nNU2kEcbpFKPR8FiUJtqvg1G1OIWi5Mvy5ZJzM8q034waos7EZxO0LRRrXT0Shn9NlYqf96qh/NGQxvJ477MeiGDmapyQEuYvlQEEuBwPxSZB0lvFVZ9X+QueTo639X8hEKU4zCQqVDCFaB0UCX6J1mjYBl3DVdUwW+PV+pIT9BRQwm4sToHDGaeIqMN2AKZwmY1Bw0hEkcRKidGoveXSmDBmYemRugcOvBD7tbr5iuY0JohoXRurpUPwVYs6fLgHrvsZpzdO/s3GQwyp1ANTftUpdUT+tB3UD8wbXu7pmZyc0ORw1+BqnwwZy/7A2XjZudWw6Bl1g1C5Ka8EvTs0uhaE5SI5axEweffIItK5PXdB5aUFB8Bo95HIdosx4pHN6H80Wa/n8jOqWl7ZbAdaeTK3OnV0D9PZN7E3i5Szjs3ZqvPmFnrLaWzlgRXVjv28eZTirfUSnnu3Iuk+WgdcikfGcxAVxabhDrWyNUSjAozByIZg40CimN7VRDS1DMDQN9XmbZhhZVVr89IRTAvh3BvW2bWLhTuCGkyWzI9uDagsy2/EzbuYHRa+8wtAE6fBvkgx+FQNHe73swBEL6dPc0yP8xnBie0ru/62ZvP4ILnT2dgHVFCaoFgnpcLOWwtSrlOG5cUFfNU/UR+dlNyQcbAin7cxrYBEC+0kdgZwsVaFCeMVQTmdSnquYK/LixlONV1pTDuDFBfbUAeJ+x+9HLmc4KhyFZuZA/lL+QrNI7pJnOZT/a3on//bf6klpPYXNFRWGTp67E/9vveFD0TFvBX1LnITdVIjd7akvqQ51nKZE69MmqAqXBUWEq4D3y8T8RsdbNcpD7iHxza0z+z8fscvNSU1Ae16u9P+gs1R4EvKz7HY2luoOHDCmpRB7bA5aLnv1SfG6Ybw37dbfn/Ejw7HwoEmqbf65iCM+zQeBn9Utve87qVIQGRcC2+T7hsX7+JW0w9h/mXgWj6xiTM/yfkCkhA9we6z2vCMeoixld6ZuMF2Mjl5SR8Al5XT9lNrVOVtAkdfv5ckJDz+5HnX/qtwtKggQCfpPQ75ZU4NY/KP/fVrMuvUwZF1xw44zSFBN6RFndzXJ5x8WeJs5kijFFlz4E+S3y3kILTptqhN1ENsWGUSKPI9qd93WKJ4Wqx7vS8C+ug+YMsZfF8Uqtiv5sfrEBbaDwqHYbu1xghRhWvpjhkWleabhy8EqyOq2rAlaDN5LnlYXDwddScJ84Xj1ooFA70LprTVdd2YpC/J+ft977+slMLP7x7NzDJBrGBh4PmNQJbqelUqj1EQXv76lhOpngiyShkc40PtlOCLj/zMG/lZTwh7FcXZbzLbMC+vPDUVpqNk/vKxYKLXSuaTGMqyr+vCf4Jian/eMLJmZIqIHRbqC76QqmoalO2XV7Cpl6C59ZNIJMP3ocHs2MnDQERhnHLOakAiNoiEROSDaimS2qYRRPSvtOvgMXJGoZ16U8V5CuUdcX8Yzl5ZclmGlsFsx9P/42fh7Kgul25Sovy8t55oZiecC/Xe5pp+0wGGhTnsh2md8/JcuKOkWKukPrnpKDJ7MWSBtlHE09GhhxLMga0o5azA7SEfjGK51tpZMabTrEGRqX+nwTUleoZFKrcU+eq22i0t7793mJA/u4kL1+tPqnPeo14joBTV8nFzxELgQ7ZF8PO+lV9OGv6zEuNM+DxZn2BxpKG+r2g8xN0hout6ZCyvXVcKSVtRyeTyp1D13Llfo4TA6HwWFVcDmVgKREfD6l+xzY6RAfTek+qmmPABEPvLfjPeB7eHrAdK/OHwLe2La5xcqmusQrEqrzaEJzFBqdtFNpJnHlaRl21x+iTOFs/BdUEzLzr125xtO6MprFTt0aBaJHv7Pb9pKMNBr79m5HfGezPWogQRDqH7UdpcoJksJzaMg7dAi6jx7g2EYmZGGxIXNWbBYkZJBS0ing887mTYmbohsnptEb73yhy1im6KTrqSSTINDRXpcc4Dcc0bLImkwLmEVtbLUEcaO5nPRbakmeWFvoEQvp1U7RVAtgOoOwijHikvDEPGlSMvfDsWFlfW2LhBrWchelWHOM+PWXrvY2cZuUgpu+DsM60qBFAms2O9f/+C3phLSuIqO1xGKlqy02MbFJkZxFzc3jZGRnw8tpkeHx4YfX9oC5EbfDrXJXybe/eNEqUoviW6/Jq2b2xryRd6qXv/TymUMVh+Z7zR+uOHwGNF0BewBs+chk6D819BlNl5G9/UZD30Bfv2Fo6APkpdFbA98+vbllc3MzVQOylwLSQMWTRwHhtf3L9mXrfuH8OGi/RnIlZz5r3ALgTgX2B/5xKbywOgvxm33ZGcMpfPWN8Iu5xK9jKFjdT7svjP0O5KeepnUezwCk9QO2yYPpe7TXdNeA22P/1t2nvpGdPnrzubgqznpp9RPnkcTHgAV+FKqFb4OeqA95Ih1FXVXN4bC7sYva7gmHQviIuxhXvkKjflxOKK6Kcp4LueetrsTSjrKqYkL5G0MB/fixCYtKUxNY9n5Qvo/Yk+M3L0pvgoBJ2c3zYzdB3a7yp6eqnh6hD0FDALBsjUhUphGx2boykUgr+gN3IBd9AIc9gM49ABxzuJPeHPRbCBvtzgAZ1+rJRb6JMBSkKjPA7pm0HCvob353FpPzHw6efU3zj6igH19Eye8Cmlf27J0B2TnZrbm6hRUEXp6dfWNGMVChkpl4wpKDqhx9dv7Vzw+wm1nNVwcF0dHq6FS9MbjyRY+DwOInr2ZJ3vhx23MRU0djy4bRPAWHxwkNdTcTHzIc/Lf42MRFJXnrnAvEbp2X3gIBgcuNL4zdAh6t9dd3BK8P06NQFNxVw9aUico0QjZbKxKJyog/cBO5ueM4LD2G3IOAN9dYnYpEPIKw5blykra8Thm6kvAQUl8w8di6C+jwPQ3T4O4QUBUMUvn3SNma0vQeKe3KgBgpwTzIPG5pObucQ6raQcjJhChNBSjgjHiCHMgzJEgH6jQGPnscZYXUmWSCzwNieAaIymzLyzn4HDsIORkhDU4bGaghylIS6bBHrqAFi4zzXRxlhdSZqgNOq8EFLAtlbNtyxqXUjoXkPJJciLcmlac05ZDjQn4GYtMYZPSMKEtJpCE1g4FvmJHzFlC2prSnR2J46qhyoQwL5GwHywnOifOUdAp6Rwvp8EKBEAo4Iz4hBxUZEmiBamA8jrJC6sqLttBqWm27mlZjtTuRiYABGxmYTZSlJKWQhtEZHPyFsXUZ+EBZIXXlih89AScmkpC7gB/4B888JZHkQvGvU8dLC2l5yiHHhbwBatIY+O0BZSmJNKyqy8AzC8lY+hToU8H4Q1+KTPaVEqh0uBPPDNY/kJNxtIkZR/6VuJ7dN5gUsIJ/e5gyX08dgWld0zNq/I86G50FbVZxqx3JtJdyhANws1y/y+FA4eW7KSg0ggmX03aotkdVk873j3/tp601nv9LAvgIoOMDUIPUaPxI9Jk+a5p6tytFLTRCJDrMdthWRBScHccsQWhbI6G2z9XSYiJAKIgaaAP4zIHUazoqpMqQti0+3AJESW4n20oRBQZiloAwcxq1nqRz1Pgcy5xKzjEz1DWsr9prNh0b1gfRRy6eJtaVohZ4RMJ7tpNthaSIHOLuKAFShrS8RSDTaNog+XQr4LEgnuGCqs3bnJRQ0uxxygjWhejN/pPoEj9yjmN/QcSMHXeqBKFtwgme6WqpvQAT7NYGSNK0wAS7JZNkIqeCSAXRRImbQkCM5dbjdA5M0pHYGMoOAe4f4xGhAvzsW9J2vbZULxmleqlV+g31GknmyE0upeCTMqTl0zzZOU0bpKRuMzYQZWFXoaC2HKSlQdOBbL5kjgStIbT62ggZdslOu1CuNbK/P+rRVL/wGEaCSgKd6dlt3fki6mopHtjUv75mZobR2HF8ISBv/f3ykwunKzrS/yxB/Au4/XfNAPDw5z8bn3W15NcagQIGCPDnXb15G0O4uj+k+5OP9r1C9pRSnxqdO8mkCh0/Pg1P9o8MEyeFQth72InnMx1F5CmsaT0JWJuaUUac2vfAsfRTgsZHKK66ZD6FoYAb5w0ROr78WGH5tTGYO06YUgW6Z5KAZo6wHQKYeINtrul72HWNquFs5NxPft1jav5svjEPC4E9YGpeTSR5X9n0h38C8EsrpGk9ji2hlhjitnehPkV/bU8heD5k+xdddS+ZCqzuLcxpbv3g11uWvjM3VkCbqcYgYxUkdWlPsjb8SvYxqDtKGKcQeCnTOE0l+XHCZcXkYyJx74SLw5zbzX2MAhtPMxhMg8E4opwVrZaOf4eoRgDG8tJNtm/hmaA7uRzPcqENE9W6DF48s49FBsBb8pXFW+5pxEQSM9MMIbB4w4Wj9r2AQOGTNQlpE9fR8Gojd3xFnggsFj8W/I0tvn4gFgsvkVNDeDeSS6n8iqV2jaFpqFjKowsYXENv/9qn8lue8YypuNWNja1szkGeE8w0AnDqMbcziPsZwft0Fjx6ce4wNIIhGiI95tdlxnHn2mua8cbG/9Q9gdJcc5ounDyuzwR2iVNHRTRHIFH4pT7n2ieWGhlqYT5veYIyG7APsuAKlMFM6AhDYDkcsy/Bj3m6xJQft3+zwGp4FsfSZsH1E1SVqMb1d5UBAtFeCUo2ak/i2They4DbO+QCADXetmcgIi/OwCTunUHwVXcGSW/KGZR83ozWJqlugQDqYsFofmdgsr566aRAZ9111c0gGQYaqsp1esrWmQ0WnVUGyGcDrHfSXV998PxZ+PDmJ0RXXQzSV8wbqIS3LgexnMiPRSedDdGBu64BfGOd+fD+XZSpLYP3i7M+zIbuyw9Jzz/ys3jMH32y4YqRZ22eL28+AvFyK+icI5FYpgHEeqi8mhuLMji73fS1IM5zlVAj6ye8YF68GLqzbj1eRxbVkfcOoCmsa3Q762IcG9Rd7KVkx4cG3RC6qytr+Uo9U9vkUy+zAQAA) format('woff2')}html.ks{--kbg:#FAF9F0;--kb2:#EAE9E1;--ksf:#FEFEFC;--ks2:#FBFAF3;--ks3:#E5E5DF;--kln:#DADAD5;--kfl:#78776D;--kink:#2A2918;--kmut:#5C5C52;--kp:#1F1F23;--kpi:#FFFFFF;--kse:#FFD500;--ksei:#111111;--kpt:#1F1F23;--kst:#705E00;--khb:#1F1F23;--khi:#FFFFFF;--kgd:#FFD500;--ksp:#FFD500;--kpl:#626265;--kpk:#131315;--kpg:#141417;--knb:#161619;--kok:#126933;--kbad:#B61D1C;--kwarn:#895200;--ksd:#2A2918;--ta-m:#1F1F23!important;--ta-mi:#FFFFFF!important;--ta-ml:#1F1F23!important;--kfd:'Oswald','Helvetica Neue',Helvetica,Arial,sans-serif;--kfb:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;--kr:2px;background:#FAF9F0 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='20' viewBox='0 0 32 20'%3E%3Cpath d='M-8 14L8 4L24 14L40 4' fill='none' stroke='%23EAE9E1' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")!important;color:#2A2918;color-scheme:light}html.ks.kd{--kbg:#0F0F0C;--kb2:#1B1B18;--ksf:#1E1E19;--ks2:#2B2B23;--ks3:#38382F;--kln:#53534D;--kfl:#7B7B73;--kink:#FBFBF0;--kmut:#B0B0A7;--kp:#60606C;--kpi:#FFFFFF;--kse:#FFD500;--ksei:#111111;--kpt:#9595A1;--kst:#FFD500;--khb:#60606C;--khi:#FFFFFF;--kgd:#FFD500;--ksp:#FFD500;--kpl:#909098;--kpk:#3A3A41;--kpg:#3E3E46;--knb:#43434C;--kok:#1EAE56;--kbad:#E96F6F;--kwarn:#DB8200;--ksd:#000000;--ta-m:#60606C!important;--ta-mi:#FFFFFF!important;--ta-ml:#9595A1!important;background:#0F0F0C url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='20' viewBox='0 0 32 20'%3E%3Cpath d='M-8 14L8 4L24 14L40 4' fill='none' stroke='%231B1B18' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")!important;color:#FBFBF0;color-scheme:dark}html.ks body,html.ks.ks .tabapp{background:transparent;color:var(--kink)}html.ks .ta-slim::before{background:var(--kbg)}html.ks.ta-wmon{background-image:none!important}html.ks.ta-wmon .ta-zsvg{background:var(--ksf)}html.ks :is(.ta-body,.ph-body,.ta-box,.ta-bar,.ph-bar){font-family:var(--kfb)}html.ks :is(.ta-bar .t,.ph-bar .t,.ta-name,.ta-box h3,.hd:not(.h-instructions):not(.h-plain):not(.h-warning)){font-family:var(--kfd)}html.ks{font-synthesis:none}html.ks :is(.inp,.ta-in,.ta-di,.stepb,.tilebtn,.submit,.ta-rec,.ta-big,.dgbox,.sec,.ta-acts button,.ta-btns button,.blst .b){border-radius:2px}html.ks .ta-box{border-radius:6px}html.ks :is(.inp,.stepb,.tilebtn,.ta-rec){border-width:2px}html.ks .hd:is(.h-group,.h-section,.h-sectionnospacer){border-top:0;border-bottom:0;padding:6px 10px 6px 34px;background:repeating-linear-gradient(135deg,#111111 0,#111111 7px,var(--kse) 7px,var(--kse) 14px) 0 0/22px 100% no-repeat,var(--ks2);color:var(--kink);text-transform:uppercase}html.ks .blst .b.on{background:var(--kp);color:var(--kpi);border-color:var(--kpt)}html.ks .submit{background:var(--kp);color:var(--kpi)}html.ks .ta-link{color:var(--kpt)}html.ks .lab .rq{color:var(--kbad)}html.ks .ta-net{background:var(--knb);color:var(--kpi)}html.ks :is(button,a,.inp,.bl,.tilebtn,[tabindex]):focus-visible{outline:3px solid var(--kst);outline-offset:2px}html.ks .cell.ro .inp{background:var(--ks2);color:var(--kmut)}html.ks .inp.ph{color:var(--kmut)}","hc":[1],"hd":"background:repeating-linear-gradient(135deg,#111111 0,#111111 14px,var(--kse) 14px,var(--kse) 28px) 0 100%/100% 12px no-repeat,var(--khb);border-radius:3px;padding-bottom:26px;color:var(--khi);","hi":"var(--khi)","ha":"var(--kgd)","ht":"font-family:var(--kfd);font-weight:400;text-transform:uppercase","hz":0,"P":{"l":{"d":false,"r":4.5,"bg":"#FAF9F0","sf":"#FEFEFC","s2":"#FBFAF3","s3":"#E5E5DF","ink":"#2A2918","b2":"#EAE9E1","b3":"#FFD95F","mut":"#5C5C52","ln":"#DADAD5","fl":"#78776D","p":"#1F1F23","pi":"#FFFFFF","s":"#FFD500","si":"#111111","pt":"#1F1F23","st":"#705E00","hb":"#1F1F23","hi":"#FFFFFF","ok":"#126933","bad":"#B61D1C","warn":"#895200","pl":"#626265","pk":"#131315","pg":"#141417","gd":"#FFD500","sp":"#FFD500","nb":"#161619","sd":"#2A2918","bar":"#1F1F23","k":"k_highvoltagel#1F1F23#FFD500#FFD95F","v":{"--kbg":"#FAF9F0","--kb2":"#EAE9E1","--ksf":"#FEFEFC","--ks2":"#FBFAF3","--ks3":"#E5E5DF","--kln":"#DADAD5","--kfl":"#78776D","--kink":"#2A2918","--kmut":"#5C5C52","--kp":"#1F1F23","--kpi":"#FFFFFF","--kse":"#FFD500","--ksei":"#111111","--kpt":"#1F1F23","--kst":"#705E00","--khb":"#1F1F23","--khi":"#FFFFFF","--kgd":"#FFD500","--ksp":"#FFD500","--kpl":"#626265","--kpk":"#131315","--kpg":"#141417","--knb":"#161619","--kok":"#126933","--kbad":"#B61D1C","--kwarn":"#895200","--ksd":"#2A2918"}},"d":{"d":true,"r":4.5,"bg":"#0F0F0C","sf":"#1E1E19","s2":"#2B2B23","s3":"#38382F","ink":"#FBFBF0","b2":"#1B1B18","b3":"#2D2714","mut":"#B0B0A7","ln":"#53534D","fl":"#7B7B73","p":"#60606C","pi":"#FFFFFF","s":"#FFD500","si":"#111111","pt":"#9595A1","st":"#FFD500","hb":"#60606C","hi":"#FFFFFF","ok":"#1EAE56","bad":"#E96F6F","warn":"#DB8200","pl":"#909098","pk":"#3A3A41","pg":"#3E3E46","gd":"#FFD500","sp":"#FFD500","nb":"#43434C","sd":"#000000","bar":"#60606C","k":"k_highvoltaged#1F1F23#FFD500#2D2714","v":{"--kbg":"#0F0F0C","--kb2":"#1B1B18","--ksf":"#1E1E19","--ks2":"#2B2B23","--ks3":"#38382F","--kln":"#53534D","--kfl":"#7B7B73","--kink":"#FBFBF0","--kmut":"#B0B0A7","--kp":"#60606C","--kpi":"#FFFFFF","--kse":"#FFD500","--ksei":"#111111","--kpt":"#9595A1","--kst":"#FFD500","--khb":"#60606C","--khi":"#FFFFFF","--kgd":"#FFD500","--ksp":"#FFD500","--kpl":"#909098","--kpk":"#3A3A41","--kpg":"#3E3E46","--knb":"#43434C","--kok":"#1EAE56","--kbad":"#E96F6F","--kwarn":"#DB8200","--ksd":"#000000"}}}},"trial":{"id":"betr-sx15-battery-electr-test","name":"Battery Electrical Test Results","later":["Real record numbers. Test numbers start with TEST.","Office messages on other people's phones, and their alerts on a locked phone. The test shows a message only in the browser it was written in."],"msg":{"groups":[]}}}};
TABSKIN.set(APP.cfg.skin);
TABRT.boot(APP, document.getElementById("app"));
