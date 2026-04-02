import React from 'react'
import Reveal from './reveal';

const logos = [
	"Google Reviews",
	"Energy Star",
	"SunPower",
	"SolarEdge",
	"Tesla Energy",
	"NABCEP",
];

export default function LogoCloud() {
	return (
		<Reveal className="py-10" delay={100}>
			<div className="flex flex-wrap items-center justify-between gap-6 border-y border-slate-200 py-6">
				{logos.map((logo) => (
					<span
						key={logo}
						className="text-sm font-semibold uppercase tracking-widest text-slate-500 opacity-50"
					>
						{logo}
					</span>
				))}
			</div>
		</Reveal>
	);
}
