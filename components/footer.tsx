import React from 'react'

export default function Footer() {
	return (
		<footer className="mt-16 bg-slate-950 py-14 text-slate-300">
			<div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
				<div>
					<p className="text-xl font-semibold text-white">SunPeak Solar</p>
					<p className="mt-3 text-sm text-slate-400">
						Clean energy systems, installed with precision and supported for the
						long run.
					</p>
				</div>
				<div>
					<p className="text-sm font-semibold uppercase tracking-wider text-white">
						Services
					</p>
					<ul className="mt-3 space-y-2 text-sm text-slate-400">
						<li>Residential Install</li>
						<li>Commercial Projects</li>
						<li>Battery Storage</li>
						<li>Maintenance</li>
					</ul>
				</div>
				<div>
					<p className="text-sm font-semibold uppercase tracking-wider text-white">
						Company
					</p>
					<ul className="mt-3 space-y-2 text-sm text-slate-400">
						<li>About</li>
						<li>Financing</li>
						<li>Case Studies</li>
						<li>Contact</li>
					</ul>
				</div>
				<div>
					<p className="text-sm font-semibold uppercase tracking-wider text-white">
						Contact
					</p>
					<ul className="mt-3 space-y-2 text-sm text-slate-400">
						<li>(800) 555-0148</li>
						<li>hello@sunpeaksolar.com</li>
						<li>412 Market Street</li>
						<li>San Diego, CA</li>
					</ul>
				</div>
			</div>
		</footer>
	);
}
