// import LoginForm from "@/components/LoginForm";
// const LoginPage = () => {
// return (
// <main className="max-w-md mx-auto p-6">
// <h2 className="text-2xl font-bold text-slate-900 mb-4">Log in or sign up</h2>
// <LoginForm />
// </main>
// );
// };

import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="movies-section">
      <h2>Log in or Sign Up</h2>
      <LoginForm />
    </main>
  );
}
