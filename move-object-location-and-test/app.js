/* Object Location and Movement Log, version 3, made with the Eighteen67 App Studio 010227.0003. The app, its scripts and the web app settings. */
(function (id, names, make) { [TPL, TPLA].forEach(function (e) { e.ready(id, names, make); }); })("svd0jk81fy4", ["@appConfig","@tabLooks","@tabMath","@zzThemeCodeMarker","@thmTheme","@tr","@thmSemPick","@thmColor","@thmHex","@thmFixColor","@thmStyle","@thmRadius","@thmTint","@thmLum","@thmBgOf","@thmInk","@thmBtnS","@thmBtn","@thmExtra","@thmEmpty","@thmSem","@thmSemIcon","@thmMark","@thmLayout","@thmFont","@thmMonth","@thmDate","@thmNum","@thmReq","@thmFlag","@thmLangFlagKey","@thmNote","@thmIcon","@thmIcBuiltin","@atPageTile","@atActionButton","@atLangFlags","@atPassFail","@atNumber","@atChip","@atNote","@atNotePlain","@atNotePrint","@atInitials","@atDate","*changed_Movedobjects,ObjectNumber","*changed_Movedobjects,ObjectIsNow","*button_UPDATERESULTS"], function ($R) {"use strict";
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
  }
  return val;
;return "";}
function tabLooks() {$t();
  // Styled block looks, so the Eighteen67 App Studio can change a block later (comments only; nothing runs)
  // tbk1wgtg9w {"id":"ribbon","o":{"title":"Object Location and Movement Log","sub":"Log of collection objects moved within the museum with from, to, reason, handler and return date, and a count of what is still out.","word":"Collections and registration","icon":"mappinned","font":"clean","size":"l","align":"left","corner":"rounded","shadow":true,"ipos":"left","iscale":"100","icol":"auto"},"v":{"corner":"right"}}
  return "";
;return "";}
function tabMath() {$t();
  let mT, mX;
  // Works out the results of this app, in order. Rows are read as #Group[row].Field (made by the Eighteen67 App Studio)
  // Objects moved
  let mN = 0;
  let mS = 0;
  let mLo = "";
  let mHi = "";
  let mPv = "";
  let mOk = 1;
  let mU = 0;
  let mD = 0;
  if (Array.isArray(form.Movedobjects)) {
    for (let mI = 0, mIEnd = form.Movedobjects.length; mI < mIEnd; mI++) {$t();
      mT = 1;
      mX = form.Movedobjects[$K(mI)].ObjectNumber;
      if (mT == 1 && str(mX) != "" && str(mX) != "undefined") {
        mN = mN + 1;
      }
    }
  }
  let mR = "";
  if (mN > 0) {
    mR = mN;
  }
  form.ObjectsMoved = mR;
  // Objects still out
  mN = 0;
  mS = 0;
  mLo = "";
  mHi = "";
  mPv = "";
  mOk = 1;
  mU = 0;
  mD = 0;
  if (Array.isArray(form.Movedobjects)) {
    for (let mI = 0, mIEnd = form.Movedobjects.length; mI < mIEnd; mI++) {$t();
      mT = 1;
      let mY = str(form.Movedobjects[$K(mI)].ObjectIsNow);
      if (mY != "Still out") {
        mT = 0;
      }
      mX = form.Movedobjects[$K(mI)].ObjectIsNow;
      if (mT == 1 && str(mX) != "" && str(mX) != "undefined") {
        mN = mN + 1;
      }
    }
  }
  mR = "";
  if (mOk == 1 && Array.isArray(form.Movedobjects)) {
    mR = mN;
  }
  form.ObjectsStillOut = mR;
  return "";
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
  // The layout is built into this file (glass2009); to switch layouts, pick another theme in the builder.
  let tV = "";
  if (tK == "layout") {
    tV = "glass2009";
  } else if (tK == "primary") {
    tV = "#1F5FA8";
  } else if (tK == "secondary") {
    tV = "#8FD0F2";
  } else if (tK == "style") {
    tV = "glass";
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
  zrthmFont = "font-family:'Segoe UI',Tahoma,Arial,sans-serif;";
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
  } else if (xK == "calendar") {
    xP = '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>';
  } else if (xK == "clipcheck") {
    xP = '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/>';
  } else if (xK == "type") {
    xP = '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>';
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
  } else if (xK == "construction") {
    xP = '<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7"/><path d="M7 14v7"/><path d="M17 3v3"/><path d="M7 3v3"/><path d="M10 14 2.3 6.3"/><path d="m14 6 7.7 7.7"/><path d="m8 6 8 8"/>';
  } else if (xK == "scan") {
    xP = '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>';
  } else if (xK == "package") {
    xP = '<line x1="16.5" y1="9.4" x2="7.5" y2="4.2"/><path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/>';
  } else if (xK == "mappin") {
    xP = '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>';
  } else if (xK == "route") {
    xP = '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>';
  } else if (xK == "cloud") {
    xP = '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>';
  } else if (xK == "mars") {
    xP = '<circle cx="12" cy="12" r="10"/><circle cx="8" cy="9" r="2"/><circle cx="15" cy="15" r="3"/><circle cx="16" cy="7" r="1"/>';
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
  wrap = "background:linear-gradient(180deg,#FFFFFF,#E5F1FB);color:#0B2E59;border:1px solid #A7CBEA;border-radius:6px;box-shadow:inset 0 1px 0 #FFFFFF,0 2px 6px rgba(31,95,168,0.15);";
  badge = "background:linear-gradient(180deg,#6FB4F0," + str(pc) + ");color:#FFFFFF;border-radius:50%;border:1px solid #17497F;box-shadow:inset 0 1px 0 rgba(255,255,255,0.6);";
  tt = "font-weight:600;";
  arrowc = pc;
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
  css = "background:linear-gradient(180deg,#F2F8FD 0%,#DDEEFB 45%,#BEDCF5 50%,#A7D0F2 100%);color:#0B2E59;border:1px solid " + str(c) + ";border-radius:4px;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.7);font-weight:600;";
  let icon = '<span style="display:inline-block;vertical-align:middle;margin:-3px 10px 0 0;">' + str(thmIcon(ic, "currentColor", "22", "none")) + "</span>";
  let face = icon + '<span style="vertical-align:middle;">' + pre + str(lb) + post + "</span>";
  if (css == "") {
    html = thmBtnS(face, "on", c, base, thmStyle("x"));
  } else {
    html = '<div style="' + base + css + '">' + face + "</div>";
  }
  return { type: "html", html: html };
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
function atDate(arg1 = "") {$t(); //#!render:Date & Time - Date (theme format)
  let zdatDate = 0;
  let zratDate = "";
  let v = arg1;
  if ((str(v)) == "") {
    zratDate = thmEmpty("");
    zdatDate = 1;
  }
  if (zdatDate == 0) {
    let pc = thmColor("p");
    let html = '<span style="display:inline-flex;align-items:center;gap:8px;font-size:16px;font-weight:700;color:#1E2328;">' + str(thmIcon("calendar", pc, "20", "none")) + str(thmDate(v, "")) + "</span>";
    zratDate = { type: "html", html: html };
    zdatDate = 1;
  }
  return zratDate;
;return "";}
return {"@appConfig":[appConfig,appConfig],
"@tabLooks":[tabLooks,tabLooks],
"@tabMath":[tabMath,tabMath],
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
"@thmNum":[thmNum,thmNum],
"@thmReq":[thmReq,thmReq],
"@thmFlag":[thmFlag,thmFlag],
"@thmLangFlagKey":[thmLangFlagKey,thmLangFlagKey],
"@thmNote":[thmNote,thmNote],
"@thmIcon":[thmIcon,thmIcon],
"@thmIcBuiltin":[thmIcBuiltin,thmIcBuiltin],
"@atPageTile":[atPageTile,atPageTile],
"@atActionButton":[atActionButton,atActionButton],
"@atLangFlags":[atLangFlags,atLangFlags],
"@atPassFail":[atPassFail,atPassFail],
"@atNumber":[atNumber,atNumber],
"@atChip":[atChip,atChip],
"@atNote":[atNote,atNote],
"@atNotePlain":[atNotePlain,atNotePlain],
"@atNotePrint":[atNotePrint,atNotePrint],
"@atInitials":[atInitials,atInitials],
"@atDate":[atDate,atDate],
"*changed_Movedobjects,ObjectNumber":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";}],
"*changed_Movedobjects,ObjectIsNow":[function () {$t();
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
;return "";}]};
})();});
var APP = {"form":{"formid":"MOVE_OBJECT_LOCATION_AND","formname":"Object Location and Movement Log","formversion":"1.0","color":"#1F5FA8","textcolor":"#FFFFFF","icon":"","initialization":"","previewdata":"","headingtemplate":"","listingtemplate":"","printingtemplate":"","metadata":"","settings":"{\"usecustomcode\":\"Y\",\"generation\":2}","initialstatusID":"","statusrolegroupID":"","cmds":[{},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"App header","text":"\u003cdiv class=\"tbk tbk1wgtg9w\" style=\"position:relative;overflow:hidden;text-align:left;border-radius:8px;padding:18px 22px;box-shadow:0 2px 8px rgba(0,0,0,0.18);background-color:#F2F5FA;border:1px solid #C7D7E9;padding-right:92px;\">\u003cdiv style=\"position:absolute;right:-34px;top:14px;width:130px;text-align:center;transform:rotate(45deg);background-color:#8FD0F2;color:#FFFFFF;font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;padding:3px 0;box-shadow:0 1px 3px rgba(0,0,0,0.3)\">{*if #UserLanguage==\"es\"}Colecciones y registro{*else}Collections and registration{*endif}\u003c/div>\u003cdiv style=\"position:relative\">\u003cdiv style=\"font-family:'Segoe UI',Tahoma,Arial,sans-serif;font-size:27px;font-weight:800;letter-spacing:0.5px;line-height:1.2;overflow-wrap:anywhere;color:#1F5FA8\">{*if #UserLanguage==\"es\"}Registro de ubicacion y movimiento de objetos{*else}Object Location and Movement Log{*endif}\u003c/div>\u003cdiv style=\"font-family:'Segoe UI',Tahoma,Arial,sans-serif;font-size:15px;line-height:1.4;margin-top:3px;overflow-wrap:anywhere;color:#444444\">{*if #UserLanguage==\"es\"}Registro de objetos de la coleccion trasladados dentro del museo.{*else}Log of collection objects moved within the museum.{*endif}\u003c/div>\u003c/div>\u003c/div>"},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"UserLanguage","text":"{*if #UserLanguage==\"es\"}Idioma{*else}Language{*endif}","type":"buttonlist","settings":{"renderfunction":"@atLangFlags","extra":"{\"columns\":2,\"showCode\":0}"},"list":[{"text":"English","value":"en"},{"text":"Espanol","value":"es"}]},{"cmd":"sectionEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Solicitud de traslado{*else}Move Request{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"send\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MoveDate","text":"{*if #UserLanguage==\"es\"}Fecha del traslado{*else}Move date{*endif}","type":"date","settings":{"renderfunction":"@atDate"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MovedBy","text":"{*if #UserLanguage==\"es\"}Trasladado por{*else}Moved by{*endif}","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y","help":"Who filled it in"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ApprovedBy","text":"{*if #UserLanguage==\"es\"}Aprobado por{*else}Approved by{*endif}","type":"text","settings":{"renderfunction":"@atInitials"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ReasonForTheMove","text":"{*if #UserLanguage==\"es\"}Motivo del traslado{*else}Reason for the move{*endif}","type":"list","list":[{"text":"To exhibition","value":"To exhibition"},{"text":"Back to storage","value":"Back to storage"},{"text":"To photography","value":"To photography"},{"text":"To conservation","value":"To conservation"},{"text":"To packing","value":"To packing"},{"text":"Research visit","value":"Research visit"},{"text":"Loan out","value":"Loan out"},{"text":"Storage reorganizing","value":"Storage reorganizing"},{"text":"Building work","value":"Building work"}],"settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"DueBack","text":"{*if #UserLanguage==\"es\"}Fecha de devolucion{*else}Due back{*endif}","type":"date","settings":{"renderfunction":"@atDate"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Objetos trasladados{*else}Objects Moved{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"package\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"{*if #UserLanguage==\"es\"}Objetos trasladados{*else}Moved objects{*endif}"},{"cmd":"dataGroupStart","arrayname":"Movedobjects","text":"{*if #UserLanguage==\"es\"}Objetos trasladados{*else}Moved objects{*endif}","newmsg":"Add object","deletemsg":"Delete object","_lt":1},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ObjectNumber","text":"{*if #UserLanguage==\"es\"}Numero de objeto{*else}Object number{*endif}","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ObjectName","text":"{*if #UserLanguage==\"es\"}Nombre del objeto{*else}Object name{*endif}","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"FromLocation","text":"{*if #UserLanguage==\"es\"}Ubicacion de origen{*else}From location{*endif}","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ToLocation","text":"{*if #UserLanguage==\"es\"}Ubicacion de destino{*else}To location{*endif}","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ConditionAfterTheMove","text":"{*if #UserLanguage==\"es\"}Estado despues del traslado{*else}Condition after the move{*endif}","type":"buttonlist","list":[{"text":"Same","value":"Same"},{"text":"Changed","value":"Changed"}],"settings":{"renderfunction":"@atPassFail","extra":"{\"marks\":\"Same=good|Changed=bad\"}"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ObjectIsNow","text":"{*if #UserLanguage==\"es\"}El objeto esta ahora{*else}Object is now{*endif}","type":"buttonlist","list":[{"text":"Back home","value":"Back home"},{"text":"Still out","value":"Still out"}],"settings":{"renderfunction":"@atPassFail","extra":"{\"marks\":\"Back home=good|Still out=fair\"}"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"LocationRecordUpdated","text":"{*if #UserLanguage==\"es\"}Registro de ubicacion actualizado{*else}Location record updated{*endif}","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail","extra":"{\"marks\":\"Yes=good|No=bad\"}"}},{"cmd":"dataGroupEnd"},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ObjectsMoved","text":"{*if #UserLanguage==\"es\"}Objetos trasladados{*else}Objects moved{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ObjectsStillOut","text":"{*if #UserLanguage==\"es\"}Objetos aun fuera{*else}Objects still out{*endif}","type":"integer","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"cmd":"sectionEnd"},{"layout":{"S":{"span":-1}},"cmd":"button","name":"UPDATERESULTS","variant":"plain","text":"{*if #UserLanguage==\"es\"}Actualizar resultados{*else}Update results{*endif}","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"refresh\"}"}},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"{*if #UserLanguage==\"es\"}Ruta y manejo{*else}Route and Handling{*endif}","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"route\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"{*if #UserLanguage==\"es\"}Listo antes del traslado{*else}Ready before the move{*endif}"},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"RouteClearOfDoorsAndCables","text":"{*if #UserLanguage==\"es\"}Ruta libre de puertas y cables{*else}Route clear of doors and cables{*endif}","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail","extra":"{\"marks\":\"Yes=good|No=none\"}"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CartPadded","text":"{*if #UserLanguage==\"es\"}Carrito acolchado{*else}Cart padded{*endif}","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail","extra":"{\"marks\":\"Yes=good|No=none\"}"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"GlovesChosenForTheMaterial","text":"{*if #UserLanguage==\"es\"}Guantes segun el material{*else}Gloves chosen for the material{*endif}","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail","extra":"{\"marks\":\"Yes=good|No=none\"}"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"NewLocationReady","text":"{*if #UserLanguage==\"es\"}Nueva ubicacion lista{*else}New location ready{*endif}","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail","extra":"{\"marks\":\"Yes=good|No=none\"}"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"SecondPersonPresent","text":"{*if #UserLanguage==\"es\"}Segunda persona presente{*else}Second person present{*endif}","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail","extra":"{\"marks\":\"Yes=good|No=none\"}"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ObjectsOnTheCart","text":"{*if #UserLanguage==\"es\"}Objetos en el carrito{*else}Objects on the cart{*endif}","type":"photo"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MoveNotes","text":"{*if #UserLanguage==\"es\"}Notas del traslado{*else}Move notes{*endif}","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"IncidentVideo","text":"{*if #UserLanguage==\"es\"}Video del incidente{*else}Incident Video{*endif}","type":"video","variant":"mediumtitle"},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ConfirmedBy","text":"{*if #UserLanguage==\"es\"}Confirmado por{*else}Confirmed By{*endif}","type":"signature","_ml":{"k":"seal","t":1,"at":"ConfirmedByAt"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"SignedBy","text":"{*if #UserLanguage==\"es\"}Firmado por{*else}Signed by{*endif}","type":"text","settings":{"renderfunction":"@atInitials"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"changeStatus","variant":"plain","text":"{*if #UserLanguage==\"es\"}Enviar{*else}Submit{*endif}","target":"submitted","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"send\"}"}},{"cmd":"sectionEnd"},{"layout":{"S":{"span":-1}},"cmd":"html","text":"{*if #UserLanguage==\"es\"}Tamano del texto{*else}Text size{*endif}","_ds":{"k":"size","at":"end"}}]},"tpl":"//js:svd0jk81fy4","cfg":{"id":"move-object-location-and-test","name":"Object Location and Movement Log","short":"Test Object","version":3,"color":"#1F5FA8","textcolor":"#FFFFFF","lang":"en","title":"","logo":"","askUser":true,"anon":false,"home":true,"bar":"inside","act":{"m":"#1F5FA8","i":"#FFFFFF","l":"#1F5FA8"},"backend":{"kind":"device"},"builder":"010227.0003","stage":"test","timers":{"f":{},"auto":{"form":1,"gap":300,"show":1,"k":{"tm":"FormTime_tm","w":"FormTimeWorked","t":"FormTimeTotal","s":"FormTimeStart","g":"StageTimes"}}},"radio":{"list":[]},"prog":{"k":"check","n":"all","total":"top","bar":{"t":"own","text":"{*if #UserLanguage==\"es\"}Registrar finalizacion{*else}Log Completion{*endif}"},"tap":1,"warn":1,"flow":1,"skip":{"UserLanguage":1},"bad":{"ConditionAfterTheMove":["Changed"],"LocationRecordUpdated":["No"]}},"cards":{"d":["DueBack"],"srt":["DueBack"],"pic":"ObjectsOnTheCart","flt":["*day"],"find":1,"so":1,"age":1,"prog":1},"face":"clock","vid":{"f":{"IncidentVideo":{"max":30,"q":720,"cam":"back","snd":1,"mark":1,"trim":1}},"to":"","cap":50},"ml":1,"fold":{"m":"auto","n":6,"one":1},"lt":{"Movedobjects":{"c":[{"f":"ObjectNumber"},{"f":"ObjectName"},{"f":"FromLocation"},{"f":"ToLocation"},{"f":"ConditionAfterTheMove"},{"f":"ObjectIsNow"},{"f":"LocationRecordUpdated"}],"pick":"ConditionAfterTheMove"}},"pn":{"ObjectsOnTheCart":{"i":["#E5202B","#FFD60A","#12A150","#1F6FEB","#FFFFFF","#111111"]}},"sh":{"f":{"MovedBy":["who"],"ApprovedBy":["who"],"DueBack":["day",{"due":1}],"ObjectNumber":["code"],"SignedBy":["who"]}},"dsp":{},"skin":{"m":"light","x":{"big":0,"tap":0,"calm":0,"flat":0},"css":"html.ks{--kbg:#EFF4F9;--kb2:#EFF4F9;--ksf:#FCFDFE;--ks2:#F2F6FA;--ks3:#DDE1E5;--kln:#D5D8DA;--kfl:#878C92;--kink:#18212A;--kmut:#666C72;--kp:#1F5FA8;--kpi:#FFFFFF;--kse:#8FD0F2;--ksei:#111111;--kpt:#1F5FA8;--kst:#1371A2;--khb:#1F5FA8;--khi:#FFFFFF;--kgd:#8FD0F2;--ksp:#8FD0F2;--kpl:#628FC2;--kpk:#133965;--kpg:#143E6D;--knb:#164376;--kok:#157A3C;--kbad:#C8201F;--kwarn:#9E5E00;--ksd:#18212A;--ta-m:#1F5FA8!important;--ta-mi:#FFFFFF!important;--ta-ml:#1F5FA8!important;--kfd:'Segoe UI',Tahoma,Arial,sans-serif;--kfb:'Segoe UI',Tahoma,Arial,sans-serif;--kr:8px;background:#EFF4F9 none!important;color:#18212A;color-scheme:light}html.ks.kd{--kbg:#0C131A;--kb2:#0C131A;--ksf:#16212C;--ks2:#1F2D3A;--ks3:#28394A;--kln:#4A545E;--kfl:#727A83;--kink:#F0F5FB;--kmut:#A6ADB5;--kp:#2164B1;--kpi:#FFFFFF;--kse:#8FD0F2;--ksei:#111111;--kpt:#5797E0;--kst:#8FD0F2;--khb:#2164B1;--khi:#FFFFFF;--kgd:#8FD0F2;--ksp:#8FD0F2;--kpl:#6493C8;--kpk:#143C6A;--kpg:#154173;--knb:#17467C;--kok:#1EAE56;--kbad:#E96F6F;--kwarn:#DB8200;--ksd:#000000;--ta-m:#2164B1!important;--ta-mi:#FFFFFF!important;--ta-ml:#5797E0!important;background:#0C131A none!important;color:#F0F5FB;color-scheme:dark}html.ks body,html.ks.ks .tabapp{background:transparent;color:var(--kink)}html.ks .ta-slim::before{background:var(--kbg)}html.ks.ta-wmon{background-image:none!important}html.ks.ta-wmon .ta-zsvg{background:var(--ksf)}html.ks :is(.ta-body,.ph-body,.ta-box,.ta-bar,.ph-bar){font-family:var(--kfb)}html.ks :is(.ta-bar .t,.ph-bar .t,.ta-name,.ta-box h3,.hd:not(.h-instructions):not(.h-plain):not(.h-warning)){font-family:var(--kfd)}html.ks{font-synthesis:none}html.ks :is(.inp,.ta-in,.ta-di,.stepb,.tilebtn,.submit,.ta-rec,.ta-big,.dgbox,.sec,.ta-acts button,.ta-btns button,.blst .b){border-radius:8px}html.ks .ta-box{border-radius:12px}html.ks .hd:is(.h-group,.h-section,.h-sectionnospacer){border-top:0;border-bottom:0;color:var(--kpt);border-bottom:3px solid var(--kst);padding:0 0 5px}html.ks .blst .b.on{background:var(--kp);color:var(--kpi);border-color:var(--kpt)}html.ks .submit{background:var(--kp);color:var(--kpi)}html.ks .ta-link{color:var(--kpt)}html.ks .lab .rq{color:var(--kbad)}html.ks .ta-net{background:var(--knb);color:var(--kpi)}html.ks :is(button,a,.inp,.bl,.tilebtn,[tabindex]):focus-visible{outline:3px solid var(--kst);outline-offset:2px}html.ks .cell.ro .inp{background:var(--ks2);color:var(--kmut)}html.ks .inp.ph{color:var(--kmut)}","hc":[1],"hd":"background:linear-gradient(180deg,rgba(40,90,150,0.92),rgba(14,45,90,0.95));color:#FFFFFF;border:1px solid rgba(255,255,255,0.5);border-radius:8px;padding:16px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.35),0 8px 18px rgba(14,45,90,0.35);font-family:'Segoe UI',Tahoma,Arial,sans-serif;","hi":"#FFFFFF","ha":"#8FD0F2","ht":"font-family:'Segoe UI',Tahoma,Arial,sans-serif;","hz":0,"P":{"l":{"d":false,"r":4.5,"bg":"#EFF4F9","sf":"#FCFDFE","s2":"#F2F6FA","s3":"#DDE1E5","ink":"#18212A","b2":"#EFF4F9","mut":"#666C72","ln":"#D5D8DA","fl":"#878C92","p":"#1F5FA8","pi":"#FFFFFF","s":"#8FD0F2","si":"#111111","pt":"#1F5FA8","st":"#1371A2","hb":"#1F5FA8","hi":"#FFFFFF","ok":"#157A3C","bad":"#C8201F","warn":"#9E5E00","pl":"#628FC2","pk":"#133965","pg":"#143E6D","gd":"#8FD0F2","sp":"#8FD0F2","nb":"#164376","sd":"#18212A","bar":"#1F5FA8","k":"glass2009l#1F5FA8#8FD0F2","v":{"--kbg":"#EFF4F9","--kb2":"#EFF4F9","--ksf":"#FCFDFE","--ks2":"#F2F6FA","--ks3":"#DDE1E5","--kln":"#D5D8DA","--kfl":"#878C92","--kink":"#18212A","--kmut":"#666C72","--kp":"#1F5FA8","--kpi":"#FFFFFF","--kse":"#8FD0F2","--ksei":"#111111","--kpt":"#1F5FA8","--kst":"#1371A2","--khb":"#1F5FA8","--khi":"#FFFFFF","--kgd":"#8FD0F2","--ksp":"#8FD0F2","--kpl":"#628FC2","--kpk":"#133965","--kpg":"#143E6D","--knb":"#164376","--kok":"#157A3C","--kbad":"#C8201F","--kwarn":"#9E5E00","--ksd":"#18212A"}},"d":{"d":true,"r":4.5,"bg":"#0C131A","sf":"#16212C","s2":"#1F2D3A","s3":"#28394A","ink":"#F0F5FB","b2":"#0C131A","mut":"#A6ADB5","ln":"#4A545E","fl":"#727A83","p":"#2164B1","pi":"#FFFFFF","s":"#8FD0F2","si":"#111111","pt":"#5797E0","st":"#8FD0F2","hb":"#2164B1","hi":"#FFFFFF","ok":"#1EAE56","bad":"#E96F6F","warn":"#DB8200","pl":"#6493C8","pk":"#143C6A","pg":"#154173","gd":"#8FD0F2","sp":"#8FD0F2","nb":"#17467C","sd":"#000000","bar":"#2164B1","k":"glass2009d#1F5FA8#8FD0F2","v":{"--kbg":"#0C131A","--kb2":"#0C131A","--ksf":"#16212C","--ks2":"#1F2D3A","--ks3":"#28394A","--kln":"#4A545E","--kfl":"#727A83","--kink":"#F0F5FB","--kmut":"#A6ADB5","--kp":"#2164B1","--kpi":"#FFFFFF","--kse":"#8FD0F2","--ksei":"#111111","--kpt":"#5797E0","--kst":"#8FD0F2","--khb":"#2164B1","--khi":"#FFFFFF","--kgd":"#8FD0F2","--ksp":"#8FD0F2","--kpl":"#6493C8","--kpk":"#143C6A","--kpg":"#154173","--knb":"#17467C","--kok":"#1EAE56","--kbad":"#E96F6F","--kwarn":"#DB8200","--ksd":"#000000"}}}}}};
TABSKIN.set(APP.cfg.skin);
TABRT.boot(APP, document.getElementById("app"));
