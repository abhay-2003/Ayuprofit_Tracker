import CalorieProgress from '../CalorieProgress';

export default function CalorieProgressExample() {
  return (
    <div className="p-8 max-w-md bg-background">
      <CalorieProgress
        consumed={1850}
        burned={420}
        goal={2000}
      />
    </div>
  );
}
