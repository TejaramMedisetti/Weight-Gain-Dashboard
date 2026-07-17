const MEALS = [
  {
    name: "Mass Gainer Shake",
    kcal: 800,
    time: "Breakfast",
    foods: [
      "Milk",
      "Oats",
      "Banana",
      "Peanut Butter",
      "Protein Powder",
    ],
  },
  {
    name: "Chicken Rice Bowl",
    kcal: 750,
    time: "Lunch",
    foods: [
      "Chicken",
      "Rice",
      "Avocado",
      "Olive Oil",
    ],
  },
  {
    name: "Salmon Dinner",
    kcal: 700,
    time: "Dinner",
    foods: [
      "Salmon",
      "Sweet Potato",
      "Broccoli",
    ],
  },
];

export default function MealsSection() {
  return (
    <>
      <p className="meals-intro">
        High-calorie meals to help
        reach your daily surplus.
      </p>

      {MEALS.map((meal) => (
        <div
          className="meal-card"
          key={meal.name}
        >
          <div className="meal-card-header">
            <span className="meal-card-name">
              {meal.name}
            </span>

            <span className="meal-kcal-badge">
              {meal.kcal} kcal
            </span>
          </div>

          <div className="meal-time">
            {meal.time}
          </div>

          <div className="meal-chips">
            {meal.foods.map((food) => (
              <span
                className="chip"
                key={food}
              >
                {food}
              </span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}