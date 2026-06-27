import { getRandomItem } from "../comps/help";
import { addDays, subMonths, subDays } from 'date-fns';

export const DEF_VIDS = [
    'https://www.youtube.com/shorts/0cXAp6WhSj4'
]


export const ACTIVITIES = [
    {
        name: 'Bench Press',
        equips: ['Barbell', 'Bench'],
        target: ['Strength', 'Hypertrophy'],
        sets: 4,
        reps: 8,
        weight: 60, // kg
        tempo: '2-0-1',
        muscles: ['Chest', 'Triceps', 'Front Delts'],
        rest: 90,
        difficulty: 'Intermediate',
        notes: 'Keep elbows at 45° angle to reduce shoulder strain.',
        dur: 25,
        cal: 350,
        vids: [
            'https://www.youtube.com/shorts/hWbUlkb5Ms4',
        ]
    },
    {
        name: 'Olympic Clean',
        equips: ['Barbell'],
        target: ['Power', 'Explosiveness'],
        sets: 5,
        reps: 3,
        weight: 70,
        tempo: 'X-0-X',
        muscles: ['Full Body', 'Hamstrings', 'Traps', 'Core'],
        rest: 180,
        difficulty: 'Advanced',
        notes: 'Focus on explosive pull and catching deep.',
        dur: 25,
        cal: 350,
    },
    {
        name: 'Pull-Up',
        equips: ['Pull-Up Bar'],
        target: ['Strength'],
        sets: 4,
        reps: 10,
        weight: -1, //'Bodyweight',
        tempo: '2-1-2',
        muscles: ['Lats', 'Biceps', 'Forearms'],
        rest: 60,
        difficulty: 'Intermediate',
        notes: 'Engage scapula before pulling.',
        dur: 25,
        cal: 350,
    },
    {
        name: 'Back Squat',
        equips: ['Barbell', 'Rack'],
        target: ['Strength', 'Hypertrophy'],
        sets: 4,
        reps: 6,
        weight: 80,
        tempo: '3-1-1',
        muscles: ['Quads', 'Glutes', 'Lower Back'],
        rest: 120,
        difficulty: 'Intermediate',
        notes: 'Keep chest up and knees out.',
        dur: 25,
        cal: 350,
    },
    {
        name: 'Plank',
        equips: [],
        target: ['Core Stability'],
        sets: 3,
        reps: -1, //'45s hold',
        weight: -1, //'Bodyweight',
        tempo: 'Hold',
        muscles: ['Core', 'Shoulders'],
        rest: 60,
        difficulty: 'Beginner',
        notes: 'Keep hips level, squeeze glutes.',
        dur: 25,
        cal: 350,
    },
    {
        name: 'Overhead Press',
        equips: ['Barbell'],
        target: ['Strength'],
        sets: 3,
        reps: 5,
        weight: 40,
        tempo: '2-0-2',
        muscles: ['Shoulders', 'Triceps', 'Upper Chest'],
        rest: 90,
        difficulty: 'Intermediate',
        notes: 'Avoid arching your back.',
        dur: 25,
        cal: 350,
    },
    {
        name: 'Romanian Deadlift',
        equips: ['Barbell'],
        target: ['Hypertrophy'],
        sets: 4,
        reps: 10,
        weight: 50,
        tempo: '3-0-1',
        muscles: ['Hamstrings', 'Glutes', 'Lower Back'],
        rest: 90,
        difficulty: 'Intermediate',
        notes: 'Maintain straight back throughout.',
        dur: 25,
        cal: 350,
    },
    {
        name: 'Kettlebell Swing',
        equips: ['Kettlebell'],
        target: ['Power', 'Conditioning'],
        sets: 5,
        reps: 15,
        weight: 24,
        tempo: 'X-0-X',
        muscles: ['Glutes', 'Hamstrings', 'Core'],
        rest: 60,
        difficulty: 'Intermediate',
        notes: 'Drive hips, don’t squat.',
        dur: 25,
        cal: 350,
    },
    {
        name: 'Dumbbell Row',
        equips: ['Dumbbell', 'Bench'],
        target: ['Hypertrophy'],
        sets: 3,
        reps: 12,
        weight: 20,
        tempo: '2-1-2',
        muscles: ['Lats', 'Biceps'],
        rest: 60,
        difficulty: 'Beginner',
        notes: 'Avoid twisting torso.',
        dur: 25,
        cal: 350,
    },
    {
        name: 'Bulgarian Split Squat',
        equips: ['Dumbbell', 'Bench'],
        target: ['Hypertrophy', 'Balance'],
        sets: 3,
        reps: 8,
        weight: 15,
        tempo: '3-0-1',
        muscles: ['Quads', 'Glutes', 'Core'],
        rest: 60,
        difficulty: 'Advanced',
        notes: 'Use controlled descent, upright posture.',
        dur: 25,
        cal: 350,
    },
];

