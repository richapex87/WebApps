/* Vehicle damage inspection · version 3 · made with Web App Builder 120126.1654 */
var APP_DEF = {
 "wab": 1,
 "id": "vehicle-damage-inspection-tdq5",
 "name": "Vehicle damage inspection",
 "description": "Walk-around damage check for rentals, fleet or auctions.",
 "version": 3,
 "icon": "🚙",
 "lang": "en",
 "langs": [
  "en"
 ],
 "theme": {
  "primary": "#0E7A55",
  "accent": "#0E8A6A",
  "dark": "auto",
  "radius": 12,
  "size": 16,
  "skins": {}
 },
 "settings": {
  "home": true,
  "drafts": true,
  "autosave": true,
  "review": true,
  "tabs": true,
  "nav": "menu",
  "askUser": false,
  "title": "{Plate} {Inspected}"
 },
 "backend": {
  "kind": "device",
  "url": "",
  "publicKey": "",
  "table": "records"
 },
 "hooks": [],
 "lookups": {},
 "pages": [
  {
   "id": "ficwykf",
   "base": "page",
   "label": "Vehicle",
   "help": "",
   "items": [
    {
     "id": "fa4vqqy",
     "base": "autoid",
     "entry": "autoid",
     "label": "Inspection ID",
     "props": {
      "pattern": "VDI-{yyyymmdd}-{seq}"
     },
     "name": "InspectionID"
    },
    {
     "id": "fabuu83",
     "base": "datetime",
     "entry": "datetime",
     "label": "Inspected",
     "defaultTo": "now",
     "name": "Inspected"
    },
    {
     "id": "f74mmje",
     "base": "curuser",
     "entry": "curuser",
     "label": "Inspector",
     "width": "half",
     "name": "Inspector"
    },
    {
     "id": "f4yqx78",
     "base": "gps",
     "entry": "gps",
     "label": "GPS location",
     "props": {
      "accuracy": 50,
      "lookup": "place,weather"
     },
     "width": "half",
     "name": "GPSLocation"
    },
    {
     "id": "fsz686k",
     "base": "text",
     "entry": "text",
     "label": "Nearest address",
     "props": {
      "maxLength": 120,
      "fillFrom": "place.Address"
     },
     "width": "half",
     "name": "NearestAddress"
    },
    {
     "id": "f9n48b1",
     "base": "text",
     "entry": "text",
     "label": "Weather",
     "props": {
      "maxLength": 120,
      "fillFrom": "weather.Summary"
     },
     "width": "half",
     "name": "Weather"
    },
    {
     "id": "f6zm2w9",
     "base": "integer",
     "entry": "integer",
     "label": "Temperature (°F)",
     "props": {
      "decimals": 0,
      "fillFrom": "weather.TempF"
     },
     "width": "half",
     "name": "TemperatureF"
    },
    {
     "id": "fi6gg9o",
     "base": "integer",
     "entry": "integer",
     "label": "Wind (mph)",
     "props": {
      "decimals": 0,
      "fillFrom": "weather.WindMph"
     },
     "width": "half",
     "name": "WindMph"
    },
    {
     "id": "foqou33",
     "base": "barcode",
     "entry": "barcode",
     "label": "VIN",
     "props": {
      "formats": "code_39,code_128,qr_code,data_matrix,pdf417",
      "vin": true,
      "lookup": "vin"
     },
     "required": true,
     "name": "VIN"
    },
    {
     "id": "fizrxqv",
     "base": "integer",
     "entry": "integer",
     "label": "Year",
     "props": {
      "decimals": 0,
      "fillFrom": "vin.ModelYear"
     },
     "width": "half",
     "name": "Year"
    },
    {
     "id": "fbkv8hn",
     "base": "text",
     "entry": "text",
     "label": "Make",
     "props": {
      "maxLength": 120,
      "fillFrom": "vin.Make"
     },
     "width": "half",
     "name": "Make"
    },
    {
     "id": "fzkhj5i",
     "base": "text",
     "entry": "text",
     "label": "Model",
     "props": {
      "maxLength": 120,
      "fillFrom": "vin.Model"
     },
     "width": "half",
     "name": "Model"
    },
    {
     "id": "fxzfoiz",
     "base": "text",
     "entry": "text",
     "label": "Trim",
     "props": {
      "maxLength": 120,
      "fillFrom": "vin.Trim"
     },
     "width": "half",
     "name": "Trim"
    },
    {
     "id": "fuk2izn",
     "base": "text",
     "entry": "text",
     "label": "Body style",
     "props": {
      "maxLength": 120,
      "fillFrom": "vin.BodyClass"
     },
     "width": "half",
     "name": "BodyStyle"
    },
    {
     "id": "fuvle39",
     "base": "text",
     "entry": "text",
     "label": "Vehicle type",
     "props": {
      "maxLength": 120,
      "fillFrom": "vin.VehicleType"
     },
     "width": "half",
     "name": "VehicleType"
    },
    {
     "id": "f2j5wzy",
     "base": "integer",
     "entry": "integer",
     "label": "Cylinders",
     "props": {
      "decimals": 0,
      "fillFrom": "vin.EngineCylinders"
     },
     "width": "half",
     "name": "Cylinders"
    },
    {
     "id": "fw6ei5c",
     "base": "number",
     "entry": "number",
     "label": "Engine size (L)",
     "props": {
      "decimals": 1,
      "fillFrom": "vin.DisplacementL"
     },
     "width": "half",
     "name": "EngineSizeL"
    },
    {
     "id": "f3dilas",
     "base": "text",
     "entry": "text",
     "label": "Fuel",
     "props": {
      "maxLength": 120,
      "fillFrom": "vin.FuelTypePrimary"
     },
     "width": "half",
     "name": "Fuel"
    },
    {
     "id": "fmdf65o",
     "base": "text",
     "entry": "text",
     "label": "Drive",
     "props": {
      "maxLength": 120,
      "fillFrom": "vin.DriveType"
     },
     "width": "half",
     "name": "Drive"
    },
    {
     "id": "fwoavlh",
     "base": "text",
     "entry": "text",
     "label": "Transmission",
     "props": {
      "maxLength": 120,
      "fillFrom": "vin.TransmissionStyle"
     },
     "width": "half",
     "name": "Transmission"
    },
    {
     "id": "f15letc",
     "base": "integer",
     "entry": "integer",
     "label": "Doors",
     "props": {
      "decimals": 0,
      "fillFrom": "vin.Doors"
     },
     "width": "half",
     "name": "Doors"
    },
    {
     "id": "fb5retu",
     "base": "integer",
     "entry": "integer",
     "label": "Recalls for this model",
     "props": {
      "decimals": 0,
      "fillFrom": "vin.Recalls"
     },
     "width": "half",
     "help": "NHTSA's recall count for this year, make and model. Check the VIN at nhtsa.gov/recalls to see which are still open on this car.",
     "name": "RecallsForThisModel"
    },
    {
     "id": "fbjevv3",
     "base": "textarea",
     "entry": "textarea",
     "label": "Recall campaigns",
     "props": {
      "lines": 3,
      "fillFrom": "vin.RecallList"
     },
     "width": "full",
     "name": "RecallCampaigns"
    },
    {
     "id": "fp2phq5",
     "base": "code",
     "entry": "code",
     "label": "Plate",
     "props": {
      "pattern": "",
      "upper": true
     },
     "width": "half",
     "name": "Plate"
    },
    {
     "id": "fkm8oem",
     "base": "integer",
     "entry": "integer",
     "label": "Odometer",
     "props": {
      "decimals": 0
     },
     "width": "half",
     "name": "Odometer"
    },
    {
     "id": "f2a3e70",
     "base": "list",
     "entry": "list.single.dropdown",
     "label": "Fuel level",
     "mode": "single",
     "look": "dropdown",
     "options": [
      {
       "value": "empty",
       "label": "Empty"
      },
      {
       "value": "1_4",
       "label": "1/4"
      },
      {
       "value": "1_2",
       "label": "1/2"
      },
      {
       "value": "3_4",
       "label": "3/4"
      },
      {
       "value": "full",
       "label": "Full"
      }
     ],
     "width": "half",
     "name": "FuelLevel"
    },
    {
     "id": "fieteni",
     "base": "repeat",
     "entry": "repeat",
     "label": "Damage",
     "props": {
      "startRows": 1,
      "totals": [],
      "rowWord": "Damage",
      "addLabel": "Add damage"
     },
     "items": [
      {
       "id": "f8a0vyp",
       "base": "list",
       "entry": "list.single.dropdown",
       "label": "Panel",
       "mode": "single",
       "look": "dropdown",
       "options": [
        {
         "value": "front_bumper",
         "label": "Front bumper"
        },
        {
         "value": "hood",
         "label": "Hood"
        },
        {
         "value": "windshield",
         "label": "Windshield"
        },
        {
         "value": "left_front_door",
         "label": "Left front door"
        },
        {
         "value": "left_rear_door",
         "label": "Left rear door"
        },
        {
         "value": "right_front_door",
         "label": "Right front door"
        },
        {
         "value": "right_rear_door",
         "label": "Right rear door"
        },
        {
         "value": "rear_bumper",
         "label": "Rear bumper"
        },
        {
         "value": "trunk",
         "label": "Trunk"
        },
        {
         "value": "roof",
         "label": "Roof"
        },
        {
         "value": "wheels",
         "label": "Wheels"
        }
       ],
       "required": true,
       "width": "half",
       "name": "Panel"
      },
      {
       "id": "f3zsoy8",
       "base": "list",
       "entry": "list.single.dropdown",
       "label": "Type",
       "mode": "single",
       "look": "dropdown",
       "options": [
        {
         "value": "scratch",
         "label": "Scratch"
        },
        {
         "value": "dent",
         "label": "Dent"
        },
        {
         "value": "crack",
         "label": "Crack"
        },
        {
         "value": "chip",
         "label": "Chip"
        },
        {
         "value": "missing",
         "label": "Missing"
        }
       ],
       "required": true,
       "width": "half",
       "name": "Type"
      },
      {
       "id": "f9341u9",
       "base": "list",
       "entry": "list.ready.severity",
       "label": "Severity",
       "mode": "single",
       "look": "buttons",
       "options": [
        {
         "value": "critical",
         "label": "Critical",
         "icon": "🛑",
         "color": "#B3261E"
        },
        {
         "value": "major",
         "label": "Major",
         "icon": "⚠️",
         "color": "#E37400"
        },
        {
         "value": "minor",
         "label": "Minor",
         "icon": "ℹ️",
         "color": "#1A73E8"
        }
       ],
       "width": "half",
       "name": "Severity"
      },
      {
       "id": "fcdczjg",
       "base": "photo",
       "entry": "photo",
       "label": "Photo",
       "props": {
        "max": 3,
        "markup": true
       },
       "name": "Photo"
      }
     ],
     "name": "Damage"
    }
   ]
  },
  {
   "id": "f7mli41",
   "base": "page",
   "label": "Sign off",
   "help": "",
   "items": [
    {
     "id": "f2wmlr2",
     "base": "summary",
     "entry": "summary",
     "label": "Your answers"
    },
    {
     "id": "f0hsuhv",
     "base": "ack",
     "entry": "ack",
     "label": "Confirmation",
     "props": {
      "statement": "I confirm the information in this vehicle damage inspection is correct."
     },
     "required": true,
     "name": "Confirmation"
    },
    {
     "id": "fv1nhu4",
     "base": "signature",
     "entry": "signature",
     "label": "Signature",
     "props": {
      "showName": true
     },
     "required": true,
     "name": "Signature"
    }
   ]
  }
 ]
};
WAB.boot(APP_DEF);
