import AuthPage from '../AuthPage';

export default function AuthPageExample() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4 px-8 pt-8">Login Page</h3>
        <AuthPage mode="login" />
      </div>
      <div className="pt-8 border-t border-border">
        <h3 className="text-lg font-semibold mb-4 px-8">Signup Page</h3>
        <AuthPage mode="signup" />
      </div>
    </div>
  );
}
