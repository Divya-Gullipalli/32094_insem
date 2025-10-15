import React, { useState } from "react";
export default function SignUpPage({ onSignUp = () => {} }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");
  const [activity, setActivity] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function validateEmail(e) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    setError("");
    setSuccess(false);

    if (!name.trim()) return setError("Please enter your full name.");
    if (!validateEmail(email)) return setError("Please enter a valid email address.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    if (!agree) return setError("You must agree to the terms to continue.");

    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1000)); // simulate API call

      const user = { id: Date.now(), name: name.trim(), email, age, sex, activity };
      localStorage.setItem("bd_user", JSON.stringify(user));
      setSuccess(true);
      onSignUp(user);
    } catch (e) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white p-6">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow p-6">
        {!success ? (
          <>
            <div className="mb-4 text-center">
              <h1 className="text-2xl font-bold">Create your account</h1>
              <p className="text-sm text-gray-500">Sign up to personalize meal plans and track your nutrients.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <div role="alert" className="text-sm text-red-700 bg-red-100 p-2 rounded">{error}</div>}

              <div>
                <label className="block text-sm font-medium">Full name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" className="w-full mt-1 p-2 rounded border" required />
              </div>

              <div>
                <label className="block text-sm font-medium">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full mt-1 p-2 rounded border" required />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Choose a password" className="w-full mt-1 p-2 rounded border" required />
                </div>

                <div>
                  <label className="block text-sm font-medium">Confirm password</label>
                  <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Re-enter password" className="w-full mt-1 p-2 rounded border" required />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium">Age (optional)</label>
                  <input type="number" min="0" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 30" className="w-full mt-1 p-2 rounded border" />
                </div>
                <div>
                  <label className="block text-sm font-medium">Sex</label>
                  <select value={sex} onChange={(e) => setSex(e.target.value)} className="w-full mt-1 p-2 rounded border">
                    <option value="">Prefer not to say</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium">Activity level</label>
                  <select value={activity} onChange={(e) => setActivity(e.target.value)} className="w-full mt-1 p-2 rounded border">
                    <option value="">Select</option>
                    <option value="sedentary">Sedentary</option>
                    <option value="light">Lightly active</option>
                    <option value="moderate">Moderately active</option>
                    <option value="active">Very active</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <label className="inline-flex items-center gap-2">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="h-4 w-4" />
                  <span>I agree to the <a href="#" className="underline text-blue-600">Terms</a> and <a href="#" className="underline text-blue-600">Privacy Policy</a>.</span>
                </label>
              </div>

              <button type="submit" disabled={loading} className="w-full py-2 rounded-xl bg-green-600 text-white font-semibold disabled:opacity-60">
                {loading ? "Creating account..." : "Create account"}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-10">
            <h2 className="text-2xl font-bold text-green-600 mb-2">🎉 Account Created Successfully!</h2>
            <p className="text-gray-600 mb-6">Welcome, {name}! Your profile is ready to track your diet and nutrient intake.</p>
            <button onClick={() => alert('Redirect to dashboard')} className="px-4 py-2 bg-green-600 text-white rounded-xl">Go to Dashboard</button>
          </div>
        )}
      </div>
    </div>
  );
}