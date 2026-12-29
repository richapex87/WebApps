/* Care Circle Journey, version 1, made with the Eighteen67 Apps 122926.1234. The form, its scripts and the web app settings. */
(function (id, names, make) { [TPL, TPLA].forEach(function (e) { e.ready(id, names, make); }); })("s1bdgqv11ohg", ["@appConfig","@recNumbers","@recNoLook","@tabLooks","@zzThemeCodeMarker","@thmTheme","@tr","@thmSemPick","@thmColor","@thmHex","@thmFixColor","@thmStyle","@thmRadius","@thmTint","@thmLum","@thmBgOf","@thmBtnS","@thmBtn","@thmExtra","@thmEmpty","@thmSem","@thmMark","@thmLayout","@thmFont","@thmMonth","@thmDate","@thmTime","@thmNum","@thmSelIdx","@thmReq","@thmNote","@thmUnitFac","@thmUnitSym","@thmUnitAlt","@thmConv","@thmUnit","@thmDigits","@thmPlain","@thmIcon","@thmIcBuiltin","@atPageTile","@atActionButton","@atPills","@atSegmented","@atToggle","@atChecklist","@atFaces","@atScale","@atSeverity","@atNumber","@atDuration","@atPhone","@atTempF","@atPounds","@atChip","@atNote","@atNotePlain","@atNotePrint","@atContact","@atDate","@atTime","@atDateTime","*LOAD"], function ($R) {"use strict";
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
  }
  return val;
;return "";}
function recNumbers(arg1 = "") {$t();
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"CheckInNumber","k":"CheckInNumberFor","c":"","p":"CI-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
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
    let rnNow = str(form.CheckInNumber);
    let rnPart = split(str(form.CheckInNumberFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.CheckInNumber = "";
        form.CheckInNumberFor = "hidden";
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
        form.CheckInNumberFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.CheckInNumberFor = rnId;
    }
    if (rnNew == 2) {
      form.CheckInNumber = "";
      if (rnId == "") {
        form.CheckInNumberFor = "new";
      } else {
        form.CheckInNumberFor = rnId;
      }
      if (rnOld != "") {
        form.CheckInNumberFor = str(form.CheckInNumberFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.CheckInNumber = "TEST-0001";
      } else {
        form.CheckInNumber = "TEST-" + substr(random() + "0000", 2, 4);
      }
      if (rnOld != "" && rnId != "builder-preview") {
        rnSay = rnSay + "|" + rnOld;
      }
    }
    if (rnSay != "") {
      let rnT = "Record number";
      let rnM = "This form had a number typed in: ";
      let rnM2 = ". It now gets its own from the counter, so no two records can share one.";
      showMessage(rnT, rnM + arrayJoin(split(substr(rnSay, 1, 200), "|"), ", ") + rnM2, "OK");
    }
  }
  return "";
;return "";}
async function recNumbers$a(arg1 = "") {$t();
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"CheckInNumber","k":"CheckInNumberFor","c":"","p":"CI-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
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
    let rnNow = str(form.CheckInNumber);
    let rnPart = split(str(form.CheckInNumberFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.CheckInNumber = "";
        form.CheckInNumberFor = "hidden";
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
        form.CheckInNumberFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.CheckInNumberFor = rnId;
    }
    if (rnNew == 2) {
      form.CheckInNumber = "";
      if (rnId == "") {
        form.CheckInNumberFor = "new";
      } else {
        form.CheckInNumberFor = rnId;
      }
      if (rnOld != "") {
        form.CheckInNumberFor = str(form.CheckInNumberFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.CheckInNumber = "TEST-0001";
      } else {
        form.CheckInNumber = "TEST-" + substr(random() + "0000", 2, 4);
      }
      if (rnOld != "" && rnId != "builder-preview") {
        rnSay = rnSay + "|" + rnOld;
      }
    }
    if (rnSay != "") {
      let rnT = "Record number";
      let rnM = "This form had a number typed in: ";
      let rnM2 = ". It now gets its own from the counter, so no two records can share one.";
      await showMessage(rnT, rnM + arrayJoin(split(substr(rnSay, 1, 200), "|"), ", ") + rnM2, "OK");
    }
  }
  return "";
;return "";}
function recNoLook(arg1 = "") {$t(); //#!render:Record Number
  // Record number, written by the builder: the number, or that it is pending
  let nlV = str(arg1);
  let nlK = str(form.CheckInNumberFor);
  let nlC = "font-weight:700;";
  let nlN = "";
  let nlX = arrayJoin(split(arrayJoin(split(nlV, "&"), "&amp;"), "<"), "&lt;");
  if (nlV == "") {
    nlC = "font-style:italic;color:#6B7280;";
    if (nlK == "") {
      nlX = "No number";
    } else {
      nlX = "Number pending";
    }
  } else if (substr(nlV, 0, 4) == "TEST") {
    nlN = "Test number";
  }
  let nlH = '<div style="font-size:16px;line-height:1.4;overflow-wrap:anywhere;' + nlC + '">' + nlX + "</div>";
  if (nlN != "") {
    nlH = nlH + '<div style="font-size:12px;color:#6B7280;">' + nlN + "</div>";
  }
  let result = { type: "html", html: nlH };
  return result;
;return "";}
function tabLooks() {$t();
  // Styled block looks, so the Eighteen67 Apps can change a block later (comments only; nothing runs)
  // tbkh5mels {"id":"apphdr","o":{"title":"Care Circle Journey","font":"clean","size":"l","align":"left","corner":"rounded","shadow":true,"ipos":"left","iscale":"100","icol":"auto"},"v":{"angle":"135"}}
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
  // The layout is built into this file (beachfront); to switch layouts, pick another theme in the builder.
  let tV = "";
  if (tK == "layout") {
    tV = "beachfront";
  } else if (tK == "primary") {
    tV = "#0277BD";
  } else if (tK == "secondary") {
    tV = "#E9C46A";
  } else if (tK == "style") {
    tV = "soft";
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
function thmSelIdx(arg1 = "", arg2 = "") {$t();
  let siV = str(arg1);
  let siS = arg2;
  let siR = -1;
  for (let siN = 0; siN < siS.qList.length; siN++) {$t();
    if (siS.qList[$K(siN)].value == siV) {
      siR = siN;
    }
  }
  return siR;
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
function thmDigits(arg1 = "") {$t();
  let dgV = str(arg1);
  let dgO = "";
  for (let dgI = 0; dgI <= 39; dgI++) {$t();
    let dgC = substr(dgV, dgI, 1);
    if (dgC != "") {
      if (indexOf("0123456789", dgC) > -1) {
        dgO = dgO + dgC;
      }
    }
  }
  return dgO;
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
  } else if (xK == "warn") {
    xP = '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>';
  } else if (xK == "info") {
    xP = '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>';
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
  } else if (xK == "flaskround") {
    xP = '<path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/>';
  } else if (xK == "tube") {
    xP = '<path d="M14.5 2v17.5a2.5 2.5 0 0 1-5 0V2"/><path d="M8.5 2h7"/><path d="M14.5 16h-5"/>';
  } else if (xK == "clipcheck") {
    xP = '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/>';
  } else if (xK == "type") {
    xP = '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>';
  } else if (xK == "hash") {
    xP = '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>';
  } else if (xK == "mail") {
    xP = '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22 6 12 13 2 6"/>';
  } else if (xK == "send") {
    xP = '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>';
  } else if (xK == "message") {
    xP = '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>';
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
  } else if (xK == "mappinned") {
    xP = '<path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"/><circle cx="12" cy="8" r="2"/><path d="M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"/>';
  } else if (xK == "milestone") {
    xP = '<path d="M12 13v8"/><path d="M12 3v3"/><path d="M4 6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h13a2 2 0 0 0 1.152-.365l3.424-2.317a1 1 0 0 0 0-1.635l-3.424-2.318A2 2 0 0 0 17 6z"/>';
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
  wrap = "background:#FFFFFF;color:#01579B;border:2px solid " + str(pc) + ";border-bottom:6px solid " + str(sc) + ";border-radius:14px;";
  badge = "background:" + str(pc) + ";color:#FFFFFF;border-radius:50%;";
  tt = "font-weight:700;";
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
  css = "background:" + str(c) + ";color:#FFFFFF;border-radius:14px;border-bottom:6px solid " + str(sc) + ";";
  let icon = '<span style="display:inline-block;vertical-align:middle;margin:-3px 10px 0 0;">' + str(thmIcon(ic, "currentColor", "22", "none")) + "</span>";
  let face = icon + '<span style="vertical-align:middle;">' + pre + str(lb) + post + "</span>";
  if (css == "") {
    html = thmBtnS(face, "on", c, base, thmStyle("x"));
  } else {
    html = '<div style="' + base + css + '">' + face + "</div>";
  }
  return { type: "html", html: html };
;return "";}
function atPills(arg1 = "", arg2 = "") {$t(); //#!render:Selection - Pill Chips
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
  for (let i = 0; i < settings.qList.length; i++) {$t();
    let c = pc;
    if (colors.length > i) {
      c = thmColor(colors[$K(i)]);
    }
    let st = "off";
    if (arrayIndexOf(sel, settings.qList[$K(i)].value) >= 0) {
      st = "on";
    }
    let button = { HTML: thmBtn(tr(settings.qList[$K(i)].text), st, c, "border-radius:999px;padding:7px 16px;font-size:14px;") };
    button.buttonstyle = "flex:0 0 auto;";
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
function atToggle(arg1 = "", arg2 = "") {$t(); //#!render:Selection - One Tap Switch (2 items)
  let v = str(arg1);
  let settings = arg2;
  let bldata = { type: "???",buttons: [] };
  let result = { type: "bldata",bldata: bldata };
  let pc = thmColor("p");
  let cur = thmSelIdx(v, settings);
  let sty = thmStyle("x");
  let trk = "15px";
  let knb = "12px";
  if (sty == "sharp" || sty == "minimal" || sty == "retro") {
    trk = "3px";
    knb = "2px";
  }
  for (let i = 0; i < settings.qList.length; i++) {$t();
    let showMe = 0;
    let isOn = 0;
    let lbl = "";
    if (cur == -1 && i == 0) {
      showMe = 1;
      lbl = '<span style="color:#A3A9B1;">--</span>';
    } else if (cur == 0 && i == 1) {
      showMe = 1;
      isOn = 1;
      lbl = tr(settings.qList[0].text);
    } else if (cur == 1 && i == 0) {
      showMe = 1;
      lbl = tr(settings.qList[1].text);
    }
    let tbg = "#C9CED5";
    let kl = "3";
    if (isOn == 1) {
      tbg = pc;
      kl = "27";
    }
    let html = '<div style="display:flex;align-items:center;gap:12px;padding:6px 4px;">';
    html = html + '<div style="position:relative;width:54px;height:30px;border-radius:' + trk + ";background:" + str(tbg) + ';flex:0 0 auto;">';
    html = html + '<div style="position:absolute;top:3px;left:' + kl + "px;width:24px;height:24px;border-radius:" + knb + ';background:#FFFFFF;box-shadow:0 2px 4px rgba(0,0,0,0.3);"></div></div>';
    html = html + '<span style="font-weight:700;font-size:16px;color:#1E2328;">' + str(lbl) + "</span></div>";
    let button = { HTML: html };
    button.buttonstyle = "display:none;";
    if (showMe == 1) {
      button.buttonstyle = "flex:1;";
    }
    bldata.buttons.push(button);
  }
  bldata.containerstyle = "display:flex;flex-flow:row wrap;" + str(thmReq(arg2, arg1));
  return result;
;return "";}
function atChecklist(arg1 = "", arg2 = "") {$t(); //#!render:Selection - Check List Vertical
  let sel = split(arg1, ",");
  let settings = arg2;
  let bldata = { type: "???",buttons: [] };
  let result = { type: "bldata",bldata: bldata };
  let ex = thmExtra(settings);
  let cols = 0;
  if (ex?.columns != null) {
    cols = add(ex.columns, 0);
  }
  let cw = 100;
  if (cols > 0) {
    cw = round(9990 / cols) / 100;
  }
  let pc = thmColor("p");
  let rs = thmRadius("small");
  for (let i = 0; i < settings.qList.length; i++) {$t();
    let box = '<div style="flex:0 0 24px;width:24px;height:24px;box-sizing:border-box;border-radius:' + str(rs) + ';border:2px solid #B9BFC7;background:#FFFFFF;"></div>';
    let fw = "500";
    if (arrayIndexOf(sel, settings.qList[$K(i)].value) >= 0) {
      box = '<div style="flex:0 0 24px;width:24px;height:24px;box-sizing:border-box;border-radius:' + str(rs) + ";border:2px solid " + str(pc) + ";background:" + str(pc) + ';display:flex;align-items:center;justify-content:center;">' + str(thmIcon("check", "#FFFFFF", "16", "none")) + "</div>";
      fw = "700";
    }
    let html = '<div style="display:flex;align-items:center;gap:12px;padding:9px 6px;border-bottom:1px solid #EEF0F3;">' + box;
    html = html + '<span style="font-size:15px;color:#1E2328;font-weight:' + fw + ';">' + str(tr(settings.qList[$K(i)].text)) + "</span></div>";
    let button = { HTML: html };
    button.buttonstyle = "width:100%;";
    if (cols > 0) {
      button.buttonstyle = "flex:0 0 " + str(cw) + "%;max-width:" + str(cw) + "%;box-sizing:border-box;padding-right:6px;";
    }
    bldata.buttons.push(button);
  }
  bldata.containerstyle = "display:flex;flex-flow:column;" + str(thmReq(arg2, arg1));
  if (cols > 0) {
    bldata.containerstyle = "display:flex;flex-flow:row wrap;" + str(thmReq(arg2, arg1));
  }
  return result;
;return "";}
function atFaces(arg1 = "", arg2 = "") {$t(); //#!render:Rating - Smiley Face Scale
  let v = str(arg1);
  let settings = arg2;
  let ex = thmExtra(settings);
  let bldata = { type: "???",buttons: [] };
  let result = { type: "bldata",bldata: bldata };
  // The last color and mouth are for an answer that is neither good nor bad
  let fcols = split("#DA1E28,#F2700F,#E8A000,#7CB342,#198038,#78828E", ",");
  let mouths = split("M8 16.5 Q12 12.5 16 16.5,M8 16 Q12 14 16 16,M8 15.5 L16 15.5,M8 14.5 Q12 16.5 16 14.5,M8 14 Q12 18.5 16 14,M9.5 15.5 L14.5 15.5", ",");
  let rev = 0;
  if (ex?.reverse != null) {
    rev = add(ex.reverse, 0);
  }
  let n = settings.qList.length;
  let cur = thmSelIdx(v, settings);
  // What each answer means comes first; its place in the list only counts for a scale such as 1 to 5
  let marks = [];
  let known = 0;
  for (let i = 0; i < n; i++) {$t();
    let mk = thmMark(settings, settings.qList[$K(i)].value);
    if (mk == "") {
      mk = thmSem(settings.qList[$K(i)].value);
    }
    if (mk != "") {
      known = known + 1;
    }
    marks.push(mk);
  }
  for (let i = 0; i < n; i++) {$t();
    let k = 2;
    if (known == n) {
      if (marks[$K(i)] == "good") {
        k = 4;
      } else if (marks[$K(i)] == "bad") {
        k = 0;
      } else if (marks[$K(i)] == "na") {
        k = 5;
      }
    } else if (n > 1) {
      k = round(i * 4 / (n - 1));
      if (rev == 1) {
        k = 4 - k;
      }
    }
    let fc = fcols[$K(k)];
    let bg = "#FFFFFF";
    let ln = "#B9BFC7";
    let eye = "#B9BFC7";
    let sz = "40";
    if (i == cur) {
      bg = fc;
      ln = fc;
      eye = "#FFFFFF";
      sz = "52";
    }
    let mstroke = ln;
    if (i == cur) {
      mstroke = "#FFFFFF";
    }
    let svg = '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="' + str(bg) + '" stroke="' + str(ln) + '" stroke-width="1.5"/>';
    svg = svg + '<circle cx="8.6" cy="9.5" r="1.3" fill="' + eye + '"/><circle cx="15.4" cy="9.5" r="1.3" fill="' + eye + '"/>';
    svg = svg + '<path d="' + str(mouths[$K(k)]) + '" fill="none" stroke="' + str(mstroke) + '" stroke-width="1.6" stroke-linecap="round"/></svg>';
    let tc = "#6B7480";
    let fw = "500";
    if (i == cur) {
      tc = fc;
      fw = "800";
    }
    let html = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:84px;padding:2px;">' + svg;
    html = html + '<div style="font-size:11px;margin-top:4px;color:' + str(tc) + ";font-weight:" + fw + ';text-align:center;">' + str(tr(settings.qList[$K(i)].text)) + "</div></div>";
    let button = { HTML: html };
    button.buttonstyle = "flex:1;";
    bldata.buttons.push(button);
  }
  bldata.containerstyle = "display:flex;flex-flow:row nowrap;align-items:flex-end;" + str(thmReq(arg2, arg1));
  return result;
;return "";}
function atScale(arg1 = "", arg2 = "") {$t(); //#!render:Rating - Number Scale Red to Green
  let sel = split(arg1, ",");
  let settings = arg2;
  let ex = thmExtra(settings);
  let bldata = { type: "???",buttons: [] };
  let result = { type: "bldata",bldata: bldata };
  let ramp = split("#D7263D,#E4572E,#EE6C2B,#F29E2E,#F4B942,#E3C443,#B8C94B,#8DBF56,#62B05B,#3F9E5A,#2B8650", ",");
  let rev = 0;
  if (ex?.reverse != null) {
    rev = add(ex.reverse, 0);
  }
  let n = settings.qList.length;
  for (let i = 0; i < n; i++) {$t();
    let k = 5;
    if (n > 1) {
      k = round(i * 10 / (n - 1));
    }
    if (rev == 1) {
      k = 10 - k;
    }
    let st = "off";
    if (arrayIndexOf(sel, settings.qList[$K(i)].value) >= 0) {
      st = "on";
    }
    let button = { HTML: thmBtn(tr(settings.qList[$K(i)].text), st, ramp[$K(k)], "padding:10px 0;margin:2px;font-size:14px;min-width:0;") };
    button.buttonstyle = "flex:1;min-width:0;";
    bldata.buttons.push(button);
  }
  bldata.containerstyle = "display:flex;flex-flow:row nowrap;" + str(thmReq(arg2, arg1));
  return result;
;return "";}
function atSeverity(arg1 = "", arg2 = "") {$t(); //#!render:Rating - Severity Bars
  let v = str(arg1);
  let settings = arg2;
  let ex = thmExtra(settings);
  let bldata = { type: "???",buttons: [] };
  let result = { type: "bldata",bldata: bldata };
  let colors = split("#198038,#E8A000,#F2700F,#DA1E28", ",");
  if (ex?.colors != null) {
    colors = split(ex.colors, ",");
  }
  let n = settings.qList.length;
  let cur = thmSelIdx(v, settings);
  let boxh = 16 + (n - 1) * 12;
  for (let i = 0; i < n; i++) {$t();
    let k = i;
    if (k > colors.length - 1) {
      k = colors.length - 1;
    }
    let c = thmColor(at(colors, k));
    let barc = "#E1E5EA";
    if (cur >= 0 && i <= cur) {
      barc = c;
    }
    let h = 16 + i * 12;
    let tc = "#6B7480";
    let fw = "500";
    if (i == cur) {
      tc = c;
      fw = "800";
    }
    let html = '<div style="padding:4px 3px;text-align:center;"><div style="height:' + boxh + 'px;display:flex;align-items:flex-end;justify-content:center;">';
    html = html + '<div style="width:70%;height:' + h + "px;background:" + str(barc) + ";border-radius:" + str(thmRadius("small")) + " " + str(thmRadius("small")) + ' 0 0;"></div></div>';
    html = html + '<div style="font-size:12px;margin-top:5px;color:' + str(tc) + ";font-weight:" + fw + ';">' + str(tr(settings.qList[$K(i)].text)) + "</div></div>";
    let button = { HTML: html };
    button.buttonstyle = "flex:1;";
    bldata.buttons.push(button);
  }
  bldata.containerstyle = "display:flex;flex-flow:row nowrap;" + str(thmReq(arg2, arg1));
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
function atDuration(arg1 = "", arg2 = "") {$t(); //#!render:Number Format - Duration from Minutes
  let zdatDuration = 0;
  let zratDuration = "";
  let v = arg1;
  if ((str(v)) == "") {
    zratDuration = thmEmpty("");
    zdatDuration = 1;
  }
  if (zdatDuration == 0) {
    let ex = thmExtra(arg2);
    let sty = "words";
    if (ex?.style != null) {
      sty = ex.style;
    }
    let tot = round(Math.abs(add(v, 0)));
    let sg = "";
    if ((add(v, 0)) <= -0.5) {
      sg = "-";
    }
    let h = round(tot / 60 - 0.5);
    if (h * 60 > tot) {
      h = h - 1;
    }
    let m = tot - h * 60;
    if (sty == "clock") {
      let ms = str(m);
      if (m < 10) {
        ms = "0" + m;
      }
      zratDuration = thmPlain(sg + h + ":" + ms, "");
      zdatDuration = 1;
    }
    if (zdatDuration == 0) {
      zratDuration = thmPlain(sg + h + " h " + m + " min", "");
      zdatDuration = 1;
    }
  }
  return zratDuration;
;return "";}
function atPhone(arg1 = "") {$t(); //#!render:Number Format - Phone Number (North America)
  let zdatPhone = 0;
  let zratPhone = "";
  let v = str(arg1);
  if ((v + "") == "") {
    zratPhone = thmEmpty("");
    zdatPhone = 1;
  }
  if (zdatPhone == 0) {
    let d = thmDigits(v);
    let pre = "";
    if (substr(d, 0, 1) == "1" && substr(d, 10, 1) != "") {
      pre = "+1 ";
      d = substr(d, 1, 39);
    }
    if (substr(d, 9, 1) == "") {
      zratPhone = thmPlain(v, "");
      zdatPhone = 1;
    }
    if (zdatPhone == 0) {
      let txt = pre + "(" + substr(d, 0, 3) + ") " + substr(d, 3, 3) + "-" + substr(d, 6, 4);
      if (substr(d, 10, 1) != "") {
        txt = txt + " x" + substr(d, 10, 6);
      }
      let pc = thmColor("p");
      let html = '<span style="display:inline-flex;align-items:center;gap:8px;font-size:18px;font-weight:700;color:#1E2328;">' + str(thmIcon("phone", pc, "18", "none")) + txt + "</span>";
      zratPhone = { type: "html", html: html };
      zdatPhone = 1;
    }
  }
  return zratPhone;
;return "";}
function atTempF(arg1 = "", arg2 = "") {$t(); //#!render:Units - Temperature F (shows C)
  return thmUnit(arg1, arg2, "F");
;return "";}
function atPounds(arg1 = "", arg2 = "") {$t(); //#!render:Units - Weight Pounds (shows kg)
  return thmUnit(arg1, arg2, "lb");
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
function atContact(arg1 = "") {$t(); //#!render:Text - Email or Phone Chip
  let zdatContact = 0;
  let zratContact = "";
  let v = str(arg1);
  if ((v + "") == "") {
    zratContact = thmEmpty("");
    zdatContact = 1;
  }
  if (zdatContact == 0) {
    let pc = thmColor("p");
    let ik = "phone";
    if (indexOf(v, "@") > -1) {
      ik = "mail";
    }
    let html = '<span style="display:inline-flex;align-items:center;gap:8px;text-decoration:none;color:' + str(pc) + ";font-weight:700;font-size:15px;padding:5px 12px;border-radius:" + str(thmRadius("btn")) + ";border:1px solid " + str(pc) + ';">' + str(thmIcon(ik, pc, "18", "none")) + v + "</span>";
    zratContact = { type: "html", html: html };
    zdatContact = 1;
  }
  return zratContact;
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
function atTime(arg1 = "") {$t(); //#!render:Date & Time - Time (theme 12 or 24 hour)
  let zdatTime = 0;
  let zratTime = "";
  let v = arg1;
  if ((str(v)) == "") {
    zratTime = thmEmpty("");
    zdatTime = 1;
  }
  if (zdatTime == 0) {
    let pc = thmColor("p");
    let html = '<span style="display:inline-flex;align-items:center;gap:8px;font-size:16px;font-weight:700;color:#1E2328;">' + str(thmIcon("clock", pc, "20", "none")) + str(thmTime(v, "")) + "</span>";
    zratTime = { type: "html", html: html };
    zdatTime = 1;
  }
  return zratTime;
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
"@recNumbers":[recNumbers,recNumbers$a],
"@recNoLook":[recNoLook,recNoLook],
"@tabLooks":[tabLooks,tabLooks],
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
"@thmBtnS":[thmBtnS,thmBtnS],
"@thmBtn":[thmBtn,thmBtn],
"@thmExtra":[thmExtra,thmExtra],
"@thmEmpty":[thmEmpty,thmEmpty],
"@thmSem":[thmSem,thmSem],
"@thmMark":[thmMark,thmMark],
"@thmLayout":[thmLayout,thmLayout],
"@thmFont":[thmFont,thmFont],
"@thmMonth":[thmMonth,thmMonth],
"@thmDate":[thmDate,thmDate],
"@thmTime":[thmTime,thmTime],
"@thmNum":[thmNum,thmNum],
"@thmSelIdx":[thmSelIdx,thmSelIdx],
"@thmReq":[thmReq,thmReq],
"@thmNote":[thmNote,thmNote],
"@thmUnitFac":[thmUnitFac,thmUnitFac],
"@thmUnitSym":[thmUnitSym,thmUnitSym],
"@thmUnitAlt":[thmUnitAlt,thmUnitAlt],
"@thmConv":[thmConv,thmConv],
"@thmUnit":[thmUnit,thmUnit],
"@thmDigits":[thmDigits,thmDigits],
"@thmPlain":[thmPlain,thmPlain],
"@thmIcon":[thmIcon,thmIcon],
"@thmIcBuiltin":[thmIcBuiltin,thmIcBuiltin],
"@atPageTile":[atPageTile,atPageTile],
"@atActionButton":[atActionButton,atActionButton],
"@atPills":[atPills,atPills],
"@atSegmented":[atSegmented,atSegmented],
"@atToggle":[atToggle,atToggle],
"@atChecklist":[atChecklist,atChecklist],
"@atFaces":[atFaces,atFaces],
"@atScale":[atScale,atScale],
"@atSeverity":[atSeverity,atSeverity],
"@atNumber":[atNumber,atNumber],
"@atDuration":[atDuration,atDuration],
"@atPhone":[atPhone,atPhone],
"@atTempF":[atTempF,atTempF],
"@atPounds":[atPounds,atPounds],
"@atChip":[atChip,atChip],
"@atNote":[atNote,atNote],
"@atNotePlain":[atNotePlain,atNotePlain],
"@atNotePrint":[atNotePrint,atNotePrint],
"@atContact":[atContact,atContact],
"@atDate":[atDate,atDate],
"@atTime":[atTime,atTime],
"@atDateTime":[atDateTime,atDateTime],
"*LOAD":[function () {$t();
  recNumbers("open");
;return "";},
async function () {$t();
  await recNumbers$a("open");
;return "";}]};
})();});
var APP = {"form":{"formid":"CARECIRCLE","formname":"Care Circle Journey","formversion":"1.0","color":"#0277BD","textcolor":"#FFFFFF","icon":"","initialization":"","previewdata":"","headingtemplate":"","listingtemplate":"","printingtemplate":"","metadata":"","settings":"{\"usecustomcode\":\"Y\",\"generation\":2}","initialstatusID":"","statusrolegroupID":"","cmds":[{},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"App header","text":"\u003cdiv class=\"tbk tbkh5mels\" style=\"box-sizing:border-box;width:100%;text-align:left;border-radius:8px;padding:18px 22px;box-shadow:0 2px 8px rgba(0,0,0,0.18);background:linear-gradient(135deg, #0B558E, #E9C46A);\">\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:30px;font-weight:800;letter-spacing:0.5px;line-height:1.2;overflow-wrap:anywhere;color:#FFFFFF\">Care Circle Journey\u003c/div>\u003c/div>"},{"cmd":"pageStart","text":"Daily Check-in","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"mappinned\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"instructions","text":"How are you today? Take a minute to log how you feel. Every entry helps you see your progress."},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CheckInNumber","text":"Check-in number","type":"text","settings":{"renderfunction":"@recNoLook"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PatientName","text":"Patient name","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CheckInDateAndTime","text":"Check-in date and time","type":"datetime","settings":{"renderfunction":"@atDateTime"},"required":"Y"},{"cmd":"sectionEnd"},{"layout":{"S":{"cols":1,"indent":false,"border":true,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart","text":"How I feel"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MoodToday","text":"Mood today","type":"buttonlist","list":[{"text":"Very low","value":"Very low"},{"text":"Low","value":"Low"},{"text":"Okay","value":"Okay"},{"text":"Good","value":"Good"},{"text":"Great","value":"Great"}],"settings":{"renderfunction":"@atFaces","extra":"{\"marks\":\"Very low=bad|Low=fair|Okay=none|Good=good|Great=good\"}"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"EnergyLevel","text":"Energy level","type":"buttonlist","list":[{"text":"1","value":"1"},{"text":"2","value":"2"},{"text":"3","value":"3"},{"text":"4","value":"4"},{"text":"5","value":"5"}],"settings":{"renderfunction":"@atScale"},"required":"Y","help":"1 is exhausted, 5 is full of energy"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PainLevel","text":"Pain level","type":"buttonlist","list":[{"text":"0","value":"0"},{"text":"1","value":"1"},{"text":"2","value":"2"},{"text":"3","value":"3"},{"text":"4","value":"4"},{"text":"5","value":"5"},{"text":"6","value":"6"},{"text":"7","value":"7"},{"text":"8","value":"8"},{"text":"9","value":"9"},{"text":"10","value":"10"}],"settings":{"renderfunction":"@atScale","extra":"{\"reverse\":true}"},"required":"Y","help":"0 is no pain, 10 is the worst pain"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"SymptomsToday","text":"Symptoms today","type":"buttonlist","list":[{"text":"Nausea","value":"Nausea"},{"text":"Fatigue","value":"Fatigue"},{"text":"Fever","value":"Fever"},{"text":"Loss of appetite","value":"Loss of appetite"},{"text":"Mouth sores","value":"Mouth sores"},{"text":"Trouble sleeping","value":"Trouble sleeping"},{"text":"Dizziness","value":"Dizziness"},{"text":"Numbness or tingling","value":"Numbness or tingling"},{"text":"None","value":"None"}],"settings":{"renderfunction":"@atChecklist","extra":"{\"columns\":2}","multi":true}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"BodyTemperature","text":"Body temperature","type":"number","settings":{"renderfunction":"@atTempF","extra":"{\"unit\":\"F\",\"decimals\":1}"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"HoursSlept","text":"Hours slept","type":"number","settings":{"renderfunction":"@atNumber","extra":"{\"unit\":\"hrs\",\"decimals\":1}"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"GlassesOfWater","text":"Glasses of water","type":"integer","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TookAllMedicationsToday","text":"Took all medications today","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atSegmented"},"required":"Y"},{"cmd":"if","test":"#TookAllMedicationsToday == \"No\""},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"WhichMedicationsWereMissed","text":"Which medications were missed","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"cmd":"endif"},{"cmd":"sectionEnd"},{"layout":{"S":{"cols":1,"indent":false,"border":true,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart","text":"Today's good things"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OneThingIAmGratefulFor","text":"One thing I am grateful for","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"SmallWinToday","text":"Small win today","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"DailyCheckInNotes","text":"Daily check-in notes","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"},"help":"Private to you unless you choose to share"},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Chemo Treatments","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"flaskround\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"instructions","text":"Log each chemo treatment. Add a new row for every session."},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"Chemo treatments"},{"cmd":"dataGroupStart","arrayname":"Chemotreatments","text":"Chemo treatments","newmsg":"Add treatment","deletemsg":"Delete treatment"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TreatmentDate","text":"Treatment date","type":"date","settings":{"renderfunction":"@atDate"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CycleNumber","text":"Cycle number","type":"integer","settings":{"renderfunction":"@atNumber"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"DayOfCycle","text":"Day of cycle","type":"integer","settings":{"renderfunction":"@atNumber"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ChemoDrugOrRegimen","text":"Chemo drug or regimen","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TreatmentLocation","text":"Treatment location","type":"text","settings":{"renderfunction":"@atChip"},"help":"Hospital, clinic or infusion center"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OncologistOrNurse","text":"Oncologist or nurse","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TreatmentStartTime","text":"Treatment start time","type":"timenow","settings":{"renderfunction":"@atTime","datefield":"TreatmentDate"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TreatmentLengthInMinutes","text":"Treatment length in minutes","type":"integer","settings":{"renderfunction":"@atDuration"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"WeightBeforeTreatment","text":"Weight before treatment","type":"number","settings":{"renderfunction":"@atPounds","extra":"{\"unit\":\"lb\",\"decimals\":1}"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PreMedicationsTaken","text":"Pre-medications taken","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"BloodCountNotes","text":"Blood count notes","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"},"help":"White cells, platelets, hemoglobin or other lab results"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ReactionDuringInfusion","text":"Reaction during infusion","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atSegmented"},"required":"Y"},{"cmd":"if","test":"##ReactionDuringInfusion == \"Yes\""},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"DescribeTheReaction","text":"Describe the reaction","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"cmd":"endif"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"NauseaAfterTreatment","text":"Nausea after treatment","type":"buttonlist","list":[{"text":"None","value":"None"},{"text":"Mild","value":"Mild"},{"text":"Moderate","value":"Moderate"},{"text":"Severe","value":"Severe"}],"settings":{"renderfunction":"@atSeverity"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"FatigueAfterTreatment","text":"Fatigue after treatment","type":"buttonlist","list":[{"text":"None","value":"None"},{"text":"Mild","value":"Mild"},{"text":"Moderate","value":"Moderate"},{"text":"Severe","value":"Severe"}],"settings":{"renderfunction":"@atSeverity"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"HowIFeltAfterTreatment","text":"How I felt after treatment","type":"buttonlist","list":[{"text":"Very low","value":"Very low"},{"text":"Low","value":"Low"},{"text":"Okay","value":"Okay"},{"text":"Good","value":"Good"},{"text":"Great","value":"Great"}],"settings":{"renderfunction":"@atFaces","extra":"{\"marks\":\"Very low=bad|Low=fair|Okay=none|Good=good|Great=good\"}"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"NextTreatmentDate","text":"Next treatment date","type":"date","settings":{"renderfunction":"@atDate"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TreatmentPhoto","text":"Treatment photo","type":"photo"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TreatmentNotes","text":"Treatment notes","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"cmd":"dataGroupEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Milestones and Setbacks","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"milestone\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"instructions","text":"Celebrate the wins and be honest about the hard days. Both are part of the journey."},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"Milestones"},{"cmd":"dataGroupStart","arrayname":"Milestones","text":"Milestones","newmsg":"Add milestone","deletemsg":"Delete milestone"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MilestoneDate","text":"Milestone date","type":"date","settings":{"renderfunction":"@atDate"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"EntryType","text":"Entry type","type":"buttonlist","list":[{"text":"Success","value":"Success"},{"text":"Milestone","value":"Milestone"},{"text":"Setback","value":"Setback"}],"settings":{"renderfunction":"@atSegmented"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Title","text":"Title","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y","help":"For example: Finished cycle 3, Scan came back clear"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"WhatHappened","text":"What happened","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"HowItMadeMeFeel","text":"How it made me feel","type":"buttonlist","list":[{"text":"Very low","value":"Very low"},{"text":"Low","value":"Low"},{"text":"Okay","value":"Okay"},{"text":"Good","value":"Good"},{"text":"Great","value":"Great"}],"settings":{"renderfunction":"@atFaces","extra":"{\"marks\":\"Very low=bad|Low=fair|Okay=none|Good=good|Great=good\"}"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MilestonePhoto","text":"Milestone photo","type":"photo"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ShareThisWithMyCommunity","text":"Share this with my community","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atToggle"},"required":"Y"},{"cmd":"dataGroupEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Schedule","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"calendar\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"instructions","text":"Keep track of procedures, scans, lab work and visits so nothing is missed."},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"Upcoming dates"},{"cmd":"dataGroupStart","arrayname":"Upcomingdates","text":"Upcoming dates","newmsg":"Add appointment","deletemsg":"Delete appointment"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"AppointmentDateAndTime","text":"Appointment date and time","type":"datetime","settings":{"renderfunction":"@atDateTime"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"AppointmentType","text":"Appointment type","type":"list","list":[{"text":"Chemo treatment","value":"Chemo treatment"},{"text":"Blood work","value":"Blood work"},{"text":"Scan or imaging","value":"Scan or imaging"},{"text":"Surgery or procedure","value":"Surgery or procedure"},{"text":"Radiation","value":"Radiation"},{"text":"Doctor visit","value":"Doctor visit"},{"text":"Other","value":"Other"}],"settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ProviderOrLocation","text":"Provider or location","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PreparationInstructions","text":"Preparation instructions","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"},"help":"Fasting, medications to hold, paperwork to bring"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"WhoIsDrivingOrGoingWithMe","text":"Who is driving or going with me","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Reminder","text":"Reminder","type":"buttonlist","list":[{"text":"1 week before","value":"1 week before"},{"text":"1 day before","value":"1 day before"},{"text":"Morning of","value":"Morning of"}],"settings":{"renderfunction":"@atPills"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"AppointmentStatus","text":"Appointment status","type":"buttonlist","list":[{"text":"Scheduled","value":"Scheduled"},{"text":"Done","value":"Done"},{"text":"Rescheduled","value":"Rescheduled"},{"text":"Cancelled","value":"Cancelled"}],"settings":{"renderfunction":"@atPills"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"AppointmentNotes","text":"Appointment notes","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"cmd":"dataGroupEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"My Community","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"phone\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"instructions","text":"You choose who joins your circle and what each person can see. You can change this at any time."},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"Community members"},{"cmd":"dataGroupStart","arrayname":"Communitymembers","text":"Community members","newmsg":"Add member","deletemsg":"Delete member"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MemberName","text":"Member name","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Relationship","text":"Relationship","type":"list","list":[{"text":"Spouse or partner","value":"Spouse or partner"},{"text":"Parent","value":"Parent"},{"text":"Child","value":"Child"},{"text":"Sibling","value":"Sibling"},{"text":"Other family","value":"Other family"},{"text":"Close friend","value":"Close friend"}],"settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MemberPhone","text":"Member phone","type":"phone","settings":{"renderfunction":"@atPhone"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MemberEmail","text":"Member email","type":"text","settings":{"renderfunction":"@atContact"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MemberCanSee","text":"Member can see","type":"buttonlist","list":[{"text":"Daily mood","value":"Daily mood"},{"text":"Milestones","value":"Milestones"},{"text":"Schedule","value":"Schedule"},{"text":"Treatments","value":"Treatments"}],"settings":{"renderfunction":"@atChecklist","extra":"{\"columns\":2}"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CanSendMeMessages","text":"Can send me messages","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atToggle"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"InvitationStatus","text":"Invitation status","type":"buttonlist","list":[{"text":"Not invited","value":"Not invited"},{"text":"Invited","value":"Invited"},{"text":"Joined","value":"Joined"}],"settings":{"renderfunction":"@atPills"},"required":"Y"},{"cmd":"dataGroupEnd"},{"layout":{"S":{"cols":1,"indent":false,"border":true,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart","text":"My privacy"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ShareMyDailyMoodWithTheCommu","text":"Share my daily mood with the community","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atToggle"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ShareMySymptomsAndTreatmentD","text":"Share my symptoms and treatment details","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atToggle"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ShareMyAppointmentSchedule","text":"Share my appointment schedule","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atToggle"},"required":"Y"},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"warning","text":"Private notes and gratitude entries are never shared unless you choose to share them."},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Encouragement and Messages","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"message\"}"}},{"layout":{"S":{"cols":1,"indent":false,"border":true,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart","text":"My daily motivation"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MotivationStyle","text":"Motivation style","type":"buttonlist","list":[{"text":"Strength","value":"Strength"},{"text":"Hope","value":"Hope"},{"text":"Faith","value":"Faith"},{"text":"Humor","value":"Humor"},{"text":"Gratitude","value":"Gratitude"}],"settings":{"renderfunction":"@atPills"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"BestTimeOfDayForMyMotivation","text":"Best time of day for my motivation","type":"buttonlist","list":[{"text":"Morning","value":"Morning"},{"text":"Afternoon","value":"Afternoon"},{"text":"Evening","value":"Evening"}],"settings":{"renderfunction":"@atSegmented"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TodaySMotivation","text":"Today's motivation","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"},"help":"A quote or kind word for today"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TodaySMotivationHelpedMe","text":"Today's motivation helped me","type":"buttonlist","list":[{"text":"Not at all","value":"Not at all"},{"text":"A little","value":"A little"},{"text":"A lot","value":"A lot"}],"settings":{"renderfunction":"@atSegmented"}},{"cmd":"sectionEnd"},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"Messages from my community"},{"cmd":"dataGroupStart","arrayname":"Messagesfrommycommunity","text":"Messages from my community","newmsg":"Add message","deletemsg":"Delete message"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MessageFrom","text":"Message from","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MessageSent","text":"Message sent","type":"timenow","settings":{"renderfunction":"@atTime"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MessageType","text":"Message type","type":"buttonlist","list":[{"text":"Encouragement","value":"Encouragement"},{"text":"Prayer or good thoughts","value":"Prayer or good thoughts"},{"text":"Offer to help","value":"Offer to help"},{"text":"Memory","value":"Memory"},{"text":"Question","value":"Question"}],"settings":{"renderfunction":"@atPills"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MessageText","text":"Message text","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PhotoFromSender","text":"Photo from sender","type":"photo"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"VoiceMessage","text":"Voice message","type":"audio"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MyReaction","text":"My reaction","type":"buttonlist","list":[{"text":"Heart","value":"Heart"},{"text":"Hug","value":"Hug"},{"text":"Thank you","value":"Thank you"},{"text":"Smile","value":"Smile"}],"settings":{"renderfunction":"@atPills"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MyReply","text":"My reply","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"cmd":"dataGroupEnd"},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"changeStatus","variant":"plain","text":"Save and Share","target":"submitted","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"send\"}"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"}]},"tpl":"//js:s1bdgqv11ohg","cfg":{"id":"carecircle-test","name":"Care Circle Journey","short":"Test Care","version":1,"color":"#0277BD","textcolor":"#FFFFFF","lang":"en","title":"","logo":"","askUser":true,"anon":false,"home":true,"bar":"inside","act":{"m":"#0277BD","i":"#FFFFFF","l":"#026AA9"},"backend":{"kind":"device"},"builder":"122926.1234","nums":{"store":{"kind":"none"},"list":[{"f":"CheckInNumber","k":"CheckInNumberFor","counter":"CARECIRCLE","prefix":"CI-","digits":4,"start":1001,"yearly":false,"tz":"America/Chicago","when":"open","block":5}]},"stage":"test","cards":{"flt":["*day"],"find":1,"so":1,"age":1,"prog":1},"msg":{"app":"carecircle","url":"https://phone.test.invalid","key":"sb_publishable_only_on_this_phone","test":1,"fast":1},"skin":{"m":"light","x":{"big":0,"tap":0,"calm":0,"flat":0},"css":"html.ks{--kbg:#EFF5FA;--kb2:#DDECF5;--ksf:#FCFDFE;--ks2:#F2F7FB;--ks3:#DDE2E6;--kln:#D5D8DA;--kfl:#7C8388;--kink:#18222A;--kmut:#61676D;--kp:#0277BD;--kpi:#FFFFFF;--kse:#E9C46A;--ksei:#111111;--kpt:#026AA9;--kst:#7F5F13;--khb:#0277BD;--khi:#FFFFFF;--kgd:#ECCB7C;--ksp:#ECCB7C;--kpl:#4EA0D1;--kpk:#014771;--kpg:#014D7B;--knb:#015384;--kok:#147138;--kbad:#C8201F;--kwarn:#935800;--ksd:#18222A;--ta-m:#0277BD!important;--ta-mi:#FFFFFF!important;--ta-ml:#026AA9!important;--kfd:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;--kfb:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;--kr:8px;background:#EFF5FA url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24' viewBox='0 0 60 24'%3E%3Cpath d='M-15 12C-7 2 7 2 15 12S37 22 45 12S67 2 75 12' fill='none' stroke='%23DDECF5' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")!important;color:#18222A;color-scheme:light}html.ks.kd{--kbg:#0B151B;--kb2:#15252E;--ksf:#14242E;--ks2:#1D303C;--ks3:#263E4D;--kln:#49575F;--kfl:#707D84;--kink:#F0F7FB;--kmut:#A5AFB5;--kp:#0277BD;--kpi:#FFFFFF;--kse:#E9C46A;--ksei:#111111;--kpt:#039DFA;--kst:#E9C46A;--khb:#0277BD;--khi:#FFFFFF;--kgd:#ECCB7C;--ksp:#ECCB7C;--kpl:#4EA0D1;--kpk:#014771;--kpg:#014D7B;--knb:#015384;--kok:#1EAE56;--kbad:#EA7877;--kwarn:#DB8200;--ksd:#000000;--ta-m:#0277BD!important;--ta-mi:#FFFFFF!important;--ta-ml:#039DFA!important;background:#0B151B url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24' viewBox='0 0 60 24'%3E%3Cpath d='M-15 12C-7 2 7 2 15 12S37 22 45 12S67 2 75 12' fill='none' stroke='%2315252E' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")!important;color:#F0F7FB;color-scheme:dark}html.ks body,html.ks.ks .tabapp{background:transparent;color:var(--kink)}html.ks .ta-slim::before{background:var(--kbg)}html.ks.ta-wmon{background-image:none!important}html.ks.ta-wmon .ta-zsvg{background:var(--ksf)}html.ks :is(.ta-body,.ph-body,.ta-box,.ta-bar,.ph-bar){font-family:var(--kfb)}html.ks :is(.ta-bar .t,.ph-bar .t,.ta-name,.ta-box h3,.hd:not(.h-instructions):not(.h-plain):not(.h-warning)){font-family:var(--kfd)}html.ks{font-synthesis:none}html.ks :is(.inp,.ta-in,.ta-di,.stepb,.tilebtn,.submit,.ta-rec,.ta-big,.dgbox,.sec,.ta-acts button,.ta-btns button,.blst .b){border-radius:8px}html.ks .ta-box{border-radius:12px}html.ks .hd:is(.h-group,.h-section,.h-sectionnospacer){border-top:0;border-bottom:0;color:var(--kpt);border-bottom:3px solid var(--kst);padding:0 0 5px}html.ks .blst .b.on{background:var(--kp);color:var(--kpi);border-color:var(--kpt)}html.ks .submit{background:var(--kp);color:var(--kpi)}html.ks .ta-link{color:var(--kpt)}html.ks .lab .rq{color:var(--kbad)}html.ks .ta-net{background:var(--knb);color:var(--kpi)}html.ks :is(button,a,.inp,.bl,.tilebtn,[tabindex]):focus-visible{outline:3px solid var(--kst);outline-offset:2px}html.ks .cell.ro .inp{background:var(--ks2);color:var(--kmut)}html.ks .inp.ph{color:var(--kmut)}","hc":[1],"hd":"background:linear-gradient(180deg,#B3E5FC 0,#4FC3F7 45%,#0277BD 60%,#E9C46A 60%,#F4E1A6 100%);color:#01579B;border-radius:16px;padding:18px 16px 34px;text-shadow:0 1px 0 #FFFFFF;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;","hi":"#01579B","ha":"#E9C46A","ht":"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;","hz":0,"P":{"l":{"d":false,"r":4.5,"bg":"#EFF5FA","sf":"#FCFDFE","s2":"#F2F7FB","s3":"#DDE2E6","ink":"#18222A","b2":"#DDECF5","mut":"#61676D","ln":"#D5D8DA","fl":"#7C8388","p":"#0277BD","pi":"#FFFFFF","s":"#E9C46A","si":"#111111","pt":"#026AA9","st":"#7F5F13","hb":"#0277BD","hi":"#FFFFFF","ok":"#147138","bad":"#C8201F","warn":"#935800","pl":"#4EA0D1","pk":"#014771","pg":"#014D7B","gd":"#ECCB7C","sp":"#ECCB7C","nb":"#015384","sd":"#18222A","bar":"#0277BD","k":"beachfrontl#0277BD#E9C46A","v":{"--kbg":"#EFF5FA","--kb2":"#DDECF5","--ksf":"#FCFDFE","--ks2":"#F2F7FB","--ks3":"#DDE2E6","--kln":"#D5D8DA","--kfl":"#7C8388","--kink":"#18222A","--kmut":"#61676D","--kp":"#0277BD","--kpi":"#FFFFFF","--kse":"#E9C46A","--ksei":"#111111","--kpt":"#026AA9","--kst":"#7F5F13","--khb":"#0277BD","--khi":"#FFFFFF","--kgd":"#ECCB7C","--ksp":"#ECCB7C","--kpl":"#4EA0D1","--kpk":"#014771","--kpg":"#014D7B","--knb":"#015384","--kok":"#147138","--kbad":"#C8201F","--kwarn":"#935800","--ksd":"#18222A"}},"d":{"d":true,"r":4.5,"bg":"#0B151B","sf":"#14242E","s2":"#1D303C","s3":"#263E4D","ink":"#F0F7FB","b2":"#15252E","mut":"#A5AFB5","ln":"#49575F","fl":"#707D84","p":"#0277BD","pi":"#FFFFFF","s":"#E9C46A","si":"#111111","pt":"#039DFA","st":"#E9C46A","hb":"#0277BD","hi":"#FFFFFF","ok":"#1EAE56","bad":"#EA7877","warn":"#DB8200","pl":"#4EA0D1","pk":"#014771","pg":"#014D7B","gd":"#ECCB7C","sp":"#ECCB7C","nb":"#015384","sd":"#000000","bar":"#0277BD","k":"beachfrontd#0277BD#E9C46A","v":{"--kbg":"#0B151B","--kb2":"#15252E","--ksf":"#14242E","--ks2":"#1D303C","--ks3":"#263E4D","--kln":"#49575F","--kfl":"#707D84","--kink":"#F0F7FB","--kmut":"#A5AFB5","--kp":"#0277BD","--kpi":"#FFFFFF","--kse":"#E9C46A","--ksei":"#111111","--kpt":"#039DFA","--kst":"#E9C46A","--khb":"#0277BD","--khi":"#FFFFFF","--kgd":"#ECCB7C","--ksp":"#ECCB7C","--kpl":"#4EA0D1","--kpk":"#014771","--kpg":"#014D7B","--knb":"#015384","--kok":"#1EAE56","--kbad":"#EA7877","--kwarn":"#DB8200","--ksd":"#000000"}}}},"trial":{"id":"carecircle-test","name":"Care Circle Journey","later":["Real record numbers. Test numbers start with TEST.","Office messages on other people's phones, and their alerts on a locked phone. The test shows a message only in the browser it was written in."],"msg":{"groups":[]}}}};
TABSKIN.set(APP.cfg.skin);
TABRT.boot(APP, document.getElementById("app"));
