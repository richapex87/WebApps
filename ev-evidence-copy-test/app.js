/* Evidence Log (from the computer), version 1, made with the Eighteen67 App Studio 010127.1243. The app, its scripts and the web app settings. */
(function (id, names, make) { [TPL, TPLA].forEach(function (e) { e.ready(id, names, make); }); })("s1b061a31ku7", ["@tabLooks","@recNumbers","@recNoLook","@tabAddrCollectedAt","@tabAdrAsk","@tabAdrFind","@tabAdrSame","@tabAdrLike","@tabAdrGap","@tabAdrPlace","@tabAdrState","@tabAdrPlain","@tabWebWhy","@tabUrlPart","@zzThemeCodeMarker","@thmTheme","@tr","@thmSemPick","@thmColor","@thmHex","@thmFixColor","@thmStyle","@thmRadius","@thmTint","@thmLum","@thmBgOf","@thmInk","@thmBtnS","@thmBtn","@thmExtra","@thmEmpty","@thmSem","@thmSemIcon","@thmMark","@thmLayout","@thmFont","@thmMonth","@thmDate","@thmTime","@thmReq","@thmNote","@thmIcon","@thmIcBuiltin","@atPageTile","@atActionButton","@atPassFail","@atChip","@atNote","@atNotePlain","@atNotePrint","@atInitials","@atBarcode","@atDateTime","*LOAD","*button_CHECKADDRESS","*changed_CollectedAt"], function ($R) {"use strict";
var form=$R.form,shared=$R.shared,record=$R.record,user=$R.user,app=$R.app,str=$R.str,num=$R.num,add=$R.add,at=$R.at,must=$R.must,row=$R.row,cannotRun=$R.cannotRun,isDefined=$R.isDefined,on=$R.on,console=$R.console,split=$R.split,replace=$R.replace,arrayIndexOf=$R.arrayIndexOf,arrayJoin=$R.arrayJoin,indexOf=$R.indexOf,substr=$R.substr,pick=$R.pick,formatNumber=$R.formatNumber,isNumber=$R.isNumber,round=$R.round,random=$R.random,formatDate=$R.formatDate,friendlyDate=$R.friendlyDate,dateMs=$R.dateMs,dateDifference=$R.dateDifference,distance=$R.distance,formatText=$R.formatText,encodeURIComponent=$R.encodeURIComponent,showMessage=$R.showMessage,showConfirm=$R.showConfirm,showChoice=$R.showChoice,wait=$R.wait,httpRequest=$R.httpRequest,httpGet=$R.httpGet,serverRequest=$R.serverRequest,startGps=$R.startGps,stopGps=$R.stopGps,getPosition=$R.getPosition,getAddress=$R.getAddress,imageData=$R.imageData,sendEmail=$R.sendEmail,printForm=$R.printForm,openLink=$R.openLink,goTo=$R.goTo,$swap=$R.$swap,$K=$R.$K,$t=$R.$t,$arg=$R.$arg,$mf=$R.$mf,$mv=$R.$mv,$st=$R.$st,$e=$R.$e,$ea=$R.$ea,Math=$R.Math,JSON=$R.JSON,Object=$R.Object,parseInt=$R.parseInt,parseFloat=$R.parseFloat,isNaN=$R.isNaN,isFinite=$R.isFinite,decodeURIComponent=$R.decodeURIComponent,encodeURI=$R.encodeURI,decodeURI=$R.decodeURI,Date=$R.Date,Number=$R.Number,String=$R.String,Boolean=$R.Boolean,Array=$R.Array,Map=$R.Map,Set=$R.Set,RegExp=$R.RegExp,Error=$R.Error,Promise=$R.Promise,Intl=$R.Intl;
return (function(){
function tabLooks() {$t();
  // Styled block looks, so the Eighteen67 App Studio can change a block later (comments only; nothing runs)
  // tbkei5nvf {"id":"split","o":{"title":"Evidence Log","sub":"Item-by-item evidence intake with chain of custody.","word":"Evidence and property","icon":"fingerprint","font":"clean","size":"l","align":"left","corner":"rounded","shadow":true,"ipos":"left","iscale":"100","icol":"auto"},"v":{"side":"left"}}
  return "";
;return "";}
function recNumbers(arg1 = "") {$t();
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"LogID","k":"LogIDFor","c":"","p":"EV-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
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
    let rnNow = str(form.LogID);
    let rnPart = split(str(form.LogIDFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.LogID = "";
        form.LogIDFor = "hidden";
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
        form.LogIDFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.LogIDFor = rnId;
    }
    if (rnNew == 2) {
      form.LogID = "";
      if (rnId == "") {
        form.LogIDFor = "new";
      } else {
        form.LogIDFor = rnId;
      }
      if (rnOld != "") {
        form.LogIDFor = str(form.LogIDFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.LogID = "TEST-0001";
      } else {
        form.LogID = "TEST-" + substr(random() + "0000", 2, 4);
      }
      if (rnOld != "" && rnId != "builder-preview") {
        rnSay = rnSay + "|" + rnOld;
      }
    }
    if (rnSay != "") {
      let rnT = "Record number";
      let rnM = "This record had a number typed in: ";
      let rnM2 = ". It now gets its own from the counter, so no two records can share one.";
      showMessage(rnT, rnM + arrayJoin(split(substr(rnSay, 1, 200), "|"), ", ") + rnM2, "OK");
    }
  }
  return "";
;return "";}
async function recNumbers$a(arg1 = "") {$t();
  // RECNUM {"v":1,"st":{"kind":"none"},"L":[{"f":"LogID","k":"LogIDFor","c":"","p":"EV-","d":4,"s":1001,"y":0,"tz":"America/Chicago","w":"open","b":5,"h":0}]}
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
    let rnNow = str(form.LogID);
    let rnPart = split(str(form.LogIDFor) + "|", "|");
    let rnKey = str(rnPart[0]);
    let rnNew = 0;
    let rnOld = "";
    let rnShown = 1;
    if (rnShown == 0) {
      if (rnKey != "" || rnSaved == "") {
        form.LogID = "";
        form.LogIDFor = "hidden";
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
        form.LogIDFor = rnId;
      }
    } else if (rnKey == "new" && rnId != "") {
      form.LogIDFor = rnId;
    }
    if (rnNew == 2) {
      form.LogID = "";
      if (rnId == "") {
        form.LogIDFor = "new";
      } else {
        form.LogIDFor = rnId;
      }
      if (rnOld != "") {
        form.LogIDFor = str(form.LogIDFor) + "|" + rnOld;
      }
    }
    if (rnNew > 0) {
      if (rnId == "builder-preview") {
        form.LogID = "TEST-0001";
      } else {
        form.LogID = "TEST-" + substr(random() + "0000", 2, 4);
      }
      if (rnOld != "" && rnId != "builder-preview") {
        rnSay = rnSay + "|" + rnOld;
      }
    }
    if (rnSay != "") {
      let rnT = "Record number";
      let rnM = "This record had a number typed in: ";
      let rnM2 = ". It now gets its own from the counter, so no two records can share one.";
      await showMessage(rnT, rnM + arrayJoin(split(substr(rnSay, 1, 200), "|"), ", ") + rnM2, "OK");
    }
  }
  return "";
;return "";}
function recNoLook(arg1 = "") {$t(); //#!render:Record Number
  // Record number, written by the builder: the number, or that it is pending
  let nlV = str(arg1);
  let nlK = str(form.LogIDFor);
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
function tabAddrCollectedAt() {$t();
  // >>> Address check (Eighteen67 App Studio): {"mode":"geo","fn":"@tabAddrCollectedAt","src":["CollectedAt"],"run":"button","out":{"MatchedAddress":"MatchedAddress","Latitude":"Latitude","Longitude":"Longitude","County":"County","CheckedBy":"CheckedBy"},"btn":"CHECKADDRESS","btnText":"Check address"}
  let adrQ = "";
  if (form.CollectedAt != "") {
    adrQ = adrQ + str(form.CollectedAt) + " ";
  }
  form.MatchedAddress = "";
  form.Latitude = "";
  form.Longitude = "";
  form.County = "";
  form.CheckedBy = "";
  if (adrQ == "") {
    showMessage("Address check", "Type the address first, then check it.", "OK");
  } else {
    let adrA = JSON.parse(tabAdrAsk(adrQ, "auto"));
    if (adrA.ok == 1) {
      form.MatchedAddress = adrA.MatchedAddress;
      form.Latitude = adrA.Latitude;
      form.Longitude = adrA.Longitude;
      form.County = adrA.County;
      form.CheckedBy = adrA.CheckedBy;
    } else {
      showMessage("Address check", adrA.say, "OK");
    }
  }
;return "";}
async function tabAddrCollectedAt$a() {$t();
  // >>> Address check (Eighteen67 App Studio): {"mode":"geo","fn":"@tabAddrCollectedAt","src":["CollectedAt"],"run":"button","out":{"MatchedAddress":"MatchedAddress","Latitude":"Latitude","Longitude":"Longitude","County":"County","CheckedBy":"CheckedBy"},"btn":"CHECKADDRESS","btnText":"Check address"}
  let adrQ = "";
  if (form.CollectedAt != "") {
    adrQ = adrQ + str(form.CollectedAt) + " ";
  }
  form.MatchedAddress = "";
  form.Latitude = "";
  form.Longitude = "";
  form.County = "";
  form.CheckedBy = "";
  if (adrQ == "") {
    await showMessage("Address check", "Type the address first, then check it.", "OK");
  } else {
    let adrA = JSON.parse(await tabAdrAsk$a(adrQ, "auto"));
    if (adrA.ok == 1) {
      form.MatchedAddress = adrA.MatchedAddress;
      form.Latitude = adrA.Latitude;
      form.Longitude = adrA.Longitude;
      form.County = adrA.County;
      form.CheckedBy = adrA.CheckedBy;
    } else {
      await showMessage("Address check", adrA.say, "OK");
    }
  }
;return "";}
function tabAdrAsk(arg1 = "", arg2 = "") {$t();
  let aaR, aaX, aaY, aaF;
  // Address check (Eighteen67 App Studio): asks an address service, then a second one where there is one, and looks for the street that was meant
  let aaQ = str(arg1);
  let aaHow = str(arg2);
  let aaS = tabAdrPlain(aaQ);
  let adrWeb = 1;
  let aaOk = 0;
  let aaNo = 0;
  let aaMa = "";
  let aaLa = "";
  let aaLo = "";
  let aaCo = "";
  let aaTr = "";
  let aaBy = "";
  let aaNear = "";
  let aaSc = 0;
  let aaWhy = "";
  let aaSay = "";
  let aaA = "osm";
  let aaB = "";
  if (adrWeb == 1) {
    aaA = "census";
    aaB = "osm";
  }
  for (let aaN = 1; aaN <= 2; aaN++) {$t();
    let aaGo = aaA;
    if (aaN == 2) {
      aaGo = aaB;
    }
    if (aaOk == 1) {
      aaGo = "";
    }
    if (aaGo == "census") {
      aaR = httpRequest("GET", "https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?address=" + str(tabUrlPart(aaQ)) + "&benchmark=Public_AR_Current&vintage=Current_Current&layers=Counties,Census%20Tracts&format=json", 15000, "", "Accept: application/json");
      let aaT = "";
      if (aaR?.responseText != null) {
        aaT = str(aaR.responseText);
      }
      if (indexOf(aaT, "matchedAddress") > -1) {
        let aaJ = JSON.parse(aaT);
        let aaM = aaJ.result.addressMatches[0];
        aaMa = aaM.matchedAddress;
        aaLa = aaM.coordinates.y;
        aaLo = aaM.coordinates.x;
        if (aaM?.geographies?.Counties != null) {
          aaCo = aaM.geographies.Counties[0].NAME;
        }
        let aaK = indexOf(aaT, 'Census Tracts":');
        if (aaK > -1) {
          aaX = substr(aaT, aaK, 4000);
          aaK = indexOf(aaX, '"NAME"');
          if (aaK > -1) {
            aaX = substr(aaX, aaK + 6, 200);
            let aaP = split(aaX, '"');
            aaTr = aaP[1];
          }
        }
        aaBy = "US Census Bureau";
        aaOk = 1;
      } else if (indexOf(aaT, "addressMatches") > -1) {
        aaNo = 1;
      } else {
        aaY = tabWebWhy(aaR, "The US Census address service");
        if (indexOf(aaWhy, aaY) < 0) {
          aaWhy = aaWhy + " " + str(aaY);
        }
      }
    } else if (aaGo == "osm") {
      aaF = tabAdrFind(aaS, substr(aaS, 1, 400), 0);
      aaR = aaF.r;
      if (aaF.no == 1) {
        aaNo = 1;
        aaNear = aaF.near;
        aaSc = aaF.score;
        if (aaF.ok == 1) {
          aaMa = aaF.text;
          aaLa = aaF.la;
          aaLo = aaF.lo;
          aaCo = aaF.co;
          aaBy = "OpenStreetMap contributors";
          aaOk = 1;
        }
      } else {
        aaY = tabWebWhy(aaR, "The OpenStreetMap address search");
        if (indexOf(aaWhy, aaY) < 0) {
          aaWhy = aaWhy + " " + str(aaY);
        }
      }
    }
  }
  let aaHn = "";
  if (aaOk == 0 && aaNo == 1 && aaSc < 300) {
    let aaW = split(aaS, " ");
    if (aaW.length > 2) {
      if (indexOf("0123456789", substr(aaW[1], 0, 1)) > -1) {
        aaHn = aaW[1];
      }
    }
    if (aaHn != "") {
      aaF = tabAdrFind(aaS, substr(aaS, aaHn.length + 2, 400), 1);
      if (aaF.score > aaSc) {
        aaNear = aaF.near;
        aaSc = aaF.score;
        aaX = str(aaHn) + " " + str(aaF.street);
        aaF = tabAdrFind(tabAdrPlain(aaX), aaX, 0);
        if (aaF.ok == 1) {
          aaNear = aaF.text;
          aaSc = 300;
        }
      }
    }
  }
  if (aaOk == 0) {
    if (aaNo == 1) {
      aaSay = "That address was not found. Check the street number, street name, city, state and ZIP code.";
      if (aaNear != "") {
        aaSay = "That address was not found. Did you mean " + str(aaNear) + "? Correct the address and check it again.";
      }
      if (aaSc > 99 && aaSc < 300 && aaHn != "") {
        aaSay = "Number " + str(aaHn) + " was not found on " + str(aaNear) + ". Check the street number.";
        aaNear = "";
      }
    } else {
      aaSay = "The address could not be checked." + aaWhy;
    }
  }
  return JSON.stringify({ ok: aaOk, no: aaNo, say: aaSay, near: aaNear, why: aaWhy, MatchedAddress: aaMa, Latitude: aaLa, Longitude: aaLo, County: aaCo, Tract: aaTr, CheckedBy: aaBy });
;return "";}
async function tabAdrAsk$a(arg1 = "", arg2 = "") {$t();
  let aaR, aaX, aaY, aaF;
  // Address check (Eighteen67 App Studio): asks an address service, then a second one where there is one, and looks for the street that was meant
  let aaQ = str(arg1);
  let aaHow = str(arg2);
  let aaS = tabAdrPlain(aaQ);
  let adrWeb = 1;
  let aaOk = 0;
  let aaNo = 0;
  let aaMa = "";
  let aaLa = "";
  let aaLo = "";
  let aaCo = "";
  let aaTr = "";
  let aaBy = "";
  let aaNear = "";
  let aaSc = 0;
  let aaWhy = "";
  let aaSay = "";
  let aaA = "osm";
  let aaB = "";
  if (adrWeb == 1) {
    aaA = "census";
    aaB = "osm";
  }
  for (let aaN = 1; aaN <= 2; aaN++) {$t();
    let aaGo = aaA;
    if (aaN == 2) {
      aaGo = aaB;
    }
    if (aaOk == 1) {
      aaGo = "";
    }
    if (aaGo == "census") {
      aaR = await httpRequest("GET", "https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?address=" + str(tabUrlPart(aaQ)) + "&benchmark=Public_AR_Current&vintage=Current_Current&layers=Counties,Census%20Tracts&format=json", 15000, "", "Accept: application/json");
      let aaT = "";
      if (aaR?.responseText != null) {
        aaT = str(aaR.responseText);
      }
      if (indexOf(aaT, "matchedAddress") > -1) {
        let aaJ = JSON.parse(aaT);
        let aaM = aaJ.result.addressMatches[0];
        aaMa = aaM.matchedAddress;
        aaLa = aaM.coordinates.y;
        aaLo = aaM.coordinates.x;
        if (aaM?.geographies?.Counties != null) {
          aaCo = aaM.geographies.Counties[0].NAME;
        }
        let aaK = indexOf(aaT, 'Census Tracts":');
        if (aaK > -1) {
          aaX = substr(aaT, aaK, 4000);
          aaK = indexOf(aaX, '"NAME"');
          if (aaK > -1) {
            aaX = substr(aaX, aaK + 6, 200);
            let aaP = split(aaX, '"');
            aaTr = aaP[1];
          }
        }
        aaBy = "US Census Bureau";
        aaOk = 1;
      } else if (indexOf(aaT, "addressMatches") > -1) {
        aaNo = 1;
      } else {
        aaY = tabWebWhy(aaR, "The US Census address service");
        if (indexOf(aaWhy, aaY) < 0) {
          aaWhy = aaWhy + " " + str(aaY);
        }
      }
    } else if (aaGo == "osm") {
      aaF = await tabAdrFind$a(aaS, substr(aaS, 1, 400), 0);
      aaR = aaF.r;
      if (aaF.no == 1) {
        aaNo = 1;
        aaNear = aaF.near;
        aaSc = aaF.score;
        if (aaF.ok == 1) {
          aaMa = aaF.text;
          aaLa = aaF.la;
          aaLo = aaF.lo;
          aaCo = aaF.co;
          aaBy = "OpenStreetMap contributors";
          aaOk = 1;
        }
      } else {
        aaY = tabWebWhy(aaR, "The OpenStreetMap address search");
        if (indexOf(aaWhy, aaY) < 0) {
          aaWhy = aaWhy + " " + str(aaY);
        }
      }
    }
  }
  let aaHn = "";
  if (aaOk == 0 && aaNo == 1 && aaSc < 300) {
    let aaW = split(aaS, " ");
    if (aaW.length > 2) {
      if (indexOf("0123456789", substr(aaW[1], 0, 1)) > -1) {
        aaHn = aaW[1];
      }
    }
    if (aaHn != "") {
      aaF = await tabAdrFind$a(aaS, substr(aaS, aaHn.length + 2, 400), 1);
      if (aaF.score > aaSc) {
        aaNear = aaF.near;
        aaSc = aaF.score;
        aaX = str(aaHn) + " " + str(aaF.street);
        aaF = await tabAdrFind$a(tabAdrPlain(aaX), aaX, 0);
        if (aaF.ok == 1) {
          aaNear = aaF.text;
          aaSc = 300;
        }
      }
    }
  }
  if (aaOk == 0) {
    if (aaNo == 1) {
      aaSay = "That address was not found. Check the street number, street name, city, state and ZIP code.";
      if (aaNear != "") {
        aaSay = "That address was not found. Did you mean " + str(aaNear) + "? Correct the address and check it again.";
      }
      if (aaSc > 99 && aaSc < 300 && aaHn != "") {
        aaSay = "Number " + str(aaHn) + " was not found on " + str(aaNear) + ". Check the street number.";
        aaNear = "";
      }
    } else {
      aaSay = "The address could not be checked." + aaWhy;
    }
  }
  return JSON.stringify({ ok: aaOk, no: aaNo, say: aaSay, near: aaNear, why: aaWhy, MatchedAddress: aaMa, Latitude: aaLa, Longitude: aaLo, County: aaCo, Tract: aaTr, CheckedBy: aaBy });
;return "";}
function tabAdrFind(afQ = "", arg2 = "", arg3 = "") {$t();
  // Address check (Eighteen67 App Studio): asks OpenStreetMap (typed as plain words, what to ask, 1 for streets only)
  let afU = "https://photon.komoot.io/api/?limit=8&lang=en&q=" + str(tabUrlPart(substr(arg2, 0, 400)));
  if (arg3 == 1) {
    afU = afU + "&osm_tag=highway";
  }
  let afO = { ok: 0, no: 0, near: "", street: "", score: 0, text: "", la: "", lo: "", co: "" };
  let afR = httpRequest("GET", afU, 15000, "", "Accept: application/json");
  afO.r = afR;
  let afT = "";
  if (afR?.responseText != null) {
    afT = str(afR.responseText);
  }
  if (indexOf(afT, '"features"') > -1) {
    afO.no = 1;
  }
  if (indexOf(afT, '"features"') > -1 && indexOf(afT, '"geometry"') > -1) {
    let afJ = JSON.parse(afT);
    for (let afI = 0; afI < afJ.features.length; afI++) {$t();
      let afP = afJ.features[$K(afI)].properties;
      let afH = "";
      if (afP?.housenumber != null) {
        afH = str(afP.housenumber);
      }
      let afS = "";
      if (afP?.street != null) {
        afS = str(afP.street);
      }
      let afN = "";
      if (afP?.name != null) {
        afN = str(afP.name);
      }
      let afK = "";
      if (afP?.osm_key != null) {
        afK = str(afP.osm_key);
      }
      let afC = "";
      if (afP?.city != null) {
        afC = str(afP.city);
      }
      let afD = "";
      if (afP?.district != null) {
        afD = str(afP.district);
      }
      let afZ = "";
      if (afP?.postcode != null) {
        afZ = str(afP.postcode);
      }
      let afA = "";
      if (afP?.state != null) {
        afA = str(afP.state);
      }
      let afY = "";
      if (afP?.county != null) {
        afY = str(afP.county);
      }
      if (afC == "") {
        afC = afD;
      }
      if (afS == "" && afK == "highway") {
        afS = afN;
        afH = "";
      }
      if (afO.ok == 0 && afS != "") {
        let afB = tabAdrState(afA);
        if (afB == "") {
          afB = afA;
        }
        let afX = afH + " " + afS + ", " + afC + ", " + str(afB) + " " + afZ;
        if (afH != "" && tabAdrSame(afQ, afH, afS, afC + "|" + afD, afZ, afA) == 1) {
          afO.ok = 1;
          afO.text = afX;
          afO.co = afY;
          let afG = afJ.features[$K(afI)].geometry;
          afO.la = afG.coordinates[1];
          afO.lo = afG.coordinates[0];
        } else if (tabAdrPlace(afQ, afC + "|" + afD, afZ, afA) == 1) {
          let afV = tabAdrLike(afQ, afS, afC + "|" + afD);
          if (afV > 0) {
            afX = afS + ", " + afC + ", " + str(afB);
            if (afH != "" && indexOf(afQ, tabAdrPlain(afH)) > -1) {
              afV = add(afV, 300);
              afX = afH + " " + afX + " " + afZ;
            }
            if (afV > afO.score) {
              afO.score = afV;
              afO.near = afX;
              afO.street = afS + " " + afC + " " + str(afB);
            }
          }
        }
      }
    }
  }
  return afO;
;return "";}
async function tabAdrFind$a(afQ = "", arg2 = "", arg3 = "") {$t();
  // Address check (Eighteen67 App Studio): asks OpenStreetMap (typed as plain words, what to ask, 1 for streets only)
  let afU = "https://photon.komoot.io/api/?limit=8&lang=en&q=" + str(tabUrlPart(substr(arg2, 0, 400)));
  if (arg3 == 1) {
    afU = afU + "&osm_tag=highway";
  }
  let afO = { ok: 0, no: 0, near: "", street: "", score: 0, text: "", la: "", lo: "", co: "" };
  let afR = await httpRequest("GET", afU, 15000, "", "Accept: application/json");
  afO.r = afR;
  let afT = "";
  if (afR?.responseText != null) {
    afT = str(afR.responseText);
  }
  if (indexOf(afT, '"features"') > -1) {
    afO.no = 1;
  }
  if (indexOf(afT, '"features"') > -1 && indexOf(afT, '"geometry"') > -1) {
    let afJ = JSON.parse(afT);
    for (let afI = 0; afI < afJ.features.length; afI++) {$t();
      let afP = afJ.features[$K(afI)].properties;
      let afH = "";
      if (afP?.housenumber != null) {
        afH = str(afP.housenumber);
      }
      let afS = "";
      if (afP?.street != null) {
        afS = str(afP.street);
      }
      let afN = "";
      if (afP?.name != null) {
        afN = str(afP.name);
      }
      let afK = "";
      if (afP?.osm_key != null) {
        afK = str(afP.osm_key);
      }
      let afC = "";
      if (afP?.city != null) {
        afC = str(afP.city);
      }
      let afD = "";
      if (afP?.district != null) {
        afD = str(afP.district);
      }
      let afZ = "";
      if (afP?.postcode != null) {
        afZ = str(afP.postcode);
      }
      let afA = "";
      if (afP?.state != null) {
        afA = str(afP.state);
      }
      let afY = "";
      if (afP?.county != null) {
        afY = str(afP.county);
      }
      if (afC == "") {
        afC = afD;
      }
      if (afS == "" && afK == "highway") {
        afS = afN;
        afH = "";
      }
      if (afO.ok == 0 && afS != "") {
        let afB = tabAdrState(afA);
        if (afB == "") {
          afB = afA;
        }
        let afX = afH + " " + afS + ", " + afC + ", " + str(afB) + " " + afZ;
        if (afH != "" && tabAdrSame(afQ, afH, afS, afC + "|" + afD, afZ, afA) == 1) {
          afO.ok = 1;
          afO.text = afX;
          afO.co = afY;
          let afG = afJ.features[$K(afI)].geometry;
          afO.la = afG.coordinates[1];
          afO.lo = afG.coordinates[0];
        } else if (tabAdrPlace(afQ, afC + "|" + afD, afZ, afA) == 1) {
          let afV = tabAdrLike(afQ, afS, afC + "|" + afD);
          if (afV > 0) {
            afX = afS + ", " + afC + ", " + str(afB);
            if (afH != "" && indexOf(afQ, tabAdrPlain(afH)) > -1) {
              afV = add(afV, 300);
              afX = afH + " " + afX + " " + afZ;
            }
            if (afV > afO.score) {
              afO.score = afV;
              afO.near = afX;
              afO.street = afS + " " + afC + " " + str(afB);
            }
          }
        }
      }
    }
  }
  return afO;
;return "";}
function tabAdrSame(asQ = "", arg2 = "", arg3 = "", arg4 = "", arg5 = "", arg6 = "") {$t();
  let asC;
  // Address check (Eighteen67 App Studio): 1 when a found address is the typed one (typed, number, street, places, ZIP, state)
  let asOk = 0;
  let asHn = tabAdrPlain(arg2);
  let asSt = tabAdrPlain(arg3);
  if (asHn != " " && asSt != " " && indexOf(asQ, asHn) > -1) {
    let asW = split(asSt, " ");
    let asN = 0;
    let asHit = 0;
    for (let asI = 0; asI < asW.length; asI++) {$t();
      asC = " " + str(asW[$K(asI)]) + " ";
      if (asC != "  " && indexOf(" street st avenue ave av road rd drive dr boulevard blvd lane ln court ct place pl way terrace ter circle cir highway hwy parkway pkwy square sq trail trl north n south s east e west w northeast ne northwest nw southeast se southwest sw the saint ", asC) < 0) {
        asN = asN + 1;
        if (indexOf(asQ, asC) > -1) {
          asHit = 1;
        }
      }
    }
    if (asN == 0) {
      asHit = 1;
    }
    let asT = split(asQ, asHn);
    asW = split(str(asT[1]), " ");
    let asM = 0;
    let asB = 0;
    let asE = 0;
    for (let asI = 0; asI < asW.length; asI++) {$t();
      asC = " " + str(asW[$K(asI)]) + " ";
      if (asE == 0 && asC != "  ") {
        if (indexOf(" street st avenue ave av road rd drive dr boulevard blvd lane ln court ct place pl way terrace ter circle cir highway hwy parkway pkwy square sq trail trl ", asC) > -1) {
          if (asM > 0) {
            asE = 1;
          }
        } else if (indexOf(" street st avenue ave av road rd drive dr boulevard blvd lane ln court ct place pl way terrace ter circle cir highway hwy parkway pkwy square sq trail trl north n south s east e west w northeast ne northwest nw southeast se southwest sw the saint  jr junior sr senior doctor mount mt fort ft us route ", asC) < 0) {
          asM = asM + 1;
          if (indexOf(asSt, asC) < 0) {
            asB = 1;
          }
        }
      }
    }
    if (asE == 1 && asB == 1) {
      asHit = 0;
    }
    let asD = split("north n,south s,east e,west w,northeast ne,northwest nw,southeast se,southwest sw", ",");
    let asDs = 0;
    let asDq = 0;
    let asDb = 0;
    for (let asI = 0; asI < asD.length; asI++) {$t();
      let asP = split(asD[$K(asI)], " ");
      let asX = 0;
      let asY = 0;
      if (indexOf(asSt, " " + str(asP[0]) + " ") > -1 || indexOf(asSt, " " + str(asP[1]) + " ") > -1) {
        asX = 1;
      }
      if (indexOf(asQ, " " + str(asP[0]) + " ") > -1 || indexOf(asQ, " " + str(asP[1]) + " ") > -1) {
        asY = 1;
      }
      asDs = asDs + asX;
      asDq = asDq + asY;
      asDb = asDb + asX * asY;
    }
    if (asDs > 0 && asDq > 0 && asDb == 0) {
      asHit = 0;
    }
    let asPl = tabAdrPlace(asQ, arg4, arg5, arg6);
    if (asHit == 1 && asPl == 1) {
      asOk = 1;
    }
  }
  return asOk;
;return "";}
function tabAdrLike(arg1 = "", arg2 = "", arg3 = "") {$t();
  let alD;
  // Address check (Eighteen67 App Studio): how alike a found street is to the typed one, spelling slips allowed (typed, street, places)
  let alQ = split(arg1, " ");
  let alT = tabAdrPlain(arg2);
  let alS = split(alT, " ");
  let alC = tabAdrPlain(arrayJoin(split(str(arg3), "|"), " "));
  let alH = 0;
  let alB = 0;
  let alF = 0;
  let alR = 0;
  for (let alI = 0; alI < alS.length; alI++) {$t();
    let alW = str(alS[$K(alI)]);
    if (alW != "" && indexOf(" street st avenue ave av road rd drive dr boulevard blvd lane ln court ct place pl way terrace ter circle cir highway hwy parkway pkwy square sq trail trl north n south s east e west w northeast ne northwest nw southeast se southwest sw the saint  jr junior sr senior doctor mount mt fort ft us route ", " " + alW + " ") < 0) {
      let alG = 9;
      for (let alJ = 0; alJ < alQ.length; alJ++) {$t();
        let alV = str(alQ[$K(alJ)]);
        if (alG > 0 && alV != "" && indexOf(" street st avenue ave av road rd drive dr boulevard blvd lane ln court ct place pl way terrace ter circle cir highway hwy parkway pkwy square sq trail trl north n south s east e west w northeast ne northwest nw southeast se southwest sw the saint ", " " + alV + " ") < 0) {
          if (alV == alW) {
            alG = 0;
          } else if (substr(alV, 0, 1) == substr(alW, 0, 1) || alW.length > 5) {
            if (indexOf(alC, " " + alV + " ") < 0) {
              alD = tabAdrGap(alV, alW);
              if (alD < alG) {
                alG = alD;
              }
            }
          }
        }
      }
      let alM = 0;
      if (alW.length > 5) {
        alM = 2;
      } else if (alW.length > 3) {
        alM = 1;
      }
      if (alG == 0 && indexOf(alC, " " + alW + " ") > -1 && split(arg1, " " + alW).length < 3) {
        alG = 9;
      }
      if (alG <= alM) {
        alH = alH + 1;
        alF = add(alF, alG);
      } else {
        alB = alB + 1;
      }
    }
  }
  if (alH > alB) {
    alR = 100 - 10 * alF - 15 * alB;
    alD = split("north n,south s,east e,west w,northeast ne,northwest nw,southeast se,southwest sw,avenue ave,street st,boulevard blvd,road rd,drive dr,lane ln,court ct,place pl", ",");
    for (let alI = 0; alI < alD.length; alI++) {$t();
      let alP = split(alD[$K(alI)], " ");
      if ((indexOf(alT, " " + str(alP[0]) + " ") > -1 || indexOf(alT, " " + str(alP[1]) + " ") > -1) && (indexOf(arg1, " " + str(alP[0]) + " ") > -1 || indexOf(arg1, " " + str(alP[1]) + " ") > -1)) {
        alR = alR + 1;
      }
    }
  }
  return alR;
;return "";}
function tabAdrGap(arg1 = "", arg2 = "") {$t();
  // Address check (Eighteen67 App Studio): how many letters in the middle of two words differ
  let agA = str(arg1);
  let agB = str(arg2);
  let agL = agA.length;
  let agM = agB.length;
  let agN = agL;
  let agX = agM;
  if (agM < agL) {
    agN = agM;
    agX = agL;
  }
  let agP = 0;
  let agS = 0;
  let agG = 1;
  for (let agI = 0; agI < agN; agI++) {$t();
    if (agG == 1) {
      if (substr(agA, agI, 1) == substr(agB, agI, 1)) {
        agP = agP + 1;
      } else {
        agG = 0;
      }
    }
  }
  agG = 1;
  if (agN > agP) {
    for (let agI = 1; agI <= agN - agP; agI++) {$t();
      if (agG == 1) {
        if (substr(agA, agL - agI, 1) == substr(agB, agM - agI, 1)) {
          agS = agS + 1;
        } else {
          agG = 0;
        }
      }
    }
  }
  return agX - agP - agS;
;return "";}
function tabAdrPlace(asQ = "", arg2 = "", arg3 = "", arg4 = "") {$t();
  // Address check (Eighteen67 App Studio): 1 when a found place is in the typed address (typed, places, ZIP, state)
  let asPl = 0;
  let asZ = str(arg3);
  if (asZ != "") {
    if (indexOf(asQ, tabAdrPlain(asZ)) > -1 || indexOf(asQ, " " + substr(asZ, 0, 5) + " ") > -1) {
      asPl = 1;
    }
  }
  if (asPl == 0) {
    let asS = str(arg4);
    let asA = tabAdrState(asS);
    let asG = 0;
    if (asA == "") {
      asG = 1;
    } else if (indexOf(asQ, " " + str(asA).toLowerCase() + " ") > -1 || indexOf(asQ, tabAdrPlain(asS)) > -1) {
      asG = 1;
    }
    let asT = split(str(arg2), "|");
    for (let asI = 0; asI < asT.length; asI++) {$t();
      let asC = tabAdrPlain(asT[$K(asI)]);
      if (asG == 1 && asC != " " && indexOf(asQ, asC) > -1) {
        asPl = 1;
      }
    }
  }
  return asPl;
;return "";}
function tabAdrState(arg1 = "") {$t();
  // Address check (Eighteen67 App Studio): the two letters of a US state or Canadian province, or nothing
  let atL = "";
  atL = atL + ";Alabama=AL;Alaska=AK;Arizona=AZ;Arkansas=AR;California=CA;Colorado=CO;Connecticut=CT;Delaware=DE;District of Columbia=DC;Florida=FL;Georgia=GA;Hawaii=HI;Idaho=ID;Illinois=IL;Indiana=IN;Iowa=IA;Kansas=KS;Kentucky=KY;Louisiana=LA;Maine=ME;Maryland=MD;Massachusetts=MA;Michigan=MI;Minnesota=MN;Mississi";
  atL = atL + "ppi=MS;Missouri=MO;Montana=MT;Nebraska=NE;Nevada=NV;New Hampshire=NH;New Jersey=NJ;New Mexico=NM;New York=NY;North Carolina=NC;North Dakota=ND;Ohio=OH;Oklahoma=OK;Oregon=OR;Pennsylvania=PA;Rhode Island=RI;South Carolina=SC;South Dakota=SD;Tennessee=TN;Texas=TX;Utah=UT;Vermont=VT;Virginia=VA;Washingt";
  atL = atL + "on=WA;West Virginia=WV;Wisconsin=WI;Wyoming=WY;Puerto Rico=PR;Alberta=AB;British Columbia=BC;Manitoba=MB;New Brunswick=NB;Newfoundland and Labrador=NL;Nova Scotia=NS;Ontario=ON;Prince Edward Island=PE;Quebec=QC;Saskatchewan=SK;Yukon=YT;Northwest Territories=NT;Nunavut=NU";
  let atO = "";
  let atP = split(atL, ";" + str(arg1) + "=");
  if (atP.length > 1) {
    atO = substr(atP[1], 0, 2);
  }
  return atO;
;return "";}
function tabAdrPlain(arg1 = "") {$t();
  // Address check (Eighteen67 App Studio): an address as plain words, to compare two of them
  let apS = (str(arg1) + "").toLowerCase();
  apS = arrayJoin(split(apS, ","), " ");
  apS = arrayJoin(split(apS, "."), " ");
  apS = arrayJoin(split(apS, "-"), " ");
  apS = arrayJoin(split(apS, ";"), " ");
  let apW = split(apS, " ");
  let apO = " ";
  let apX = 0;
  for (let apI = 0; apI < apW.length; apI++) {$t();
    let apC = str(apW[$K(apI)]);
    if (apC != "") {
      if (apX == 1) {
        apX = 0;
      } else if (indexOf(" apt apartment unit suite ste ", " " + apC + " ") > -1) {
        apX = 1;
      } else if (substr(apC, 0, 1) != "#") {
        apO = apO + apC + " ";
      } else if (apC == "#") {
        apX = 1;
      }
    }
  }
  return apO;
;return "";}
function tabWebWhy(wyR = "", arg2 = "") {$t();
  let wyO;
  // Web calls (Eighteen67 App Studio): says in plain words why a service gave no answer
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
    wyO = wyN + " did not answer. Check the signal and try again. If it keeps happening, tell the person who made this app.";
  } else if (wyS == "200") {
    wyO = wyN + " answered, but not with anything this app can use.";
  } else {
    wyO = wyN + " answered with an error (status " + wyS + "). Try again later.";
  }
  return wyO;
;return "";}
function tabUrlPart(arg1 = "") {$t();
  // Address check (Eighteen67 App Studio): makes text safe to put in a web address
  let adrUp = str(arg1);
  adrUp = arrayJoin(split(adrUp, "%"), "%25");
  adrUp = arrayJoin(split(adrUp, " "), "%20");
  adrUp = arrayJoin(split(adrUp, "&"), "%26");
  adrUp = arrayJoin(split(adrUp, "#"), "%23");
  adrUp = arrayJoin(split(adrUp, "+"), "%2B");
  adrUp = arrayJoin(split(adrUp, ","), "%2C");
  adrUp = arrayJoin(split(adrUp, "/"), "%2F");
  adrUp = arrayJoin(split(adrUp, "?"), "%3F");
  adrUp = arrayJoin(split(adrUp, "="), "%3D");
  adrUp = arrayJoin(split(adrUp, "'"), "%27");
  adrUp = arrayJoin(split(adrUp, '"'), "%22");
  return adrUp;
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
    tV = "#1F5FBF";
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
  } else if (xK == "clipcheck") {
    xP = '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/>';
  } else if (xK == "folderopen") {
    xP = '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>';
  } else if (xK == "pen") {
    xP = '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>';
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
  } else if (xK == "box") {
    xP = '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/>';
  } else if (xK == "mappin") {
    xP = '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>';
  } else if (xK == "cloud") {
    xP = '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>';
  } else if (xK == "mars") {
    xP = '<circle cx="12" cy="12" r="10"/><circle cx="8" cy="9" r="2"/><circle cx="15" cy="15" r="3"/><circle cx="16" cy="7" r="1"/>';
  } else if (xK == "handcuffs") {
    xP = '<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M6 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/>';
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
return {"@tabLooks":[tabLooks,tabLooks],
"@recNumbers":[recNumbers,recNumbers$a],
"@recNoLook":[recNoLook,recNoLook],
"@tabAddrCollectedAt":[tabAddrCollectedAt,tabAddrCollectedAt$a],
"@tabAdrAsk":[tabAdrAsk,tabAdrAsk$a],
"@tabAdrFind":[tabAdrFind,tabAdrFind$a],
"@tabAdrSame":[tabAdrSame,tabAdrSame],
"@tabAdrLike":[tabAdrLike,tabAdrLike],
"@tabAdrGap":[tabAdrGap,tabAdrGap],
"@tabAdrPlace":[tabAdrPlace,tabAdrPlace],
"@tabAdrState":[tabAdrState,tabAdrState],
"@tabAdrPlain":[tabAdrPlain,tabAdrPlain],
"@tabWebWhy":[tabWebWhy,tabWebWhy],
"@tabUrlPart":[tabUrlPart,tabUrlPart],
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
"@thmReq":[thmReq,thmReq],
"@thmNote":[thmNote,thmNote],
"@thmIcon":[thmIcon,thmIcon],
"@thmIcBuiltin":[thmIcBuiltin,thmIcBuiltin],
"@atPageTile":[atPageTile,atPageTile],
"@atActionButton":[atActionButton,atActionButton],
"@atPassFail":[atPassFail,atPassFail],
"@atChip":[atChip,atChip],
"@atNote":[atNote,atNote],
"@atNotePlain":[atNotePlain,atNotePlain],
"@atNotePrint":[atNotePrint,atNotePrint],
"@atInitials":[atInitials,atInitials],
"@atBarcode":[atBarcode,atBarcode],
"@atDateTime":[atDateTime,atDateTime],
"*LOAD":[function () {$t();
  recNumbers("open");
;return "";},
async function () {$t();
  await recNumbers$a("open");
;return "";}],
"*button_CHECKADDRESS":[function () {$t();
  tabAddrCollectedAt();
;return "";},
async function () {$t();
  await tabAddrCollectedAt$a();
;return "";}],
"*changed_CollectedAt":[function () {$t();
  // Address check (Eighteen67 App Studio): the address changed, so its old answer goes (@tabAddrCollectedAt)
  form.MatchedAddress = "";
  form.Latitude = "";
  form.Longitude = "";
  form.County = "";
  form.CheckedBy = "";
;return "";},
async function () {$t();
  // Address check (Eighteen67 App Studio): the address changed, so its old answer goes (@tabAddrCollectedAt)
  form.MatchedAddress = "";
  form.Latitude = "";
  form.Longitude = "";
  form.County = "";
  form.CheckedBy = "";
;return "";}]};
})();});
var APP = {"form":{"formid":"EV_EVIDENCE_COPY","formname":"Evidence Log (from the computer)","formversion":"1.0","color":"#1F5FBF","textcolor":"#FFFFFF","icon":"","initialization":"","previewdata":"","headingtemplate":"","listingtemplate":"","printingtemplate":"","metadata":"","settings":"{\"usecustomcode\":\"Y\",\"generation\":2}","initialstatusID":"","statusrolegroupID":"","cmds":[{},{"layout":{"S":{"span":-1}},"cmd":"html","comment":"App header","text":"\u003cdiv class=\"tbk tbkei5nvf\" style=\"display:flex;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.18);\">\u003cdiv style=\"background-color:#1F5FBF;display:flex;flex:0 0 auto;align-items:center;justify-content:center;padding:0 24px\">\u003csvg width=\"42\" height=\"42\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"rgb(255,255,255)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\u003cpath d=\"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4\"/>\u003cpath d=\"M14 13.12c0 2.38 0 6.38-1 8.88\"/>\u003cpath d=\"M17.29 21.02c.12-.6.43-2.3.5-3.02\"/>\u003cpath d=\"M2 12a10 10 0 0 1 18-6\"/>\u003cpath d=\"M2 16h.01\"/>\u003cpath d=\"M21.8 16c.2-2 .131-5.354 0-6\"/>\u003cpath d=\"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2\"/>\u003cpath d=\"M8.65 22c.21-.66.45-1.32.57-2\"/>\u003cpath d=\"M9 6.8a6 6 0 0 1 9 5.2v2\"/>\u003c/svg>\u003c/div>\u003cdiv style=\"flex:1;min-width:0;padding:18px 22px;background-color:#EDF2FA;text-align:left\">\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:23px;font-weight:800;letter-spacing:0.5px;line-height:1.2;overflow-wrap:anywhere;color:#1F5FBF\">Evidence Log\u003c/div>\u003cdiv style=\"font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.4;margin-top:3px;overflow-wrap:anywhere;color:#444444\">Item-by-item evidence intake with chain of custody.\u003c/div>\u003c/div>\u003c/div>"},{"cmd":"pageStart","text":"Case","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"folderopen\"}"}},{"layout":{"S":{"cols":2,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"LogID","text":"Log ID","type":"text","settings":{"renderfunction":"@recNoLook"},"readonly":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CaseNumber","text":"Case number","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Collected","text":"Collected","type":"datetime","settings":{"renderfunction":"@atDateTime"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CollectedBy","text":"Collected by","type":"text","settings":{"renderfunction":"@atChip"},"help":"Who filled it in"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CollectedAt","text":"Collected at","type":"text","settings":{"renderfunction":"@atChip"},"help":"Street, city, state and ZIP; Check address confirms it"},{"layout":{"S":{"span":-1}},"cmd":"button","name":"CHECKADDRESS","variant":"plain","text":"Check address","settings":{"renderfunction":"@atActionButton"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"MatchedAddress","text":"Matched address","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Latitude","text":"Latitude","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Longitude","text":"Longitude","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"County","text":"County","type":"text","settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"CheckedBy","text":"Checked by","type":"text","settings":{"renderfunction":"@atInitials"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Items","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"box\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"Items"},{"cmd":"dataGroupStart","arrayname":"Items","text":"Items","newmsg":"Add item","deletemsg":"Delete item"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ItemNumber","text":"Item number","type":"scanner","settings":{"renderfunction":"@atBarcode"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Description","text":"Description","type":"text","settings":{"renderfunction":"@atNotePlain"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Package","text":"Package","type":"list","list":[{"text":"Bag","value":"Bag"},{"text":"Envelope","value":"Envelope"},{"text":"Box","value":"Box"},{"text":"Vial","value":"Vial"},{"text":"Other","value":"Other"}],"settings":{"renderfunction":"@atChip"}},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"SealBarcode","text":"Seal barcode","type":"scanner","settings":{"renderfunction":"@atBarcode"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Photo","text":"Photo","type":"photo"},{"cmd":"dataGroupEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Custody","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"handcuffs\"}"}},{"layout":{"S":{"span":-1}},"cmd":"heading","type":"section","text":"Custody"},{"cmd":"dataGroupStart","arrayname":"Custody","text":"Custody","newmsg":"Add transfer","deletemsg":"Delete transfer"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"When","text":"When","type":"datetime","settings":{"renderfunction":"@atDateTime"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ReleasedBy","text":"Released by","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"ReceivedBy","text":"Received by","type":"text","settings":{"renderfunction":"@atChip"},"required":"Y"},{"layout":{"S":{"start":"auto","span":2,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Purpose","text":"Purpose","type":"text","settings":{"renderfunction":"@atChip"}},{"cmd":"dataGroupEnd"},{"cmd":"pageEnd"},{"cmd":"pageStart","text":"Sign Off","variant":"plain","settings":{"renderfunction":"@atPageTile","extra":"{\"icon\":\"pen\"}"}},{"layout":{"S":{"cols":1,"indent":false,"border":false,"start":"auto","span":-1,"rowspan":1,"alignself":"start"}},"cmd":"sectionStart"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"IConfirm","text":"I confirm the information in this evidence log is correct.","type":"buttonlist","list":[{"text":"Yes","value":"Yes"}],"settings":{"renderfunction":"@atPassFail"},"required":"Y"},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"field","groupPath":"Signature","text":"Signature","type":"signature","required":"Y","_ml":{"k":"seal","n":"CollectedBy","t":1,"at":"SignatureAt"}},{"layout":{"S":{"start":"auto","span":-1,"rowspan":1,"alignself":"end"}},"cmd":"changeStatus","variant":"plain","text":"Submit","target":"submitted","settings":{"renderfunction":"@atActionButton","extra":"{\"icon\":\"send\"}"}},{"cmd":"sectionEnd"},{"cmd":"pageEnd"}]},"tpl":"//js:s1b061a31ku7\n' >>> Address check (Eighteen67 App Studio): {\"mode\":\"geo\",\"fn\":\"@tabAddrCollectedAt\",\"src\":[\"CollectedAt\"],\"run\":\"button\",\"out\":{\"MatchedAddress\":\"MatchedAddress\",\"Latitude\":\"Latitude\",\"Longitude\":\"Longitude\",\"County\":\"County\",\"CheckedBy\":\"CheckedBy\"},\"btn\":\"CHECKADDRESS\",\"btnText\":\"Check address\"}","cfg":{"id":"ev-evidence-copy-test","name":"Evidence Log (from the computer)","short":"Test Evidenc","version":1,"color":"#1F5FBF","textcolor":"#FFFFFF","lang":"en","title":"","logo":"","askUser":true,"anon":false,"home":true,"bar":"inside","act":{"m":"#1F5FBF","i":"#FFFFFF","l":"#1F5FBF"},"backend":{"kind":"device"},"builder":"010127.1243","nums":{"store":{"kind":"none"},"list":[{"f":"LogID","k":"LogIDFor","counter":"EV_EVIDENCE_COPY","prefix":"EV-","digits":4,"start":1001,"yearly":false,"tz":"America/Chicago","when":"open","block":5}]},"stage":"test","prog":{"k":"check","n":"all","total":"end","tap":1,"warn":1,"flow":1},"cards":{"t":["CaseNumber"],"d":["CheckedBy"],"flt":["CheckedBy","*day"],"find":1,"so":1,"age":1,"prog":1},"msg":{"app":"ev-evidence-copy","url":"https://phone.test.invalid","key":"sb_publishable_only_on_this_phone","test":1,"fast":1},"scan":{"zx":{"js":"zxing.js","wasm":"zxing.bin"}},"ml":1,"trial":{"id":"ev-evidence-copy-test","name":"Evidence Log (from the computer)","later":["Real record numbers. Test numbers start with TEST.","Office messages on other people's phones, and their alerts on a locked phone. The test shows a message only in the browser it was written in."],"msg":{"groups":[]}}}};
TABRT.boot(APP, document.getElementById("app"));
