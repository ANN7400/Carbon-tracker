// Emission factors in kg CO2e per unit.
// Sources (approximate, widely-cited averages — good enough for an awareness tool,
// not a certified carbon accounting product):
// - Transport: DEFRA / EPA average passenger vehicle emission factors
// - Diet: Poore & Nemecek (2018), Our World in Data meal-level estimates
// - Energy: India grid average ~0.82 kg CO2/kWh (CEA baseline); adjust per region if needed

export const ACTIVITY_TYPES = {
  car_km: {
    label: 'Car travel',
    unit: 'km',
    factor: 0.192, // kg CO2e per km, average petrol car
    category: 'transport',
    icon: 'car',
  },
  bus_km: {
    label: 'Bus travel',
    unit: 'km',
    factor: 0.105,
    category: 'transport',
    icon: 'bus',
  },
  bike_km: {
    label: 'Bike / walk',
    unit: 'km',
    factor: 0,
    category: 'transport',
    icon: 'bike',
  },
  flight_km: {
    label: 'Flight',
    unit: 'km',
    factor: 0.246,
    category: 'transport',
    icon: 'plane',
  },
  meat_meal: {
    label: 'Meat-heavy meal',
    unit: 'meal',
    factor: 3.3,
    category: 'food',
    icon: 'meat',
  },
  veg_meal: {
    label: 'Vegetarian meal',
    unit: 'meal',
    factor: 1.1,
    category: 'food',
    icon: 'leaf',
  },
  vegan_meal: {
    label: 'Vegan meal',
    unit: 'meal',
    factor: 0.7,
    category: 'food',
    icon: 'sprout',
  },
  electricity_kwh: {
    label: 'Electricity used',
    unit: 'kWh',
    factor: 0.82,
    category: 'energy',
    icon: 'bolt',
  },
}

export const PRESETS = [
  { activityType: 'car_km', amount: 10, label: 'Drove to work (10 km)' },
  { activityType: 'bus_km', amount: 10, label: 'Took the bus (10 km)' },
  { activityType: 'bike_km', amount: 5, label: 'Cycled / walked (5 km)' },
  { activityType: 'meat_meal', amount: 1, label: 'Ate a meat meal' },
  { activityType: 'veg_meal', amount: 1, label: 'Ate a veg meal' },
  { activityType: 'electricity_kwh', amount: 5, label: 'Used 5 kWh power' },
]

export function calculateEmission(activityType, amount) {
  const activity = ACTIVITY_TYPES[activityType]
  if (!activity) return 0
  return Math.round(activity.factor * amount * 100) / 100
}

export function categoryTotals(entries) {
  const totals = { transport: 0, food: 0, energy: 0 }
  for (const entry of entries) {
    const activity = ACTIVITY_TYPES[entry.activity_type]
    if (!activity) continue
    totals[activity.category] = (totals[activity.category] || 0) + entry.co2_kg
  }
  return totals
}

export function dailyTotal(entries) {
  return Math.round(entries.reduce((sum, e) => sum + e.co2_kg, 0) * 100) / 100
}

// India per-capita daily average is roughly 5.3 kg CO2e/day (annual ~1.9 tonnes / 365)
export const DAILY_BENCHMARK_KG = 5.3
