import React from 'react'
import Reveal from './reveal'

export default function Review() {
	return (
		<Reveal className="grid items-center gap-10 lg:grid-cols-2">
							<div>
								<h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
									Get instant guidance whenever you need it.
								</h2>
								<p className="mt-4 text-slate-600">
									Speak with a dedicated project specialist for tailored system
									recommendations and transparent savings projections.
								</p>
								<ul className="mt-6 space-y-3 text-slate-700">
									<li>Local, trusted installers with verified credentials.</li>
									<li>Top-tier solar equipment from leading brands.</li>
									<li>Clear performance tracking from day one.</li>
								</ul>
							</div>
		
							<div className="relative">
								<img
									src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80"
									alt="Homeowner consulting a solar advisor"
									className="h-[380px] w-full rounded-2xl object-cover"
								/>
								<div className="absolute -bottom-6 left-6 max-w-xs rounded-2xl bg-white p-4 shadow-lg">
									<p className="text-yellow-500">★★★★★</p>
									<p className="mt-2 text-sm text-slate-700">
										wOur quote process was clear and fast. We felt confident before
										installation even started
									</p>
									<p className="mt-2 text-sm font-semibold">Alyssa T., Phoenix</p>
								</div>
							</div>
						</Reveal>
	)
}
