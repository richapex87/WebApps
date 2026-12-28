/* Grooming Check-In Card, version 5, made with the Eighteen67 Apps 122826.1540. The form, its scripts and the web app settings. */
(function (id, names, make) { [TPL, TPLA].forEach(function (e) { e.ready(id, names, make); }); })("scvvfb01sfj", ["@appConfig","@tabLooks","@recNumbers","@recNoLook","@svcCfg","@svcEstTotal","@tabCalc1","@tabAskAI","@tabWebWhy","@tabPhotoRaw","@tabPhotoMime","@tabPhotoTrim","@tabPhotoParts","@tabAskTwo","@zzThemeCodeMarker","@thmTheme","@tr","@thmSemPick","@thmColor","@thmHex","@thmFixColor","@thmStyle","@thmRadius","@thmTint","@thmLum","@thmBgOf","@thmInk","@thmBtnS","@thmBtn","@thmExtra","@thmEmpty","@thmSem","@thmSemIcon","@thmMark","@thmLayout","@thmFont","@thmMonth","@thmDate","@thmTime","@thmNum","@thmReq","@thmNote","@thmUnitFac","@thmUnitSym","@thmUnitAlt","@thmConv","@thmUnit","@thmDigits","@thmPlain","@thmIcon","@thmIcBuiltin","@atPageHead","@atActionButton","@atButtons","@atSegmented","@atPassFail","@atCurrency","@atPhone","@atPounds","@atChip","@atNote","@atNotePlain","@atNotePrint","@atDate","@atTime","*LOAD","*changed_Price","*changed_MattingOrHandlingFee","*button_COMPARE"], function ($R) {"use strict";
var form=$R.form,shared=$R.shared,record=$R.record,user=$R.user,app=$R.app,str=$R.str,num=$R.num,add=$R.add,at=$R.at,must=$R.must,row=$R.row,cannotRun=$R.cannotRun,isDefined=$R.isDefined,on=$R.on,console=$R.console,split=$R.split,replace=$R.replace,arrayIndexOf=$R.arrayIndexOf,arrayJoin=$R.arrayJoin,indexOf=$R.indexOf,substr=$R.substr,pick=$R.pick,formatNumber=$R.formatNumber,isNumber=$R.isNumber,round=$R.round,random=$R.random,formatDate=$R.formatDate,friendlyDate=$R.friendlyDate,dateMs=$R.dateMs,dateDifference=$R.dateDifference,distance=$R.distance,formatText=$R.formatText,encodeURIComponent=$R.encodeURIComponent,showMessage=$R.showMessage,showConfirm=$R.showConfirm,showChoice=$R.showChoice,wait=$R.wait,httpRequest=$R.httpRequest,httpGet=$R.httpGet,serverRequest=$R.serverRequest,startGps=$R.startGps,stopGps=$R.stopGps,getPosition=$R.getPosition,getAddress=$R.getAddress,imageData=$R.imageData,sendEmail=$R.sendEmail,printForm=$R.printForm,openLink=$R.openLink,goTo=$R.goTo,$swap=$R.$swap,$K=$R.$K,$t=$R.$t,$arg=$R.$arg,$mf=$R.$mf,$mv=$R.$mv,$st=$R.$st,$e=$R.$e,$ea=$R.$ea,Math=$R.Math,JSON=$R.JSON,Object=$R.Object,parseInt=$R.parseInt,parseFloat=$R.parseFloat,isNaN=$R.isNaN,isFinite=$R.isFinite,decodeURIComponent=$R.decodeURIComponent,encodeURI=$R.encodeURI,decodeURI=$R.decodeURI,Date=$R.Date,Number=$R.Number,String=$R.String,Boolean=$R.Boolean,Array=$R.Array,Map=$R.Map,Set=$R.Set,RegExp=$R.RegExp,Error=$R.Error,Promise=$R.Promise,Intl=$R.Intl;
return (function(){
function appConfig(name = "") {$t(); // App settings from the Eighteen67 Apps. Use @appConfig("proxyurl") etc.
  let val = "";
  if (name == "aiservice") {
    val = "gemini";
  } else if (name == "aimodel") {
    val = "gemini-3.6-flash";
  } else if (name == "aiurl") {
    val = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent";
  } else if (name == "aikey") {
    val = "PASTE_YOUR_AI_KEY_HERE";
  }
  return val;
;return "";}
function tabLooks() {$t();
  // Styled block looks, so the Eighteen67 Apps can change a block later (comments only; nothing runs)
  // tbk1w3hcbk {"id":"wmicon","o":{"title":"Grooming Check-In Card","sub":"Size, coat, services, before and after photos and approval.","word":"Pet services","icon":"pawprint","font":"clean","size":"l","align":"left","corner":"rounded","shadow":true,"ipos":"left","iscale":"100","icol":"auto"},"v":{"side":"right","bg":"gradient"}}
  return "";
;return "";}
function recNumbers(arg1 = "") {$t();
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"Ticket","k":"TicketFor","c":"","p":"TKT-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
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
    let rnNow = str(form.Ticket);
    let rnPart = split(str(form.TicketFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.Ticket = "";
        form.TicketFor = "hidden";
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
        form.TicketFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.TicketFor = rnId;
    }
    if (rnNew == 2) {
      form.Ticket = "";
      if (rnId == "") {
        form.TicketFor = "new";
      } else {
        form.TicketFor = rnId;
      }
      if (rnOld != "") {
        form.TicketFor = str(form.TicketFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.Ticket = "TEST-0001";
      } else {
        form.Ticket = "TEST-" + substr(random() + "0000", 2, 4);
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
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"Ticket","k":"TicketFor","c":"","p":"TKT-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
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
    let rnNow = str(form.Ticket);
    let rnPart = split(str(form.TicketFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.Ticket = "";
        form.TicketFor = "hidden";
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
        form.TicketFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.TicketFor = rnId;
    }
    if (rnNew == 2) {
      form.Ticket = "";
      if (rnId == "") {
        form.TicketFor = "new";
      } else {
        form.TicketFor = rnId;
      }
      if (rnOld != "") {
        form.TicketFor = str(form.TicketFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.Ticket = "TEST-0001";
      } else {
        form.Ticket = "TEST-" + substr(random() + "0000", 2, 4);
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
  let nlK = str(form.TicketFor);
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
function svcCfg(scK = "") {$t();
  // Company preset and service settings (made by the Eighteen67 Apps; change them there and export again)
  let scV = "";
  if (scK == "rate") {
    scV = 95;
  } else if (scK == "tax") {
    scV = 0;
  } else if (scK == "mile") {
    scV = 0.7;
  } else if (scK == "tripmin") {
    scV = 0;
  } else if (scK == "shop") {
    scV = "";
  } else if (scK == "company") {
    scV = "";
  } else if (scK == "phone") {
    scV = "";
  } else if (scK == "office") {
    scV = "";
  } else if (scK == "helper") {
    scV = "";
  } else if (scK == "token") {
    scV = "";
  }
  return scV;
;return "";}
function svcEstTotal() {$t();
  // This form has no repair estimate block (made by the Eighteen67 Apps)
  return 0;
;return "";}
function tabCalc1() {$t();
  // Works out Total price (made by the Eighteen67 Apps)
  let tcT = 0;
  if (isNumber(form.Price)) {
    tcT = add(tcT, form.Price);
  }
  if (isNumber(form.MattingOrHandlingFee)) {
    tcT = add(tcT, form.MattingOrHandlingFee);
  }
  form.TotalPrice = tcT;
  return tcT;
;return "";}
function tabAskAI(arg1 = "", arg2 = "", arg3 = "", arg4 = "") {$t();
  let akBody, akR, akT, akX;
  // Button action (Eighteen67 Apps): asks the AI. args prompt, picture as base64, picture type, json for a JSON answer. Returns the answer, or text starting with !! when it fails
  let akP = str(arg1);
  let akB = str(arg2);
  let akM = str(arg3);
  let akJ = str(arg4);
  let akOut = "";
  let akSvc = str(appConfig("aiservice"));
  let akKey = str(appConfig("aikey"));
  let akPx = str(appConfig("proxyurl"));
  let akParts = [];
  akParts.push({ text: akP });
  if (akB != "") {
    akParts.push({ inline_data: { mime_type: akM, data: akB } });
  }
  if (akSvc == "gemini" && akKey != "" && indexOf(akKey, "PASTE_") < 0) {
    let akUrl = str(appConfig("aiurl"));
    if (akUrl == "" || indexOf(akUrl, "anthropic.com") > -1 || indexOf(akUrl, "openai.com") > -1) {
      let akMd = str(appConfig("aimodel"));
      if (akMd == "") {
        akMd = "gemini-3.6-flash";
      }
      akUrl = "https://generativelanguage.googleapis.com/v1beta/models/" + akMd + ":generateContent";
    }
    akBody = { contents: [{ parts: akParts }] };
    if (akJ == "json") {
      akBody = { contents: [{ parts: akParts }], generationConfig: { responseMimeType: "application/json" } };
    }
    akR = httpRequest("POST", akUrl + "?key=" + akKey, 90000, JSON.stringify(akBody), "Content-Type: application/json");
    akT = "";
    if (akR?.responseText != null) {
      akT = str(akR.responseText);
    }
    if (indexOf(akT, "candidates") > -1) {
      akX = JSON.parse(akT);
      if (akX?.candidates?.[0]?.content?.parts != null) {
        let akPs = akX.candidates[0].content.parts;
        for (let akI = 0; akI < akPs.length; akI++) {$t();
          if (akPs?.[$K(akI)]?.text != null) {
            akOut = akOut + str(akPs[$K(akI)].text);
          }
        }
      }
      if (akOut == "") {
        akOut = "!!The AI sent no answer. Try another photo or other words.";
      }
    } else if (indexOf(akT, "error") > -1) {
      akX = JSON.parse(akT);
      akOut = "!!AI error: " + str(akX.error.message);
    } else {
      akOut = "!!" + str(tabWebWhy(akR, "The AI service"));
    }
  } else if (akPx != "" && indexOf(akPx, "PASTE_") < 0) {
    akBody = { action: "ai", service: akSvc, prompt: akP, image: akB, mime: akM, json: akJ };
    akR = httpRequest("POST", akPx, 90000, JSON.stringify(akBody), "Content-Type: text/plain");
    akT = "";
    if (akR?.responseText != null) {
      akT = str(akR.responseText);
    }
    if (indexOf(akT, '"text"') > -1) {
      akX = JSON.parse(akT);
      akOut = str(akX.text);
    } else if (indexOf(akT, '"error"') > -1) {
      akX = JSON.parse(akT);
      akOut = "!!" + str(akX.error);
    } else {
      akOut = "!!" + str(tabWebWhy(akR, "The Apps Script helper"));
    }
  } else {
    akOut = "!!The AI is not set up. In the builder, pick Google Gemini in App settings and export with the key, or set the Helper web address.";
  }
  return akOut;
;return "";}
async function tabAskAI$a(arg1 = "", arg2 = "", arg3 = "", arg4 = "") {$t();
  let akBody, akR, akT, akX;
  // Button action (Eighteen67 Apps): asks the AI. args prompt, picture as base64, picture type, json for a JSON answer. Returns the answer, or text starting with !! when it fails
  let akP = str(arg1);
  let akB = str(arg2);
  let akM = str(arg3);
  let akJ = str(arg4);
  let akOut = "";
  let akSvc = str(appConfig("aiservice"));
  let akKey = str(appConfig("aikey"));
  let akPx = str(appConfig("proxyurl"));
  let akParts = [];
  akParts.push({ text: akP });
  if (akB != "") {
    akParts.push({ inline_data: { mime_type: akM, data: akB } });
  }
  if (akSvc == "gemini" && akKey != "" && indexOf(akKey, "PASTE_") < 0) {
    let akUrl = str(appConfig("aiurl"));
    if (akUrl == "" || indexOf(akUrl, "anthropic.com") > -1 || indexOf(akUrl, "openai.com") > -1) {
      let akMd = str(appConfig("aimodel"));
      if (akMd == "") {
        akMd = "gemini-3.6-flash";
      }
      akUrl = "https://generativelanguage.googleapis.com/v1beta/models/" + akMd + ":generateContent";
    }
    akBody = { contents: [{ parts: akParts }] };
    if (akJ == "json") {
      akBody = { contents: [{ parts: akParts }], generationConfig: { responseMimeType: "application/json" } };
    }
    akR = await httpRequest("POST", akUrl + "?key=" + akKey, 90000, JSON.stringify(akBody), "Content-Type: application/json");
    akT = "";
    if (akR?.responseText != null) {
      akT = str(akR.responseText);
    }
    if (indexOf(akT, "candidates") > -1) {
      akX = JSON.parse(akT);
      if (akX?.candidates?.[0]?.content?.parts != null) {
        let akPs = akX.candidates[0].content.parts;
        for (let akI = 0; akI < akPs.length; akI++) {$t();
          if (akPs?.[$K(akI)]?.text != null) {
            akOut = akOut + str(akPs[$K(akI)].text);
          }
        }
      }
      if (akOut == "") {
        akOut = "!!The AI sent no answer. Try another photo or other words.";
      }
    } else if (indexOf(akT, "error") > -1) {
      akX = JSON.parse(akT);
      akOut = "!!AI error: " + str(akX.error.message);
    } else {
      akOut = "!!" + str(tabWebWhy(akR, "The AI service"));
    }
  } else if (akPx != "" && indexOf(akPx, "PASTE_") < 0) {
    akBody = { action: "ai", service: akSvc, prompt: akP, image: akB, mime: akM, json: akJ };
    akR = await httpRequest("POST", akPx, 90000, JSON.stringify(akBody), "Content-Type: text/plain");
    akT = "";
    if (akR?.responseText != null) {
      akT = str(akR.responseText);
    }
    if (indexOf(akT, '"text"') > -1) {
      akX = JSON.parse(akT);
      akOut = str(akX.text);
    } else if (indexOf(akT, '"error"') > -1) {
      akX = JSON.parse(akT);
      akOut = "!!" + str(akX.error);
    } else {
      akOut = "!!" + str(tabWebWhy(akR, "The Apps Script helper"));
    }
  } else {
    akOut = "!!The AI is not set up. In the builder, pick Google Gemini in App settings and export with the key, or set the Helper web address.";
  }
  return akOut;
;return "";}
function tabWebWhy(wyR = "", arg2 = "") {$t();
  let wyO;
  // Web calls (Eighteen67 Apps): says in plain words why a service gave no answer
  let wyN = str(arg2);
  let wyS = "";
  let wyE = "";
  if (wyR?.status != null) {
    wyS = str(wyR.status);
  }
  if (wyR?.error != null) {
    wyE = str(wyR.error);
  }
  if (wyE == "offline") {
    wyO = "This device has no internet connection, so nothing was looked up.";
  } else if (wyE == "timeout") {
    wyO = wyN + " took too long to answer. Try again.";
  } else if (wyE == "page") {
    wyO = "The page this app is open in blocks calls to outside services. Open the downloaded file or the published app instead.";
  } else if (wyS == "429") {
    wyO = wyN + " has had too many requests for now (status 429). Wait a minute and try again.";
  } else if (wyS == "401" || wyS == "403") {
    wyO = wyN + " refused the call (status " + wyS + ").";
  } else if (wyS == "" || wyS == "0") {
    wyO = wyN + " did not answer. Check the signal and try again. If it keeps happening, tell the person who made this form.";
  } else if (wyS == "200") {
    wyO = wyN + " answered, but not with anything this app can use.";
  } else {
    wyO = wyN + " answered with an error (status " + wyS + "). Try again later.";
  }
  return wyO;
;return "";}
function tabPhotoRaw(arg1 = "") {$t();
  // AI photo check (Eighteen67 Apps): a photo as plain base64, without its data: front
  let rwP = split(str(arg1), "base64,");
  let rwO = at(rwP, rwP.length - 1);
  return rwO;
;return "";}
function tabPhotoMime(arg1 = "") {$t();
  // AI photo check (Eighteen67 Apps): the picture type of a photo
  let rmO = "image/jpeg";
  if (indexOf(str(arg1), "image/png") > -1) {
    rmO = "image/png";
  }
  return rmO;
;return "";}
function tabPhotoTrim(arg1 = "") {$t();
  // AI photo check (Eighteen67 Apps): text without the spaces and marks around it; nothing for -, none and the like
  let ptS = str(arg1);
  let ptA = 0;
  let ptB = ptS.length;
  let ptG = 1;
  for (let ptI = 0; ptI <= ptS.length; ptI++) {$t();
    if (ptG == 1) {
      if (ptA < ptB && indexOf(" *`", substr(ptS, ptA, 1)) > -1) {
        ptA = ptA + 1;
      } else {
        ptG = 0;
      }
    }
  }
  ptG = 1;
  for (let ptI = 0; ptI <= ptS.length; ptI++) {$t();
    if (ptG == 1) {
      if (ptB > ptA && indexOf(" *`.", substr(ptS, ptB - 1, 1)) > -1) {
        ptB = ptB - 1;
      } else {
        ptG = 0;
      }
    }
  }
  let ptO = "";
  if (ptB > ptA) {
    ptO = substr(ptS, ptA, ptB - ptA);
  }
  if (indexOf("|-|--|none|n/a|nothing|null|undefined|unknown|unreadable|not visible|can't tell|cannot tell|", "|" + ptO.toLowerCase() + "|") > -1) {
    ptO = "";
  }
  return ptO;
;return "";}
function tabPhotoParts(arg1 = "", arg2 = "") {$t();
  // AI photo check (Eighteen67 Apps): the parts of a one-line answer, always as many as asked for. args answer, how many
  let ppS = split(str(arg1), "|");
  let ppO = [];
  for (let ppI = 0, ppIEnd = arg2; ppI < ppIEnd; ppI++) {$t();
    let ppX = "";
    if (ppI < ppS.length) {
      ppX = tabPhotoTrim(ppS[$K(ppI)]);
    }
    ppO.push(ppX);
  }
  return ppO;
;return "";}
function tabAskTwo(arg1 = "", arg2 = "", arg3 = "", arg4 = "", arg5 = "") {$t();
  let atBody, atR, atT, atX;
  // AI photo check (Eighteen67 Apps): asks the AI about two photos. args prompt, photo, type, second photo, type. !!old when the helper only takes one photo
  let atP = str(arg1);
  let atSvc = str(appConfig("aiservice"));
  let atKey = str(appConfig("aikey"));
  let atPx = str(appConfig("proxyurl"));
  let atOut = "";
  if (atSvc == "gemini" && atKey != "" && indexOf(atKey, "PASTE_") < 0) {
    let atUrl = str(appConfig("aiurl"));
    if (atUrl == "" || indexOf(atUrl, "anthropic.com") > -1 || indexOf(atUrl, "openai.com") > -1) {
      let atMd = str(appConfig("aimodel"));
      if (atMd == "") {
        atMd = "gemini-3.6-flash";
      }
      atUrl = "https://generativelanguage.googleapis.com/v1beta/models/" + atMd + ":generateContent";
    }
    let atParts = [];
    atParts.push({ text: atP });
    atParts.push({ inline_data: { mime_type: arg3, data: arg2 } });
    atParts.push({ inline_data: { mime_type: arg5, data: arg4 } });
    atBody = { contents: [{ parts: atParts }] };
    atR = httpRequest("POST", atUrl + "?key=" + atKey, 90000, JSON.stringify(atBody), "Content-Type: application/json");
    atT = "";
    if (atR?.responseText != null) {
      atT = str(atR.responseText);
    }
    if (indexOf(atT, "candidates") > -1) {
      atX = JSON.parse(atT);
      if (atX?.candidates?.[0]?.content?.parts != null) {
        let atPs = atX.candidates[0].content.parts;
        for (let atI = 0; atI < atPs.length; atI++) {$t();
          if (atPs?.[$K(atI)]?.text != null) {
            atOut = atOut + str(atPs[$K(atI)].text);
          }
        }
      }
      if (atOut == "") {
        atOut = "!!The AI sent no answer. Try other photos.";
      }
    } else if (indexOf(atT, "error") > -1) {
      atX = JSON.parse(atT);
      atOut = "!!AI error: " + str(atX.error.message);
    } else {
      atOut = "!!" + str(tabWebWhy(atR, "The AI service"));
    }
  } else if (atPx != "" && indexOf(atPx, "PASTE_") < 0) {
    atBody = { action: "ai", service: atSvc, prompt: atP, image: arg2, mime: arg3, image2: arg4, mime2: arg5, json: "" };
    atR = httpRequest("POST", atPx, 90000, JSON.stringify(atBody), "Content-Type: text/plain");
    atT = "";
    if (atR?.responseText != null) {
      atT = str(atR.responseText);
    }
    if (indexOf(atT, '"text"') > -1) {
      atX = JSON.parse(atT);
      atOut = "!!old";
      if (atX?.images != null) {
        if (str(atX.images) == "2") {
          atOut = str(atX.text);
        }
      }
    } else if (indexOf(atT, '"error"') > -1) {
      atX = JSON.parse(atT);
      atOut = "!!" + str(atX.error);
    } else {
      atOut = "!!" + str(tabWebWhy(atR, "The Apps Script helper"));
    }
  } else {
    atOut = "!!The AI is not set up. In the builder, pick Google Gemini in App settings and export with the key, or set the Helper web address.";
  }
  return atOut;
;return "";}
async function tabAskTwo$a(arg1 = "", arg2 = "", arg3 = "", arg4 = "", arg5 = "") {$t();
  let atBody, atR, atT, atX;
  // AI photo check (Eighteen67 Apps): asks the AI about two photos. args prompt, photo, type, second photo, type. !!old when the helper only takes one photo
  let atP = str(arg1);
  let atSvc = str(appConfig("aiservice"));
  let atKey = str(appConfig("aikey"));
  let atPx = str(appConfig("proxyurl"));
  let atOut = "";
  if (atSvc == "gemini" && atKey != "" && indexOf(atKey, "PASTE_") < 0) {
    let atUrl = str(appConfig("aiurl"));
    if (atUrl == "" || indexOf(atUrl, "anthropic.com") > -1 || indexOf(atUrl, "openai.com") > -1) {
      let atMd = str(appConfig("aimodel"));
      if (atMd == "") {
        atMd = "gemini-3.6-flash";
      }
      atUrl = "https://generativelanguage.googleapis.com/v1beta/models/" + atMd + ":generateContent";
    }
    let atParts = [];
    atParts.push({ text: atP });
    atParts.push({ inline_data: { mime_type: arg3, data: arg2 } });
    atParts.push({ inline_data: { mime_type: arg5, data: arg4 } });
    atBody = { contents: [{ parts: atParts }] };
    atR = await httpRequest("POST", atUrl + "?key=" + atKey, 90000, JSON.stringify(atBody), "Content-Type: application/json");
    atT = "";
    if (atR?.responseText != null) {
      atT = str(atR.responseText);
    }
    if (indexOf(atT, "candidates") > -1) {
      atX = JSON.parse(atT);
      if (atX?.candidates?.[0]?.content?.parts != null) {
        let atPs = atX.candidates[0].content.parts;
        for (let atI = 0; atI < atPs.length; atI++) {$t();
          if (atPs?.[$K(atI)]?.text != null) {
            atOut = atOut + str(atPs[$K(atI)].text);
          }
        }
      }
      if (atOut == "") {
        atOut = "!!The AI sent no answer. Try other photos.";
      }
    } else if (indexOf(atT, "error") > -1) {
      atX = JSON.parse(atT);
      atOut = "!!AI error: " + str(atX.error.message);
    } else {
      atOut = "!!" + str(tabWebWhy(atR, "The AI service"));
    }
  } else if (atPx != "" && indexOf(atPx, "PASTE_") < 0) {
    atBody = { action: "ai", service: atSvc, prompt: atP, image: arg2, mime: arg3, image2: arg4, mime2: arg5, json: "" };
    atR = await httpRequest("POST", atPx, 90000, JSON.stringify(atBody), "Content-Type: text/plain");
    atT = "";
    if (atR?.responseText != null) {
      atT = str(atR.responseText);
    }
    if (indexOf(atT, '"text"') > -1) {
      atX = JSON.parse(atT);
      atOut = "!!old";
      if (atX?.images != null) {
        if (str(atX.images) == "2") {
          atOut = str(atX.text);
        }
      }
    } else if (indexOf(atT, '"error"') > -1) {
      atX = JSON.parse(atT);
      atOut = "!!" + str(atX.error);
    } else {
      atOut = "!!" + str(tabWebWhy(atR, "The Apps Script helper"));
    }
  } else {
    atOut = "!!The AI is not set up. In the builder, pick Google Gemini in App settings and export with the key, or set the Helper web address.";
  }
  return atOut;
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
  // The layout is built into this file (k_prism); to switch layouts, pick another theme in the builder.
  let tV = "";
  if (tK == "layout") {
    tV = "k_prism";
  } else if (tK == "primary") {
    tV = "#4C5FD7";
  } else if (tK == "secondary") {
    tV = "#E85D9E";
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
  } else if (xK == "minus") {
    xP = '<line x1="5" y1="12" x2="19" y2="12"/>';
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
  } else if (xK == "wrench") {
    xP = '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"/>';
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
  } else if (xK == "cloud") {
    xP = '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>';
  } else if (xK == "sparkles") {
    xP = '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>';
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
function atPageHead(arg1 = "", arg2 = "") {$t(); //#!render:Page Header - Custom (Tile, Bar, Slim Bar or Bottom Border)
  let label = tr(arg1);
  let settings = arg2;
  let ex = thmExtra(settings);
  let phB = "tile";
  if (ex?.hbase != null) {
    if ((str(ex.hbase)) != "") {
      phB = str(ex.hbase);
    }
  }
  let pc = thmColor("p");
  let sc = thmColor("s");
  if (ex?.hc1 != null) {
    if ((str(ex.hc1)) != "") {
      pc = thmColor(str(ex.hc1));
    }
  }
  if (ex?.hc2 != null) {
    if ((str(ex.hc2)) != "") {
      sc = thmColor(str(ex.hc2));
    }
  }
  let phFill = "across";
  let phCorner = "rounded";
  let phBorder = "none";
  let phShadow = "soft";
  let phPad = "14px 14px";
  let phFs = 17;
  let phBox = "width:96%;margin:6px auto;min-height:58px;";
  if (phB == "bar") {
    phFill = "solid";
    phCorner = "square";
    phShadow = "none";
    phPad = "12px 14px";
    phFs = 16;
    phBox = "width:100%;margin:4px 0;";
  }
  if (phB == "slim") {
    phFill = "white";
    phCorner = "soft";
    phBorder = "left";
    phShadow = "none";
    phPad = "9px 12px";
    phFs = 15;
    phBox = "width:96%;margin:3px auto;";
  }
  if (phB == "under") {
    phFill = "none";
    phCorner = "square";
    phBorder = "bottom";
    phShadow = "none";
    phPad = "10px 4px";
    phFs = 17;
    phBox = "width:96%;margin:4px auto;";
  }
  if (ex?.hfill != null) {
    if ((str(ex.hfill)) != "") {
      phFill = str(ex.hfill);
    }
  }
  if (ex?.hcorner != null) {
    if ((str(ex.hcorner)) != "") {
      phCorner = str(ex.hcorner);
    }
  }
  if (ex?.hborder != null) {
    if ((str(ex.hborder)) != "") {
      phBorder = str(ex.hborder);
    }
  }
  if (ex?.hshadow != null) {
    if ((str(ex.hshadow)) != "") {
      phShadow = str(ex.hshadow);
    }
  }
  let phSize = "normal";
  if (ex?.hsize != null) {
    if ((str(ex.hsize)) != "") {
      phSize = str(ex.hsize);
    }
  }
  let phIz = 22;
  if (phSize == "compact") {
    phPad = "7px 10px";
    phFs = phFs - 1;
    phIz = 18;
    phBox = phBox + "min-height:0;";
  }
  if (phSize == "tall") {
    phPad = "20px 16px";
    phFs = phFs + 2;
    phIz = 26;
    phBox = phBox + "min-height:72px;";
  }
  //the fill, and whether the header is dark enough for white text
  let phLp = thmLum(pc);
  let phLs = thmLum(sc);
  let phBg = "background:" + str(pc) + ";";
  let phDark = 0;
  if (phLp < 0.3) {
    phDark = 1;
  }
  if (phFill == "across" || phFill == "down" || phFill == "diagonal") {
    let phDir = "90deg";
    if (phFill == "down") {
      phDir = "180deg";
    }
    if (phFill == "diagonal") {
      phDir = "135deg";
    }
    phBg = "background:linear-gradient(" + phDir + "," + str(pc) + "," + str(sc) + ");";
    phDark = 0;
    if ((add(phLp, phLs)) / 2 < 0.3) {
      phDark = 1;
    }
  }
  if (phFill == "fade") {
    phBg = "background:linear-gradient(90deg,rgba(255,255,255,0.55),rgba(255,255,255,1))," + str(pc) + ";";
    phDark = 0;
  }
  if (phFill == "tint") {
    phBg = "background:" + str(thmTint(pc, "0.86")) + ";";
    phDark = 0;
  }
  if (phFill == "white") {
    phBg = "background:#FFFFFF;";
    phDark = 0;
  }
  if (phFill == "none") {
    phBg = "background:transparent;";
    phDark = 0;
  }
  let phTc = "#1E2328";
  if (phDark == 1) {
    phTc = "#FFFFFF";
  }
  //an accent color that shows on this fill: the theme color on light fills, white or the second color on dark ones
  let phAc = pc;
  if (phDark == 1) {
    phAc = "#FFFFFF";
  }
  if (phDark == 0) {
    if (thmLum(pc) > 0.45) {
      phAc = phTc;
    }
  }
  let phBc = pc;
  if (phDark == 1) {
    phBc = sc;
    if (phFill == "solid" && sc == pc) {
      phBc = "#FFFFFF";
    }
  }
  if (ex?.hbcolor != null) {
    if ((str(ex.hbcolor)) != "") {
      phBc = thmColor(str(ex.hbcolor));
    }
  }
  let phBd = "";
  if (phBorder == "outline") {
    phBd = "border:2px solid " + str(phBc) + ";";
  }
  if (phBorder == "left") {
    phBd = "border-left:6px solid " + str(phBc) + ";";
  }
  if (phBorder == "bottom") {
    phBd = "border-bottom:3px solid " + str(phBc) + ";";
  }
  if (phBorder == "double") {
    phBd = "border:4px double " + str(phBc) + ";";
  }
  let phRd = "border-radius:14px;";
  if (phCorner == "square") {
    phRd = "border-radius:0;";
  }
  if (phCorner == "soft") {
    phRd = "border-radius:6px;";
  }
  if (phCorner == "pill") {
    phRd = "border-radius:999px;";
  }
  if (phCorner == "cut") {
    phRd = "border-radius:0;clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%);";
  }
  if (phCorner == "tab") {
    phRd = "border-radius:14px 14px 0 0;";
  }
  let phSh = "";
  if (phShadow == "soft") {
    phSh = "box-shadow:0 3px 8px rgba(0,0,0,0.16);";
  }
  if (phShadow == "raised") {
    phSh = "box-shadow:0 8px 18px rgba(0,0,0,0.26);";
  }
  //the icon or picture on the left, plain or in a badge
  let phBadge = "plain";
  if (ex?.hbadge != null) {
    if ((str(ex.hbadge)) != "") {
      phBadge = str(ex.hbadge);
    }
  }
  let phIn = "";
  let phIcC = phAc;
  if (phBadge != "plain") {
    phIcC = "#FFFFFF";
    if (phDark == 0) {
      if (thmLum(pc) > 0.45) {
        phIcC = "#1E2328";
      }
    }
  }
  if (ex?.icon != null) {
    if ((str(ex.icon)) != "") {
      phIn = thmIcon(str(ex.icon), phIcC, str(phIz), "none");
    }
  }
  if (ex?.img != null) {
    if ((str(ex.img)) != "") {
      phIn = '<span style="display:inline-block;line-height:0;max-width:' + (phIz * 2) + "px;overflow:hidden;color:" + str(phIcC) + ';">' + str($mf("imgPick")(str(ex.img))) + "</span>";
    }
  }
  let phIc = "";
  if (phIn != "") {
    phIc = '<span style="display:inline-flex;align-items:center;justify-content:center;line-height:0;flex:0 0 auto;">' + str(phIn) + "</span>";
    if (phBadge == "circle" || phBadge == "square") {
      let phBr = "50%";
      if (phBadge == "square") {
        phBr = "8px";
      }
      let phBbg = pc;
      if (phDark == 1) {
        phBbg = "rgba(255,255,255,0.22)";
      }
      phIc = '<span style="display:inline-flex;align-items:center;justify-content:center;line-height:0;flex:0 0 auto;width:' + (phIz + 16) + "px;height:" + (phIz + 16) + "px;border-radius:" + phBr + ";background:" + str(phBbg) + ';">' + str(phIn) + "</span>";
    }
  }
  //the pointer on the right
  let phPt = "chev";
  if (ex?.hpointer != null) {
    if ((str(ex.hpointer)) != "") {
      phPt = str(ex.hpointer);
    }
  }
  let phRot = "";
  if (ex?.hpdir != null) {
    if ((str(ex.hpdir)) == "down") {
      phRot = "transform:rotate(90deg);";
    }
  }
  let phP = "";
  if (phPt == "chev") {
    phP = '<path d="M9 6l6 6-6 6"/>';
  }
  if (phPt == "arrow") {
    phP = '<path d="M5 12h14M13 6l6 6-6 6"/>';
  }
  if (phPt == "dchev") {
    phP = '<path d="M6 6l6 6-6 6M12 6l6 6-6 6"/>';
  }
  if (phPt == "caret") {
    phP = '<path d="M9 6l7 6-7 6z" fill="' + str(phAc) + '"/>';
  }
  if (phPt == "plus") {
    phP = '<path d="M12 5v14M5 12h14"/>';
  }
  if (phPt == "dot") {
    phP = '<circle cx="12" cy="12" r="4" fill="' + str(phAc) + '"/>';
  }
  let phPs = "";
  if (phP != "") {
    phPs = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="' + str(phAc) + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="flex:0 0 auto;' + phRot + '">' + phP + "</svg>";
  }
  let html = '<div style="display:flex;align-items:center;gap:10px;box-sizing:border-box;padding:' + phPad + ";" + phBox + phBg + phBd + phRd + phSh + str(thmFont("x")) + '">';
  html = html + phIc + '<span style="flex:1;min-width:0;font-size:' + phFs + "px;font-weight:700;line-height:1.25;color:" + phTc + ';">' + str(label) + "</span>" + phPs + "</div>";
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
  css = "background:linear-gradient(120deg,var(--kp),var(--kpg));color:var(--kpi);border:1px solid rgba(255,255,255,.35);border-radius:18px;box-shadow:0 8px 18px rgba(0,0,0,.22);font-family:var(--kfd);";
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
function atCurrency(arg1 = "", arg2 = "") {$t(); //#!render:Number Format - Currency
  let n;
  let zdatCurrency = 0;
  let zratCurrency = "";
  let v = arg1;
  if ((str(v)) == "") {
    zratCurrency = thmEmpty("");
    zdatCurrency = 1;
  }
  if (zdatCurrency == 0) {
    if (isNumber(v)) {
      n = add(v, 0);
    } else {
      zratCurrency = v;
      zdatCurrency = 1;
    }
    if (zdatCurrency == 0) {
      let ex = thmExtra(arg2);
      let sym = "$";
      if (ex?.symbol != null) {
        sym = ex.symbol;
      }
      let dec = 2;
      if (ex?.decimals != null) {
        dec = add(ex.decimals, 0);
      }
      n = add(v, 0);
      let c = thmColor("ink");
      let txt = str(sym) + str(thmNum(Math.abs(n), dec));
      if (n < 0) {
        c = thmColor("bad");
        txt = "(" + txt + ")";
      }
      let html = '<span style="font-size:20px;font-weight:800;color:' + str(c) + ';font-variant-numeric:tabular-nums;">' + txt + "</span>";
      zratCurrency = { type: "html", html: html };
      zdatCurrency = 1;
    }
  }
  return zratCurrency;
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
return {"@appConfig":[appConfig,appConfig],
"@tabLooks":[tabLooks,tabLooks],
"@recNumbers":[recNumbers,recNumbers$a],
"@recNoLook":[recNoLook,recNoLook],
"@svcCfg":[svcCfg,svcCfg],
"@svcEstTotal":[svcEstTotal,svcEstTotal],
"@tabCalc1":[tabCalc1,tabCalc1],
"@tabAskAI":[tabAskAI,tabAskAI$a],
"@tabWebWhy":[tabWebWhy,tabWebWhy],
"@tabPhotoRaw":[tabPhotoRaw,tabPhotoRaw],
"@tabPhotoMime":[tabPhotoMime,tabPhotoMime],
"@tabPhotoTrim":[tabPhotoTrim,tabPhotoTrim],
"@tabPhotoParts":[tabPhotoParts,tabPhotoParts],
"@tabAskTwo":[tabAskTwo,tabAskTwo$a],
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
"@thmUnitFac":[thmUnitFac,thmUnitFac],
"@thmUnitSym":[thmUnitSym,thmUnitSym],
"@thmUnitAlt":[thmUnitAlt,thmUnitAlt],
"@thmConv":[thmConv,thmConv],
"@thmUnit":[thmUnit,thmUnit],
"@thmDigits":[thmDigits,thmDigits],
"@thmPlain":[thmPlain,thmPlain],
"@thmIcon":[thmIcon,thmIcon],
"@thmIcBuiltin":[thmIcBuiltin,thmIcBuiltin],
"@atPageHead":[atPageHead,atPageHead],
"@atActionButton":[atActionButton,atActionButton],
"@atButtons":[atButtons,atButtons],
"@atSegmented":[atSegmented,atSegmented],
"@atPassFail":[atPassFail,atPassFail],
"@atCurrency":[atCurrency,atCurrency],
"@atPhone":[atPhone,atPhone],
"@atPounds":[atPounds,atPounds],
"@atChip":[atChip,atChip],
"@atNote":[atNote,atNote],
"@atNotePlain":[atNotePlain,atNotePlain],
"@atNotePrint":[atNotePrint,atNotePrint],
"@atDate":[atDate,atDate],
"@atTime":[atTime,atTime],
"*LOAD":[function () {$t();
  recNumbers("open");
;return "";},
async function () {$t();
  await recNumbers$a("open");
;return "";}],
"*changed_Price":[function () {$t();
  // Keeps the totals up to date (made by the Eighteen67 Apps)
  let tcX = tabCalc1();
;return "";},
async function () {$t();
  // Keeps the totals up to date (made by the Eighteen67 Apps)
  let tcX = tabCalc1();
;return "";}],
"*changed_MattingOrHandlingFee":[function () {$t();
  // Keeps the totals up to date (made by the Eighteen67 Apps)
  let tcX = tabCalc1();
;return "";},
async function () {$t();
  // Keeps the totals up to date (made by the Eighteen67 Apps)
  let tcX = tabCalc1();
;return "";}],
"*button_COMPARE":[function () {$t();
  let phZ;
  // >>> Button action (Eighteen67 Apps): {"act":"compare","pic":"BeforePhoto","pic2":"AfterPhoto","out":"","open":"StillOpen","chg":"WhatChanged","made":["StillOpen","WhatChanged"]}
  let phT = "Compare before and after";
  if (str(form.BeforePhoto) == "" || str(form.AfterPhoto) == "") {
    phZ = "This needs both photos: one from before and one from after.";
    showMessage(phT, phZ, "OK");
  } else if (str(form.BeforePhoto) == str(form.AfterPhoto)) {
    phZ = "Both photos are the same picture. Take the after photo again.";
    showMessage(phT, phZ, "OK");
  } else {
    let phQ = "Say what was repaired, cleaned, replaced or changed, and what still needs work." + " Use only what the photos clearly show. Reply with exactly one line and nothing else, in this form: result|changed|open|note. result is done or not done, - when you cannot tell, or the word different when the photos do not show the same thing or place. changed is what changed, in";
    phQ = phQ + " 25 words or fewer. open is what still needs work, in 25 words or fewer, or the word none. note is what is blurry, cut off or hidden in either photo, or -. Do not use the | character inside a value.";
    shared.b64 = imageData(form.BeforePhoto);
    shared.b64raw = tabPhotoRaw(shared.b64);
    let phB = tabPhotoMime(shared.b64);
    shared.b64 = imageData(form.AfterPhoto);
    shared.b64raw2 = tabPhotoRaw(shared.b64);
    let phC = tabPhotoMime(shared.b64);
    let phA = tabAskTwo("The first photo was taken before the work and the second one after it. " + phQ, shared.b64raw, phB, shared.b64raw2, phC);
    if (phA == "!!old") {
      phA = tabAskAI("Describe this photo, taken before some work was done: what it shows, where, and every defect, damage, dirt or missing part you can see, in 80 words or fewer.", shared.b64raw, phB, "");
      if (substr(phA, 0, 2) != "!!") {
        phA = tabAskAI("This photo was taken after some work. Before the work, it looked like this: " + substr(phA, 0, 900) + " " + phQ, shared.b64raw2, phC, "");
      }
    }
    if (substr(phA, 0, 2) == "!!") {
      phZ = " Compare them yourself; both photos stay on the form.";
      showMessage(phT, substr(phA, 2, 300) + phZ, "OK");
    } else {
      let phS = split(phA, "|");
      let phV = tabPhotoParts(phA, 4);
      let phN = "";
      if (phV[3] != "") {
        phN = " " + str(phV[3]) + ".";
      }
      if (str(phV[0]).toLowerCase() == "different") {
        phZ = "These don't look like the same thing or place, so nothing was filled in. Take the after photo from the same spot.";
        showMessage(phT, phZ + phN, "OK");
      } else if (phS.length < 3 || phV[1] == "") {
        phZ = "The AI couldn't compare these photos. Take the after photo from the same spot, closer, or compare them yourself.";
        showMessage(phT, phZ + phN, "OK");
      } else {
        phZ = "What changed: ";
        phQ = phZ + str(phV[1]) + ".";
        let phO = phV[2];
        if (phO == "") {
          phO = "Nothing that the photos show";
        }
        phZ = " Still open: ";
        phQ = phQ + phZ + str(phO) + "." + phN;
        if (str(form.WhatChanged) != "" || str(form.StillOpen) != "") {
          phZ = " This replaces what is written there now.";
          phQ = phQ + phZ;
        }
        let phY = "Keep this";
        phZ = "No, I'll write it";
        let phR = showConfirm(phT, phQ, phY, phZ);
        if (str(phR) == "1") {
          form.WhatChanged = phV[1];
          form.StillOpen = phO;
        }
      }
    }
  }
;return "";},
async function () {$t();
  let phZ;
  // >>> Button action (Eighteen67 Apps): {"act":"compare","pic":"BeforePhoto","pic2":"AfterPhoto","out":"","open":"StillOpen","chg":"WhatChanged","made":["StillOpen","WhatChanged"]}
  let phT = "Compare before and after";
  if (str(form.BeforePhoto) == "" || str(form.AfterPhoto) == "") {
    phZ = "This needs both photos: one from before and one from after.";
    await showMessage(phT, phZ, "OK");
  } else if (str(form.BeforePhoto) == str(form.AfterPhoto)) {
    phZ = "Both photos are the same picture. Take the after photo again.";
    await showMessage(phT, phZ, "OK");
  } else {
    let phQ = "Say what was repaired, cleaned, replaced or changed, and what still needs work." + " Use only what the photos clearly show. Reply with exactly one line and nothing else, in this form: result|changed|open|note. result is done or not done, - when you cannot tell, or the word different when the photos do not show the same thing or place. changed is what changed, in";
    phQ = phQ + " 25 words or fewer. open is what still needs work, in 25 words or fewer, or the word none. note is what is blurry, cut off or hidden in either photo, or -. Do not use the | character inside a value.";
    shared.b64 = await imageData(form.BeforePhoto);
    shared.b64raw = tabPhotoRaw(shared.b64);
    let phB = tabPhotoMime(shared.b64);
    shared.b64 = await imageData(form.AfterPhoto);
    shared.b64raw2 = tabPhotoRaw(shared.b64);
    let phC = tabPhotoMime(shared.b64);
    let phA = await tabAskTwo$a("The first photo was taken before the work and the second one after it. " + phQ, shared.b64raw, phB, shared.b64raw2, phC);
    if (phA == "!!old") {
      phA = await tabAskAI$a("Describe this photo, taken before some work was done: what it shows, where, and every defect, damage, dirt or missing part you can see, in 80 words or fewer.", shared.b64raw, phB, "");
      if (substr(phA, 0, 2) != "!!") {
        phA = await tabAskAI$a("This photo was taken after some work. Before the work, it looked like this: " + substr(phA, 0, 900) + " " + phQ, shared.b64raw2, phC, "");
      }
    }
    if (substr(phA, 0, 2) == "!!") {
      phZ = " Compare them yourself; both photos stay on the form.";
      await showMessage(phT, substr(phA, 2, 300) + phZ, "OK");
    } else {
      let phS = split(phA, "|");
      let phV = tabPhotoParts(phA, 4);
      let phN = "";
      if (phV[3] != "") {
        phN = " " + str(phV[3]) + ".";
      }
      if (str(phV[0]).toLowerCase() == "different") {
        phZ = "These don't look like the same thing or place, so nothing was filled in. Take the after photo from the same spot.";
        await showMessage(phT, phZ + phN, "OK");
      } else if (phS.length < 3 || phV[1] == "") {
        phZ = "The AI couldn't compare these photos. Take the after photo from the same spot, closer, or compare them yourself.";
        await showMessage(phT, phZ + phN, "OK");
      } else {
        phZ = "What changed: ";
        phQ = phZ + str(phV[1]) + ".";
        let phO = phV[2];
        if (phO == "") {
          phO = "Nothing that the photos show";
        }
        phZ = " Still open: ";
        phQ = phQ + phZ + str(phO) + "." + phN;
        if (str(form.WhatChanged) != "" || str(form.StillOpen) != "") {
          phZ = " This replaces what is written there now.";
          phQ = phQ + phZ;
        }
        let phY = "Keep this";
        phZ = "No, I'll write it";
        let phR = await showConfirm(phT, phQ, phY, phZ);
        if (str(phR) == "1") {
          form.WhatChanged = phV[1];
          form.StillOpen = phO;
        }
      }
    }
  }
;return "";}]};
})();});
var APP = {"form":{"formid":"GRM_GROOM","formname":"Grooming Check-In Card","formversion":"1.0","color":"#4C5FD7","textcolor":"#FFFFFF","icon":"","initialization":"","previewdata":"","headingtemplate":"","listingtemplate":"","printingtemplate":"","metadata":"","settings":"{\"usecustomcode\":\"Y\",\"generation\":2}","initialstatusID":"","statusrolegroupID":"","cmds":[{},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"App header","text":"\u003cdiv class=\"tbk tbk1w3hcbk\" style=\"position:relative;overflow:hidden;text-align:left;border-radius:8px;padding:18px 22px;box-shadow:0 2px 8px rgba(0,0,0,0.18);background:linear-gradient(135deg, #4C5FD7, #E85D9E);padding-right:95px;\">\u003cdiv style=\"position:absolute;right:6px;top:50%;margin-top:-39px;opacity:0.22;line-height:0\">\u003csvg width=\"77\" height=\"77\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\u003ccircle cx=\"11\" cy=\"4\" r=\"2\"/>\u003ccircle cx=\"18\" cy=\"8\" r=\"2\"/>\u003ccircle cx=\"20\" cy=\"16\" r=\"2\"/>\u003cpath d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\"/>\u003c/svg>\u003c/div>\u003cdiv style=\"position:relative\">\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:27px;font-weight:800;letter-spacing:0.5px;line-height:1.2;overflow-wrap:anywhere;color:#FFFFFF\">Grooming Check-In Card\u003c/div>\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.4;margin-top:3px;overflow-wrap:anywhere;color:#FFFFFF;opacity:0.9\">Size, coat, services, before and after photos and approval.\u003c/div>\u003c/div>\u003c/div>"},{"cmd":"pageStart","text":"Check-In","variant":"plain","settings":{"renderfunction":"@atPageHead","extra":"{\"icon\":\"mappinned\",\"hpointer\":\"none\",\"hbase\":\"under\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Ticket","text":"Ticket","type":"text","settings":{"renderfunction":"@recNoLook"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Date","text":"Date","type":"date","settings":{"renderfunction":"@atDate"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Pet","text":"Pet","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Size","text":"Size","type":"buttonlist","list":[{"text":"Small","value":"Small"},{"text":"Medium","value":"Medium"},{"text":"Large","value":"Large"},{"text":"Giant","value":"Giant"}],"settings":{"renderfunction":"@atButtons"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CoatCondition","text":"Coat condition","type":"list","list":[{"text":"Good","value":"Good"},{"text":"Tangled","value":"Tangled"},{"text":"Matted","value":"Matted"},{"text":"Shedding","value":"Shedding"}],"settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Matting","text":"Matting","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"SkinOrEarIssues","text":"Skin or ear issues","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"BeforePhoto","text":"Before photo","type":"photo"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Owner","text":"Owner","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OwnerPhone","text":"Owner phone","type":"phone","settings":{"renderfunction":"@atPhone"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PetType","text":"Pet Type","type":"buttonlist","list":[{"text":"Dog","value":"Dog"},{"text":"Cat","value":"Cat"},{"text":"Other","value":"Other"}],"settings":{"renderfunction":"@atSegmented"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PetBreed","text":"Pet Breed","type":"list","list":[{"text":"Abyssinian","value":"Abyssinian"},{"text":"Akita","value":"Akita"},{"text":"Alaskan Malamute","value":"Alaskan Malamute"},{"text":"American Curl","value":"American Curl"},{"text":"American Shorthair","value":"American Shorthair"},{"text":"American Staffordshire Terrier","value":"American Staffordshire Terrier"},{"text":"Australian Cattle Dog","value":"Australian Cattle Dog"},{"text":"Australian Shepherd","value":"Australian Shepherd"},{"text":"Balinese","value":"Balinese"},{"text":"Basset Hound","value":"Basset Hound"},{"text":"Beagle","value":"Beagle"},{"text":"Bengal","value":"Bengal"},{"text":"Bernese Mountain Dog","value":"Bernese Mountain Dog"},{"text":"Bichon Frise","value":"Bichon Frise"},{"text":"Birman","value":"Birman"},{"text":"Bloodhound","value":"Bloodhound"},{"text":"Bombay","value":"Bombay"},{"text":"Border Collie","value":"Border Collie"},{"text":"Boston Terrier","value":"Boston Terrier"},{"text":"Boxer","value":"Boxer"},{"text":"British Shorthair","value":"British Shorthair"},{"text":"Brittany","value":"Brittany"},{"text":"Bulldog","value":"Bulldog"},{"text":"Burmese","value":"Burmese"},{"text":"Cane Corso","value":"Cane Corso"},{"text":"Cavalier King Charles Spaniel","value":"Cavalier King Charles Spaniel"},{"text":"Chartreux","value":"Chartreux"},{"text":"Chihuahua","value":"Chihuahua"},{"text":"Chow Chow","value":"Chow Chow"},{"text":"Cocker Spaniel","value":"Cocker Spaniel"},{"text":"Collie","value":"Collie"},{"text":"Cornish Rex","value":"Cornish Rex"},{"text":"Dachshund","value":"Dachshund"},{"text":"Devon Rex","value":"Devon Rex"},{"text":"Doberman Pinscher","value":"Doberman Pinscher"},{"text":"Domestic Longhair","value":"Domestic Longhair"},{"text":"Domestic Medium Hair","value":"Domestic Medium Hair"},{"text":"Domestic Shorthair","value":"Domestic Shorthair"},{"text":"Egyptian Mau","value":"Egyptian Mau"},{"text":"English Springer Spaniel","value":"English Springer Spaniel"},{"text":"Exotic Shorthair","value":"Exotic Shorthair"},{"text":"French Bulldog","value":"French Bulldog"},{"text":"German Shepherd","value":"German Shepherd"},{"text":"Golden Retriever","value":"Golden Retriever"},{"text":"Goldendoodle","value":"Goldendoodle"},{"text":"Great Dane","value":"Great Dane"},{"text":"Greyhound","value":"Greyhound"},{"text":"Havanese","value":"Havanese"},{"text":"Himalayan","value":"Himalayan"},{"text":"Irish Setter","value":"Irish Setter"},{"text":"Jack Russell Terrier","value":"Jack Russell Terrier"},{"text":"Labradoodle","value":"Labradoodle"},{"text":"Labrador Retriever","value":"Labrador Retriever"},{"text":"Maine Coon","value":"Maine Coon"},{"text":"Maltese","value":"Maltese"},{"text":"Manx","value":"Manx"},{"text":"Mastiff","value":"Mastiff"},{"text":"Miniature Schnauzer","value":"Miniature Schnauzer"},{"text":"Mixed Breed","value":"Mixed Breed"},{"text":"Munchkin","value":"Munchkin"},{"text":"Newfoundland","value":"Newfoundland"},{"text":"Norwegian Forest Cat","value":"Norwegian Forest Cat"},{"text":"Ocicat","value":"Ocicat"},{"text":"Oriental","value":"Oriental"},{"text":"Other","value":"Other"},{"text":"Papillon","value":"Papillon"},{"text":"Pembroke Welsh Corgi","value":"Pembroke Welsh Corgi"},{"text":"Persian","value":"Persian"},{"text":"Pit Bull","value":"Pit Bull"},{"text":"Pointer","value":"Pointer"},{"text":"Pomeranian","value":"Pomeranian"},{"text":"Poodle","value":"Poodle"},{"text":"Portuguese Water Dog","value":"Portuguese Water Dog"},{"text":"Pug","value":"Pug"},{"text":"Ragdoll","value":"Ragdoll"},{"text":"Rhodesian Ridgeback","value":"Rhodesian Ridgeback"},{"text":"Rottweiler","value":"Rottweiler"},{"text":"Russian Blue","value":"Russian Blue"},{"text":"Saint Bernard","value":"Saint Bernard"},{"text":"Samoyed","value":"Samoyed"}],"settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ListField","text":"Fur Color","type":"list","list":[{"text":"Black","value":"Black"},{"text":"White","value":"White"},{"text":"Brown","value":"Brown"},{"text":"Tan","value":"Tan"},{"text":"Cream","value":"Cream"},{"text":"Gray","value":"Gray"},{"text":"Silver","value":"Silver"},{"text":"Blue","value":"Blue"},{"text":"Red","value":"Red"},{"text":"Orange","value":"Orange"},{"text":"Golden","value":"Golden"},{"text":"Yellow","value":"Yellow"},{"text":"Fawn","value":"Fawn"},{"text":"Chocolate","value":"Chocolate"},{"text":"Liver","value":"Liver"},{"text":"Apricot","value":"Apricot"},{"text":"Sable","value":"Sable"},{"text":"Brindle","value":"Brindle"},{"text":"Tabby","value":"Tabby"},{"text":"Calico","value":"Calico"},{"text":"Tortoiseshell","value":"Tortoiseshell"},{"text":"Tricolor","value":"Tricolor"},{"text":"Spotted","value":"Spotted"},{"text":"Merle","value":"Merle"},{"text":"Bicolor","value":"Bicolor"}],"settings":{"renderfunction":"@atChip","multi":true,"filteringAllowed":true,"customAllowed":true}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Weight","text":"Weight","type":"number","settings":{"renderfunction":"@atPounds"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Groomer","text":"Groomer","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"RabiesVaccineGoodUntil","text":"Rabies vaccine good until","type":"date","settings":{"renderfunction":"@atDate"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"BitesOrNeedsAMuzzle","text":"Bites or needs a muzzle","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"HealthProblemOrOldAgeToWatch","text":"Health problem or old age to watch","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"Zone diagram","text":"\u003cdiv style=\"box-sizing:border-box;width:100%;border:1px solid #D1D5DB;border-radius:10px;padding:10px;background-color:#FFFFFF\">\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:14px;font-weight:700;margin-bottom:6px;color:#111827\">Mat, lump or sore seen at: find the numbers, then pick them below\u003c/div>\u003cdiv style=\"text-align:center;line-height:0\">\u003csvg class=\"z1-Face-or-muzzle z2-Left-ear z3-Neck-or-throat z4-Back z5-Left-side z6-Chest z7-Belly z8-Left-front-leg z9-Left-front-paw z10-Left-back-leg z11-Left-back-paw z12-Tail z13-Right-ear z14-Right-side z15-Right-front-leg z16-Right-front-paw z17-Right-back-leg z18-Right-back-paw z19-Under-the-tail\" width=\"270\" height=\"376\" viewBox=\"0 0 270 376\">\u003cpath d=\"M14 52 L24 40 L40 32 L52 22 L64 30 L70 46 L84 58 L196 58 L214 64 L246 34 L252 40 L224 82 L222 98 L226 126 L220 152 L232 160 L206 160 L208 132 L196 106 L120 110 L108 114 L108 152 L116 160 L92 160 L94 116 L80 100 L70 78 L52 68 L26 66 Z\" stroke-linejoin=\"round\" fill=\"rgba(77,124,15,0.14)\" stroke=\"rgb(77,124,15)\" stroke-width=\"2\"/>\u003cpath d=\"M52 24 L62 28 L66 54 L56 56 Z\" stroke-linejoin=\"round\" fill=\"rgba(77,124,15,0.14)\" stroke=\"rgb(77,124,15)\" stroke-width=\"2\"/>\u003ccircle cx=\"38\" cy=\"44\" r=\"2.5\" fill=\"rgb(77,124,15)\"/>\u003ccircle cx=\"20\" cy=\"58\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"20\" y=\"62\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">1\u003c/text>\u003ccircle cx=\"61\" cy=\"42\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"61\" y=\"46\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">2\u003c/text>\u003ccircle cx=\"78\" cy=\"72\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"78\" y=\"76\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">3\u003c/text>\u003ccircle cx=\"140\" cy=\"58\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"140\" y=\"62\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">4\u003c/text>\u003ccircle cx=\"150\" cy=\"84\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"150\" y=\"88\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">5\u003c/text>\u003ccircle cx=\"92\" cy=\"94\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"92\" y=\"98\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">6\u003c/text>\u003ccircle cx=\"150\" cy=\"110\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"150\" y=\"114\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">7\u003c/text>\u003ccircle cx=\"101\" cy=\"130\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"101\" y=\"134\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">8\u003c/text>\u003ccircle cx=\"104\" cy=\"158\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"104\" y=\"162\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">9\u003c/text>\u003ccircle cx=\"214\" cy=\"116\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"214\" y=\"120\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">10\u003c/text>\u003ccircle cx=\"218\" cy=\"158\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"218\" y=\"162\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">11\u003c/text>\u003ccircle cx=\"240\" cy=\"48\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"240\" y=\"52\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">12\u003c/text>\u003ctext x=\"135\" y=\"182\" font-size=\"11\" font-family=\"Arial\" text-anchor=\"middle\" fill=\"rgb(77,124,15)\">LEFT SIDE\u003c/text>\u003cpath d=\"M256 238 L246 226 L230 218 L218 208 L206 216 L200 232 L186 244 L74 244 L56 250 L24 220 L18 226 L46 268 L48 284 L44 312 L50 338 L38 346 L64 346 L62 318 L74 292 L150 296 L162 300 L162 338 L154 346 L178 346 L176 302 L190 286 L200 264 L218 254 L244 252 Z\" stroke-linejoin=\"round\" fill=\"rgba(77,124,15,0.14)\" stroke=\"rgb(77,124,15)\" stroke-width=\"2\"/>\u003cpath d=\"M218 210 L208 214 L204 240 L214 242 Z\" stroke-linejoin=\"round\" fill=\"rgba(77,124,15,0.14)\" stroke=\"rgb(77,124,15)\" stroke-width=\"2\"/>\u003ccircle cx=\"232\" cy=\"230\" r=\"2.5\" fill=\"rgb(77,124,15)\"/>\u003ccircle cx=\"209\" cy=\"228\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"209\" y=\"232\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">13\u003c/text>\u003ccircle cx=\"120\" cy=\"270\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"120\" y=\"274\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">14\u003c/text>\u003ccircle cx=\"169\" cy=\"316\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"169\" y=\"320\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">15\u003c/text>\u003ccircle cx=\"166\" cy=\"344\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"166\" y=\"348\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">16\u003c/text>\u003ccircle cx=\"56\" cy=\"302\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"56\" y=\"306\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">17\u003c/text>\u003ccircle cx=\"52\" cy=\"344\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"52\" y=\"348\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">18\u003c/text>\u003ccircle cx=\"48\" cy=\"266\" r=\"9\" fill=\"rgb(77,124,15)\"/>\u003ctext x=\"48\" y=\"270\" font-size=\"10\" font-family=\"Arial\" font-weight=\"700\" text-anchor=\"middle\" fill=\"rgb(255,255,255)\">19\u003c/text>\u003ctext x=\"135\" y=\"368\" font-size=\"11\" font-family=\"Arial\" text-anchor=\"middle\" fill=\"rgb(77,124,15)\">RIGHT SIDE\u003c/text>\u003c/svg>\u003c/div>\u003c/div>"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MatLumpOrSoreSeenAt","text":"Mat, lump or sore seen at","type":"list","list":[{"text":"1 Face or muzzle","value":"Face or muzzle"},{"text":"2 Left ear","value":"Left ear"},{"text":"3 Neck or throat","value":"Neck or throat"},{"text":"4 Back","value":"Back"},{"text":"5 Left side","value":"Left side"},{"text":"6 Chest","value":"Chest"},{"text":"7 Belly","value":"Belly"},{"text":"8 Left front leg","value":"Left front leg"},{"text":"9 Left front paw","value":"Left front paw"},{"text":"10 Left back leg","value":"Left back leg"},{"text":"11 Left back paw","value":"Left back paw"},{"text":"12 Tail","value":"Tail"},{"text":"13 Right ear","value":"Right ear"},{"text":"14 Right side","value":"Right side"},{"text":"15 Right front leg","value":"Right front leg"},{"text":"16 Right front paw","value":"Right front paw"},{"text":"17 Right back leg","value":"Right back leg"},{"text":"18 Right back paw","value":"Right back paw"},{"text":"19 Under the tail","value":"Under the tail"}],"settings":{"renderfunction":"@atChip","multi":true}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"NotesOnWhatWasSeen","text":"Notes on what was seen","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Service","variant":"plain","settings":{"renderfunction":"@atPageHead","extra":"{\"icon\":\"wrench\",\"hpointer\":\"none\",\"hbase\":\"under\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"Services"},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Bath","text":"Bath","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"FullGroom","text":"Full groom","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"NailTrim","text":"Nail trim","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"EarClean","text":"Ear clean","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Teeth","text":"Teeth","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"DeShed","text":"De-shed","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"FleaBath","text":"Flea bath","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Price","text":"Price","type":"currency","settings":{"renderfunction":"@atCurrency"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"AfterPhoto","text":"After photo","type":"photo"},{"cmd":"sectionEnd"},{"layout":{"S":{"span":-1}},"cmd":"button","name":"COMPARE","variant":"plain","text":"Compare before and after","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"sparkles\"}"}},{"cmd":"if","test":"#WhatChanged != \"\""},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"WhatChanged","text":"What changed","type":"text","settings":{"renderfunction":"@atChip","multiline":true}},{"cmd":"sectionEnd"},{"cmd":"endif"},{"cmd":"if","test":"#StillOpen != \"\""},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"StillOpen","text":"Still open","type":"text","settings":{"renderfunction":"@atChip","multiline":true}},{"cmd":"sectionEnd"},{"cmd":"endif"},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"BladeOrCombLength","text":"Blade or comb length","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Shampoo","text":"Shampoo","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MattingOrHandlingFee","text":"Matting or handling fee","type":"currency","settings":{"renderfunction":"@atCurrency"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TotalPrice","text":"Total price","type":"currency","settings":{"renderfunction":"@atCurrency"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"OwnerCalledAboutAChange","text":"Owner called about a change","type":"buttonlist","list":[{"text":"Yes","value":"Yes"},{"text":"No","value":"No"}],"settings":{"renderfunction":"@atPassFail"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ReadyAt","text":"Ready at","type":"timenow","settings":{"renderfunction":"@atTime"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"PickedUpAt","text":"Picked up at","type":"timenow","settings":{"renderfunction":"@atTime"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"NoteToOwner","text":"Note to owner","type":"text","settings":{"multiline":true,"renderfunction":"@atNotePlain"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"NextGroom","text":"Next groom","type":"date","settings":{"renderfunction":"@atDate"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Sign Off","variant":"plain","settings":{"renderfunction":"@atPageHead","extra":"{\"icon\":\"pen\",\"hpointer\":\"none\",\"hbase\":\"under\"}"}},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"TheOwnerApprovedTheServicesA","text":"The owner approved the services and price.","type":"buttonlist","list":[{"text":"I confirm","value":"I confirm"}],"settings":{"renderfunction":"@atButtons"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Signature","text":"Signature","type":"signature","required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"changeStatus","variant":"plain","text":"Submit","target":"submitted","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"send\"}"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"}]},"tpl":"//js:scvvfb01sfj\n' >>> Button action (Eighteen67 Apps): {\"act\":\"compare\",\"pic\":\"BeforePhoto\",\"pic2\":\"AfterPhoto\",\"out\":\"\",\"open\":\"StillOpen\",\"chg\":\"WhatChanged\",\"made\":[\"StillOpen\",\"WhatChanged\"]}","cfg":{"id":"grm-groom-test","name":"Grooming Check-In Card","short":"Test Groomin","version":5,"color":"#4C5FD7","textcolor":"#FFFFFF","lang":"en","title":"","logo":"","askUser":true,"anon":false,"home":true,"bar":"inside","act":{"m":"#3349D1","i":"#FFFFFF","l":"#4458D5"},"backend":{"kind":"device"},"builder":"122826.1540","nums":{"store":{"kind":"none"},"list":[{"f":"Ticket","k":"TicketFor","counter":"GRM_GROOM","prefix":"TKT-","digits":4,"start":1001,"yearly":false,"tz":"America/Chicago","when":"open","block":5}]},"stage":"test","notify":{"keep":1,"form":"GRM_GROOM"},"wm":{"lay":"rep","tilt":1,"img":"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='486' height='104' viewBox='0 0 486 104'%3E%3Ctext x='121.5' y='33' text-anchor='middle' textLength='199' lengthAdjust='spacingAndGlyphs' font-family='system-ui%2CSegoe UI%2CRoboto%2CNoto Sans%2CArial%2Csans-serif' font-weight='800' font-size='20' fill='%23394B8E'%3EHowlistic Grooming%3C/text%3E%3Ctext x='364.5' y='33' text-anchor='middle' textLength='199' lengthAdjust='spacingAndGlyphs' font-family='system-ui%2CSegoe UI%2CRoboto%2CNoto Sans%2CArial%2Csans-serif' font-weight='800' font-size='20' fill='%23394B8E'%3EHowlistic Grooming%3C/text%3E%3Ctext x='0' y='85' text-anchor='middle' textLength='199' lengthAdjust='spacingAndGlyphs' font-family='system-ui%2CSegoe UI%2CRoboto%2CNoto Sans%2CArial%2Csans-serif' font-weight='800' font-size='20' fill='%23394B8E'%3EHowlistic Grooming%3C/text%3E%3Ctext x='243' y='85' text-anchor='middle' textLength='199' lengthAdjust='spacingAndGlyphs' font-family='system-ui%2CSegoe UI%2CRoboto%2CNoto Sans%2CArial%2Csans-serif' font-weight='800' font-size='20' fill='%23394B8E'%3EHowlistic Grooming%3C/text%3E%3Ctext x='486' y='85' text-anchor='middle' textLength='199' lengthAdjust='spacingAndGlyphs' font-family='system-ui%2CSegoe UI%2CRoboto%2CNoto Sans%2CArial%2Csans-serif' font-weight='800' font-size='20' fill='%23394B8E'%3EHowlistic Grooming%3C/text%3E%3C/svg%3E","w":486,"h":104,"op":0.091,"pop":0.108},"prog":{"k":"bar","n":"all","total":"top","tap":1,"warn":1,"flow":1,"bad":{"EarClean":["No"]}},"face":"clock","skin":{"m":"light","x":{"big":0,"tap":0,"calm":0,"flat":0},"css":"/* Font: Josefin Sans. Copyright 2010 The Josefin Sans Project Authors (https://github.com/ThomasJockin/JosefinSansFont-master). SIL Open Font License 1.1, openfontlicense.org */@font-face{font-family:'Josefin Sans';font-weight:700;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2')}html.ks{--kbg:#F4F5FE;--kb2:#E7EAFB;--ksf:#FDFDFF;--ks2:#F6F7FE;--ks3:#E0E2E9;--kln:#D6D6DB;--kfl:#7D7E88;--kink:#181A2A;--kmut:#61626D;--kp:#3349D1;--kpi:#FFFFFF;--kse:#E85D9E;--ksei:#111111;--kpt:#4458D5;--kst:#C31C6A;--khb:#3349D1;--khi:#FFFFFF;--kgd:#F7C8DE;--ksp:#F7C8DE;--kpl:#7080DF;--kpk:#1F2C7D;--kpg:#212F88;--knb:#243392;--kok:#147138;--kbad:#C8201F;--kwarn:#935800;--ksd:#181A2A;--ta-m:#3349D1!important;--ta-mi:#FFFFFF!important;--ta-ml:#4458D5!important;--kfd:'Josefin Sans',Futura,'Century Gothic',Avenir,'Segoe UI',Roboto,sans-serif;--kfb:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;--kr:14px;background:#F4F5FE url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='38' viewBox='0 0 44 38'%3E%3Cpath d='M0 36L22-2L44 36M0 36H44M20.8 38L22 36L23.2 38' fill='none' stroke='%23E7EAFB' stroke-width='1.6'/%3E%3Cpath d='M16 25L28 25L22 15Z' fill='%23E7EAFB'/%3E%3C/svg%3E\")!important;color:#181A2A;color-scheme:light}html.ks.kd{--kbg:#0C0E1A;--kb2:#1A1D2F;--ksf:#16192C;--ks2:#1F233A;--ks3:#282D4A;--kln:#4A4D5E;--kfl:#727483;--kink:#F0F2FB;--kmut:#A6A8B5;--kp:#6575DD;--kpi:#111111;--kse:#E85D9E;--ksei:#111111;--kpt:#7E8CE2;--kst:#E85D9E;--khb:#6575DD;--khi:#111111;--kgd:#610E35;--ksp:#610E35;--kpl:#939EE7;--kpk:#3D4685;--kpg:#9BA5E9;--knb:#939EE7;--kok:#1CA651;--kbad:#E76766;--kwarn:#D17C00;--ksd:#000000;--ta-m:#6575DD!important;--ta-mi:#111111!important;--ta-ml:#7E8CE2!important;background:#0C0E1A url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='38' viewBox='0 0 44 38'%3E%3Cpath d='M0 36L22-2L44 36M0 36H44M20.8 38L22 36L23.2 38' fill='none' stroke='%231A1D2F' stroke-width='1.6'/%3E%3Cpath d='M16 25L28 25L22 15Z' fill='%231A1D2F'/%3E%3C/svg%3E\")!important;color:#F0F2FB;color-scheme:dark}html.ks body,html.ks.ks .tabapp{background:transparent;color:var(--kink)}html.ks .ta-slim::before{background:var(--kbg)}html.ks.ta-wmon{background-image:none!important}html.ks.ta-wmon .ta-zsvg{background:var(--ksf)}html.ks :is(.ta-body,.ph-body,.ta-box,.ta-bar,.ph-bar){font-family:var(--kfb)}html.ks :is(.ta-bar .t,.ph-bar .t,.ta-name,.ta-box h3,.hd:not(.h-instructions):not(.h-plain):not(.h-warning)){font-family:var(--kfd)}html.ks{font-synthesis:none}html.ks :is(.inp,.ta-in,.ta-di,.stepb,.tilebtn,.submit,.ta-rec,.ta-big,.dgbox,.sec,.ta-acts button,.ta-btns button,.blst .b){border-radius:14px}html.ks .ta-box{border-radius:18px}html.ks .hd:is(.h-group,.h-section,.h-sectionnospacer){border-top:0;border-bottom:0;padding:6px 14px;background:var(--ks2);border:1px solid var(--kln);border-radius:14px;color:var(--kpt)}html.ks .blst .b.on{background:var(--kp);color:var(--kpi);border-color:var(--kpt)}html.ks .submit{background:var(--kp);color:var(--kpi)}html.ks .ta-link{color:var(--kpt)}html.ks .lab .rq{color:var(--kbad)}html.ks .ta-net{background:var(--knb);color:var(--kpi)}html.ks :is(button,a,.inp,.bl,.tilebtn,[tabindex]):focus-visible{outline:3px solid var(--kst);outline-offset:2px}html.ks .cell.ro .inp{background:var(--ks2);color:var(--kmut)}html.ks .inp.ph{color:var(--kmut)}","hc":[1],"hd":"background:linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,0) 60%),linear-gradient(120deg,var(--kp),var(--kpg));border:1px solid rgba(255,255,255,.4);border-radius:20px;box-shadow:0 10px 24px rgba(0,0,0,.2);color:var(--khi);","hi":"var(--khi)","ha":"var(--kgd)","ht":"font-family:var(--kfd);font-weight:700","hz":0,"P":{"l":{"d":false,"r":4.5,"bg":"#F4F5FE","sf":"#FDFDFF","s2":"#F6F7FE","s3":"#E0E2E9","ink":"#181A2A","b2":"#E7EAFB","b3":"#E3E6F4","mut":"#61626D","ln":"#D6D6DB","fl":"#7D7E88","p":"#3349D1","pi":"#FFFFFF","s":"#E85D9E","si":"#111111","pt":"#4458D5","st":"#C31C6A","hb":"#3349D1","hi":"#FFFFFF","ok":"#147138","bad":"#C8201F","warn":"#935800","pl":"#7080DF","pk":"#1F2C7D","pg":"#212F88","gd":"#F7C8DE","sp":"#F7C8DE","nb":"#243392","sd":"#181A2A","bar":"#3349D1","k":"k_prisml#4C5FD7#E85D9E#E3E6F4","v":{"--kbg":"#F4F5FE","--kb2":"#E7EAFB","--ksf":"#FDFDFF","--ks2":"#F6F7FE","--ks3":"#E0E2E9","--kln":"#D6D6DB","--kfl":"#7D7E88","--kink":"#181A2A","--kmut":"#61626D","--kp":"#3349D1","--kpi":"#FFFFFF","--kse":"#E85D9E","--ksei":"#111111","--kpt":"#4458D5","--kst":"#C31C6A","--khb":"#3349D1","--khi":"#FFFFFF","--kgd":"#F7C8DE","--ksp":"#F7C8DE","--kpl":"#7080DF","--kpk":"#1F2C7D","--kpg":"#212F88","--knb":"#243392","--kok":"#147138","--kbad":"#C8201F","--kwarn":"#935800","--ksd":"#181A2A"}},"d":{"d":true,"r":4.5,"bg":"#0C0E1A","sf":"#16192C","s2":"#1F233A","s3":"#282D4A","ink":"#F0F2FB","b2":"#1A1D2F","b3":"#171C35","mut":"#A6A8B5","ln":"#4A4D5E","fl":"#727483","p":"#6575DD","pi":"#111111","s":"#E85D9E","si":"#111111","pt":"#7E8CE2","st":"#E85D9E","hb":"#6575DD","hi":"#111111","ok":"#1CA651","bad":"#E76766","warn":"#D17C00","pl":"#939EE7","pk":"#3D4685","pg":"#9BA5E9","gd":"#610E35","sp":"#610E35","nb":"#939EE7","sd":"#000000","bar":"#6575DD","k":"k_prismd#4C5FD7#E85D9E#171C35","v":{"--kbg":"#0C0E1A","--kb2":"#1A1D2F","--ksf":"#16192C","--ks2":"#1F233A","--ks3":"#282D4A","--kln":"#4A4D5E","--kfl":"#727483","--kink":"#F0F2FB","--kmut":"#A6A8B5","--kp":"#6575DD","--kpi":"#111111","--kse":"#E85D9E","--ksei":"#111111","--kpt":"#7E8CE2","--kst":"#E85D9E","--khb":"#6575DD","--khi":"#111111","--kgd":"#610E35","--ksp":"#610E35","--kpl":"#939EE7","--kpk":"#3D4685","--kpg":"#9BA5E9","--knb":"#939EE7","--kok":"#1CA651","--kbad":"#E76766","--kwarn":"#D17C00","--ksd":"#000000"}}}}}};
TABSKIN.set(APP.cfg.skin);
TABRT.boot(APP, document.getElementById("app"));
