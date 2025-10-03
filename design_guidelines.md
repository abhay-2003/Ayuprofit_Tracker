# Ayuprofit Gym Nutrition & Fitness Tracker - Design Guidelines

## Design Approach

**Selected Approach**: Design System-Based with Health & Fitness Industry Patterns

**Justification**: This is a data-intensive, utility-focused application where users need to track daily nutrition, exercise, and progress metrics. The design should prioritize clarity, ease of data entry, and effective visualization of health metrics. Drawing inspiration from successful fitness apps (MyFitnessPal, Strava, Apple Health) while maintaining a clean, professional aesthetic.

**Core Design Principles**:
- Data clarity and scanability
- Efficient input workflows for daily logging
- Motivational visual feedback through progress indicators
- Trust and professionalism in health-related data presentation

---

## Core Design Elements

### A. Color Palette

**Light Mode**:
- Primary: `142 76% 36%` (Vibrant health green - trust and wellness)
- Primary Hover: `142 76% 30%`
- Secondary: `217 91% 60%` (Clear sky blue - energy and activity)
- Background: `0 0% 98%` (Soft white)
- Surface: `0 0% 100%` (Pure white cards)
- Text Primary: `220 13% 18%`
- Text Secondary: `220 9% 46%`
- Border: `220 13% 91%`
- Success: `142 71% 45%` (Goal achieved)
- Warning: `38 92% 50%` (Calorie warning)
- Error: `0 72% 51%` (Over limit)

**Dark Mode**:
- Primary: `142 76% 45%`
- Primary Hover: `142 76% 40%`
- Secondary: `217 91% 65%`
- Background: `220 13% 10%`
- Surface: `220 13% 14%`
- Text Primary: `0 0% 95%`
- Text Secondary: `220 9% 65%`
- Border: `220 13% 22%`

### B. Typography

**Font Families**:
- Headings: 'Inter', sans-serif (700, 600, 500)
- Body: 'Inter', sans-serif (400, 500)
- Data/Numbers: 'DM Mono', monospace (500) - for calories, macros, precise metrics

**Type Scale**:
- Hero/Dashboard Title: text-4xl font-bold (36px)
- Section Headers: text-2xl font-semibold (24px)
- Card Titles: text-lg font-semibold (18px)
- Body Text: text-base (16px)
- Data Labels: text-sm font-medium (14px)
- Metric Numbers: text-3xl font-mono font-medium (30px)
- Small Stats: text-xl font-mono font-medium (20px)

### C. Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Card padding: `p-6`
- Section spacing: `space-y-8`
- Component gaps: `gap-4`
- Dashboard grid gaps: `gap-6`
- Form field spacing: `space-y-4`
- Metric card padding: `p-8`

**Grid Structure**:
- Dashboard: 3-column grid on desktop (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)
- Macro breakdown: 3-column equal distribution
- Daily logs: Full-width list with side panel for quick stats
- Max content width: `max-w-7xl mx-auto`

### D. Component Library

**Navigation**:
- Top navbar: Fixed, white background with subtle shadow, logo left, user profile right
- Secondary tabs for Dashboard/Nutrition/Exercise/Progress sections
- Mobile: Hamburger menu with slide-out drawer

**Dashboard Cards**:
- White surface with subtle border (`border border-gray-200`)
- Rounded corners (`rounded-xl`)
- Subtle shadow on hover (`hover:shadow-md transition-shadow`)
- Icon + Title + Large Metric Number + Descriptive subtext layout

**Progress Bars**:
- Height: `h-3` with `rounded-full`
- Multi-segment bars for macros (protein/carbs/fats) with distinct colors:
  - Protein: `bg-blue-500`
  - Carbs: `bg-amber-500`
  - Fats: `bg-purple-500`
- Show percentage label at the end
- Background: `bg-gray-200` (light) / `bg-gray-700` (dark)

**Forms & Inputs**:
- Input fields: `rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-primary focus:ring-2 focus:ring-primary/20`
- Labels: `text-sm font-medium mb-2 block`
- Meal logging: Quick-add buttons + search autocomplete
- Exercise logging: Dropdown for activity type + number inputs for duration
- Dark mode inputs must maintain consistent styling

