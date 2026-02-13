export default function Register() {
  return (
    <div className="max-w-md mx-auto glass rounded-3xl p-6 mt-8">
      <h1 className="text-2xl font-bold">Register</h1>
      <div className="mt-4 space-y-3">
        <input className="input" placeholder="Full name" />
        <input className="input" placeholder="Email" />
        <input className="input" placeholder="Password" type="password" />
        <button className="btn-primary w-full">Create account</button>
      </div>
    </div>
  );
}