export type TActivity = typeof ACTIVITIES[number]

export const GUIDES: string[] = [
    `<h2>🏋️ Bench Press Guide</h2>
<p>The bench press targets the chest, triceps, and shoulders. Use a flat bench and barbell.</p>
<ul>
  <li>🛠️ Equipment: Flat bench, barbell, weight plates</li>
  <li>⏱️ Suggested Sets: 3–5 sets of 6–10 reps</li>
  <li>💡 Tips:
    <ul>
      <li>Use a spotter for safety.</li>
      <li>Keep feet firmly planted throughout.</li>
    </ul>
  </li>
  <li>🎯 Target Muscles: Chest (Pecs), Triceps, Anterior Deltoids</li>
  <li>✅ Execution:
    <ul>
      <li>Lie flat on the bench with feet planted.</li>
      <li>Grip the bar slightly wider than shoulder-width.</li>
      <li>Lower the bar to your mid-chest with control (2 seconds).</li>
      <li>Pause briefly, then press it back up.</li>
      <li>Keep elbows at a 45° angle to avoid shoulder strain.</li>
    </ul>
  </li>
</ul>`,

    `<h2>🏋️‍♂️ Olympic Clean Guide</h2>
<p>A full-body explosive movement to develop power and coordination.</p>
<ul>
  <li>🛠️ Equipment: Barbell, bumper plates</li>
  <li>⏱️ Suggested Sets: 3–4 sets of 2–4 reps (low reps, high intensity)</li>
  <li>💡 Tips:
    <ul>
      <li>Start light to learn the technique.</li>
      <li>Use lifting shoes for better foot stability.</li>
    </ul>
  </li>
  <li>🎯 Target Muscles: Hamstrings, Glutes, Traps, Core</li>
  <li>✅ Execution:
    <ul>
      <li>Start with the bar on the ground, feet hip-width apart.</li>
      <li>Explosively pull the bar upward using hips and legs.</li>
      <li>Drop into a front squat to catch the bar on your shoulders.</li>
      <li>Stand up to finish the lift.</li>
      <li>Keep the bar close and maintain a strong core throughout.</li>
    </ul>
  </li>
</ul>`,

    `<h2>🤸 Pull-Up Guide</h2>
<p>A bodyweight exercise for upper body strength, especially lats and arms.</p>
<ul>
  <li>🛠️ Equipment: Pull-up bar or assisted pull-up machine</li>
  <li>⏱️ Suggested Sets: 3–4 sets of 6–12 reps (or max reps)</li>
  <li>💡 Tips:
    <ul>
      <li>Use bands or assistance if needed.</li>
      <li>Don't swing—stay controlled.</li>
    </ul>
  </li>
  <li>🎯 Target Muscles: Lats, Biceps, Rear Deltoids, Core</li>
  <li>✅ Execution:
    <ul>
      <li>Grip the bar with palms facing away, slightly wider than shoulders.</li>
      <li>Engage scapula before pulling up.</li>
      <li>Pull until chin clears the bar, then lower slowly.</li>
      <li>Maintain a tight core and avoid swinging.</li>
    </ul>
  </li>
</ul>`,

    `<h2>🏋️‍♀️ Back Squat Guide</h2>
<p>A compound lift for building lower-body strength.</p>
<ul>
  <li>🛠️ Equipment: Barbell, squat rack, plates, lifting belt (optional)</li>
  <li>⏱️ Suggested Sets: 4–5 sets of 5–8 reps</li>
  <li>💡 Tips:
    <ul>
      <li>Push through your heels, not toes.</li>
      <li>Keep your gaze forward or slightly up.</li>
    </ul>
  </li>
  <li>🎯 Target Muscles: Quads, Glutes, Hamstrings, Lower Back</li>
  <li>✅ Execution:
    <ul>
      <li>Place the barbell on your upper traps, not your neck.</li>
      <li>Keep your chest up and core tight.</li>
      <li>Squat down with hips back and knees out.</li>
      <li>Go to parallel or slightly below, then drive up.</li>
    </ul>
  </li>
</ul>`,

    `<h2>🧘 Plank Guide</h2>
<p>Simple yet effective core stability exercise.</p>
<ul>
  <li>🛠️ Equipment: Yoga mat (optional)</li>
  <li>⏱️ Suggested Duration: 30–60 seconds per set, 3–4 sets</li>
  <li>💡 Tips:
    <ul>
      <li>Don't let hips sag or rise too high.</li>
      <li>Breathe steadily—don’t hold your breath.</li>
    </ul>
  </li>
  <li>🎯 Target Muscles: Core (Abs), Obliques, Lower Back, Shoulders</li>
  <li>✅ Execution:
    <ul>
      <li>Get into a forearm plank position.</li>
      <li>Keep body in a straight line from head to heels.</li>
      <li>Squeeze glutes, brace core, and don’t let hips sag.</li>
      <li>Hold for the designated time with steady breathing.</li>
    </ul>
  </li>
</ul>`,

    `<h2>🏋️‍♂️ Overhead Press Guide</h2>
    <p><strong>Description:</strong> Shoulder strength builder using a standing press.</p>
    <p><strong>Equipment:</strong> Barbell or Dumbbells 🏋️</p>
    <p><strong>Muscles Targeted:</strong> Shoulders (Delts), Triceps, Upper Chest 💪</p>
    <p><strong>Suggested Duration/Reps:</strong> 3–5 sets of 6–12 reps ⏱️</p>
    <p><strong>Tips:</strong></p>
    <ul>
      <li>Keep your core tight and glutes squeezed for spinal support.</li>
      <li>Don’t flare elbows too wide.</li>
      <li>Avoid excessive arching in your lower back 🔁</li>
    </ul>
    <p><strong>Steps:</strong></p>
    <ul>
      <li>Hold the bar at shoulder height with tight core and glutes.</li>
      <li>Press straight up overhead while avoiding lower back arch.</li>
      <li>Lower slowly with control.</li>
    </ul>`,

    ` <h2>🧠 Romanian Deadlift Guide</h2>
    <p><strong>Description:</strong> Great for posterior chain development, especially hamstrings.</p>
    <p><strong>Equipment:</strong> Barbell or Dumbbells 🏋️‍♂️</p>
    <p><strong>Muscles Targeted:</strong> Hamstrings, Glutes, Lower Back 🍑</p>
    <p><strong>Suggested Duration/Reps:</strong> 3–4 sets of 8–12 reps ⏱️</p>
    <p><strong>Tips:</strong></p>
    <ul>
      <li>Keep the bar close to your body throughout the movement.</li>
      <li>Do not round your back.</li>
      <li>Feel the hamstring stretch but don’t force it!</li>
    </ul>
    <p><strong>Steps:</strong></p>
    <ul>
      <li>Hold the bar at hip height with slight knee bend.</li>
      <li>Hinge at the hips, pushing them backward.</li>
      <li>Lower the bar down the thighs while keeping back straight.</li>
      <li>Stretch the hamstrings, then return to the top.</li>
    </ul>`,

    `<h2>🔔 Kettlebell Swing Guide</h2>
    <p><strong>Description:</strong> A powerful movement for hip drive and conditioning.</p>
    <p><strong>Equipment:</strong> Kettlebell only 🔔</p>
    <p><strong>Muscles Targeted:</strong> Glutes, Hamstrings, Core, Shoulders 💥</p>
    <p><strong>Suggested Duration/Reps:</strong> 3–4 sets of 15–20 reps or 30s intervals 🔁</p>
    <p><strong>Tips:</strong></p>
    <ul>
      <li>Power comes from hips — not arms!</li>
      <li>Keep your neck neutral, don't look up.</li>
      <li>Don’t overextend your back at the top.</li>
    </ul>
    <p><strong>Steps:</strong></p>
    <ul>
      <li>Stand with feet shoulder-width, kettlebell in front.</li>
      <li>Hinge hips back, then swing the bell using hip force.</li>
      <li>Don't squat — drive hips to chest-height swing.</li>
      <li>Arms should be relaxed; power comes from hips.</li>
    </ul>`,

    `<h2>💪 Dumbbell Row Guide</h2>
    <p><strong>Description:</strong> Targets back and arms with a single-arm movement.</p>
    <p><strong>Equipment:</strong> Dumbbell + Bench 🏋️‍♀️</p>
    <p><strong>Muscles Targeted:</strong> Lats, Rhomboids, Biceps, Core 🌀</p>
    <p><strong>Suggested Duration/Reps:</strong> 3–4 sets of 10–12 reps per side ⏱️</p>
    <p><strong>Tips:</strong></p>
    <ul>
      <li>Keep your back flat and neck in line with spine.</li>
      <li>Pull with your elbow, not your hand.</li>
      <li>Pause at the top for a stronger contraction.</li>
    </ul>
    <p><strong>Steps:</strong></p>
    <ul>
      <li>Place one knee and hand on a bench, back flat.</li>
      <li>Row the dumbbell toward your hip, elbow close to the body.</li>
      <li>Pause at the top and control the descent.</li>
      <li>Do not twist or rotate torso during the lift.</li>
    </ul>`,

    `<h2>🦵 Bulgarian Split Squat Guide</h2>
    <p><strong>Description:</strong> Unilateral leg strength and stability builder.</p>
    <p><strong>Equipment:</strong> Dumbbells + Bench 🏋️‍♂️</p>
    <p><strong>Muscles Targeted:</strong> Quads, Glutes, Hamstrings, Core 🔥</p>
    <p><strong>Suggested Duration/Reps:</strong> 3 sets of 8–10 reps per leg ⏱️</p>
    <p><strong>Tips:</strong></p>
    <ul>
      <li>Start with bodyweight if you're new.</li>
      <li>Keep your front knee in line with your foot.</li>
      <li>Use a wall or stick for balance if needed.</li>
    </ul>
    <p><strong>Steps:</strong></p>
    <ul>
      <li>Place back foot on a bench, front foot forward.</li>
      <li>Hold dumbbells at sides.</li>
      <li>Lower into a lunge, keeping torso upright.</li>
      <li>Push through front foot to return to top.</li>
      <li>Maintain balance and control throughout.</li>
    </ul>`,
];

