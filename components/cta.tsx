import React from 'react'
import Reveal from './reveal';

export default function Cta() {
	return (
		<Reveal className="mt-16 rounded-2xl animated-gradient bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-400 p-8 text-white sm:p-10">
			<div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
				<div>
					<h2 className="text-3xl font-semibold">
						Start saving with solar today
					</h2>
					<p className="mt-2 text-blue-100">
						See how much you can save in less than 2 minutes with a personalized
						estimate.
					</p>
				</div>
				<button className="rounded-2xl bg-yellow-400 px-6 py-3 font-semibold text-slate-900 transition hover:-translate-y-1 hover:shadow-lg">
					Calculate My Savings
				</button>
			</div>
		</Reveal>
	);
}
