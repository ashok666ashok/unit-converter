
// Each value = how many BASE units equal 1 of that unit
const LINEAR_FACTORS = {
  // Base unit: Meter (1)
  Length: {
    Millimeter: 0.001,
    Centimeter: 0.01,
    Meter: 1,
    Kilometer: 1000,
    Inch: 0.0254,
    Foot: 0.3048,
    Yard: 0.9144,
    Mile: 1609.344
  },

  // Base unit: Square Meter (1)
  Area: {
    "Square Millimeter": 0.000001,
    "Square Centimeter": 0.0001,
    "Square Meter": 1,
    Hectare: 10000,
    "Square Kilometer": 1000000,
    "Square Inch": 0.00064516,
    "Square Foot": 0.09290304,
    "Square Yard": 0.83612736,
    Acre: 4046.8564224,
    "Square Mile": 2589988.110336
  },

  // Base unit: Liter (1) — US Customary standard
  Volume: {
    Milliliter: 0.001,
    Liter: 1,
    "Cubic Meter": 1000,
    Teaspoon: 0.00492892159375,
    Tablespoon: 0.01478676478125,
    "Fluid Ounce": 0.0295735295625,
    Cup: 0.2365882365,
    Pint: 0.473176473,
    Quart: 0.946352946,
    Gallon: 3.785411784
  },

  // Base unit: Gram (1)
  Weight: {
    Milligram: 0.001,
    Gram: 1,
    Kilogram: 1000,
    "Metric Ton": 1000000,
    Ounce: 28.349523125,
    Pound: 453.59237,
    Stone: 6350.29318
  },

  // Base unit: Second (1) — using 30-day Month & 365-day Year
  Time: {
    Millisecond: 0.001,
    Second: 1,
    Minute: 60,
    Hour: 3600,
    Day: 86400,
    Week: 604800,
    Month: 2592000,
    Year: 31536000
  }
};

// Base unit: Celsius
const TEMPERATURE_RULES = {
  Celsius: {
    toBase: (v) => v,
    fromBase: (v) => v
  },
  Kelvin: {
    toBase: (v) => v - 273.15,
    fromBase: (v) => v + 273.15
  },
  Fahrenheit: {
    toBase: (v) => (v - 32) * (5 / 9),
    fromBase: (v) => v * (9 / 5) + 32
  }
};

const cleanFloatingPoints = (val) =>{
    return Number(val.toPrecision(10));
}

export const converterService = (category,fromUnit,toUnit,value) =>{
    if(!category){
        throw new Error("category is missing!");
    }
    if(!fromUnit){
        throw new Error("from unit is missing!");
    }
    if(!toUnit){
        throw new Error("to unit is missing!");
    }
    // if(value.trim() = "" || value == null){
    //     throw new Error("from value is missing!");
    // }
    if(typeof value != "string" && typeof value != "number"){
        throw new Error("invalid from value!");
    }
    const from_value = Number(value);
    if(category === "Temperature"){
        const fromRule = TEMPERATURE_RULES[fromUnit];
        const toRule = TEMPERATURE_RULES[toUnit];
        if(!fromRule || !toRule){
            throw new Error(`Invalid Temperature unit: "${fromUnit}" or "${toUnit}".`);
        }

        if(fromUnit === toUnit){
            return from_value;
        }

        const value_to_celcius = fromRule.toBase(from_value);
        const celcius_to_result = toRule.fromBase(value_to_celcius);

        return cleanFloatingPoints(celcius_to_result);

    }

    const categoryMap = LINEAR_FACTORS[category];

    if(!categoryMap){
        throw new Error("Unsupported category: ",category);
    }

    const fromBase = categoryMap[fromUnit];
    const toBase = categoryMap[toUnit];

    if(!fromBase || !toBase){
        throw new Error(`Invalid unit "${fromUnit}" or "${toUnit}" for category "${category}".`)
    }

    if(fromBase === toBase){
        return from_value;
    }

    const baseOfValue = fromBase * from_value;
    const result = baseOfValue / toBase;
    return cleanFloatingPoints(result);
}