export const FoodItems = [
    { id: 0, name: 'Milk Bread', weight: 75, cal: 340, prot: 12, carbs: 0, fat: 26, img: '', },
    { id: 1, name: 'Strawberry', weight: 75, cal: 120, prot: 43, carbs: 0, fat: 56, img: '' },
    { id: 2, name: 'Meat Balls', weight: 75, cal: 240, prot: 90, carbs: 0, fat: 89, img: '' },
]

export const FoodDescriptions = [
    {
        id: 0,
        desc: 'Soft and fluffy bread made with milk, ideal for quick breakfasts or light snacks. Rich in calories and fats.'
    },
    {
        id: 1,
        desc: 'Sweet and juicy strawberries packed with antioxidants. Surprisingly high in protein and fats in this variant.'
    },
    {
        id: 2,
        desc: 'Hearty and protein-rich meatballs, perfect as a savory meal addition. High in fats for energy.'
    }
];

export const getFood = (id: number) => {
    let food = FoodItems.find(f => f.id === id)!
    if (!food.img) food.img = getRandomItem(foodImages).url
    const extra = FoodDescriptions.find(f => f.id === id)
    return { ...food, desc: extra?.desc || 'No description for this item' }
}

export const foodImages = [
    { name: "Burger", url: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
    { name: "Salad", url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f" },
    { name: "Pancakes", url: "https://images.unsplash.com/photo-1550317138-10000687a72b" },
];


const yesterDay = subDays(new Date(), 1);
const lastMonth = subMonths(new Date(), 1);

export const DIET_LOGS = [
    { food_id: 1, time: new Date(), },
    { food_id: 0, time: yesterDay },
    { food_id: 2, time: lastMonth },
]

export type TDIET_LOG = typeof DIET_LOGS[number]