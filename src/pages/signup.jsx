
import React, { useState } from 'react'

export default function Signup({ navigate }) {
	const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
	const [errors, setErrors] = useState({})
	const [loading, setLoading] = useState(false)

	function handleChange(e) {
		const { name, value } = e.target
		setForm(prev => ({ ...prev, [name]: value }))
		setErrors(prev => ({ ...prev, [name]: undefined }))
	}

	function validate() {
		const errs = {}
		if (!form.name.trim()) errs.name = 'Name is required.'
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email.'
		if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.'
		if (form.password !== form.confirm) errs.confirm = 'Passwords do not match.'
		return errs
	}

	async function handleSubmit(e) {
		e.preventDefault()
		const errs = validate()
		if (Object.keys(errs).length) {
			setErrors(errs)
			return
		}

		setLoading(true)
		try {
			// Simulate network latency
			await new Promise(r => setTimeout(r, 700))

			const stored = JSON.parse(localStorage.getItem('users') || '[]')
			if (stored.find(u => u.email.toLowerCase() === form.email.toLowerCase())) {
				setErrors({ email: 'Email already registered.' })
				setLoading(false)
				return
			}

			stored.push({ name: form.name, email: form.email.toLowerCase(), password: form.password })
			localStorage.setItem('users', JSON.stringify(stored))

			alert('Signup successful — please log in.')
			if (typeof navigate === 'function') navigate('/login')
			else window.location.href = '/login'
		} catch (err) {
			setErrors({ form: 'Unexpected error. Please try again.' })
			setLoading(false)
		}
	}

	return (
		<div style={{ maxWidth: 420, margin: '40px auto', padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
			<h2 style={{ marginTop: 0 }}>Create account</h2>
			{errors.form && <div style={{ color: 'crimson', marginBottom: 8 }}>{errors.form}</div>}
			<form onSubmit={handleSubmit} noValidate>
				<div style={{ marginBottom: 12 }}>
					<label style={{ display: 'block', marginBottom: 6 }}>Name</label>
					<input name="name" value={form.name} onChange={handleChange} style={{ width: '100%', padding: 8 }} />
					{errors.name && <div style={{ color: 'crimson', marginTop: 6 }}>{errors.name}</div>}
				</div>

				<div style={{ marginBottom: 12 }}>
					<label style={{ display: 'block', marginBottom: 6 }}>Email</label>
					<input name="email" value={form.email} onChange={handleChange} style={{ width: '100%', padding: 8 }} />
					{errors.email && <div style={{ color: 'crimson', marginTop: 6 }}>{errors.email}</div>}
				</div>

				<div style={{ marginBottom: 12 }}>
					<label style={{ display: 'block', marginBottom: 6 }}>Password</label>
					<input name="password" type="password" value={form.password} onChange={handleChange} style={{ width: '100%', padding: 8 }} />
					{errors.password && <div style={{ color: 'crimson', marginTop: 6 }}>{errors.password}</div>}
				</div>

				<div style={{ marginBottom: 16 }}>
					<label style={{ display: 'block', marginBottom: 6 }}>Confirm password</label>
					<input name="confirm" type="password" value={form.confirm} onChange={handleChange} style={{ width: '100%', padding: 8 }} />
					{errors.confirm && <div style={{ color: 'crimson', marginTop: 6 }}>{errors.confirm}</div>}
				</div>

				<button type="submit" disabled={loading} style={{ padding: '10px 14px' }}>
					{loading ? 'Creating…' : 'Sign up'}
				</button>
			</form>

			<div style={{ marginTop: 12 }}>
				Already have an account? <a href="/login">Log in</a>
			</div>
		</div>
	)
}
