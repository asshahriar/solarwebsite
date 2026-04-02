import React from "react";
import Reveal from "./reveal";

export default function Contact() {
	return (
		<section className="mt-20 grid gap-8 rounded-2xl bg-slate-100 p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
			<Reveal>
				<img
					src="https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=1000&q=80"
					alt="Solar installer preparing equipment"
					className="h-[420px] w-full rounded-2xl object-cover"
				/>
			</Reveal>

			<Reveal delay={90}>
				<h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
					Book your free solar consultation
				</h2>
				<p className="mt-3 text-slate-600">
					Complete this form and a specialist will call you within one business
					day.
				</p>

				<form className="mt-6 space-y-3">
					<div className="grid gap-3 sm:grid-cols-2">
						<input
							className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none ring-blue-500 transition focus:ring"
							placeholder="First name"
						/>
						<input
							className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none ring-blue-500 transition focus:ring"
							placeholder="Last name"
						/>
					</div>
					<input
						className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none ring-blue-500 transition focus:ring"
						placeholder="Email address"
					/>
					<input
						className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none ring-blue-500 transition focus:ring"
						placeholder="Phone number"
					/>
					<textarea
						className="h-28 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none ring-blue-500 transition focus:ring"
						placeholder="Tell us about your property and monthly energy bill"
					/>
					<button className="w-full rounded-2xl bg-yellow-400 px-6 py-3 font-semibold text-slate-900 transition hover:-translate-y-1 hover:shadow-lg">
						Request My Free Assessment
					</button>
				</form>
			</Reveal>
		</section>
	);
}
