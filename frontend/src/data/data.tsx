export const conversions: string[] = ["Temperature", "Length", "Area", "Volume", "Weight", "Time"];

export const units = {
    Temperature: ["Celsius", "Kelvin", "Fahrenheit"],
    Length: [
        "Millimeter", "Centimeter", "Meter", "Kilometer", 
        "Inch", "Foot", "Yard", "Mile"
    ],
    Area: [
        "Square Millimeter", "Square Centimeter", "Square Meter", "Hectare", "Square Kilometer", 
        "Square Inch", "Square Foot", "Square Yard", "Acre", "Square Mile"
    ],
    Volume: [
        "Milliliter", "Liter", "Cubic Meter", 
        "Teaspoon", "Tablespoon", "Fluid Ounce", "Cup", "Pint", "Quart", "Gallon"
    ],
    Weight: [
        "Milligram", "Gram", "Kilogram", "Metric Ton", 
        "Ounce", "Pound", "Stone"
    ],
    Time: [
        "Millisecond", "Second", "Minute", "Hour", 
        "Day", "Week", "Month", "Year"
    ]
};

export const unitShortForms: Record<string, string> = {
  // Temperature
  Celsius: "°C",
  Kelvin: "K",
  Fahrenheit: "°F",

  // Length
  Millimeter: "mm",
  Centimeter: "cm",
  Meter: "m",
  Kilometer: "km",
  Inch: "in",
  Foot: "ft",
  Yard: "yd",
  Mile: "mi",

  // Area
  "Square Millimeter": "mm²",
  "Square Centimeter": "cm²",
  "Square Meter": "m²",
  Hectare: "ha",
  "Square Kilometer": "km²",
  "Square Inch": "in²",
  "Square Foot": "ft²",
  "Square Yard": "yd²",
  Acre: "ac",
  "Square Mile": "mi²",

  // Volume
  Milliliter: "mL",
  Liter: "L",
  "Cubic Meter": "m³",
  Teaspoon: "tsp",
  Tablespoon: "tbsp",
  "Fluid Ounce": "fl oz",
  Cup: "cup",
  Pint: "pt",
  Quart: "qt",
  Gallon: "gal",

  // Weight
  Milligram: "mg",
  Gram: "g",
  Kilogram: "kg",
  "Metric Ton": "t",
  Ounce: "oz",
  Pound: "lb",
  Stone: "st",

  // Time
  Millisecond: "ms",
  Second: "s",
  Minute: "min",
  Hour: "hr",
  Day: "d",
  Week: "wk",
  Month: "mo",
  Year: "yr"
};