**Buttons**:
- Primary CTA: `bg-primary text-white rounded-lg px-6 py-3 font-semibold hover:bg-primary-hover`
- Secondary: `bg-gray-100 text-gray-900 rounded-lg px-6 py-3 font-semibold hover:bg-gray-200`
- Icon buttons: `p-3 rounded-lg hover:bg-gray-100`
- Log meal/exercise: Prominent green buttons

**Data Visualization**:
- Charts: Use Chart.js or Recharts with consistent color palette
- Line charts for weight/calorie trends over time
- Bar charts for daily macro comparisons
- Donut charts for macro ratio breakdowns
- Clean grid lines, soft colors, clear labels

**Metric Display Cards**:
- Large number with unit (`font-mono text-4xl`)
- Icon representing metric (scale for weight, flame for calories, dumbbell for exercise)
- Trend indicator (up/down arrow with percentage change)
- Comparison text ("vs. yesterday" or "vs. goal")

**Tables** (for meal/exercise logs):
- Zebra striping (`even:bg-gray-50`)
- Clear column headers with sorting indicators
- Row hover state (`hover:bg-gray-50`)
- Action buttons (edit/delete) on right
- Mobile: Stack into cards with key info visible

**Modals**:
- Centered overlay with backdrop blur
- White card with rounded corners (`rounded-2xl`)
- Close button top-right
- Form-focused for adding meals/exercises

### E. Animations

**Minimal & Purposeful Only**:
- Progress bar fill animation on load (1s ease-out)
- Number counter animation for daily totals (when updating)
- Smooth transitions for hover states (`transition-all duration-200`)
- NO scroll animations, parallax, or decorative effects

---

## Page-Specific Guidelines

### Landing Page (Pre-Login)
- **Hero Section**: Full-width with gradient overlay (green to blue), motivational fitness imagery
- **Headline**: "Track Your Nutrition. Achieve Your Goals."
- **CTA**: Large "Get Started Free" button
- **Features Grid**: 3 columns showcasing core features (Nutrition Tracking, Exercise Logging, Progress Analytics) with icons
- **How It Works**: 3-step visual process
- **Social Proof**: "Join 10,000+ users tracking their fitness journey"
- No footer newsletter - include app download links and contact

### Dashboard (Main App)
- **Summary Row**: 4 metric cards (Calories Consumed, Calories Burned, Net Balance, Current Weight)
- **Macro Breakdown**: Large donut chart with legend showing protein/carbs/fats distribution
- **Daily Progress**: Combined bar showing calories eaten vs goal with visual fill indicator
- **Quick Actions**: Prominent "Log Meal" and "Log Exercise" buttons
- **Recent Activity**: List of today's logged meals and exercises
- **Weekly Trend**: Line chart showing 7-day calorie balance

### Nutrition Tracking Page
- **Search Bar**: Prominent food search with autocomplete
- **Meal Categories**: Tabs for Breakfast/Lunch/Dinner/Snacks
- **Food Items**: List with name, quantity, and macro breakdown
- **Totals Section**: Sticky sidebar with daily macro totals and progress bars

### Exercise Tracking Page
- **Activity Selector**: Dropdown with common exercises
- **Input Fields**: Duration and intensity sliders
- **Calories Burned Display**: Large calculated number
- **Exercise History**: Timeline view of logged workouts

### Progress Page
- **Weight Tracker**: Input field + line chart showing trend
- **BMI Display**: Large metric card with category indicator
- **Goal Progress**: Visual indicator of progress toward goal weight
- **Weekly/Monthly Toggle**: Switch between time periods for charts

---

## Images

**Hero Image**: 
- Athletic person exercising or preparing healthy meal
- Modern gym environment or kitchen with fresh ingredients
- Image should convey energy, health, and achievement
- Applied with gradient overlay for text readability

**Dashboard Icons**:
- Meal icon, dumbbell icon, scale icon, chart icon
- Simple line-style icons from Heroicons
- Consistent 24x24px size

No additional photography needed - focus on data visualization and clean interface.