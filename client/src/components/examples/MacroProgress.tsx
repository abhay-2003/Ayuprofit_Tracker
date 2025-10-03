import MacroProgress from '../MacroProgress';

export default function MacroProgressExample() {
  const mockData = {
    protein: { current: 85, target: 150 },
    carbs: { current: 180, target: 250 },
    fats: { current: 45, target: 70 }
  };

  return (
    <div className="p-8 max-w-md bg-background">
      <MacroProgress data={mockData} />
    </div>
  );
}
