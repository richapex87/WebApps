/* Drive-Thru Speed and Order Accuracy Check, version 1, made with the Eighteen67 App Studio 010127.1506. The app, its scripts and the web app settings. */
(function (id, names, make) { [TPL, TPLA].forEach(function (e) { e.ready(id, names, make); }); })("soa6p7e1cdq", ["@tabLooks","@tabMath","@tabChart1","@zzThemeCodeMarker","@thmTheme","@tr","@thmSemPick","@thmColor","@thmHex","@thmFixColor","@thmStyle","@thmRadius","@thmTint","@thmLum","@thmBgOf","@thmInk","@thmBtnS","@thmBtn","@thmExtra","@thmEmpty","@thmSem","@thmSemIcon","@thmMark","@thmLayout","@thmFont","@thmMonth","@thmDate","@thmTime","@thmNum","@thmReq","@thmNote","@thmPlain","@thmIcon","@thmIcBuiltin","@atPageTile","@atActionButton","@atSegmented","@atPassFail","@atNumber","@atPercent","@atChip","@atNote","@atNotePlain","@atNotePrint","@atInitials","@atDateTime","*changed_Cars,SpeakerSeconds","*changed_Cars,WindowSeconds","*changed_GoalSecondsPerCar","*changed_Cars,OrderRight","*button_UPDATERESULTS"], function ($R) {"use strict";
var form=$R.form,shared=$R.shared,record=$R.record,user=$R.user,app=$R.app,str=$R.str,num=$R.num,add=$R.add,at=$R.at,must=$R.must,row=$R.row,cannotRun=$R.cannotRun,isDefined=$R.isDefined,on=$R.on,console=$R.console,split=$R.split,replace=$R.replace,arrayIndexOf=$R.arrayIndexOf,arrayJoin=$R.arrayJoin,indexOf=$R.indexOf,substr=$R.substr,pick=$R.pick,formatNumber=$R.formatNumber,isNumber=$R.isNumber,round=$R.round,random=$R.random,formatDate=$R.formatDate,friendlyDate=$R.friendlyDate,dateMs=$R.dateMs,dateDifference=$R.dateDifference,distance=$R.distance,formatText=$R.formatText,encodeURIComponent=$R.encodeURIComponent,showMessage=$R.showMessage,showConfirm=$R.showConfirm,showChoice=$R.showChoice,wait=$R.wait,httpRequest=$R.httpRequest,httpGet=$R.httpGet,serverRequest=$R.serverRequest,startGps=$R.startGps,stopGps=$R.stopGps,getPosition=$R.getPosition,getAddress=$R.getAddress,imageData=$R.imageData,sendEmail=$R.sendEmail,printForm=$R.printForm,openLink=$R.openLink,goTo=$R.goTo,$swap=$R.$swap,$K=$R.$K,$t=$R.$t,$arg=$R.$arg,$mf=$R.$mf,$mv=$R.$mv,$st=$R.$st,$e=$R.$e,$ea=$R.$ea,Math=$R.Math,JSON=$R.JSON,Object=$R.Object,parseInt=$R.parseInt,parseFloat=$R.parseFloat,isNaN=$R.isNaN,isFinite=$R.isFinite,decodeURIComponent=$R.decodeURIComponent,encodeURI=$R.encodeURI,decodeURI=$R.decodeURI,Date=$R.Date,Number=$R.Number,String=$R.String,Boolean=$R.Boolean,Array=$R.Array,Map=$R.Map,Set=$R.Set,RegExp=$R.RegExp,Error=$R.Error,Promise=$R.Promise,Intl=$R.Intl;
return (function(){
function tabLooks() {$t();
  // Styled block looks, so the Eighteen67 App Studio can change a block later (comments only; nothing runs)
  // tbkwzeifb {"id":"glass","o":{"title":"Drive-Thru Speed and Order Accuracy Check","sub":"Drive-thru timing and order accuracy check of cars with order point and window seconds, missing items, average time and percent right.","word":"Coffee shops and quick service","icon":"cart","font":"clean","size":"l","align":"left","corner":"rounded","shadow":true,"ipos":"left","iscale":"100","icol":"auto"},"v":{"angle":"135"}}
  return "";
;return "";}
function tabMath() {$t();
  let mR, mT, mX, mZ, mY;
  // Works out the results of this app, in order. Rows are read as #Group[row].Field (made by the Eighteen67 App Studio)
  if (Array.isArray(form.Cars)) {
    for (let mI = 0, mIEnd = form.Cars.length; mI < mIEnd; mI++) {$t();
      // Total seconds
      mR = "";
      let mV1 = form.Cars[$K(mI)].SpeakerSeconds;
      let mV2 = form.Cars[$K(mI)].WindowSeconds;
      if (isNumber(mV1) && isNumber(mV2)) {
        mR = round((((mV1 * 1) + (mV2 * 1))) * 1) / 1;
      }
      row("Cars", mI).TotalSeconds = mR;
    }
  }
  // Cars checked
  let mN = 0;
  let mS = 0;
  let mLo = "";
  let mHi = "";
  let mPv = "";
  let mOk = 1;
  let mU = 0;
  let mD = 0;
  if (Array.isArray(form.Cars)) {
    for (let mI = 0, mIEnd = form.Cars.length; mI < mIEnd; mI++) {$t();
      mT = 1;
      mX = form.Cars[$K(mI)].TotalSeconds;
      if (mT == 1 && str(mX) != "" && str(mX) != "undefined") {
        mN = mN + 1;
      }
    }
  }
  mR = "";
  if (mN > 0) {
    mR = mN;
  }
  form.CarsChecked = mR;
  // Average seconds per car
  mN = 0;
  mS = 0;
  mLo = "";
  mHi = "";
  mPv = "";
  mOk = 1;
  mU = 0;
  mD = 0;
  if (Array.isArray(form.Cars)) {
    for (let mI = 0, mIEnd = form.Cars.length; mI < mIEnd; mI++) {$t();
      mT = 1;
      mX = form.Cars[$K(mI)].TotalSeconds;
      if (mT == 1 && isNumber(mX)) {
        mZ = mX * 1;
        mN = mN + 1;
        mS = mS + mZ;
      }
    }
  }
  mR = "";
  if (mN > 0) {
    mR = round((mS / mN) * 1) / 1;
  }
  form.AverageSecondsPerCar = mR;
  // Longest car seconds
  mN = 0;
  mS = 0;
  mLo = "";
  mHi = "";
  mPv = "";
  mOk = 1;
  mU = 0;
  mD = 0;
  if (Array.isArray(form.Cars)) {
    for (let mI = 0, mIEnd = form.Cars.length; mI < mIEnd; mI++) {$t();
      mT = 1;
      mX = form.Cars[$K(mI)].TotalSeconds;
      if (mT == 1 && isNumber(mX)) {
        mZ = mX * 1;
        mN = mN + 1;
        mS = mS + mZ;
        if (mN == 1 || mZ < mLo) {
          mLo = mZ;
        }
        if (mN == 1 || mZ > mHi) {
          mHi = mZ;
        }
      }
    }
  }
  mR = "";
  if (mN > 0) {
    mR = round((mHi) * 1) / 1;
  }
  form.LongestCarSeconds = mR;
  // Cars over goal
  mN = 0;
  mS = 0;
  mLo = "";
  mHi = "";
  mPv = "";
  mOk = 1;
  mU = 0;
  mD = 0;
  let mV3 = form.GoalSecondsPerCar;
  if (isNumber(mV3)) {
    mV3 = mV3 * 1;
  } else {
    mOk = 0;
  }
  if (Array.isArray(form.Cars)) {
    for (let mI = 0, mIEnd = form.Cars.length; mI < mIEnd; mI++) {$t();
      mT = 1;
      mX = form.Cars[$K(mI)].TotalSeconds;
      if (mT == 1 && isNumber(mX)) {
        let mH = 0;
        if (isNumber(mV3)) {
          if ((mX * 1) > (mV3 * 1)) {
            mH = 1;
          }
        }
        mN = mN + mH;
        mS = mS + 1;
      }
    }
  }
  mR = "";
  if (mOk == 1 && mS > 0) {
    mR = mN;
  }
  form.CarsOverGoal = mR;
  // Percent over goal
  mR = "";
  let mV4 = form.CarsOverGoal;
  let mV5 = form.CarsChecked;
  if (isNumber(mV4) && isNumber(mV5)) {
    if ((mV5 * 1) != 0) {
      mR = round(((((mV4 * 1) * 100) / (mV5 * 1))) * 10) / 10;
    }
  }
  form.PercentOverGoal = mR;
  // ~ok
  mN = 0;
  mS = 0;
  mLo = "";
  mHi = "";
  mPv = "";
  mOk = 1;
  mU = 0;
  mD = 0;
  if (Array.isArray(form.Cars)) {
    for (let mI = 0, mIEnd = form.Cars.length; mI < mIEnd; mI++) {$t();
      mT = 1;
      mY = str(form.Cars[$K(mI)].OrderRight);
      if (mY != "Yes") {
        mT = 0;
      }
      mX = form.Cars[$K(mI)].OrderRight;
      if (mT == 1 && str(mX) != "" && str(mX) != "undefined") {
        mN = mN + 1;
      }
    }
  }
  mR = "";
  if (mOk == 1 && Array.isArray(form.Cars)) {
    mR = mN;
  }
  let mW_ok = mR;
  // ~no
  mN = 0;
  mS = 0;
  mLo = "";
  mHi = "";
  mPv = "";
  mOk = 1;
  mU = 0;
  mD = 0;
  if (Array.isArray(form.Cars)) {
    for (let mI = 0, mIEnd = form.Cars.length; mI < mIEnd; mI++) {$t();
      mT = 1;
      mY = str(form.Cars[$K(mI)].OrderRight);
      if (mY != "No") {
        mT = 0;
      }
      mX = form.Cars[$K(mI)].OrderRight;
      if (mT == 1 && str(mX) != "" && str(mX) != "undefined") {
        mN = mN + 1;
      }
    }
  }
  mR = "";
  if (mOk == 1 && Array.isArray(form.Cars)) {
    mR = mN;
  }
  let mW_no = mR;
  // Orders right percent
  mR = "";
  let mV6 = mW_ok;
  let mV7 = mW_no;
  if (isNumber(mV6) && isNumber(mV7)) {
    if (((mV6 * 1) + (mV7 * 1)) != 0) {
      mR = round(((((mV6 * 1) * 100) / ((mV6 * 1) + (mV7 * 1)))) * 10) / 10;
    }
  }
  form.OrdersRightPercent = mR;
  return "";
;return "";}
function tabChart1() {$t();
  let cV, cY;
  // Seconds per car (made by the Eighteen67 App Studio)
  let cS = "<svg viewBox='0 0 640 300' width='100%' style='display:block;max-width:760px;background-color:rgb(255,255,255);border:1px solid rgb(208,215,222);border-radius:8px'><text x='20' y='26' font-family='Arial' font-size='16' font-weight='bold' fill='rgb(31,41,55)'>Seconds per car</text>";
  let cN = 0;
  let cLo = "";
  let cHi = "";
  if (Array.isArray(form.Cars)) {
    for (let cI = 0, cIEnd = form.Cars.length; cI < cIEnd; cI++) {$t();
      cV = form.Cars[$K(cI)].TotalSeconds;
      if (isNumber(cV)) {
        cV = cV * 1;
        cN = cN + 1;
        if (cN == 1 || cV < cLo) {
          cLo = cV;
        }
        if (cN == 1 || cV > cHi) {
          cHi = cV;
        }
      }
    }
  }
  if (cN < 2) {
    return cS + "<text x='320' y='160' font-family='Arial' font-size='15' text-anchor='middle' fill='rgb(107,114,128)'>The chart shows after two rows are filled in</text></svg>";
  }
  let cL_ucl = form.GoalSecondsPerCar;
  if (isNumber(cL_ucl)) {
    cV = cL_ucl * 1;
    if (cV < cLo) {
      cLo = cV;
    }
    if (cV > cHi) {
      cHi = cV;
    }
  }
  let cL_cl = form.AverageSecondsPerCar;
  if (isNumber(cL_cl)) {
    cV = cL_cl * 1;
    if (cV < cLo) {
      cLo = cV;
    }
    if (cV > cHi) {
      cHi = cV;
    }
  }
  let cR = cHi - cLo;
  if (cR <= 0) {
    cR = 1;
  }
  cLo = cLo - cR * 0.08;
  cR = cR * 1.16;
  if (isNumber(cL_ucl)) {
    cY = round(255 - ((cL_ucl * 1) - cLo) / cR * 205);
    cS = cS + "<line x1='30' y1='" + cY + "' x2='540' y2='" + cY + "' stroke='rgb(194,65,12)' stroke-width='1.5' stroke-dasharray='6 4'/><text x='546' y='" + (cY + 4) + "' font-family='Arial' font-size='11' fill='rgb(194,65,12)'>Upper limit " + str((round(cL_ucl * 1000) / 1000)) + "</text>";
  }
  if (isNumber(cL_cl)) {
    cY = round(255 - ((cL_cl * 1) - cLo) / cR * 205);
    cS = cS + "<line x1='30' y1='" + cY + "' x2='540' y2='" + cY + "' stroke='rgb(21,128,61)' stroke-width='1.5'/><text x='546' y='" + (cY + 4) + "' font-family='Arial' font-size='11' fill='rgb(21,128,61)'>Center " + str((round(cL_cl * 1000) / 1000)) + "</text>";
  }
  let cP = "";
  let cD = "";
  let cU = "";
  let cB = "";
  let cK = 0;
  for (let cI = 0, cIEnd = form.Cars.length; cI < cIEnd; cI++) {$t();
    cV = form.Cars[$K(cI)].TotalSeconds;
    if (isNumber(cV)) {
      let cX = round(40 + cK * 490 / (cN - 1));
      cY = round(255 - ((cV * 1) - cLo) / cR * 205);
      let cBad = 0;
      let cM = cL_ucl;
      if (isNumber(cM)) {
        if ((cV * 1) > (cM * 1)) {
          cBad = 1;
        }
      }
      cP = cP + cX + "," + cY + " ";
      if (cBad == 1) {
        cD = cD + "<circle cx='" + cX + "' cy='" + cY + "' r='6' fill='rgb(185,28,28)'/>";
      } else {
        cD = cD + "<circle cx='" + cX + "' cy='" + cY + "' r='4' fill='rgb(37,99,235)'/>";
      }
      if (cN <= 15 || (cI + 1) % 5 == 0) {
        cD = cD + "<text x='" + cX + "' y='278' font-family='Arial' font-size='11' text-anchor='middle' fill='rgb(107,114,128)'>" + (cI + 1) + "</text>";
      }
      cK = cK + 1;
    }
  }
  if (cU != "") {
    cS = cS + "<polyline points='" + cU + "' fill='none' stroke='rgb(194,65,12)' stroke-width='1.5' stroke-dasharray='6 4'/>";
  }
  if (cB != "") {
    cS = cS + "<polyline points='" + cB + "' fill='none' stroke='rgb(194,65,12)' stroke-width='1.5' stroke-dasharray='6 4'/>";
  }
  return cS + "<polyline points='" + cP + "' fill='none' stroke='rgb(37,99,235)' stroke-width='2'/>" + cD + "<text x='40' y='294' font-family='Arial' font-size='11' fill='rgb(107,114,128)'>Row number. Red points are outside a limit.</text></svg>";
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
  // The layout is built into this file (classic); to switch layouts, pick another theme in the builder.
  let tV = "";
  if (tK == "layout") {
    tV = "classic";
  } else if (tK == "primary") {
    tV = "#BE123C";
  } else if (tK == "secondary") {
    tV = "#F28C28";
  } else if (tK == "style") {
    tV = "rounded";
  } else if (tK == "date") {
    tV = "US";
  } else if (tK == "time") {
    tV = "12";
  } else if (tK == "pass") {
    tV = "p";
  } else if (tK == "fail") {
    tV = "s";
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
  } else if (xK == "x") {
    xP = '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>';
  } else if (xK == "minus") {
    xP = '<line x1="5" y1="12" x2="19" y2="12"/>';
  } else if (xK == "warn") {
    xP = '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>';
  } else if (xK == "info") {
    xP = '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>';
  } else if (xK == "clock") {
    xP = '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>';
  } else if (xK == "calendar") {
    xP = '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>';
  } else if (xK == "calculator") {
    xP = '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>';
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
  } else if (xK == "carfront") {
    xP = '<path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/>';
  } else if (xK == "mappin") {
    xP = '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>';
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
  wrap = wrap + str(thmFont("x"));
  let bIn = "line-height:28px;font-size:14px;";
  if (ex?.icon != null) {
    bIn = "line-height:0;font-size:0;";
    badgeIn = '<div style="position:relative;top:50%;margin-top:-9px;height:18px;line-height:0;font-size:0;">' + str(badgeIn) + "</div>";
  }
  let html = '<div style="display:block;width:97%;max-width:97%;margin:0 auto;padding:6px 10px;box-sizing:border-box;overflow:hidden;' + wrap + '">';
  html = html + '<div style="float:left;width:30px;height:30px;box-sizing:border-box;text-align:center;margin:0 10px 0 0;font-weight:800;' + bIn + badge + '">' + str(badgeIn) + "</div>";
  html = html + '<div style="float:right;height:30px;line-height:30px;font-size:18px;opacity:0.9;margin:0 0 0 8px;color:' + str(arrowc) + ';">&#10140;</div>';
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
  let icon = '<span style="display:inline-block;vertical-align:middle;margin:-3px 10px 0 0;">' + str(thmIcon(ic, "currentColor", "22", "none")) + "</span>";
  let face = icon + '<span style="vertical-align:middle;">' + pre + str(lb) + post + "</span>";
  if (css == "") {
    html = thmBtnS(face, "on", c, base, thmStyle("x"));
  } else {
    html = '<div style="' + base + css + '">' + face + "</div>";
  }
  return { type: "html", html: html };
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
return {"@tabLooks":[tabLooks,tabLooks],
"@tabMath":[tabMath,tabMath],
"@tabChart1":[tabChart1,tabChart1],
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
"@thmNote":[thmNote,thmNote],
"@thmPlain":[thmPlain,thmPlain],
"@thmIcon":[thmIcon,thmIcon],
"@thmIcBuiltin":[thmIcBuiltin,thmIcBuiltin],
"@atPageTile":[atPageTile,atPageTile],
"@atActionButton":[atActionButton,atActionButton],
"@atSegmented":[atSegmented,atSegmented],
"@atPassFail":[atPassFail,atPassFail],
"@atNumber":[atNumber,atNumber],
"@atPercent":[atPercent,atPercent],
"@atChip":[atChip,atChip],
"@atNote":[atNote,atNote],
"@atNotePlain":[atNotePlain,atNotePlain],
"@atNotePrint":[atNotePrint,atNotePrint],
"@atInitials":[atInitials,atInitials],
"@atDateTime":[atDateTime,atDateTime],
"*changed_Cars,SpeakerSeconds":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";}],
"*changed_Cars,WindowSeconds":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";}],
"*changed_GoalSecondsPerCar":[function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";},
async function () {$t();
  // Keeps the results up to date (made by the Eighteen67 App Studio)
  let mGo = tabMath();
;return "";}],
"*changed_Cars,OrderRight":[function () {$t();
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
var APP = {"form":{"formid":"DTS_DRIVE_THRU_SPEED_AND","formname":"Drive-Thru Speed and Order Accuracy Check","formversion":"1.0","color":"#BE123C","textcolor":"#FFFFFF","icon":"","initialization":"","previewdata":"","headingtemplate":"","listingtemplate":"","printingtemplate":"","metadata":"","settings":"{\"usecustomcode\":\"Y\",\"generation\":2}","initialstatusID":"","statusrolegroupID":"","cmds":[{},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"App header","text":"\u003cdiv class=\"tbk tbkwzeifb\" style=\"padding:10px;border-radius:11px;background:linear-gradient(135deg, #BE123C, #F28C28)\">\u003cdiv style=\"text-align:left;border-radius:8px;padding:18px 22px;box-shadow:0 2px 8px rgba(0,0,0,0.18);background-color:rgba(255,255,255,0.78);border:1px solid rgba(255,255,255,0.9);\">\u003cdiv style=\"display:flex;align-items:center;justify-content:flex-start\">\u003cspan style=\"display:block;flex:0 0 auto;width:30px;min-width:30px;line-height:0;margin-right:17px\">\u003csvg style=\"display:block\" width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"rgb(190,18,60)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\u003ccircle cx=\"9\" cy=\"21\" r=\"1\"/>\u003ccircle cx=\"20\" cy=\"21\" r=\"1\"/>\u003cpath d=\"M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6\"/>\u003c/svg>\u003c/span>\u003cdiv style=\"flex:0 1 auto;min-width:0\">\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:23px;font-weight:800;letter-spacing:0.5px;line-height:1.2;overflow-wrap:anywhere;color:#980E30\">Drive-Thru Speed and Order Accuracy Check\u003c/div>\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.4;margin-top:3px;overflow-wrap:anywhere;color:#333333\">Drive-thru timing and order accuracy check of cars with order point and window seconds, missing items, average time and percent right.\u003c/div>\u003c/div>\u003c/div>\u003c/div>\u003c/div>"},{"cmd":"pageStart","text":"Cars Timed","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"carfront\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CheckStarted","text":"Check started","type":"datetime","settings":{"renderfunction":"@atDateTime"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CheckedBy","text":"Checked by","type":"text","settings":{"renderfunction":"@atInitials"},"required":"Y","help":"Who filled it in"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MealPeriod","text":"Meal period","type":"list","list":[{"text":"Breakfast","value":"Breakfast"},{"text":"Lunch","value":"Lunch"},{"text":"Snack","value":"Snack"},{"text":"Dinner","value":"Dinner"},{"text":"Late night","value":"Late night"}],"required":"Y","_dd":{"k":"p","m":{"Breakfast":"pv-bacon","Lunch":"pv-s-meal","Snack":"pv-s-chips","Dinner":"pv-s-tray","Late night":"pv-s-skycam"}}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"GoalSecondsPerCar","text":"Goal seconds per car","type":"number","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CarsInLineAtStart","text":"Cars in line at start","type":"integer","settings":{"renderfunction":"@atNumber"}},{"cmd":"sectionEnd"},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"Cars"},{"cmd":"dataGroupStart","arrayname":"Cars","text":"Cars","newmsg":"Add car","deletemsg":"Delete car"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"SpeakerSeconds","text":"Speaker seconds","type":"number","settings":{"renderfunction":"@atNumber"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"WindowSeconds","text":"Window seconds","type":"number","settings":{"renderfunction":"@atNumber"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TotalSeconds","text":"Total seconds","type":"number","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OrderRight","text":"Order right","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"WhatWasWrong","text":"What was wrong","type":"list","list":[{"text":"Drink missing","value":"Drink missing"},{"text":"Side missing","value":"Side missing"},{"text":"Sauce missing","value":"Sauce missing"},{"text":"Wrong item","value":"Wrong item"},{"text":"Wrong size","value":"Wrong size"},{"text":"Special request missed","value":"Special request missed"},{"text":"Straw or napkins missing","value":"Straw or napkins missing"}],"settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OrderReadBack","text":"Order read back","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"cmd":"dataGroupEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Lane Averages","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"calculator\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CarsChecked","text":"Cars checked","type":"integer","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"AverageSecondsPerCar","text":"Average seconds per car","type":"number","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"LongestCarSeconds","text":"Longest car seconds","type":"number","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"Chart","text":"{@tabChart1(1)}"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CarsOverGoal","text":"Cars over goal","type":"integer","settings":{"renderfunction":"@atNumber"},"readonly":"Y"},{"layout":{"S":{"span":-1}},"cmd":"button","name":"UPDATERESULTS","variant":"plain","text":"Update results","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"refresh\"}"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PercentOverGoal","text":"Percent over goal","type":"number","settings":{"renderfunction":"@atPercent","extra":"{\"whole\":1}"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OrdersRightPercent","text":"Orders right percent","type":"number","settings":{"renderfunction":"@atPercent","extra":"{\"whole\":1}"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"BiggestSlowdown","text":"Biggest slowdown","type":"list","list":[{"text":"Short staffed","value":"Short staffed"},{"text":"Waiting on fryer","value":"Waiting on fryer"},{"text":"Waiting on grill","value":"Waiting on grill"},{"text":"Payment or reader trouble","value":"Payment or reader trouble"},{"text":"Large order at window","value":"Large order at window"},{"text":"Speaker hard to hear","value":"Speaker hard to hear"},{"text":"Drinks backed up","value":"Drinks backed up"}],"settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CarsPulledForwardToWait","text":"Cars pulled forward to wait","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atSegmented"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CoachingGivenOnTheSpot","text":"Coaching given on the spot","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"changeStatus","variant":"plain","text":"Submit","target":"submitted","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"send\"}"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"}]},"tpl":"//js:soa6p7e1cdq","cfg":{"id":"dts-drive-thru-speed-and-test","name":"Drive-Thru Speed and Order Accuracy Check","short":"Test Drive-T","version":1,"color":"#BE123C","textcolor":"#FFFFFF","lang":"en","title":"","logo":"","askUser":true,"anon":false,"home":true,"bar":"inside","act":{"m":"#BE123C","i":"#FFFFFF","l":"#BE123C"},"backend":{"kind":"device"},"builder":"010127.1506","stage":"test","cards":{"t":["MealPeriod"],"d":["CheckedBy"],"flt":["CheckedBy","*day"],"find":1,"so":1,"age":1,"prog":1},"dd":{"pv-bacon":"data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22scale(.75)%22%20stroke%3D%22none%22%3E%3Cg%20fill%3D%22none%22%3E%3Cpath%20fill%3D%22%23ca0b4a%22%20d%3D%22M15.53%204.14a2%202%200%200%200-.26-.311l1.53-1.53c.48-.48%201.29-.38%201.63.21c.47.80.576%201.54.655%202.10l.005.03l.002.01c.079.6.11.849.51%201.25c.41.4.66.44%201.27.52l.018.00c.78.11%201.96.277%203.15%201.46c1.19%201.19%201.35%202.37%201.46%203.16l.001.01l.002.01c.079.6.11.849.51%201.25c.41.4.66.44%201.27.52c.56.07%201.32.18%202.14.66c.58.35.69%201.15.21%201.63l-1.53%201.53a1.7%201.7%200%200%200-.458-.338l-2.11%202.15q.193.16.38.355l-.93.93c-.7.7-1.69%201.03-2.67.9h-.02l-.017-.003c-.78-.11-1.96-.276-3.15-1.46c-1.19-1.19-1.35-2.37-1.46-3.16l-.002-.01l-.002-.014c-.078-.6-.11-.85-.518-1.25c-.41-.4-.66-.44-1.27-.52l-.017-.003c-.78-.11-1.96-.276-3.15-1.46c-1.19-1.19-1.35-2.37-1.46-3.15l-.003-.017v-.02c-.13-.98.19-1.96.89-2.66l.94-.94q.188.18.342.37zm-9.19%209.35a1.7%201.7%200%200%200-.31-.394l1.53-1.53c.48-.48%201.28-.37%201.63.21c.47.80.576%201.54.655%202.10l.005.03l.003.02c.078.59.112.85.517%201.25c.41.4.66.44%201.27.52l.018.00c.78.11%201.96.277%203.15%201.46c1.19%201.19%201.35%202.37%201.46%203.16l.001.01l.002.01c.079.6.11.849.51%201.25c.41.4.66.44%201.27.52c.56.07%201.32.18%202.14.66c.58.35.69%201.15.21%201.63l-1.53%201.53a2%202%200%200%200-.373-.293l-2.13%202.17q.16.13.323.3l-.93.93c-.7.7-1.69%201.03-2.67.9h-.02l-.017-.003c-.78-.11-1.96-.276-3.15-1.46c-1.19-1.19-1.35-2.37-1.46-3.16l-.002-.01l-.001-.015c-.08-.6-.112-.849-.519-1.25c-.41-.4-.66-.44-1.27-.52l-.017-.003c-.78-.11-1.96-.276-3.15-1.46c-1.19-1.19-1.35-2.37-1.46-3.15l-.003-.017v-.02c-.13-.98.19-1.96.89-2.66l.94-.94q.222.22.39.44z%22%2F%3E%3Cpath%20fill%3D%22%23ffdea7%22%20d%3D%22M18.15%2012.00c-.78-.11-1.96-.276-3.15-1.46c-1.19-1.19-1.35-2.37-1.46-3.16l-.002-.01l-.002-.014c-.078-.6-.11-.85-.518-1.25l2.35-2.35c1.19%201.19%201.35%202.37%201.46%203.16l.001.01l.002.01c.079.6.11.849.51%201.25c.41.4.66.44%201.27.52l.018.00c.78.11%201.96.277%203.15%201.46c1.19%201.19%201.35%202.37%201.46%203.16l.001.01l.002.01c.079.6.11.849.51%201.25c.41.4.66.44%201.27.52l.018.00c.78.11%201.96.277%203.15%201.46l-2.35%202.35c-.41-.4-.66-.44-1.27-.52l-.017-.003c-.78-.11-1.96-.276-3.15-1.46c-1.19-1.19-1.35-2.37-1.46-3.16l-.002-.01l-.002-.014c-.078-.6-.11-.85-.518-1.25c-.41-.4-.66-.44-1.27-.52zm-9.24%209.28c-.78-.11-1.96-.276-3.15-1.46c-1.19-1.19-1.35-2.37-1.46-3.15l-.003-.017l-.002-.014c-.078-.6-.11-.85-.518-1.25l2.35-2.35c1.19%201.19%201.35%202.37%201.46%203.16l.001.01l.002.01c.079.6.11.849.51%201.25c.41.4.66.44%201.27.52l.018.00c.78.11%201.96.277%203.15%201.46c1.19%201.19%201.35%202.37%201.46%203.16l.001.01l.002.01c.079.6.11.849.51%201.25c.41.4.66.44%201.27.52l.018.00c.78.11%201.96.277%203.15%201.46l-2.35%202.35c-.41-.4-.66-.44-1.27-.52l-.017-.003c-.78-.11-1.96-.276-3.15-1.46c-1.19-1.19-1.35-2.37-1.46-3.16l-.002-.01l-.002-.014c-.078-.6-.11-.85-.518-1.25c-.41-.4-.66-.44-1.27-.52z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E","pv-s-meal":"data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20width%3D%2224%22%20height%3D%2224%22%20rx%3D%224.5%22%20fill%3D%22%23CFE0EC%22%20stroke%3D%22none%22%2F%3E%3Cg%20transform%3D%22translate(1.7%201.7)%20scale(.86)%22%3E%3Cg%20transform%3D%22translate(-1.42%202.54)%20scale(0.0430)%22%20fill%3D%22%23000%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2CHelvetica%2Csans-serif%22%20font-weight%3D%22700%22%3E%3Cellipse%20cx%3D%22320%22%20cy%3D%22220%22%20rx%3D%22230%22%20ry%3D%22170%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Cellipse%20cx%3D%22320%22%20cy%3D%22220%22%20rx%3D%22176%22%20ry%3D%22126%22%20fill%3D%22%23F1F4F6%22%2F%3E%3Cpath%20d%3D%22M210%20210q0-60%2070-60t74%2054q-10%2046-74%2046t-70-40z%22%20fill%3D%22%239A5B34%22%2F%3E%3Cpath%20d%3D%22M240%20180l30%2040M270%20168l34%2044M302%20166l26%2036%22%20fill%3D%22none%22%20stroke-width%3D%226%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke%3D%22%237A4325%22%2F%3E%3Cg%20transform%3D%22translate(0%200)%22%3E%3Cellipse%20cx%3D%22392%22%20cy%3D%22170%22%20rx%3D%2210%22%20ry%3D%2226%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(26%200)%22%3E%3Cellipse%20cx%3D%22392%22%20cy%3D%22170%22%20rx%3D%2210%22%20ry%3D%2226%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(52%200)%22%3E%3Cellipse%20cx%3D%22392%22%20cy%3D%22170%22%20rx%3D%2210%22%20ry%3D%2226%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(78%200)%22%3E%3Cellipse%20cx%3D%22392%22%20cy%3D%22170%22%20rx%3D%2210%22%20ry%3D%2226%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M380%20200h100l-14%2012h-74z%22%20fill%3D%22%236DB06D%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22268%22%20r%3D%2224%22%20fill%3D%22%23F3E1B0%22%2F%3E%3Ccircle%20cx%3D%22440%22%20cy%3D%22254%22%20r%3D%2222%22%20fill%3D%22%23F3E1B0%22%2F%3E%3Ccircle%20cx%3D%22426%22%20cy%3D%22288%22%20r%3D%2222%22%20fill%3D%22%23F3E1B0%22%2F%3E%3Ccircle%20cx%3D%22280%22%20cy%3D%22296%22%20r%3D%2213%22%20fill%3D%22%23D2453B%22%2F%3E%3Ccircle%20cx%3D%22310%22%20cy%3D%22302%22%20r%3D%2213%22%20fill%3D%22%23D2453B%22%2F%3E%3Cpath%20d%3D%22M60%20120V320M44%20120v44q16%2020%2032%200v-44M60%20120v40%22%20fill%3D%22none%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke%3D%22%238C99A5%22%2F%3E%3Cpath%20d%3D%22M580%20320V200q-20-60%200-90z%22%20fill%3D%22none%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke%3D%22%238C99A5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E","pv-s-chips":"data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate(-10.73%20-3.39)%20scale(0.0709)%22%20fill%3D%22%23000%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2CHelvetica%2Csans-serif%22%20font-weight%3D%22700%22%3E%3Cpath%20d%3D%22M206%2060h228q-14%20160%200%20316H206q14-156%200-316z%22%20fill%3D%22%23F2C14B%22%2F%3E%3Cg%20transform%3D%22translate(0%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(13%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(26%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(39%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(52%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(65%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(78%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(91%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(104%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(117%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(130%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(143%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(156%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(169%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(182%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(195%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(208%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(221%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%2252%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(0%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(13%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(26%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(39%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(52%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(65%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(78%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(91%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(104%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(117%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(130%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(143%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(156%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(169%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(182%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(195%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(208%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(221%200)%22%3E%3Crect%20x%3D%22208%22%20y%3D%22366%22%20width%3D%226%22%20height%3D%2216%22%20fill%3D%22%23C9952A%22%2F%3E%3C%2Fg%3E%3Ccircle%20cx%3D%22320%22%20cy%3D%22200%22%20r%3D%2274%22%20fill%3D%22%23D2453B%22%2F%3E%3Crect%20x%3D%22271%22%20y%3D%22192%22%20width%3D%2298%22%20height%3D%2213%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.45%22%20rx%3D%223%22%2F%3E%3Cpath%20d%3D%22M270%20300q30-26%2056%200-26%2024-56%200zM330%20316q30-26%2056%200-26%2024-56%200z%22%20fill%3D%22%23F7D88A%22%2F%3E%3Crect%20x%3D%22376%22%20y%3D%22336%22%20width%3D%2248%22%20height%3D%2218%22%20fill%3D%22%23FFFFFF%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E","pv-s-tray":"data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate(-3.60%200.40)%20scale(0.0487)%22%20fill%3D%22%23000%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2CHelvetica%2Csans-serif%22%20font-weight%3D%22700%22%3E%3Crect%20x%3D%2280%22%20y%3D%22110%22%20width%3D%22480%22%20height%3D%22256%22%20fill%3D%22%232F3A45%22%20rx%3D%2222%22%2F%3E%3Crect%20x%3D%22100%22%20y%3D%22128%22%20width%3D%22250%22%20height%3D%22220%22%20fill%3D%22%235B6875%22%20rx%3D%2212%22%2F%3E%3Crect%20x%3D%22366%22%20y%3D%22128%22%20width%3D%22174%22%20height%3D%22104%22%20fill%3D%22%235B6875%22%20rx%3D%2212%22%2F%3E%3Crect%20x%3D%22366%22%20y%3D%22246%22%20width%3D%22174%22%20height%3D%22102%22%20fill%3D%22%235B6875%22%20rx%3D%2212%22%2F%3E%3Cpath%20d%3D%22M116%20240q20-80%20110-80t110%2070q-10%2090-110%2096t-110-86z%22%20fill%3D%22%23C67B3C%22%2F%3E%3Cg%20transform%3D%22translate(0%200)%22%3E%3Ccircle%20cx%3D%22180%22%20cy%3D%22210%22%20r%3D%2212%22%20fill%3D%22%23E59B55%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(30%2024)%22%3E%3Ccircle%20cx%3D%22180%22%20cy%3D%22210%22%20r%3D%2212%22%20fill%3D%22%23E59B55%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(60%2048)%22%3E%3Ccircle%20cx%3D%22180%22%20cy%3D%22210%22%20r%3D%2212%22%20fill%3D%22%23E59B55%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(90%2072)%22%3E%3Ccircle%20cx%3D%22180%22%20cy%3D%22210%22%20r%3D%2212%22%20fill%3D%22%23E59B55%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(0%200)%22%3E%3Ccircle%20cx%3D%22396%22%20cy%3D%22164%22%20r%3D%2215%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(38%200)%22%3E%3Ccircle%20cx%3D%22396%22%20cy%3D%22164%22%20r%3D%2215%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(76%200)%22%3E%3Ccircle%20cx%3D%22396%22%20cy%3D%22164%22%20r%3D%2215%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(114%200)%22%3E%3Ccircle%20cx%3D%22396%22%20cy%3D%22164%22%20r%3D%2215%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(0%200)%22%3E%3Ccircle%20cx%3D%22406%22%20cy%3D%22196%22%20r%3D%2215%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(38%200)%22%3E%3Ccircle%20cx%3D%22406%22%20cy%3D%22196%22%20r%3D%2215%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(76%200)%22%3E%3Ccircle%20cx%3D%22406%22%20cy%3D%22196%22%20r%3D%2215%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(114%200)%22%3E%3Ccircle%20cx%3D%22406%22%20cy%3D%22196%22%20r%3D%2215%22%20fill%3D%22%234E9A5B%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M380%20300q30-46%2076-40t70%2044q-10%2034-70%2034t-76-38z%22%20fill%3D%22%23F6EBCB%22%2F%3E%3Crect%20x%3D%2290%22%20y%3D%22118%22%20width%3D%22460%22%20height%3D%22240%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.18%22%20rx%3D%2216%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E","pv-s-skycam":"data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate(-0.64%202.33)%20scale(0.0472)%22%20fill%3D%22%23000%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2CHelvetica%2Csans-serif%22%20font-weight%3D%22700%22%3E%3Ccircle%20cx%3D%22320%22%20cy%3D%22205%22%20r%3D%22196%22%20fill%3D%22%231A2A4A%22%2F%3E%3Ccircle%20cx%3D%22320%22%20cy%3D%22205%22%20r%3D%22188%22%20fill%3D%22%23101C38%22%2F%3E%3Ccircle%20cx%3D%22301.9%22%20cy%3D%22227.1%22%20r%3D%222.8%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22301.7%22%20cy%3D%22336.4%22%20r%3D%220.9%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22310.8%22%20cy%3D%22247.2%22%20r%3D%220.9%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22245.3%22%20cy%3D%2253.5%22%20r%3D%222%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22371.1%22%20cy%3D%22240.3%22%20r%3D%221%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22378.5%22%20cy%3D%22247.8%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22357.9%22%20cy%3D%22307.9%22%20r%3D%220.9%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22450.1%22%20cy%3D%22212.1%22%20r%3D%221.3%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22378.8%22%20cy%3D%22170.5%22%20r%3D%221.1%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22399%22%20cy%3D%22136.7%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22240.5%22%20cy%3D%2244.7%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22475.9%22%20cy%3D%22193.9%22%20r%3D%223.3%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22289.5%22%20cy%3D%22229.5%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22232.5%22%20cy%3D%2252.2%22%20r%3D%220.9%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22418.1%22%20cy%3D%2263.7%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22315%22%20cy%3D%22272.4%22%20r%3D%220.9%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22202.5%22%20cy%3D%22290.8%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22275.8%22%20cy%3D%22166.1%22%20r%3D%223.4%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22435.3%22%20cy%3D%22132.5%22%20r%3D%222.5%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22358.8%22%20cy%3D%22233.5%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22211%22%20cy%3D%22115.6%22%20r%3D%221.8%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22445.5%22%20cy%3D%22162.9%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22351.4%22%20cy%3D%22109.9%22%20r%3D%221.2%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22366.4%22%20cy%3D%2267.1%22%20r%3D%221.2%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22181.6%22%20cy%3D%22162.9%22%20r%3D%221.3%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22224.8%22%20cy%3D%2290.2%22%20r%3D%221.7%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22465.2%22%20cy%3D%22243.3%22%20r%3D%221%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22171.4%22%20cy%3D%22209.6%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22397.7%22%20cy%3D%22115.1%22%20r%3D%222.1%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22316.6%22%20cy%3D%22212.4%22%20r%3D%222.8%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22178%22%20cy%3D%22197.3%22%20r%3D%221.4%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22363.4%22%20cy%3D%22123.7%22%20r%3D%222.7%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22286.3%22%20cy%3D%22112.2%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22270.1%22%20cy%3D%22231.7%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22182.6%22%20cy%3D%22186.6%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22392.7%22%20cy%3D%22236.2%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22481%22%20cy%3D%22195.7%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22371.8%22%20cy%3D%22198.4%22%20r%3D%221.6%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22302.2%22%20cy%3D%22156.1%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22410.1%22%20cy%3D%2267.9%22%20r%3D%223.1%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22263.7%22%20cy%3D%22273.5%22%20r%3D%222.6%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22320%22%20cy%3D%2225.4%22%20r%3D%221.4%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22351.4%22%20cy%3D%22245.3%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22173.9%22%20cy%3D%22115.2%22%20r%3D%221%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22277.6%22%20cy%3D%22292%22%20r%3D%221.2%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22305.8%22%20cy%3D%22220.3%22%20r%3D%221.1%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22312.8%22%20cy%3D%22105.2%22%20r%3D%221.5%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22426.4%22%20cy%3D%22264.2%22%20r%3D%221%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22269.8%22%20cy%3D%2273%22%20r%3D%221.3%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22380.8%22%20cy%3D%22183.5%22%20r%3D%222.5%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22283.8%22%20cy%3D%22112.7%22%20r%3D%221.3%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22464.5%22%20cy%3D%22162.2%22%20r%3D%221.2%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22209.8%22%20cy%3D%2269.8%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22235.2%22%20cy%3D%2282.6%22%20r%3D%221%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22275.4%22%20cy%3D%22212.4%22%20r%3D%221.4%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22301.9%22%20cy%3D%2247.6%22%20r%3D%220.9%22%20fill%3D%22%23CFE0FF%22%2F%3E%3Ccircle%20cx%3D%22346.8%22%20cy%3D%22134.3%22%20r%3D%221.9%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22373.6%22%20cy%3D%22169.9%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22220.2%22%20cy%3D%2272.1%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22333.4%22%20cy%3D%22256.8%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22390.1%22%20cy%3D%2293.8%22%20r%3D%221%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22401.4%22%20cy%3D%22299.4%22%20r%3D%221.1%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22198.1%22%20cy%3D%22120.8%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22489.8%22%20cy%3D%22205.2%22%20r%3D%223.5%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22279.5%22%20cy%3D%22313%22%20r%3D%222.7%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Ccircle%20cx%3D%22286%22%20cy%3D%22350.3%22%20r%3D%221%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22302.3%22%20cy%3D%22251.5%22%20r%3D%222.7%22%20fill%3D%22%23FFE9C0%22%2F%3E%3Ccircle%20cx%3D%22339%22%20cy%3D%22261.5%22%20r%3D%221.1%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.8%22%2F%3E%3Ccircle%20cx%3D%22306.2%22%20cy%3D%22261%22%20r%3D%220.9%22%20fill%3D%22%23FFFFFF%22%20opacity%3D%22.6%22%2F%3E%3Ccircle%20cx%3D%22459.1%22%20cy%3D%22315.4%22%20r%3D%222.8%22%20fill%3D%22%23FFFFFF%22%2F%3E%3Cg%20transform%3D%22translate(320%20205)%20scale(1)%20rotate(-35)%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%220%22%20rx%3D%22176%22%20ry%3D%2234%22%20fill%3D%22%239FB4DD%22%20opacity%3D%22.16%22%2F%3E%3Cellipse%20cx%3D%2210%22%20cy%3D%22-4%22%20rx%3D%22150%22%20ry%3D%2218%22%20fill%3D%22%23C9D6F2%22%20opacity%3D%22.2%22%2F%3E%3Cellipse%20cx%3D%22-60%22%20cy%3D%226%22%20rx%3D%2260%22%20ry%3D%2210%22%20fill%3D%22%23E8E0D0%22%20opacity%3D%22.16%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M140%20278q10%2030%2040%2062l30-6%2014%2022%2040-10%2020%2022%2040-4%2030%208%2034-22%2024%208%2026-40%2040-34a196%20196%200%200%201-338%206z%22%20fill%3D%22%2305070B%22%2F%3E%3Ctext%20x%3D%22320%22%20y%3D%2240%22%20font-size%3D%2215%22%20fill%3D%22%23E8843A%22%20text-anchor%3D%22middle%22%3EN%3C%2Ftext%3E%3Ctext%20x%3D%22498%22%20y%3D%22212%22%20font-size%3D%2215%22%20fill%3D%22%23E8843A%22%20text-anchor%3D%22middle%22%3EW%3C%2Ftext%3E%3Ctext%20x%3D%22142%22%20y%3D%22212%22%20font-size%3D%2215%22%20fill%3D%22%23E8843A%22%20text-anchor%3D%22middle%22%3EE%3C%2Ftext%3E%3Crect%20x%3D%2220%22%20y%3D%2225%22%20width%3D%2290%22%20height%3D%227%22%20fill%3D%22%23A9CF8A%22%20opacity%3D%22.45%22%20rx%3D%223%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E"}}};
TABRT.boot(APP, document.getElementById("app"));
